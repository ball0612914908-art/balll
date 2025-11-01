
import React from 'react';

interface AnalysisDisplayProps {
  analysis: string;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis }) => {
  // Simple paragraph formatting
  const paragraphs = analysis.split('\n').filter(p => p.trim() !== '');

  return (
    <div className="bg-base-200 p-6 rounded-lg shadow-xl animate-fade-in">
      <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-green-400">
        Gemini's Analysis
      </h3>
      <div className="space-y-4 text-gray-300">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
};

export default AnalysisDisplay;
