"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { COPY, CopyBundle, LangCode } from "@/data/i18n";

interface LanguageContextValue {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: CopyBundle;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: COPY.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("openftl_lang") as LangCode | null;
    if (saved && COPY[saved] && saved !== "en") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (code: LangCode) => {
    setLangState(code);
    window.localStorage.setItem("openftl_lang", code);
    document.documentElement.lang = code;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
