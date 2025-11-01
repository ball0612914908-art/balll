
import { Stock, PerformanceDataPoint } from '../types';

// A simple random walk generator to simulate stock price movement
const randomWalk = (start: number, steps: number, volatility: number) => {
    const walk = [start];
    for (let i = 1; i < steps; i++) {
        const drift = 0.001; // A small upward trend
        const step = walk[i - 1] * (1 + drift + (Math.random() - 0.5) * volatility);
        walk.push(step);
    }
    return walk;
};

// Map ticker to a simulated volatility factor based on its group
const getVolatility = (ticker: string): number => {
    if (['RKLB', 'NVTS', 'ONDS', 'BURU'].includes(ticker)) return 0.25; // High risk
    if (['NVDA', 'NFLX'].includes(ticker)) return 0.15; // Growth
    if (['AMZN', 'GOOGL'].includes(ticker)) return 0.08; // Stable
    return 0.1;
};

export const generateHistoricalData = (
    portfolio: Stock[],
    initialInvestment: number,
    months = 12
): PerformanceDataPoint[] => {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const today = new Date();
  const currentMonthIndex = today.getMonth();

  // Create historical month labels ending in the current month
  const labels = Array.from({ length: months }, (_, i) => {
      const monthIndex = (currentMonthIndex - (months - 1) + i + 12) % 12;
      return monthNames[monthIndex];
  });
  
  // Simulate each stock's performance based on its initial value
  const stockPerformances = portfolio.map(stock => {
      const volatility = getVolatility(stock.ticker);
      const initialStockValue = initialInvestment * (stock.percentage / 100);
      return randomWalk(initialStockValue, months, volatility);
  });

  // Aggregate the portfolio value for each month
  const portfolioHistory: PerformanceDataPoint[] = [];
  for (let i = 0; i < months; i++) {
      const monthValue = stockPerformances.reduce((total, performance) => total + performance[i], 0);
      portfolioHistory.push({
          name: labels[i],
          value: parseFloat(monthValue.toFixed(2)),
      });
  }

  return portfolioHistory;
};
