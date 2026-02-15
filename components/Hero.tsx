
import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative pt-40 pb-28 lg:pt-56 lg:pb-48 edu-gradient text-white overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative z-10">
        <div className="inline-flex items-center px-5 py-2 bg-blue-600/10 border border-blue-400/20 rounded-full text-blue-400 text-[11px] font-black uppercase tracking-widest mb-10">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse shadow-[0_0_10px_#3b82f6]"></span>
          {t('hero.badge')}
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter max-w-5xl leading-[1] mb-10">
          {t('hero.title.part1')} <span className="text-blue-500">{t('hero.title.highlight')}</span>
          <br />{t('hero.title.part2')}
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-3xl mb-14 font-medium leading-relaxed">
          {t('hero.desc')}
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <Link to="/solution" className="btn-primary px-12 py-5 rounded-2xl font-black text-lg shadow-2xl">
            {t('hero.cta.solve')}
          </Link>
          <Link to="/register" className="bg-white/5 hover:bg-white/10 border border-white/10 px-12 py-5 rounded-2xl font-black text-lg transition-all text-white/80">
            {t('hero.cta.join')}
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-12 w-full max-w-5xl border-t border-white/5 pt-16">
          <div className="text-center">
            <p className="text-4xl font-black text-white mb-1">১০০%</p>
            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">{t('hero.stat.accuracy')}</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black text-white mb-1">২৪/৭</p>
            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">{t('hero.stat.support')}</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black text-white mb-1">৫ লাখ+</p>
            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">{t('hero.stat.solutions')}</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-black text-white mb-1">২০+</p>
            <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">{t('hero.stat.teachers')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
