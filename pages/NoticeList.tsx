
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const NoticeList: React.FC = () => {
  const { language, t } = useLanguage();
  const notices = dbService.getNotices();
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Academic', 'Event', 'Official'];

  const filteredNotices = activeTab === 'All' 
    ? notices 
    : notices.filter(n => n.type === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <header className="mb-16">
          <div className="inline-flex items-center px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 animate-pulse"></span>
            Official Bulletin
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-4">
            Notice <span className="text-indigo-600">Board</span>
          </h1>
          <p className="text-slate-500 font-medium text-lg italic">
            Stay updated with the latest academic news and platform announcements.
          </p>
        </header>

        {/* Filter Tabs */}
        <div className="flex items-center space-x-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-indigo-950 text-white shadow-xl shadow-indigo-900/20' : 'bg-white text-slate-400 border border-slate-200 hover:border-indigo-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Notice Items */}
        <div className="space-y-6">
          {filteredNotices.length === 0 ? (
            <div className="bg-white p-20 rounded-[3rem] text-center border border-dashed border-slate-200">
              <p className="text-slate-400 font-bold">No notices found in this category.</p>
            </div>
          ) : (
            filteredNotices.map(notice => (
              <Link 
                to={`/notice/${notice.id}`} 
                key={notice.id}
                className="group flex flex-col md:flex-row items-start md:items-center bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-200 hover:border-indigo-600 hover:shadow-2xl transition-all relative overflow-hidden"
              >
                {/* Priority Indicator */}
                {notice.priority === 'High' && (
                  <div className="absolute top-0 right-0 px-6 py-2 bg-amber-500 text-indigo-950 text-[9px] font-black uppercase rounded-bl-3xl">
                    Urgent
                  </div>
                )}

                {/* Date Block */}
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex flex-col items-center justify-center border border-slate-100 group-hover:bg-indigo-50 group-hover:border-indigo-200 transition-colors shrink-0 mb-6 md:mb-0 md:mr-10">
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-tighter">
                    {notice.date.split(' ')[1]}
                  </span>
                  <span className="text-2xl font-black text-slate-900 leading-none mt-1">
                    {notice.date.split(' ')[0]}
                  </span>
                </div>

                {/* Content Block */}
                <div className="flex-grow">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-3 py-1 text-[8px] font-black uppercase rounded-lg ${notice.type === 'Academic' ? 'bg-blue-50 text-blue-600' : notice.type === 'Event' ? 'bg-purple-50 text-purple-600' : 'bg-slate-100 text-slate-500'}`}>
                      {notice.type}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">{notice.date.split(' ')[2]}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight mb-2">
                    {language === 'bn' ? notice.bn : notice.title}
                  </h3>
                  <p className="text-slate-500 font-medium text-sm line-clamp-1 opacity-70">
                    {language === 'bn' ? notice.bnContent : notice.content}
                  </p>
                </div>

                <div className="mt-6 md:mt-0 ml-auto flex items-center">
                   <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest group-hover:mr-2 transition-all opacity-0 group-hover:opacity-100">
                     View Details
                   </span>
                   <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/>
                      </svg>
                   </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NoticeList;
