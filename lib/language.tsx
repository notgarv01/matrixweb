"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type SiteLanguage = "en" | "hi";

const STORAGE_KEY = "matrix-site-language-v1";

function isLanguage(val: string | null): val is SiteLanguage {
  return val === "en" || val === "hi";
}

let memoryLang: SiteLanguage = "en";
const listeners = new Set<() => void>();

function applyDomLang(lang: SiteLanguage) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-site-lang", lang);
  }
}

function setLanguageStore(next: SiteLanguage, persist = true) {
  // Hinglish temporarily commented out — lock active copy to English ("en")
  const activeLang: SiteLanguage = next === "hi" ? "en" : next;
  memoryLang = activeLang;
  applyDomLang(activeLang);
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, activeLang);
    } catch {
      // Ignore storage access errors
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): SiteLanguage {
  return memoryLang;
}

function getServerSnapshot(): SiteLanguage {
  return "en";
}

interface LanguageContextValue {
  lang: SiteLanguage;
  setLang: (next: SiteLanguage) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    /* Hinglish temporarily commented out — restore saved language check when re-enabling
    let initial: SiteLanguage = "en";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isLanguage(saved)) {
        initial = saved;
      }
    } catch {
      // Ignore storage access errors
    }
    */
    setLanguageStore("en", false);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isLanguage(e.newValue)) {
        setLanguageStore("en", false);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setLang = useCallback((next: SiteLanguage) => {
    void next;
    setLanguageStore("en", true);
  }, []);

  const toggleLang = useCallback(() => {
    /* Hinglish temporarily commented out:
    setLanguageStore(memoryLang === "en" ? "hi" : "en", true);
    */
    setLanguageStore("en", true);
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
