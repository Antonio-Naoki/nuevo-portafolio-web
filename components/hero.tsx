"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Github, Globe2, Linkedin, Smartphone, Sparkles } from "lucide-react"
import { useLanguage } from "./language-provider"

const technologies = [
  {
    name: "Flutter",
    icon: "https://imgs.search.brave.com/W5bElpuVIDaYpQH7z4UvSnImcO-KQZa_wsBUOgX7mgM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91eHdp/bmcuY29tL3dwLWNv/bnRlbnQvdGhlbWVz/L3V4d2luZy9kb3du/bG9hZC9icmFuZHMt/YW5kLXNvY2lhbC1t/ZWRpYS9mbHV0dGVy/LWljb24ucG5n",
  },
  {
    name: "Python",
    icon: "https://imgs.search.brave.com/QlI3VhMNt8Zz9vPnBVV5FeBBvMC6Af5jOgRFEfz3_jw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/cy1kb3dubG9hZC5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MTYvMTAvUHl0aG9u/X2xvZ29faWNvbi03/MDB4Njk3LnBuZw",
  },
  {
    name: "Firebase",
    icon: "https://imgs.search.brave.com/h8NLxguPIroQtmJ80y4WibxR8nfrsYIG_ZIJyG0676A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpEb2VKMFZM/dEowVFg5eVpkd19G/RmZnLnBuZw",
  },
  { name: "Google Cloud", icon: "/images/google-cloud.svg" },
  { name: "Android", icon: "/images/android.svg" },
  {
    name: "Git",
    icon: "https://imgs.search.brave.com/hHpm-bAKw7C2sZzlUCJrr6GUrl-fnWUWZjKMaJXV_o4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL2ltYWdlcy81/ODQ3Zjk4MWNlZjEw/MTRjMGI1ZTQ4YmUu/cG5n",
  },
  {
    name: "PostgreSQL",
    icon: "https://imgs.search.brave.com/qfSJQ0lZCWEWv9sY7i9iOYfFQ6Sf0N3XQjqJ2kB23Bk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy8y/LzI5L1Bvc3RncmVz/cWxfZWxlcGhhbnQu/c3Zn",
  },
  {
    name: "Docker",
    icon: "https://imgs.search.brave.com/G8i_afQAUJrPfFD6fKm5AQSmWNRN76ZRTPkR_V8uujo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG40/Lmljb25maW5kZXIu/Y29tL2RhdGEvaWNv/bnMvbG9nb3MtYW5k/LWJyYW5kcy81MTIv/OTdfRG9ja2VyX2xv/Z29fbG9nb3MtNTEy/LnBuZw",
  },
  { name: "JavaScript", icon: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
  { name: "React", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "Gemini", icon: "/images/gemini.svg" },
  { name: "Supabase", icon: "/images/supabase.svg" },
  { name: "Claude", icon: "/images/claude.svg" },
  { name: "Linux", icon: "/images/linux.svg" },
  { name: "SEO", icon: "/images/seo.svg" },
  { name: "UI/UX", icon: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" },
]

const serviceIcons = [Smartphone, Globe2, Sparkles]

export default function Hero() {
  const { copy } = useLanguage()
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32 sm:pt-36">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />

      <div className="section-shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <h1 className="text-balance text-5xl font-semibold tracking-[-0.055em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
              Antonio Morales.
              <span className="mt-2 block text-indigo-600 dark:text-indigo-400">{copy.hero.role}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">
              {copy.hero.intro}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                data-cursor="view"
                data-cursor-label={copy.hero.viewLabel}
                className="group inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500"
              >
                {copy.hero.viewProjects}
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-slate-300 bg-white/70 px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {copy.hero.talk}
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5 text-sm text-slate-500 dark:text-slate-400">
              <a
                href="https://github.com/Antonio-Naoki"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Github size={18} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/antonio-morales-23b781266"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-slate-950 dark:hover:text-white"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end"
          >
            <div className="surface-card p-6 shadow-xl shadow-slate-950/5 sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-950 dark:text-white">{copy.hero.servicesTitle}</p>
              </div>
              <div className="space-y-7">
                {copy.hero.services.map((service, index) => {
                  const Icon = serviceIcons[index]
                  return (
                    <div key={service.title} className="flex gap-4 border-b border-slate-100 pb-7 last:border-0 last:pb-0 dark:border-white/5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                        <Icon size={21} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h2 className="font-semibold text-slate-900 dark:text-slate-100">{service.title}</h2>
                        <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{service.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="mt-28 border-t border-slate-200/80 pt-8 dark:border-white/10 lg:mt-24"
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{copy.hero.technologies}</p>
          <div className="flex flex-wrap gap-2.5">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-2 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              >
                <Image src={tech.icon} alt="" width={20} height={20} className="h-5 w-5 object-contain" unoptimized />
                {tech.name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
