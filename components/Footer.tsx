
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"/></svg>
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">Math Solution <span className="text-blue-600">BD</span></span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed font-medium">
              {t('footer.desc')}
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-black text-[11px] uppercase tracking-widest mb-8">{t('footer.company')}</h4>
            <ul className="space-y-4 text-slate-500 font-bold text-sm">
              <li><Link to="/" className="hover:text-blue-500 transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Methodology</Link></li>
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Case Studies</Link></li>
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-black text-[11px] uppercase tracking-widest mb-8">{t('footer.resources')}</h4>
            <ul className="space-y-4 text-slate-500 font-bold text-sm">
              <li><Link to="/solution" className="hover:text-blue-500 transition-colors">AI Solver</Link></li>
              <li><Link to="/blog" className="hover:text-blue-500 transition-colors">Blog</Link></li>
              <li><Link to="/help" className="hover:text-blue-500 transition-colors">Help Center</Link></li>
              <li><Link to="/notice" className="hover:text-blue-500 transition-colors">Notices</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-slate-600 text-[10px] font-black uppercase tracking-[0.3em]">
          <p>{t('footer.rights')}</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-blue-500">Privacy Policy</a>
            <a href="#" className="hover:text-blue-500">Terms of Service</a>
            <a href="#" className="hover:text-blue-500">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
