
import React from 'react';

interface GeminiControlsProps {
  onAnalyze: () => void;
  isLoading: boolean;
}

const GeminiControls: React.FC<GeminiControlsProps> = ({ onAnalyze, isLoading }) => {
  return (
    <div className="bg-base-200 p-6 rounded-lg shadow-xl text-center">
      <h3 className="text-xl font-bold mb-2 text-gray-200">Ready for an AI-Powered Opinion?</h3>
      <p className="text-gray-400 mb-6">Let Gemini Pro analyze your portfolio for potential improvements in diversification and growth.</p>
      <button
        onClick={onAnalyze}
        disabled={isLoading}
        className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 font-semibold text-white bg-gradient-to-r from-brand-primary to-blue-600 rounded-md shadow-lg hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
          </>
        ) : (
          'Analyze & Adjust Portfolio'
        )}
      </button>
    </div>
  );
};

export default GeminiControls;
