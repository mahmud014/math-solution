
import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'bn' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  bn: {
    'nav.solver': 'সলভার',
    'nav.classes': 'ক্লাসসমূহ',
    'nav.blog': 'ব্লগ',
    'nav.notice': 'নোটিশ',
    'nav.login': 'লগইন',
    'nav.signup': 'সাইন আপ',
    'nav.dashboard': 'ড্যাশবোর্ড',
    'hero.badge': 'বাংলাদেশের ১ নম্বর AI গণিত প্ল্যাটফর্ম',
    'hero.title.part1': 'গণিত শিখুন',
    'hero.title.highlight': 'সহজভাবে',
    'hero.title.part2': ', AI এর মাধ্যমে।',
    'hero.desc': 'বোর্ড প্রশ্ন, ভর্তি পরীক্ষা কিংবা নিয়মিত ক্লাসের অংক—যেকোনো সমস্যার সমাধান পান মুহূর্তেই। আমরা নিয়ে এসেছি বাংলাদেশের সবচেয়ে শক্তিশালী AI ম্যাথ সলভার।',
    'hero.cta.solve': 'AI দিয়ে সমাধান করুন',
    'hero.cta.join': 'প্ল্যাটফর্মে যোগ দিন',
    'hero.stat.accuracy': 'নির্ভুলতা',
    'hero.stat.support': 'সাপোর্ট',
    'hero.stat.solutions': 'সমাধান',
    'hero.stat.teachers': 'শিক্ষক',
    'home.notice.title': 'সাম্প্রতিক নোটিশ',
    'home.track.title': 'শ্রেণী অনুযায়ী সমাধান',
    'home.formula.title': 'জনপ্রিয় ফর্মুলা ওয়াল',
    'footer.desc': 'আধুনিক এআই প্রযুক্তির মাধ্যমে শিক্ষার্থীদের গণিত শিক্ষাকে সহজ ও আনন্দদায়ক করাই আমাদের লক্ষ্য।',
    'footer.company': 'কোম্পানি',
    'footer.resources': 'রিসোর্স',
    'footer.rights': '© ২০২৪ ম্যাথ সলুশন বিডি। সর্বস্বত্ব সংরক্ষিত।'
  },
  en: {
    'nav.solver': 'SOLVER',
    'nav.classes': 'CLASSES',
    'nav.blog': 'BLOG',
    'nav.notice': 'NOTICE',
    'nav.login': 'LOGIN',
    'nav.signup': 'SIGN UP',
    'nav.dashboard': 'DASHBOARD',
    'hero.badge': "BANGLADESH'S #1 AI MATH PLATFORM",
    'hero.title.part1': 'Learn Math ',
    'hero.title.highlight': 'Simply',
    'hero.title.part2': ', through AI.',
    'hero.desc': 'Board questions, admission tests, or regular class math—get solutions to any problem instantly. We bring you the most powerful AI math solver.',
    'hero.cta.solve': 'Solve with AI',
    'hero.cta.join': 'Join Platform',
    'hero.stat.accuracy': 'ACCURACY',
    'hero.stat.support': 'SUPPORT',
    'hero.stat.solutions': 'SOLUTIONS',
    'hero.stat.teachers': 'TEACHERS',
    'home.notice.title': 'Recent Notices',
    'home.track.title': 'Solutions by Class',
    'home.formula.title': 'Popular Formula Wall',
    'footer.desc': 'Our mission is to simplify and enhance math learning for students using cutting-edge AI technology.',
    'footer.company': 'Company',
    'footer.resources': 'Resources',
    'footer.rights': '© 2024 Math Solution BD. All rights reserved.'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('app_lang');
    return (saved as Language) || 'bn';
  });

  useEffect(() => {
    localStorage.setItem('app_lang', language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'bn' ? 'en' : 'bn'));
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
