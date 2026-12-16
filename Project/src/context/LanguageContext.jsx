import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('eguide_lang');
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('eguide_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
    if (lang === 'ta') {
      document.documentElement.classList.add('lang-ta');
      document.title =
        'மின்-வழிகாட்டி | அருள்மிகு அர்த்தநாரீஸ்வரர் திருக்கோயில், திருச்செங்கோடு';
    } else {
      document.documentElement.classList.remove('lang-ta');
      document.title =
        'E-GUIDE | Arulmigu Ardhanareeswarar Temple, Tiruchengode';
    }
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ta' : 'en'));
  };

  const t = (bilingualObj, fallback = '') => {
    if (!bilingualObj) return fallback;
    if (typeof bilingualObj === 'string') return bilingualObj;
    return bilingualObj[lang] ?? bilingualObj.en ?? fallback;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
