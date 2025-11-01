
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Stock } from '../types';
import { CHART_COLORS } from '../constants';

interface PortfolioChartProps {
  stocks: Stock[];
  title: string;
}

const PortfolioChart: React.FC<PortfolioChartProps> = ({ stocks, title }) => {
  const chartData = stocks.map(stock => ({
    name: stock.ticker,
    value: stock.percentage,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-300 p-2 border border-gray-600 rounded-md shadow-lg">
          <p className="font-bold">{`${payload[0].name}: ${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-base-200 p-4 sm:p-6 rounded-lg shadow-xl">
      <h3 className="text-xl font-bold mb-4 text-center text-gray-300">{title}</h3>
      <div style={{ width: '100%', height: 350 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              fill="#8884d8"
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
            >
              {chartData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              formatter={(value) => <span className="text-gray-300">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PortfolioChart;
