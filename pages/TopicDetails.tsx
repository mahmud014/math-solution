
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { dbService } from '../services/dbService';

const TopicDetails: React.FC = () => {
  const { classId, subject, chapter } = useParams<{ classId: string, subject: string, chapter: string }>();
  const { language, t } = useLanguage();
  const comments = dbService.getComments();

  const topicKey = chapter?.toLowerCase() || '';
  const readableTitle = chapter?.replace(/-/g, ' ').toUpperCase();

  const getTopicData = () => {
    if (topicKey.includes('matrix')) {
      return {
        formulas: [{ title: 'Determinant', math: '|A| = ad - bc', desc: 'For 2x2 matrix' }],
        examples: [{ q: 'Find |A| for [[3, 5], [1, 2]]', a: '|A| = (3*2) - (5*1) = 1', complexity: 'Basic' }]
      };
    }
    return {
      formulas: [{ title: 'Identity', math: '(a + b)² = a² + 2ab + b²', desc: 'Core algebraic identity' }],
      examples: [{ q: 'Expand (x + 3)²', a: 'x² + 2(x)(3) + 3² = x² + 6x + 9', complexity: 'Basic' }]
    };
  };

  const data = getTopicData();

  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-10">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span className="opacity-30">/</span>
          <Link to={`/class/${classId}`} className="hover:text-blue-600 uppercase">{classId}</Link>
          <span className="opacity-30">/</span>
          <span className="text-blue-600">{readableTitle}</span>
        </div>

        {/* Enhanced Header */}
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-16 mb-16 relative overflow-hidden text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 grid lg:grid-cols-3 gap-12 items-center">
             <div className="lg:col-span-2">
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">{readableTitle}</h1>
                <p className="text-slate-400 text-lg max-w-2xl font-medium leading-relaxed">
                   {language === 'bn' ? 'এই লেসনে আমরা শিখবো চ্যাপ্টারের মূল কনসেপ্ট এবং বাস্তব উদাহরণ।' : 'In this lesson, we will learn the core concepts and real-world examples.'}
                </p>
             </div>
             <div className="flex flex-col gap-4">
                <button className="flex items-center justify-center space-x-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-black hover:bg-slate-50 transition-all shadow-xl">
                   <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/></svg>
                   <span>{t('topic.video')}</span>
                </button>
                <button className="flex items-center justify-center space-x-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                   <span>{t('topic.pdf')}</span>
                </button>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Lesson Content */}
          <div className="lg:col-span-2 space-y-16">
             {/* Summary Section */}
             <section>
                <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center">
                   <span className="w-1.5 h-8 bg-blue-600 rounded-full mr-4"></span>
                   {language === 'bn' ? 'লেসন সামারি' : 'Lesson Summary'}
                </h3>
                <div className="prose prose-slate max-w-none text-slate-600 font-medium leading-relaxed">
                   <p className="mb-4">
                      {language === 'bn' ? 'এই চ্যাপ্টারটি উচ্চতর গণিতের একটি মৌলিক অংশ। এটি বিভিন্ন বৈজ্ঞানিক ক্যালকুলেশনে ব্যবহৃত হয়।' : 'This chapter is a fundamental part of higher mathematics. It is used in various scientific calculations.'}
                   </p>
                </div>
             </section>

             {/* Examples */}
             <section>
                <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center">
                   <span className="w-1.5 h-8 bg-emerald-500 rounded-full mr-4"></span>
                   {t('topic.examples')}
                </h3>
                <div className="space-y-6">
                   {data.examples.map((ex, i) => (
                     <div key={i} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-12 shadow-sm hover:shadow-xl transition-all border-l-8 border-l-blue-600">
                        <h4 className="text-xl font-bold text-slate-900 mb-6">Q: {ex.q}</h4>
                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-slate-600 font-medium whitespace-pre-line leading-relaxed">
                           {ex.a}
                        </div>
                     </div>
                   ))}
                </div>
             </section>

             {/* Comments Section */}
             <section className="pt-12 border-t border-slate-100">
                <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center">
                   <span className="w-1.5 h-8 bg-amber-500 rounded-full mr-4"></span>
                   {t('topic.comments')}
                </h3>
                
                <div className="space-y-8 mb-12">
                   {comments.map(c => (
                     <div key={c.id} className="flex space-x-6">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-400 shrink-0">{c.user.charAt(0)}</div>
                        <div className="flex-grow">
                           <div className="flex justify-between items-center mb-2">
                              <h5 className="font-black text-slate-900">{c.user}</h5>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">{c.date}</span>
                           </div>
                           <p className="text-slate-600 font-medium italic">{c.text}</p>
                           <div className="flex mt-3 space-x-4">
                              <button className="text-[10px] font-black text-blue-600 uppercase hover:underline">Reply</button>
                              <button className="text-[10px] font-black text-slate-400 uppercase hover:underline">Like</button>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>

                <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                   <textarea 
                     placeholder={language === 'bn' ? 'আপনার প্রশ্ন বা মতামত এখানে লিখুন...' : 'Write your question or feedback...'}
                     className="w-full h-32 bg-white border border-slate-200 rounded-2xl p-6 outline-none focus:ring-4 focus:ring-blue-500/10 font-medium text-slate-700 mb-4 transition-all"
                   />
                   <div className="flex justify-end">
                      <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">Post Comment</button>
                   </div>
                </div>
             </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
             <div className="sticky top-32 space-y-8">
                <div className="bg-amber-50 p-10 rounded-[3rem] border border-amber-200 shadow-sm shadow-amber-500/5">
                   <h3 className="text-lg font-black text-amber-900 mb-8">Formula Bank</h3>
                   <div className="space-y-4">
                      {data.formulas.map((f, i) => (
                        <div key={i} className="p-6 bg-white rounded-2xl border border-amber-100 shadow-sm group cursor-pointer hover:border-amber-400 transition-all">
                           <p className="text-[10px] font-black text-amber-600 uppercase mb-2">{f.title}</p>
                           <p className="text-xl font-black text-slate-900 font-mono tracking-tight group-hover:text-blue-600 transition-colors">{f.math}</p>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white relative overflow-hidden group shadow-2xl">
                   <div className="absolute top-0 left-0 w-32 h-32 bg-blue-600/30 rounded-full blur-3xl"></div>
                   <h4 className="text-xl font-black mb-4 relative z-10">Save This Lesson?</h4>
                   <p className="text-slate-400 text-sm mb-8 relative z-10 font-medium">Bookmark this topic to access it offline from your dashboard later.</p>
                   <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-sm relative z-10 hover:bg-blue-50 transition-all">Add to Favorites</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetails;
