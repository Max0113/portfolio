"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

import { translate } from "./dictionaries";
import { getPortfolioContent } from "./data";

const STORAGE_KEY = "younes-portfolio:language:v1";
const SUPPORTED_LANGUAGES = ["en", "fr"];
const DEFAULT_LANGUAGE = "en";

const LanguageContext = createContext(null);
const listeners = new Set();
let currentLanguage = null;

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LANGUAGES.includes(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

function getLanguageSnapshot() {
  if (currentLanguage === null) {
    currentLanguage = readStoredLanguage();
  }

  return currentLanguage;
}

function getLanguageServerSnapshot() {
  return DEFAULT_LANGUAGE;
}

function subscribeLanguage(listener) {
  listeners.add(listener);

  const handleStorage = (event) => {
    if (event.key !== STORAGE_KEY) return;
    currentLanguage = readStoredLanguage();
    listeners.forEach((notify) => notify());
  };

  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function setLanguageValue(next) {
  if (!SUPPORTED_LANGUAGES.includes(next)) return;

  currentLanguage = next;
  listeners.forEach((notify) => notify());

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable in private browsing; the switch still works.
  }
}

export function LanguageProvider({ children }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translate(language, "meta.title");

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        translate(language, "meta.description"),
      );
    }
  }, [language]);

  const setLanguage = useCallback((next) => {
    setLanguageValue(next);
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (key, variables) => translate(language, key, variables),
      content: getPortfolioContent(language),
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);

  if (!value) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return value;
}

export function useContent() {
  return useLanguage().content;
}
