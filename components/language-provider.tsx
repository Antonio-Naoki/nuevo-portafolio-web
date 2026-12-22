"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { translations, type Language } from "@/lib/translations"

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  copy: (typeof translations)[Language]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const storageKey = "antonio-language-preference"

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es")

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(storageKey)
    const initialLanguage: Language = savedLanguage === "en" || savedLanguage === "es" ? savedLanguage : "es"
    setLanguageState(initialLanguage)
    document.documentElement.lang = initialLanguage
  }, [])

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage)
    document.documentElement.lang = nextLanguage
    window.localStorage.setItem(storageKey, nextLanguage)
  }, [])

  const value = useMemo(
    () => ({ language, setLanguage, copy: translations[language] }),
    [language, setLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage debe usarse dentro de LanguageProvider")
  return context
}
