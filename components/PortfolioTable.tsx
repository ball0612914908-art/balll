
import React from 'react';
import { Stock } from '../types';

interface PortfolioTableProps {
  stocks: Stock[];
  title: string;
  investmentAmount?: number;
  onStockChange?: (index: number, field: keyof Stock, value: string | number) => void;
  onAddStock?: () => void;
  onRemoveStock?: (index: number) => void;
}

const PortfolioTable: React.FC<PortfolioTableProps> = ({
  stocks,
  title,
  investmentAmount,
  onStockChange,
  onAddStock,
  onRemoveStock
}) => {
  const totalPercentage = stocks.reduce((sum, stock) => sum + (Number(stock.percentage) || 0), 0);
  const isEditable = !!onStockChange;
  const isTotal100 = Math.round(totalPercentage) === 100;

  return (
    <div className="bg-base-200 p-4 sm:p-6 rounded-lg shadow-xl overflow-x-auto">
      <h3 className="text-xl font-bold mb-4 text-gray-300">{title}</h3>
      <table className="w-full min-w-max text-left">
        <thead className="border-b border-gray-700">
          <tr>
            <th className="p-2 sm:p-3 text-sm font-semibold text-gray-400">Stock</th>
            <th className="p-2 sm:p-3 text-sm font-semibold text-gray-400 text-right">Allocation</th>
            {investmentAmount !== undefined && (
              <th className="p-2 sm:p-3 text-sm font-semibold text-gray-400 text-right">Amount (THB)</th>
            )}
            <th className="p-2 sm:p-3 text-sm font-semibold text-gray-400 hidden md:table-cell">Notes</th>
            {isEditable && <th className="p-2 sm:p-3 text-sm font-semibold text-gray-400" aria-label="Actions"></th>}
          </tr>
        </thead>
        <tbody>
          {stocks.map((stock, index) => (
            <tr key={index} className="border-b border-gray-800 hover:bg-base-300/50 transition-colors">
              <td className="p-1 sm:p-2">
                {isEditable && onStockChange ? (
                  <>
                    <input
                      type="text"
                      value={stock.ticker}
                      onChange={(e) => onStockChange(index, 'ticker', e.target.value.toUpperCase())}
                      placeholder="TICKER"
                      className="w-20 bg-transparent p-1 rounded-md font-bold focus:bg-base-300 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                      aria-label={`Ticker for row ${index + 1}`}
                    />
                    <input
                      type="text"
                      value={stock.name}
                      onChange={(e) => onStockChange(index, 'name', e.target.value)}
                      placeholder="Company Name"
                      className="w-full bg-transparent p-1 rounded-md text-xs text-gray-400 focus:bg-base-300 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                      aria-label={`Name for row ${index + 1}`}
                    />
                  </>
                ) : (
                  <div className="p-2">
                    <div className="font-bold">{stock.ticker}</div>
                    <div className="text-xs text-gray-400">{stock.name}</div>
                  </div>
                )}
              </td>
              <td className="p-1 sm:p-2 text-right">
                {isEditable && onStockChange ? (
                  <div className="relative flex justify-end">
                    <input
                      type="number"
                      value={stock.percentage}
                      onChange={(e) => onStockChange(index, 'percentage', parseFloat(e.target.value) || 0)}
                      className="w-24 bg-transparent p-1 rounded-md text-right font-mono font-semibold focus:bg-base-300 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                      aria-label={`Allocation percentage for ${stock.ticker}`}
                      step="0.01"
                      min="0"
                      max="100"
                    />
                     <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">%</span>
                  </div>
                ) : (
                  <span className="p-2 font-mono font-semibold">{stock.percentage.toFixed(2)}%</span>
                )}
              </td>
              {investmentAmount !== undefined && (
                <td className="p-2 sm:p-3 text-right font-mono">
                  {((investmentAmount * (Number(stock.percentage) || 0)) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
              )}
              <td className="p-1 sm:p-2 hidden md:table-cell">
                {isEditable && onStockChange ? (
                  <input
                    type="text"
                    value={stock.notes}
                    onChange={(e) => onStockChange(index, 'notes', e.target.value)}
                    placeholder="Notes"
                    className="w-full bg-transparent p-1 rounded-md text-sm text-gray-400 focus:bg-base-300 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                    aria-label={`Notes for ${stock.ticker}`}
                  />
                ) : (
                  <span className="p-2 text-sm text-gray-400">{stock.notes}</span>
                )}
              </td>
              {isEditable && onRemoveStock && (
                 <td className="p-2 sm:p-3 text-center">
                    <button
                      onClick={() => onRemoveStock(index)}
                      className="text-gray-500 hover:text-brand-danger transition-colors p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-danger focus:ring-offset-2 focus:ring-offset-base-200"
                      aria-label={`Remove ${stock.ticker || `row ${index + 1}`}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                      </svg>
                    </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t-2 border-gray-700">
          <tr className="font-bold text-gray-200">
            <td className="p-2 sm:p-3">Total</td>
            <td className={`p-2 sm:p-3 text-right font-mono transition-colors ${!isTotal100 && isEditable ? 'text-brand-danger' : ''}`}>
                {totalPercentage.toFixed(2)}%
                {!isTotal100 && isEditable && (
                  <span className="block text-xs font-normal text-yellow-500" role="alert">Must be 100%</span>
                )}
            </td>
            {investmentAmount !== undefined && (
              <td className="p-2 sm:p-3 text-right font-mono">
                {(investmentAmount * totalPercentage / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
            )}
            <td className="p-2 sm:p-3 hidden md:table-cell"></td>
            {isEditable && <td className="p-2 sm:p-3"></td>}
          </tr>
          {isEditable && onAddStock && (
              <tr>
                <td colSpan={investmentAmount !== undefined ? 5 : 4} className="pt-4">
                     <button
                        onClick={onAddStock}
                        className="w-full text-center py-2 px-4 border-2 border-dashed border-gray-600 rounded-lg text-gray-400 hover:bg-base-300 hover:border-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-base-200"
                      >
                        + Add Stock
                      </button>
                </td>
              </tr>
          )}
        </tfoot>
      </table>
    </div>
  );
};

export default PortfolioTable;
