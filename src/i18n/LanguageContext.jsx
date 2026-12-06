import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  defaultLanguage,
  languageStorageKey,
  supportedLanguages,
  translations,
} from "./translations.js";

const LanguageContext = createContext(null);

function readStoredLanguage() {
  if (typeof window === "undefined") return defaultLanguage;

  try {
    const storedLanguage = window.localStorage.getItem(languageStorageKey);
    return supportedLanguages.includes(storedLanguage) ? storedLanguage : defaultLanguage;
  } catch {
    // Storage can be unavailable in private browsing or restricted environments.
    return defaultLanguage;
  }
}

function interpolate(message, values) {
  return message.replace(/\{(\w+)\}/g, (placeholder, key) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : placeholder,
  );
}

export function LanguageProvider({ children, initialLanguage }) {
  const [language, setLanguageState] = useState(
    () => (supportedLanguages.includes(initialLanguage) ? initialLanguage : readStoredLanguage()),
  );

  const setLanguage = useCallback((nextLanguage) => {
    if (!supportedLanguages.includes(nextLanguage)) return;

    setLanguageState(nextLanguage);
    try {
      window.localStorage.setItem(languageStorageKey, nextLanguage);
    } catch {
      // The active language still changes even if the preference cannot be persisted.
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = language;
  }, [language]);

  const t = useCallback(
    (key, values = {}) => {
      const message = translations[language][key] ?? translations[defaultLanguage][key] ?? key;
      return interpolate(message, values);
    },
    [language],
  );

  const value = useMemo(
    () => ({ language, setLanguage, t, supportedLanguages }),
    [language, setLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Returns the active locale, its setter, and `t(key, interpolationValues)`.
 * Wrap the application in LanguageProvider before calling this hook.
 */
export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used within a LanguageProvider.");
  }
  return context;
}

export { supportedLanguages };
