
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const BlogDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const blog = dbService.getBlogById(id || '');

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-900">Blog Post Not Found</h2>
          <button onClick={() => navigate('/blog')} className="mt-6 text-blue-600 font-black uppercase tracking-widest">Back to Blog</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-slate-400 mb-12">
          <Link to="/blog" className="hover:text-blue-600 transition-colors">Blog</Link>
          <span className="opacity-30">/</span>
          <span className="text-blue-600 uppercase">{blog.category}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-16">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-8 leading-[1.1]">
            {language === 'bn' ? blog.bn : blog.title}
          </h1>
          
          <div className="flex items-center justify-between p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black shadow-lg">
                {blog.author.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-black text-slate-900">{blog.author}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{blog.date}</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </button>
              <button className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </button>
            </div>
          </div>
        </header>

        {/* Big visual banner */}
        <div className="w-full h-96 bg-slate-100 rounded-[3rem] mb-16 flex items-center justify-center text-[10rem] shadow-sm">
          {blog.image}
        </div>

        {/* Content with whitespace-pre-line to respect line breaks from DB */}
        <article className="prose prose-slate lg:prose-xl max-w-none text-slate-700 font-medium leading-loose mb-24">
          <div className="whitespace-pre-line first-letter:text-7xl first-letter:font-black first-letter:text-blue-600 first-letter:mr-3 first-letter:float-left">
            {language === 'bn' ? blog.bnContent : blog.content}
          </div>
          
          <div className="my-16 p-10 bg-blue-50 border-l-8 border-blue-600 rounded-r-3xl italic font-bold text-slate-800 text-xl">
            {language === 'bn' 
              ? '"সাফল্য কেবল পরিশ্রম নয়, সঠিক টেকনিক ব্যবহারের উপরও নির্ভর করে।"' 
              : '"Success depends not only on hard work but also on using the right techniques."'}
          </div>
          
          <p className="font-bold text-slate-900">
            {language === 'bn' 
              ? 'পরবর্তী ধাপে কী করবেন?' 
              : 'What to do next?'}
          </p>
          <p>
            {language === 'bn' 
              ? 'আরও বিস্তারিত জানতে আমাদের নিয়মিত ক্লাসগুলোতে অংশগ্রহণ করুন এবং আমাদের এআই সলভার ব্যবহার করে আপনার সমস্যাগুলো ঝালিয়ে নিন। আমাদের সলভার আপনার আপলোড করা ছবি থেকে যেকোনো গাণিতিক সমস্যার সমাধান কয়েক সেকেন্ডেই দিতে সক্ষম।' 
              : 'To learn more, join our regular classes and sharpen your skills using our AI solver. Our solver can provide solutions to any mathematical problem from your uploaded images in seconds.'}
          </p>
        </article>

        {/* Post Footer */}
        <div className="border-t border-slate-100 pt-16 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-6">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Share this article:</span>
            <div className="flex space-x-4">
               <button className="text-slate-400 hover:text-blue-600 transition-colors font-black text-[10px] uppercase tracking-widest">Facebook</button>
               <button className="text-slate-400 hover:text-blue-600 transition-colors font-black text-[10px] uppercase tracking-widest">LinkedIn</button>
               <button className="text-slate-400 hover:text-blue-600 transition-colors font-black text-[10px] uppercase tracking-widest">WhatsApp</button>
            </div>
          </div>
          <Link to="/blog" className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-600/10">
            Back to Articles &rarr;
          </Link>
        </div>

      </div>
    </div>
  );
};

export default BlogDetails;
