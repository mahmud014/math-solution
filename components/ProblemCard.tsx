
import React from 'react';

interface ProblemCardProps {
  title: string;
  description: string;
  index: number;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ title, description, index }) => {
  return (
    <div className="group relative bg-indigo-900/30 border border-indigo-800/50 p-8 rounded-3xl hover:bg-indigo-900/50 transition-all duration-300 hover:-translate-y-2">
      <div className="absolute -top-4 left-8 bg-amber-500 text-indigo-950 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
        0{index + 1}
      </div>
      <h3 className="text-2xl font-bold text-white mt-4 mb-4">{title}</h3>
      <p className="text-indigo-200/70 leading-relaxed">
        {description}
      </p>
      <div className="mt-6 flex items-center text-amber-400 font-semibold cursor-pointer group-hover:gap-2 transition-all">
        Learn More
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
};

export default ProblemCard;
