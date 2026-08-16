import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import { AppStrings } from '../constants/language';

type LanguageContextType = {
  language: 'en' | 'as';
  setLanguage: (lang: 'en' | 'as') => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<'en' | 'as'>(() => {
    const saved = localStorage.getItem('app_language');
    return (saved === 'en' || saved === 'as') ? saved : 'en';
  });

  const setLanguage = (lang: 'en' | 'as') => {
    localStorage.setItem('app_language', lang);
    setLanguageState(lang);
  };

  const t = useCallback(
    (key: string) => {
      return AppStrings.get(key, language);
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
