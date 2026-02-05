"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import arTranslations from '@/data/ar.json';
import enTranslations from '@/data/en.json';

type Language = 'ar' | 'en';
type Translations = typeof arTranslations;

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  dir: 'rtl' | 'ltr';
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ar');
  
  const translations = lang === 'ar' ? arTranslations : enTranslations;
  const dir = translations.dir as 'rtl' | 'ltr';
  const isRTL = dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations, dir, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLang must be used within a LanguageProvider');
  }
  return context;
}
