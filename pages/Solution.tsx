
import React, { useState, useEffect, useRef } from 'react';
import { solveMathProblem, MathAnalysisResult } from '../services/geminiService';
import { dbService } from '../services/dbService';
import { authService } from '../services/authService';
import { StrategicInsight, User } from '../types';
import { useLanguage } from '../context/LanguageContext';

const Solution: React.FC = () => {
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MathAnalysisResult | null>(null);
  const [error, setError] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { language, t } = useLanguage();

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  const handleSolve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !image) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const analysis = await solveMathProblem(input, image || undefined, language);
      setResult(analysis);
      if (user) {
        const insight: StrategicInsight = {
          ...analysis,
          id: crypto.randomUUID(),
          userId: user.id,
          userName: user.name,
          timestamp: Date.now(),
          problemDescription: input || 'Visual Neural Scan'
        };
        await dbService.saveInsight(insight);
      }
    } catch (err) {
      setError('Neural connection failed. Retry analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-40 pb-32 px-4 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            AI-Powered Smart Solver
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4 italic uppercase">
            AI <span className="text-blue-600">NEXUS</span> SOLVER
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Upload images or type equations for detailed step-by-step solutions.
          </p>
        </header>

        <div className="bg-white rounded-[3.5rem] p-10 md:p-16 border border-slate-200 shadow-xl">
          <form onSubmit={handleSolve} className="space-y-12">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`border-4 border-dashed rounded-[2.5rem] p-16 flex flex-col items-center justify-center transition-all cursor-pointer ${image ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'}`}
            >
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => setImage(reader.result as string);
                  reader.readAsDataURL(file);
                }
              }} />
              {image ? (
                <img src={image} className="max-h-72 rounded-3xl shadow-xl" />
              ) : (
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <p className="text-slate-900 font-black text-xl italic uppercase tracking-tighter">Engage Visual Scan</p>
                  <p className="text-slate-400 text-xs mt-3 font-bold uppercase tracking-widest">Supports JPG / PNG / WEBP</p>
                </div>
              )}
            </div>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Or initialize text-based query..."
              className="w-full h-44 bg-slate-50 border border-slate-200 rounded-[2rem] p-8 text-slate-900 outline-none focus:border-blue-600 focus:bg-white transition-all font-bold text-xl placeholder:text-slate-300 resize-none"
            />

            <button disabled={loading} className={`w-full py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] text-white transition-all ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-2xl shadow-blue-600/30'}`}>
              {loading ? 'Processing...' : 'Initialize Analysis'}
            </button>
          </form>

          {result && (
            <div className="mt-24 space-y-16 animate-fade-in border-t border-slate-100 pt-16">
              <div>
                <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-8">Solution Stream</h3>
                <div className="bg-slate-50 border border-slate-200 rounded-[2rem] p-10 text-slate-800 font-medium leading-relaxed italic text-xl">
                  {result.analysis}
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                   <h3 className="text-lg font-black text-slate-900 mb-8">Execution Steps</h3>
                   <div className="space-y-5">
                      {result.recommendations.map((step, i) => (
                        <div key={i} className="flex items-center space-x-5 p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                           <span className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-xl font-black text-xs">{i + 1}</span>
                           <span className="text-slate-700 font-bold">{step}</span>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="bg-slate-900 p-12 rounded-[3rem] text-white flex flex-col items-center justify-center text-center shadow-2xl">
                   <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-4">Neural Complexity</p>
                   <p className={`text-6xl font-black italic tracking-tighter ${result.riskLevel === 'High' ? 'text-rose-500' : 'text-blue-500'}`}>{result.riskLevel}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Solution;
