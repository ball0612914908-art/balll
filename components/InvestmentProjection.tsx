
import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface InvestmentProjectionProps {
  monthlyInvestment: number;
  investmentHorizon: number;
  expectedReturn: number;
  onHorizonChange: (value: number) => void;
  onReturnChange: (value: number) => void;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const formatCurrency = (value: number) => `฿${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
    return (
      <div className="bg-base-300 p-3 border border-gray-600 rounded-md shadow-lg text-sm">
        <p className="font-bold text-gray-200 mb-2">Year {label}</p>
        <p className="text-cyan-400">{`Total Value: ${formatCurrency(payload[0].value)}`}</p>
        <p className="text-gray-400">{`Contributions: ${formatCurrency(payload[1].value)}`}</p>
      </div>
    );
  }
  return null;
};


const InvestmentProjection: React.FC<InvestmentProjectionProps> = ({
  monthlyInvestment,
  investmentHorizon,
  expectedReturn,
  onHorizonChange,
  onReturnChange,
}) => {
  const yearlyData = useMemo(() => {
    if (investmentHorizon <= 0 || monthlyInvestment <= 0) {
      return [];
    }
    
    const data = [];
    let currentBalance = 0;
    const monthlyRate = expectedReturn / 12 / 100;

    for (let year = 1; year <= investmentHorizon; year++) {
      const startOfYearBalance = currentBalance;
      let interestForYear = 0;

      for (let month = 1; month <= 12; month++) {
        const interestThisMonth = (currentBalance + monthlyInvestment) * monthlyRate;
        interestForYear += interestThisMonth;
        currentBalance += monthlyInvestment + interestThisMonth;
      }
      
      const contributionsThisYear = monthlyInvestment * 12;
      const totalContributions = year * contributionsThisYear;
      
      data.push({
        year,
        startBalance: startOfYearBalance,
        contributions: contributionsThisYear,
        interestEarned: interestForYear,
        endBalance: currentBalance,
        totalContributions,
      });
    }
    return data;
  }, [monthlyInvestment, investmentHorizon, expectedReturn]);

  const finalValue = yearlyData.length > 0 ? yearlyData[yearlyData.length - 1].endBalance : 0;
  const totalContributions = yearlyData.length > 0 ? yearlyData[yearlyData.length - 1].totalContributions : 0;
  const totalGrowth = finalValue - totalContributions;

  const formatCurrency = (value: number) => {
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  const chartData = yearlyData.map(d => ({
    name: d.year,
    'Total Value': d.endBalance,
    'Total Contributions': d.totalContributions
  }));

  return (
    <div className="bg-base-200 p-4 sm:p-6 rounded-lg shadow-xl">
      <h3 className="text-xl font-bold mb-4 text-gray-300">Investment Growth Projection</h3>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Left Column: Inputs & Summary */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="investment-horizon" className="block text-sm font-medium text-gray-400 mb-1">Investment Horizon (Years)</label>
              <input
                id="investment-horizon"
                type="number"
                value={investmentHorizon}
                onChange={(e) => onHorizonChange(Math.max(0, Number(e.target.value)))}
                className="w-full bg-base-300 text-white p-2 rounded-md border border-gray-600 focus:ring-1 focus:ring-brand-primary font-mono"
                min="0"
                step="1"
                aria-label="Investment horizon in years"
              />
            </div>
            <div>
              <label htmlFor="expected-return" className="block text-sm font-medium text-gray-400 mb-1">Expected Annual Return (%)</label>
              <input
                id="expected-return"
                type="number"
                value={expectedReturn}
                onChange={(e) => onReturnChange(Number(e.target.value))}
                className="w-full bg-base-300 text-white p-2 rounded-md border border-gray-600 focus:ring-1 focus:ring-brand-primary font-mono"
                step="0.5"
                aria-label="Expected annual return in percent"
              />
            </div>
          </div>

          <div className="bg-base-300 rounded-lg p-6 text-center" role="region" aria-live="polite">
            <p className="text-sm text-gray-400" id="projection-summary">Projected Value after {investmentHorizon} years</p>
            <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-yellow-300 my-2" aria-labelledby="projection-summary">
              ฿{formatCurrency(finalValue)}
            </p>
            <div className="flex justify-center gap-6 mt-4 text-sm">
                <div>
                    <p className="text-gray-500">Total Contributions</p>
                    <p className="font-semibold text-gray-300">฿{formatCurrency(totalContributions)}</p>
                </div>
                <div>
                    <p className="text-gray-500">Total Growth</p>
                    <p className="font-semibold text-brand-secondary">฿{formatCurrency(totalGrowth)}</p>
                </div>
            </div>
          </div>
        </div>

        {/* Right Column: Chart & Table */}
        <div className="flex flex-col gap-6">
            <div className="h-64 w-full">
              <ResponsiveContainer>
                <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FBBC05" stopOpacity={0.7}/>
                      <stop offset="95%" stopColor="#FBBC05" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4a4a4a" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} unit="y" />
                  <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(tick) => `${(tick / 1000).toLocaleString()}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{fontSize: "14px"}}/>
                  <Area type="monotone" dataKey="Total Value" stroke="#FBBC05" fillOpacity={1} fill="url(#colorValue)" />
                  <Line type="monotone" dataKey="Total Contributions" stroke="#9ca3af" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex-grow overflow-hidden">
                <div className="max-h-56 overflow-y-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="sticky top-0 bg-base-300">
                            <tr>
                                <th className="p-2 font-semibold text-gray-400">Year</th>
                                <th className="p-2 font-semibold text-gray-400 text-right">Contributions</th>
                                <th className="p-2 font-semibold text-gray-400 text-right">Growth</th>
                                <th className="p-2 font-semibold text-gray-400 text-right">End Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            {yearlyData.map((row) => (
                                <tr key={row.year} className="border-b border-gray-800 hover:bg-base-300/50">
                                    <td className="p-2 font-mono">{row.year}</td>
                                    <td className="p-2 font-mono text-right">฿{formatCurrency(row.contributions)}</td>
                                    <td className="p-2 font-mono text-right text-green-400">฿{formatCurrency(row.interestEarned)}</td>
                                    <td className="p-2 font-mono text-right font-semibold">฿{formatCurrency(row.endBalance)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentProjection;
