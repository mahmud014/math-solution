
import React, { useState } from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { dbService } from '../services/dbService';

const Home: React.FC = () => {
  const { language, t } = useLanguage();
  const [isCopied, setIsCopied] = useState<string | null>(null);
  const [showAllFormulas, setShowAllFormulas] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const [challengeStatus, setChallengeStatus] = useState<'idle' | 'correct' | 'wrong' | 'completed'>(() => {
    const saved = localStorage.getItem('daily_challenge_completed');
    return saved === new Date().toLocaleDateString() ? 'completed' : 'idle';
  });

  const notices = dbService.getNotices();
  const allFormulas = dbService.getFormulas();
  
  // Filter logic
  const filteredFormulas = allFormulas.filter(f => 
    selectedCategory === 'All' || f.category === selectedCategory
  );

  const formulasToShow = showAllFormulas ? filteredFormulas.slice(0, 20) : filteredFormulas.slice(0, 3);

  const copyFormula = (math: string) => {
    navigator.clipboard.writeText(math);
    setIsCopied(math);
    setTimeout(() => setIsCopied(null), 2000);
  };

  const handleChallengeAnswer = (ans: string) => {
    if (challengeStatus === 'completed') return;
    if (ans === '8x') {
      setChallengeStatus('correct');
      localStorage.setItem('daily_challenge_completed', new Date().toLocaleDateString());
      setTimeout(() => setChallengeStatus('completed'), 3000);
    } else {
      setChallengeStatus('wrong');
      setTimeout(() => setChallengeStatus('idle'), 2000);
    }
  };

  const leaderboard = [
    { name: 'Sabbir Ahmed', points: 4500, avatar: '👤' },
    { name: 'Nusrat Jahan', points: 3800, avatar: '👤' },
    { name: 'Apurba Roy', points: 3200, avatar: '👤' },
  ];

  const categories = ['All', 'Algebra', 'Calculus', 'Geometry', 'Trigonometry'];

  const classes = [
    { id: 'junior', bn: '৬ষ্ঠ - ৮ম শ্রেণী', icon: '📐' },
    { id: 'secondary', bn: 'নবম - দশম শ্রেণী', icon: '📏' },
    { id: 'college', bn: 'একাদশ - দ্বাদশ শ্রেণী', icon: '🧪' },
    { id: 'admission', bn: 'বিশ্ববিদ্যালয় ভর্তি', icon: '🎓' },
  ];

  return (
    <div className="bg-slate-50">
      <Hero />

      {/* Main Grid: Notices, Daily Challenge, Leaderboard */}
      <section className="py-24 max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-8 items-start">
        {/* Recent Notices */}
        <div className="lg:col-span-3 bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
          <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center">
            <span className="w-1.5 h-6 bg-blue-600 rounded-full mr-3"></span>
            {t('home.notice.title')}
          </h3>
          <div className="space-y-6">
            {notices.map(n => (
              <div key={n.id} className="flex space-x-4 group cursor-pointer">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-200 group-hover:border-blue-500 transition-all shrink-0">
                  <span className="text-[9px] font-black text-blue-600 uppercase">{n.date.split(' ')[1]}</span>
                  <span className="text-xs font-black text-slate-900">{n.date.split(' ')[0]}</span>
                </div>
                <p className="text-slate-700 font-bold text-xs group-hover:text-blue-600 leading-snug">
                  {language === 'bn' ? n.bn : n.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Challenge Card */}
        <div className="lg:col-span-6 bg-indigo-950 p-12 rounded-[3rem] text-white relative overflow-hidden shadow-2xl shadow-indigo-900/40 min-h-[450px] flex flex-col items-center justify-center text-center">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
           
           <div className="relative z-10 w-full">
              <span className="px-5 py-2 bg-amber-500 text-indigo-950 text-[10px] font-black rounded-full uppercase tracking-widest mb-10 inline-block shadow-lg">Daily Challenge</span>
              
              {challengeStatus === 'completed' ? (
                <div className="animate-fade-in py-10">
                  <div className="text-7xl mb-8 animate-bounce">🏆</div>
                  <h3 className="text-3xl font-black mb-4">You're All Set!</h3>
                  <p className="text-indigo-300 font-medium italic">Next challenge will be available tomorrow.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-4xl font-black mb-6 tracking-tight">Simplify: (x + 2)² - (x - 2)²</h3>
                  <p className="text-indigo-200 font-medium mb-12 italic">সবচেয়ে দ্রুত উত্তর দাও এবং ৫০ পয়েন্ট জেতো!</p>
                  
                  <div className="grid grid-cols-2 gap-5 max-w-md mx-auto">
                     {['4x', '8x', 'x² + 4', '16'].map(ans => (
                       <button 
                        key={ans} 
                        onClick={() => handleChallengeAnswer(ans)}
                        className="py-5 rounded-2xl font-black transition-all border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 text-lg"
                       >
                         {ans}
                       </button>
                     ))}
                  </div>
                </>
              )}
           </div>
        </div>

        {/* Top Solvers */}
        <div className="lg:col-span-3 bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
           <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center">
              <span className="w-1.5 h-6 bg-amber-500 rounded-full mr-3"></span>
              Top Solvers
           </h3>
           <div className="space-y-6">
              {leaderboard.map((u, idx) => (
                <div key={idx} className="flex items-center justify-between group">
                   <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-lg">{u.avatar}</div>
                      <div>
                         <p className="font-bold text-slate-900 text-xs">{u.name}</p>
                         <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{u.points} pts</p>
                      </div>
                   </div>
                   <div className={`text-xs font-black ${idx === 0 ? 'text-amber-500' : 'text-slate-300'}`}>#{idx + 1}</div>
                </div>
              ))}
           </div>
           <button className="w-full mt-12 py-3 border border-slate-100 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-slate-50 transition-all">View All Rankings</button>
        </div>
      </section>

      {/* Formula Wall */}
      <section className="py-24 bg-white border-y border-slate-100">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
               <div>
                  <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{t('home.formula.title')}</h3>
                  <p className="text-slate-500 font-medium italic mt-2">Essential shortcuts for your exams.</p>
               </div>
               <div className="flex flex-wrap gap-3">
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setShowAllFormulas(false);
                      }}
                      className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-50 border border-slate-200 text-slate-500 hover:bg-white'}`}
                    >
                      {cat}
                    </button>
                  ))}
               </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
               {formulasToShow.map(f => (
                 <div key={f.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all group animate-fade-in flex flex-col h-full min-h-[420px]">
                    <div className="flex-grow">
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mb-4 block">{f.category}</span>
                      <h4 className="text-slate-900 font-black text-lg mb-6">{f.title}</h4>
                      <div className="p-8 bg-slate-50 rounded-2xl text-xl font-black font-mono text-center mb-10 group-hover:text-blue-600 transition-colors flex items-center justify-center min-h-[120px]">
                         {f.math}
                      </div>
                    </div>
                    <button 
                      onClick={() => copyFormula(f.math)}
                      className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all mt-auto ${isCopied === f.math ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-blue-600'}`}
                    >
                      {isCopied === f.math ? 'Copied Successfully!' : 'Copy Formula'}
                    </button>
                 </div>
               ))}
            </div>
            
            {!showAllFormulas && filteredFormulas.length > 3 && (
              <div className="flex justify-center">
                 <button 
                   onClick={() => setShowAllFormulas(true)}
                   className="group flex items-center space-x-4 bg-slate-100 hover:bg-blue-600 hover:text-white px-10 py-5 rounded-[2rem] text-slate-600 font-black text-[10px] uppercase tracking-[0.3em] transition-all shadow-xl shadow-slate-200/50"
                 >
                   <span>View All {filteredFormulas.length} {selectedCategory} Formulas</span>
                   <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                 </button>
              </div>
            )}
         </div>
      </section>

      {/* Solution Tracks */}
      <section className="py-32">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-24">
               <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">{t('home.track.title')}</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {classes.map(c => (
                 <Link key={c.id} to={`/class/${c.id}`} className="p-10 bg-white rounded-[2.5rem] border border-slate-200 hover:border-blue-600 transition-all hover:shadow-2xl hover:shadow-blue-500/5 group text-center">
                    <div className="text-5xl mb-8 group-hover:scale-110 transition-transform">{c.icon}</div>
                    <h4 className="text-xl font-black text-slate-900">{c.bn}</h4>
                    <p className="text-slate-400 text-[10px] font-black mt-4 uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">Explore Tracks &rarr;</p>
                 </Link>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
