
import React, { useState } from 'react';
import { dbService } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const PlatformDocs: React.FC = () => {
  const { language } = useLanguage();
  const docs = dbService.getDocs();
  const [activeDoc, setActiveDoc] = useState(docs[0].id);

  const currentDoc = docs.find(d => d.id === activeDoc) || docs[0];

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Documentation Sidebar */}
          <aside className="lg:col-span-3">
             <div className="sticky top-32">
                <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8 px-6">Documentation</h2>
                <nav className="space-y-1">
                   {docs.map(doc => (
                     <button
                       key={doc.id}
                       onClick={() => setActiveDoc(doc.id)}
                       className={`w-full text-left px-6 py-4 rounded-2xl text-sm font-bold transition-all ${activeDoc === doc.id ? 'bg-indigo-950 text-white shadow-xl shadow-indigo-900/20' : 'text-slate-500 hover:bg-slate-50'}`}
                     >
                        <span className="block text-[8px] uppercase tracking-widest opacity-40 mb-1">{doc.section}</span>
                        {language === 'bn' ? doc.bn : doc.title}
                     </button>
                   ))}
                </nav>
             </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9 bg-slate-50 rounded-[3.5rem] p-10 md:p-20 border border-slate-100 shadow-sm min-h-[600px]">
             <header className="mb-12">
                <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-4">
                   <span>Docs</span>
                   <span className="text-slate-300">/</span>
                   <span className="text-slate-400">{currentDoc.section}</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  {language === 'bn' ? currentDoc.bn : currentDoc.title}
                </h1>
             </header>

             <article className="prose prose-slate lg:prose-xl max-w-none text-slate-700 font-medium leading-relaxed mb-16 whitespace-pre-line border-t border-slate-100 pt-12">
                {language === 'bn' ? currentDoc.bnContent : currentDoc.content}
             </article>

             {/* Pro Tip Card */}
             <div className="bg-amber-50 border border-amber-100 p-8 rounded-3xl flex items-start space-x-6">
                <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-indigo-950 text-2xl shrink-0 shadow-lg">💡</div>
                <div>
                   <h4 className="font-black text-indigo-950 mb-1">Expert Tip</h4>
                   <p className="text-amber-900/70 text-sm font-medium">Use the AI Solver in a well-lit environment for 20% faster processing and higher accuracy rates.</p>
                </div>
             </div>

             <div className="mt-20 pt-12 border-t border-slate-100 flex items-center justify-between">
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">
                  &larr; Previous Section
                </button>
                <button className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-800 transition-colors">
                  Next Section &rarr;
                </button>
             </div>
          </main>

        </div>
      </div>
    </div>
  );
};

export default PlatformDocs;
