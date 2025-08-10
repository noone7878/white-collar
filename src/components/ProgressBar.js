import React from 'react';

const ProgressBar = ({ completion }) => {
  // Get color based on completion percentage
  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 50) return 'bg-blue-500';
    if (percentage >= 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="w-full">
      <div className="w-full bg-slate-200 rounded-full h-3">
        <div 
          className={`h-3 rounded-full transition-all duration-500 ease-out ${getProgressColor(completion)}`}
          style={{ width: `${Math.min(completion, 100)}%` }}
        >
          {/* Optional: Add a subtle shine effect */}
          <div className="h-full w-full bg-gradient-to-r from-transparent via-white to-transparent opacity-20 rounded-full"></div>
        </div>
      </div>
      
      {/* Optional: Show percentage text below */}
      <div className="flex justify-between text-xs text-slate-500 mt-1">
        <span>0%</span>
        <span className="font-medium">{completion}% Complete</span>
        <span>100%</span>
      </div>
    </div>
  );
};

export default ProgressBar;
