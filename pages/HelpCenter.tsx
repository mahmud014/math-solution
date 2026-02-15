
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const HelpCenter: React.FC = () => {
  const { language } = useLanguage();
  const faqs = dbService.getFaqs();
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const filteredFaqs = faqs.filter(f => 
    f.question.toLowerCase().includes(search.toLowerCase()) || 
    f.bnQuestion.includes(search)
  );

  const categories = [
    { id: 'c1', title: 'Solver Support', bn: 'সলভার সহায়তা', icon: '🧩', count: 12 },
    { id: 'c2', title: 'Account Settings', bn: 'অ্যাকাউন্ট সেটিংস', icon: '⚙️', count: 8 },
    { id: 'c3', title: 'Billing & Plans', bn: 'বিলিং ও প্ল্যান', icon: '💳', count: 5 },
    { id: 'c4', title: 'Content Request', bn: 'কন্টেন্ট রিকোয়েস্ট', icon: '📝', count: 15 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      {/* Search Hero */}
      <section className="bg-indigo-950 py-24 px-4 mb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 leading-tight">
            How can we <span className="text-amber-400">help</span> you today?
          </h1>
          <div className="relative group max-w-2xl mx-auto">
             <input 
               type="text" 
               placeholder={language === 'bn' ? 'আপনার প্রশ্নটি এখানে লিখুন...' : 'Search for help articles...'}
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="w-full bg-white rounded-[2rem] px-8 py-6 text-slate-900 font-bold text-lg outline-none focus:ring-4 focus:ring-amber-500/20 transition-all shadow-2xl"
             />
             <div className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-indigo-950 font-black">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
             </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
           {categories.map(cat => (
             <div key={cat.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 hover:border-indigo-600 hover:shadow-2xl transition-all group cursor-pointer text-center">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <h3 className="font-black text-slate-900 group-hover:text-indigo-600 transition-colors mb-2">
                  {language === 'bn' ? cat.bn : cat.title}
                </h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cat.count} Articles</p>
             </div>
           ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
           {/* FAQ Section */}
           <div className="lg:col-span-8">
              <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center">
                <span className="w-1.5 h-8 bg-indigo-600 rounded-full mr-4"></span>
                {language === 'bn' ? 'সাধারণ জিজ্ঞাসাসমূহ' : 'Common Questions'}
              </h2>
              <div className="space-y-4">
                 {filteredFaqs.map(faq => (
                   <div key={faq.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden transition-all">
                      <button 
                        onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                        className="w-full text-left px-8 py-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
                      >
                         <span className="text-lg font-black text-slate-800">
                           {language === 'bn' ? faq.bnQuestion : faq.question}
                         </span>
                         <span className={`w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center transition-transform ${openFaq === faq.id ? 'rotate-180 bg-indigo-600 text-white' : 'text-slate-400'}`}>
                           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"/></svg>
                         </span>
                      </button>
                      {openFaq === faq.id && (
                        <div className="px-8 pb-8 text-slate-500 font-medium leading-relaxed italic animate-fade-in">
                          {language === 'bn' ? faq.bnAnswer : faq.answer}
                        </div>
                      )}
                   </div>
                 ))}
              </div>
           </div>

           {/* Quick Action Sidebar */}
           <div className="lg:col-span-4">
              <div className="sticky top-32 space-y-8">
                 <div className="bg-amber-500 p-10 rounded-[3rem] text-indigo-950 shadow-2xl shadow-amber-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 text-6xl opacity-10">💬</div>
                    <h3 className="text-2xl font-black mb-4 relative z-10">Still Stuck?</h3>
                    <p className="font-bold mb-8 relative z-10 opacity-70">Our support engineers are available 24/7 to solve your queries.</p>
                    <button className="w-full py-4 bg-indigo-950 text-white rounded-2xl font-black text-sm relative z-10 hover:bg-indigo-900 transition-all shadow-xl">
                      Chat with Support
                    </button>
                 </div>

                 <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-slate-900 mb-6">Quick Links</h3>
                    <div className="space-y-4">
                       <Link to="/solution" className="flex items-center text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors group">
                          <span className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-indigo-50 transition-colors">🚀</span>
                          Try AI Solver
                       </Link>
                       <Link to="/tutorials" className="flex items-center text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors group">
                          <span className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-indigo-50 transition-colors">🎥</span>
                          Watch Tutorials
                       </Link>
                       <Link to="/docs" className="flex items-center text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors group">
                          <span className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-indigo-50 transition-colors">📄</span>
                          Platform Docs
                       </Link>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
