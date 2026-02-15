
import React, { useEffect, useState } from 'react';
import { dbService } from '../services/dbService';
import { StrategicInsight } from '../types';
import { Link } from 'react-router-dom';

const History: React.FC = () => {
  const [insights, setInsights] = useState<StrategicInsight[]>([]);
  const [selected, setSelected] = useState<StrategicInsight | null>(null);

  useEffect(() => {
    setInsights(dbService.getAllInsights());
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      await dbService.deleteInsight(id);
      setInsights(dbService.getAllInsights());
      if (selected?.id === id) setSelected(null);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl lg:text-6xl font-black text-slate-900 tracking-tighter">Strategic <span className="text-blue-600">Archive</span></h1>
            <p className="text-slate-500 mt-2 font-medium">Access your history of analyzed math problems and solutions.</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-slate-600 text-[10px] font-black uppercase tracking-widest">Database Synced</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* List Column */}
          <div className="lg:col-span-4 space-y-4">
            {insights.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 italic font-bold">No saved records found.</p>
                <Link to="/solution" className="text-blue-600 text-xs font-black uppercase tracking-widest mt-4 inline-block hover:underline">Start Solving &rarr;</Link>
              </div>
            ) : (
              insights.map((insight) => (
                <button
                  key={insight.id}
                  onClick={() => setSelected(insight)}
                  className={`w-full text-left p-6 rounded-3xl border transition-all group ${
                    selected?.id === insight.id 
                    ? 'bg-blue-600 border-blue-600 shadow-xl shadow-blue-600/20 text-white' 
                    : 'bg-white border-slate-200 hover:border-blue-300 text-slate-900'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[9px] uppercase tracking-widest font-black ${selected?.id === insight.id ? 'text-blue-100' : 'text-slate-400'}`}>
                      {formatDate(insight.timestamp)}
                    </span>
                    <span className={`px-2 py-0.5 rounded-lg text-[8px] font-black uppercase ${
                      insight.riskLevel === 'Low' ? 'bg-emerald-500/10 text-emerald-500' :
                      insight.riskLevel === 'Medium' ? 'bg-amber-500/10 text-amber-500' : 
                      'bg-rose-500/10 text-rose-500'
                    }`}>
                      {insight.riskLevel}
                    </span>
                  </div>
                  <h3 className="font-black text-sm line-clamp-2 leading-snug">
                    {insight.problemDescription}
                  </h3>
                </button>
              ))
            )}
          </div>

          {/* Detail Column */}
          <div className="lg:col-span-8">
            {selected ? (
              <div className="bg-white border border-slate-200 rounded-[3rem] p-8 lg:p-16 shadow-xl sticky top-32 animate-fade-in">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Detailed Analysis</h2>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Record UUID: {selected.id.split('-')[0]}...</p>
                  </div>
                  <button 
                    onClick={() => handleDelete(selected.id)}
                    className="p-4 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-12">
                  <div>
                    <h4 className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4">Original Problem</h4>
                    <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 text-slate-800 font-bold italic text-lg">
                      "{selected.problemDescription}"
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-12">
                    <div>
                      <h4 className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4">AI Analysis</h4>
                      <p className="text-slate-600 font-medium leading-relaxed">
                        {selected.analysis}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-blue-600 font-black uppercase tracking-widest text-[10px] mb-4">Execution Steps</h4>
                      <ul className="space-y-4">
                        {selected.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <span className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-[10px] font-black text-white mr-4 flex-shrink-0">
                              {i+1}
                            </span>
                            <span className="text-slate-700 text-sm font-bold">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white border-4 border-dashed border-slate-200 rounded-[3rem] text-slate-300 p-8 text-center">
                <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mb-8">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black text-slate-400">Select a Record</h3>
                <p className="max-w-xs mt-4 text-sm font-medium opacity-60 italic">Choose a saved analysis from the sidebar to view the full resolution roadmap.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
