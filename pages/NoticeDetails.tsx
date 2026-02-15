
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const NoticeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const notice = dbService.getNoticeById(id || '');

  if (!notice) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-black text-slate-900 mb-6">Notice Not Found</h2>
          <button onClick={() => navigate('/notice')} className="text-indigo-600 font-black uppercase text-xs tracking-widest border-b-2 border-indigo-600 pb-1">Back to Board</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Navigation */}
        <Link to="/notice" className="inline-flex items-center text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors mb-12">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"/></svg>
          Back to Notice Board
        </Link>

        {/* Notice Content Card */}
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          {/* Status Banner */}
          <div className={`px-10 py-4 flex items-center justify-between ${notice.priority === 'High' ? 'bg-amber-500 text-indigo-950' : 'bg-indigo-950 text-white'}`}>
             <span className="text-[10px] font-black uppercase tracking-widest">{notice.type} Release</span>
             <span className="text-[10px] font-black uppercase tracking-widest">{notice.date}</span>
          </div>

          <div className="p-10 md:p-20">
            {/* Header */}
            <header className="mb-12">
              <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-6">
                {language === 'bn' ? notice.bn : notice.title}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-black">
                  M
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900">Official Administration</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">Verified Announcement</p>
                </div>
              </div>
            </header>

            {/* Document Body */}
            <div className="prose prose-slate lg:prose-xl max-w-none text-slate-700 font-medium leading-loose mb-16 whitespace-pre-line border-t border-slate-50 pt-12">
              {language === 'bn' ? notice.bnContent : notice.content}
            </div>

            {/* Official Footer */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="text-center md:text-left">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Signed By</p>
                  <p className="text-lg font-black text-indigo-950 italic tracking-tight">Academic Department</p>
               </div>
               <div className="flex space-x-3">
                  <button className="px-8 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:border-indigo-600 transition-all">Print</button>
                  <button className="px-8 py-3 bg-indigo-950 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-800 transition-all shadow-lg shadow-indigo-950/20">Share</button>
               </div>
            </div>
          </div>
        </div>

        {/* Support Alert */}
        <div className="mt-12 bg-amber-50 rounded-3xl p-8 border border-amber-100 flex items-start space-x-6">
           <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-indigo-950 text-2xl shrink-0">💬</div>
           <div>
              <h4 className="font-black text-indigo-950 mb-1">Need assistance?</h4>
              <p className="text-amber-900/70 text-sm font-medium">If you have any questions regarding this announcement, please contact our support team or ask the AI solver for academic guidance.</p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default NoticeDetails;
