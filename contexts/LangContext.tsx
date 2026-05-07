'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { COPY, Lang } from '@/lib/i18n';

type CopyValue = string | readonly string[];

type LangContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  tArr: (key: string) => string[];
};

const LangContext = createContext<LangContextType>({} as LangContextType);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es');

  useEffect(() => {
    const saved = localStorage.getItem('2gt-lang') as Lang;
    if (saved === 'en' || saved === 'es') setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('2gt-lang', l);
  };

  const t = (key: string): string => {
    const copy = COPY[lang] as Record<string, CopyValue>;
    const val = copy[key];
    if (Array.isArray(val)) return (val as string[]).join(', ');
    return (val as string) ?? key;
  };

  const tArr = (key: string): string[] => {
    const copy = COPY[lang] as Record<string, CopyValue>;
    const val = copy[key];
    if (Array.isArray(val)) return val as string[];
    return [val as string ?? key];
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t, tArr }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
