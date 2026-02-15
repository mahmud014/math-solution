
import React from 'react';

const VennDiagram: React.FC = () => {
  return (
    <div className="relative w-full max-w-md mx-auto h-[400px] flex items-center justify-center">
      {/* Circle 1: Insight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-indigo-600/30 border-2 border-indigo-500/50 backdrop-blur-sm flex items-start justify-center pt-8 animate-pulse">
        <span className="text-amber-400 font-bold text-lg">Insight</span>
      </div>
      
      {/* Circle 2: Strategy */}
      <div className="absolute bottom-0 left-4 w-64 h-64 rounded-full bg-amber-500/20 border-2 border-amber-400/40 backdrop-blur-sm flex items-end justify-start pl-8 pb-8">
        <span className="text-indigo-100 font-bold text-lg">Strategy</span>
      </div>
      
      {/* Circle 3: Execution */}
      <div className="absolute bottom-0 right-4 w-64 h-64 rounded-full bg-indigo-900/60 border-2 border-indigo-700/50 backdrop-blur-sm flex items-end justify-end pr-8 pb-8">
        <span className="text-indigo-300 font-bold text-lg">Execution</span>
      </div>

      {/* Center Intersection */}
      <div className="z-10 bg-indigo-950 border border-amber-400/50 p-6 rounded-2xl shadow-2xl shadow-amber-500/20 text-center">
        <div className="text-2xl font-black text-amber-400">VALUE</div>
        <div className="text-[10px] uppercase tracking-widest text-indigo-300">Optimal Point</div>
      </div>
    </div>
  );
};

export default VennDiagram;
