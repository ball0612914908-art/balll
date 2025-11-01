
import { GoogleGenAI, Type } from "@google/genai";
import { Stock, GeminiAnalysis } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        analysis: {
            type: Type.STRING,
            description: "A detailed, multi-paragraph analysis of the current portfolio's strengths, weaknesses, concentration risks, and opportunities. This should be in English.",
        },
        suggestedPortfolio: {
            type: Type.ARRAY,
            description: "An array of stock objects representing the adjusted portfolio. The total percentage must equal 100.",
            items: {
                type: Type.OBJECT,
                properties: {
                    ticker: { type: Type.STRING, description: "Stock ticker symbol." },
                    name: { type: Type.STRING, description: "Company name." },
                    percentage: { type: Type.NUMBER, description: "New allocation percentage (as a number)." },
                    notes: { type: Type.STRING, description: "Brief rationale for this stock and its allocation, in English." },
                },
                required: ["ticker", "name", "percentage", "notes"],
            },
        },
    },
    required: ["analysis", "suggestedPortfolio"],
};

export const analyzePortfolio = async (portfolio: Stock[]): Promise<GeminiAnalysis> => {
  const portfolioString = portfolio.map(s => `${s.ticker} (${s.name}): ${s.percentage}% - Notes: ${s.notes}`).join('\n');

  const prompt = `
    Analyze the following stock portfolio and provide a detailed analysis and a suggested adjusted portfolio. The analysis should be insightful and consider diversification, risk, and growth potential.

    Current Portfolio (in Thai):
    ${portfolioString}

    Your task is to:
    1. Analyze the portfolio's strengths, weaknesses, concentration risks, and opportunities.
    2. Propose a new, adjusted portfolio. The total percentage of the suggested portfolio must equal 100.
    3. Provide a brief rationale for each holding in the new portfolio.
    4. ALL your output (analysis and notes) MUST be in English.

    Please provide your response in the required JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.5,
      }
    });

    const jsonText = response.text.trim();
    const result: GeminiAnalysis = JSON.parse(jsonText);
    
    // Validate that the suggested portfolio sums to 100
    const totalPercentage = result.suggestedPortfolio.reduce((sum, stock) => sum + stock.percentage, 0);
    if (Math.round(totalPercentage) !== 100) {
      console.warn(`Suggested portfolio total is ${totalPercentage}%, not 100%. Adjusting...`);
      // Simple normalization if it's off, though Gemini with schema is usually accurate.
      const scale = 100 / totalPercentage;
      result.suggestedPortfolio.forEach(stock => {
        stock.percentage = parseFloat((stock.percentage * scale).toFixed(2));
      });
    }

    return result;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate portfolio analysis from Gemini.");
  }
};
