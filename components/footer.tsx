"use client"

import { Github, Instagram, Linkedin } from "lucide-react"
import { useLanguage } from "./language-provider"

const navigation = [
  { name: "about", href: "#about" },
  { name: "projects", href: "#projects" },
  { name: "skills", href: "#skills" },
  { name: "contact", href: "#contact" },
] as const

const socialLinks = [
  { name: "GitHub", href: "https://github.com/Antonio-Naoki", icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/antonio-morales-23b781266", icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/antoniomorales2129?igsh=YzljYTk1ODg3Zg==", icon: Instagram },
]

export default function Footer() {
  const { copy } = useLanguage()

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-900/30">
      <div className="section-shell py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <a href="#hero" className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
              Antonio Morales<span className="text-indigo-600 dark:text-indigo-400">.</span>
            </a>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400">
              {copy.footer.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label={copy.footer.navigationAria}>
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-500 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
              >
                {copy.nav[item.name]}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <social.icon size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-500">
          © {new Date().getFullYear()} Antonio Morales. {copy.footer.rights}
        </div>
      </div>
    </footer>
  )
}
