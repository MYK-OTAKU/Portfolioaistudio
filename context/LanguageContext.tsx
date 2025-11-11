import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type Language = 'fr' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [storedLanguage, setStoredLanguage] = useLocalStorage<Language>('language', 'fr');
  const [language, setLanguage] = useState<Language>(storedLanguage);
  const [translations, setTranslations] = useState<{ fr?: any; en?: any }>({});

  useEffect(() => {
    const fetchTranslations = async () => {
      try {
        const [frResponse, enResponse] = await Promise.all([
          fetch('/lang/fr.json'),
          fetch('/lang/en.json'),
        ]);
        const frData = await frResponse.json();
        const enData = await enResponse.json();
        setTranslations({ fr: frData, en: enData });
      } catch (error) {
        console.error('Could not load translation files:', error);
      }
    };
    fetchTranslations();
  }, []);

  useEffect(() => {
    setStoredLanguage(language);
  }, [language, setStoredLanguage]);

  const t = useCallback((key: string): string => {
    const langTranslations = translations[language];
    if (!langTranslations) {
      return key;
    }

    const keys = key.split('.');
    let result: any = langTranslations;
    for (const k of keys) {
      result = result?.[k];
      if (result === undefined) {
        return key;
      }
    }
    return result || key;
  }, [language, translations]);


  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
