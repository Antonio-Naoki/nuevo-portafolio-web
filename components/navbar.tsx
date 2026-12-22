"use client"

import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import ThemeToggle from "./theme-toggle"
import LanguageToggle from "./language-toggle"
import { useLanguage } from "./language-provider"

const navigation = [
  { name: "about", href: "#about" },
  { name: "projects", href: "#projects" },
  { name: "skills", href: "#skills" },
  { name: "contact", href: "#contact" },
] as const

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { copy } = useLanguage()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80">
      <nav className="section-shell flex h-20 items-center justify-between" aria-label={copy.nav.mainAria}>
        <a href="#hero" className="flex items-center gap-3" aria-label={copy.nav.homeAria}>
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-sm dark:border-white/15 dark:bg-slate-800">
            <Image
              src="/images/antonio-avatar.webp"
              alt={copy.nav.avatarAlt}
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-slate-950 dark:text-white sm:block">
            Antonio Morales
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              {copy.nav[item.name]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400 sm:block"
          >
            {copy.nav.cta}
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200 md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-navigation" className="border-t border-slate-200/70 bg-white px-5 py-4 dark:border-white/10 dark:bg-slate-950 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-slate-100 py-4 text-base font-medium text-slate-700 last:border-0 dark:border-white/5 dark:text-slate-300"
              >
                {copy.nav[item.name]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
