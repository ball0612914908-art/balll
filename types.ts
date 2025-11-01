
export interface Stock {
  ticker: string;
  name: string;
  percentage: number;
  notes: string;
}

export interface GeminiAnalysis {
  analysis: string;
  suggestedPortfolio: Stock[];
}

// FIX: Add missing PerformanceDataPoint interface to resolve compilation errors.
export interface PerformanceDataPoint {
  name: string;
  value: number;
}
