
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';
import { useLanguage } from '../context/LanguageContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const user = authService.getCurrentUser();
  const { language, toggleLanguage, t } = useLanguage();
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';
  const isDark = !isScrolled && isHome;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"/></svg>
            </div>
            <span className={`text-xl md:text-2xl font-black tracking-tight hidden sm:block ${!isDark ? 'text-slate-900' : 'text-white'}`}>
              Math Solution <span className="text-blue-600">BD</span>
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-grow max-w-xl hidden md:block">
            <div className={`relative flex items-center group transition-all duration-300 rounded-2xl px-4 py-2 border border-transparent 
              ${!isDark 
                ? 'bg-slate-100 focus-within:bg-white focus-within:border-blue-500/50' 
                : 'bg-white/10 focus-within:bg-white focus-within:border-blue-500/50'} 
              focus-within:ring-4 focus-within:ring-blue-500/10`}>
              
              <svg className={`w-4 h-4 mr-3 transition-colors ${!isDark ? 'text-slate-400' : 'text-white/40 group-focus-within:text-slate-400'}`} 
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'bn' ? 'অংক বা টপিক খুঁজুন...' : 'Search math problems...'}
                className={`w-full bg-transparent outline-none text-sm font-bold transition-colors
                  ${!isDark 
                    ? 'text-slate-700 placeholder:text-slate-400' 
                    : 'text-white focus:text-slate-700 placeholder:text-white/40 focus:placeholder:text-slate-400'}`}
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-6">
              <Link to="/solution" className={`text-xs font-black uppercase tracking-widest transition-colors ${!isDark ? 'text-slate-600 hover:text-blue-600' : 'text-white/80 hover:text-white'}`}>{t('nav.solver')}</Link>
              <Link to="/history" className={`text-xs font-black uppercase tracking-widest transition-colors ${!isDark ? 'text-slate-600 hover:text-blue-600' : 'text-white/80 hover:text-white'}`}>{language === 'bn' ? 'ইতিহাস' : 'HISTORY'}</Link>
              <Link to="/blog" className={`text-xs font-black uppercase tracking-widest transition-colors ${!isDark ? 'text-slate-600 hover:text-blue-600' : 'text-white/80 hover:text-white'}`}>{t('nav.blog')}</Link>
              <Link to="/notice" className={`text-xs font-black uppercase tracking-widest transition-colors ${!isDark ? 'text-slate-600 hover:text-blue-600' : 'text-white/80 hover:text-white'}`}>{t('nav.notice')}</Link>
            </div>
            
            <button 
              onClick={toggleLanguage}
              className={`px-3 py-1.5 rounded-full border-2 font-black text-[10px] transition-all ${!isDark ? 'border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600' : 'border-white/20 text-white hover:border-blue-500'}`}
            >
              {language === 'bn' ? 'বাংলা | EN' : 'EN | বাংলা'}
            </button>

            {user ? (
              <Link to="/dashboard" className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xs shadow-lg hover:bg-blue-700 transition-colors">
                {user.name.charAt(0)}
              </Link>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className={`text-xs font-black uppercase tracking-widest hidden sm:block ${!isDark ? 'text-slate-900' : 'text-white'}`}>{t('nav.login')}</Link>
                <Link to="/register" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
