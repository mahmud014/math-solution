
import React, { useState } from 'react';
import { dbService } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const Tutorials: React.FC = () => {
  const { language } = useLanguage();
  const tutorials = dbService.getTutorials();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 text-center">
          <div className="inline-flex items-center px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            Visual Learning
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
            Video <span className="text-indigo-600">Tutorials</span>
          </h1>
          <p className="mt-4 text-slate-500 font-medium italic">Master the platform with these quick step-by-step guides.</p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {tutorials.map(tut => (
            <div 
              key={tut.id} 
              className="group bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden hover:border-indigo-600 transition-all hover:shadow-2xl cursor-pointer"
              onClick={() => setActiveVideo(tut.id)}
            >
              <div className="h-52 bg-slate-900 relative flex items-center justify-center">
                 <div className="text-7xl group-hover:scale-110 transition-transform">{tut.thumbnail}</div>
                 <div className="absolute inset-0 bg-indigo-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-indigo-950 shadow-xl translate-y-4 group-hover:translate-y-0 transition-transform">
                       <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M4.5 3.5v13l11-6.5L4.5 3.5z"/></svg>
                    </div>
                 </div>
                 <div className="absolute bottom-4 right-4 bg-slate-950/80 text-white text-[9px] font-black px-2 py-1 rounded-md">
                    {tut.duration}
                 </div>
              </div>
              <div className="p-8">
                 <div className="flex items-center space-x-2 mb-3">
                    <span className="text-[8px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2 py-1 rounded-md">{tut.category}</span>
                    <span className="text-[8px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 px-2 py-1 rounded-md">{tut.level}</span>
                 </div>
                 <h3 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">
                    {language === 'bn' ? tut.bn : tut.title}
                 </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Modal (Simulated) */}
        {activeVideo && (
          <div className="fixed inset-0 z-[100] bg-indigo-950/95 backdrop-blur-md flex items-center justify-center p-4">
             <div className="max-w-4xl w-full bg-black rounded-[3rem] aspect-video relative flex items-center justify-center overflow-hidden shadow-2xl border border-white/10">
                <button 
                  onClick={() => setActiveVideo(null)}
                  className="absolute top-8 right-8 w-12 h-12 bg-white/10 hover:bg-white text-white hover:text-indigo-950 rounded-2xl flex items-center justify-center transition-all z-20"
                >
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
                <div className="text-center animate-pulse">
                   <div className="text-9xl mb-8">🎞️</div>
                   <p className="text-white font-black text-2xl uppercase tracking-[0.2em]">Playing Tutorial...</p>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tutorials;
