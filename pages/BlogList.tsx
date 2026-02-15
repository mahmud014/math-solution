
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { dbService } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const BlogList: React.FC = () => {
  const { language, t } = useLanguage();
  const blogs = dbService.getBlogs();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Study Tips', 'Admission', 'Engineering', 'Academic'];

  const filteredBlogs = activeCategory === 'All' 
    ? blogs 
    : blogs.filter(b => b.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Blog Header */}
        <header className="mb-20 text-center">
          <div className="inline-block px-5 py-2 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            Knowledge Hub
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-6">
            Explore Our <span className="text-blue-600">Blog</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Stay updated with the latest math hacks, admission news, and academic success strategies.
          </p>
        </header>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'bg-white text-slate-400 border border-slate-200 hover:border-blue-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredBlogs.map(blog => (
            <Link 
              to={`/blog/${blog.id}`} 
              key={blog.id} 
              className="group bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden hover:border-blue-600 transition-all hover:shadow-2xl hover:shadow-blue-500/5 flex flex-col"
            >
              {/* Visual Placeholder */}
              <div className="h-56 bg-slate-100 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-500">
                {blog.image}
              </div>
              
              <div className="p-10 flex flex-col flex-grow">
                <div className="flex items-center space-x-3 mb-6">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[9px] font-black uppercase rounded-lg">
                    {blog.category}
                  </span>
                  <span className="text-slate-300 text-[10px] font-black uppercase">•</span>
                  <span className="text-slate-400 text-[9px] font-black uppercase">{blog.date}</span>
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-blue-600 transition-colors leading-tight">
                  {language === 'bn' ? blog.bn : blog.title}
                </h3>
                
                <p className="text-slate-500 font-medium line-clamp-3 mb-8 text-sm leading-relaxed">
                  {language === 'bn' ? blog.bnContent : blog.content}
                </p>
                
                <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-black text-slate-400">
                      {blog.author.charAt(0)}
                    </div>
                    <span className="text-xs font-black text-slate-700">{blog.author}</span>
                  </div>
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                    Read Post &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogList;
