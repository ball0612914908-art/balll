
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PerformanceDataPoint } from '../types';

interface PerformanceTrackerProps {
  historicalData: PerformanceDataPoint[];
  initialInvestment: number;
  annualGoal: number;
  onAnnualGoalChange: (value: number) => void;
}

const formatCurrency = (value: number) => `฿${value.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
})}`;

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-base-300 p-3 border border-gray-600 rounded-md shadow-lg">
        <p className="font-bold text-gray-200">{label}</p>
        <p className="text-sm text-brand-primary">{`Portfolio Value: ${formatCurrency(payload[0].value)}`}</p>
      </div>
    );
  }
  return null;
};

const PerformanceTracker: React.FC<PerformanceTrackerProps> = ({ historicalData, initialInvestment, annualGoal, onAnnualGoalChange }) => {
  if (historicalData.length < 2) {
    return (
      <div className="bg-base-200 p-6 rounded-lg shadow-xl">
        <h3 className="text-xl font-bold mb-4 text-gray-300">Portfolio Performance Analysis</h3>
        <p className="text-gray-400">Not enough data to display performance.</p>
      </div>
    );
  }
  
  const startValue = initialInvestment;
  const endValue = historicalData[historicalData.length - 1].value;
  
  const totalProfitLoss = endValue - startValue;
  const isProfit = totalProfitLoss >= 0;
  
  const years = historicalData.length / 12;
  const annualizedReturn = years > 0 ? (Math.pow(endValue / startValue, 1 / years) - 1) * 100 : 0;
  
  const totalReturnPercentage = (totalProfitLoss / startValue) * 100;
  const progressPercentage = annualGoal > 0 ? Math.min((totalReturnPercentage / annualGoal) * 100, 100) : 0;

  return (
    <div className="bg-base-200 p-4 sm:p-6 rounded-lg shadow-xl">
      <h3 className="text-xl font-bold mb-4 text-gray-300">Portfolio Performance Analysis</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-base-300 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-400">Total Profit/Loss</p>
            <p className={`text-2xl font-bold ${isProfit ? 'text-brand-secondary' : 'text-brand-danger'}`}>
                {isProfit ? '+' : ''}{formatCurrency(totalProfitLoss)}
            </p>
        </div>
        <div className="bg-base-300 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-400">Annualized Return</p>
            <p className="text-2xl font-bold text-brand-accent">
                {annualizedReturn.toFixed(2)}%
            </p>
        </div>
      </div>
      
      <div className="h-72 w-full mb-6">
        <ResponsiveContainer>
          <AreaChart data={historicalData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4285F4" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#4285F4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a4a4a" />
            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
            <YAxis 
                stroke="#9ca3af" 
                fontSize={12} 
                tickFormatter={(tick) => `฿${(tick / 1000).toLocaleString()}k`} 
                domain={['dataMin - 1000', 'dataMax + 1000']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" stroke="#4285F4" fillOpacity={1} fill="url(#colorPerformance)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h4 className="font-semibold text-lg mb-3">Annual Goal Tracker ({totalReturnPercentage.toFixed(1)}% Total Return)</h4>
        <div className="flex items-center gap-4 mb-2">
            <label htmlFor="annual-goal" className="text-gray-400">Goal:</label>
            <input 
                id="annual-goal"
                type="number"
                value={annualGoal}
                onChange={(e) => onAnnualGoalChange(Number(e.target.value))}
                className="w-24 bg-base-300 text-white p-2 rounded-md border border-gray-600 focus:ring-1 focus:ring-brand-primary font-mono"
                step="1"
            />
            <span className="text-gray-400">%</span>
        </div>
        <div className="w-full bg-base-300 rounded-full h-2.5" aria-hidden="true">
            <div 
                className="bg-gradient-to-r from-brand-secondary to-green-400 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercentage}%` }}
            ></div>
        </div>
         <p className="text-right text-sm mt-1 text-gray-400" role="status" aria-live="polite">
          {progressPercentage.toFixed(1)}% of {annualGoal}% goal reached
        </p>
      </div>
    </div>
  );
};

export default PerformanceTracker;
