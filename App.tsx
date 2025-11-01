
import React, { useState, useCallback } from 'react';
import { Stock, GeminiAnalysis } from './types';
import { analyzePortfolio } from './services/geminiService';
import PortfolioChart from './components/PortfolioChart';
import PortfolioTable from './components/PortfolioTable';
import GeminiControls from './components/GeminiControls';
import AnalysisDisplay from './components/AnalysisDisplay';
import { initialPortfolioData } from './constants';
import InvestmentProjection from './components/InvestmentProjection';

const App: React.FC = () => {
  const [currentPortfolio, setCurrentPortfolio] = useState<Stock[]>(initialPortfolioData);
  const [geminiResult, setGeminiResult] = useState<GeminiAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [investmentAmount, setInvestmentAmount] = useState<number>(10000);
  const [investmentHorizon, setInvestmentHorizon] = useState<number>(10);
  const [expectedReturn, setExpectedReturn] = useState<number>(8);

  const handleStockChange = (index: number, field: keyof Stock, value: string | number) => {
    const updatedPortfolio = [...currentPortfolio];
    updatedPortfolio[index] = { ...updatedPortfolio[index], [field]: value };
    setCurrentPortfolio(updatedPortfolio);
  };

  const handleAddStock = () => {
    setCurrentPortfolio([...currentPortfolio, { ticker: '', name: '', percentage: 0, notes: '' }]);
  };

  const handleRemoveStock = (indexToRemove: number) => {
    setCurrentPortfolio(currentPortfolio.filter((_, index) => index !== indexToRemove));
  };

  const handleAnalyzePortfolio = useCallback(async () => {
    const totalPercentage = currentPortfolio.reduce((sum, stock) => sum + (Number(stock.percentage) || 0), 0);
    if (Math.round(totalPercentage) !== 100) {
      setError("The total allocation of your portfolio must be 100% before analyzing.");
      return;
    }
    if (currentPortfolio.some(s => !s.ticker || (Number(s.percentage) || 0) <= 0)) {
        setError("All stocks must have a ticker and an allocation greater than 0%.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setGeminiResult(null);
    try {
      const result = await analyzePortfolio(currentPortfolio);
      setGeminiResult(result);
    } catch (err) {
      console.error("Error analyzing portfolio:", err);
      setError("Failed to get analysis from Gemini. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [currentPortfolio]);

  return (
    <div className="min-h-screen bg-base-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">
            Gemini Portfolio Advisor
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            AI-powered analysis and simulation for your stock portfolio.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="flex flex-col gap-8">
              <PortfolioChart stocks={currentPortfolio} title="Current Portfolio Distribution" />
              
              <div className="bg-base-200 p-4 sm:p-6 rounded-lg shadow-xl">
                <label htmlFor="investmentAmount" className="block text-lg font-medium text-gray-300 mb-3">
                  Monthly Investment Amount (THB)
                </label>
                <input
                  type="number"
                  id="investmentAmount"
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(Number(e.target.value) >= 0 ? Number(e.target.value) : 0)}
                  className="w-full bg-base-300 text-white p-3 rounded-md border border-gray-600 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary text-xl font-mono"
                  placeholder="e.g., 10000"
                  step="500"
                  min="0"
                />
              </div>

              <InvestmentProjection
                monthlyInvestment={investmentAmount}
                investmentHorizon={investmentHorizon}
                expectedReturn={expectedReturn}
                onHorizonChange={setInvestmentHorizon}
                onReturnChange={setExpectedReturn}
              />

              <PortfolioTable
                stocks={currentPortfolio}
                title="Current Portfolio Holdings"
                investmentAmount={investmentAmount}
                onStockChange={handleStockChange}
                onAddStock={handleAddStock}
                onRemoveStock={handleRemoveStock}
              />
            </div>

            <div className="sticky top-8 flex flex-col gap-8">
                <GeminiControls onAnalyze={handleAnalyzePortfolio} isLoading={isLoading} />
                
                {isLoading && (
                    <div className="bg-base-200 p-8 rounded-lg shadow-xl flex flex-col items-center justify-center h-96">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-brand-primary"></div>
                        <p className="mt-4 text-lg text-gray-300">Gemini Pro is analyzing your portfolio...</p>
                        <p className="text-sm text-gray-500">This might take a moment.</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-900/50 border border-brand-danger text-white p-4 rounded-lg">
                        <h3 className="font-bold">Error</h3>
                        <p>{error}</p>
                    </div>
                )}
                
                {geminiResult && !isLoading && (
                    <AnalysisDisplay analysis={geminiResult.analysis} />
                )}
            </div>
          </div>
          
          {geminiResult && !isLoading && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-center mb-8">Gemini's Suggested Portfolio</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <PortfolioChart stocks={geminiResult.suggestedPortfolio} title="Suggested Distribution" />
                <PortfolioTable stocks={geminiResult.suggestedPortfolio} title="Suggested Holdings" investmentAmount={investmentAmount} />
              </div>
            </div>
          )}

        </main>
        
        <footer className="text-center text-gray-500 mt-16 pb-4">
            <p>Powered by Google Gemini Pro.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
