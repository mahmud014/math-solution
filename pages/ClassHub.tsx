
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const ClassHub: React.FC = () => {
  const { classId } = useParams<{ classId: string }>();
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState('');

  const classData: Record<string, any> = {
    junior: {
      title: 'Junior Level (6-8)',
      bnTitle: '৬ষ্ঠ - ৮ম শ্রেণী',
      subjects: [{ name: 'General Math', bn: 'সাধারণ গণিত', chapters: ['Arithmetic', 'Geometry', 'Algebra', 'Information & Stats'] }]
    },
    secondary: {
      title: 'Secondary (9-10)',
      bnTitle: 'নবম - দশম শ্রেণী',
      subjects: [
        { name: 'General Math', bn: 'সাধারণ গণিত', chapters: ['Set & Function', 'Algebraic Expression', 'Trigonometry', 'Geometry'] },
        { name: 'Higher Math', bn: 'উচ্চতর গণিত', chapters: ['Equation', 'Infinite Series', 'Geometry', 'Probability'] },
      ]
    },
    ssc: {
      title: 'SSC Preparation',
      bnTitle: 'এসএসসি প্রস্তুতি',
      subjects: [
        { name: 'Board Questions', bn: 'বোর্ড প্রশ্ন ব্যাংক', chapters: ['Dhaka Board 2024', 'Comilla Board 2024'] },
        { name: 'Model Test', bn: 'মডেল টেস্ট', chapters: ['General Math Mock', 'Higher Math Mock'] },
      ]
    },
    college: {
      title: 'College (11-12)',
      bnTitle: 'একাদশ - দ্বাদশ শ্রেণী',
      subjects: [
        { name: 'Math 1st Paper', bn: 'উচ্চতর গণিত ১ম পত্র', chapters: ['Matrix & Determinants', 'Trigonometry', 'Differentiation', 'Integration'] },
        { name: 'Math 2nd Paper', bn: 'উচ্চতর গণিত ২য় পত্র', chapters: ['Complex Numbers', 'Polynomials', 'Statics', 'Dynamics'] },
      ]
    },
    admission: {
      title: 'University Admission',
      bnTitle: 'বিশ্ববিদ্যালয় ভর্তি',
      subjects: [
        { name: 'Engineering', bn: 'ইঞ্জিনিয়ারিং ভর্তি', chapters: ['BUET Special', 'RUET/KUET/CUET Bank'] },
      ]
    }
  };

  const currentClass = classData[classId || 'secondary'] || classData.secondary;

  return (
    <div className="min-h-screen bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 mb-16 relative overflow-hidden text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <Link to="/" className="text-blue-400 font-bold flex items-center mb-8 hover:gap-2 transition-all">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
              {language === 'bn' ? 'ব্যাক' : 'Back'}
            </Link>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-10">
              {language === 'bn' ? currentClass.bnTitle : currentClass.title}
            </h1>
            <div className="relative max-w-md">
               <input 
                 type="text" 
                 placeholder="Filter chapters..."
                 value={filter}
                 onChange={(e) => setFilter(e.target.value)}
                 className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white placeholder:text-white/30 outline-none focus:bg-white/20 transition-all"
               />
               <svg className="w-5 h-5 absolute right-6 top-1/2 -translate-y-1/2 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {currentClass.subjects.map((subject: any, idx: number) => {
            const filteredChapters = subject.chapters.filter((c: string) => c.toLowerCase().includes(filter.toLowerCase()));
            if (filteredChapters.length === 0 && filter) return null;
            
            return (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-[2.5rem] p-8 md:p-12">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg">{idx + 1}</div>
                  <h2 className="text-3xl font-black text-slate-900">{language === 'bn' ? subject.bn : subject.name}</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredChapters.map((chapter: string, cIdx: number) => (
                    <Link 
                      key={cIdx} 
                      to={`/topic/${classId}/${subject.name.replace(/\s+/g, '-').toLowerCase()}/${chapter.replace(/\s+/g, '-').toLowerCase()}`} 
                      className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-600 transition-all hover:shadow-xl flex flex-col justify-between"
                    >
                      <span className="text-slate-800 font-bold group-hover:text-blue-600 transition-colors mb-4">{chapter}</span>
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View &rarr;</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ClassHub;
