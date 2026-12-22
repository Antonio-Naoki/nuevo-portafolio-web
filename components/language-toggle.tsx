"use client"

import { useLanguage } from "./language-provider"

export default function LanguageToggle() {
  const { language, setLanguage, copy } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === "es" ? "en" : "es")}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
      aria-label={copy.language.switch}
      title={copy.language.switch}
    >
      {language === "es" ? "EN" : "ES"}
    </button>
  )
}
