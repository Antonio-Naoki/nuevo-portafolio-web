"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Check, Download } from "lucide-react"
import { useLanguage } from "./language-provider"

export default function About() {
  const { copy } = useLanguage()

  return (
    <section id="about" className="bg-slate-50 py-24 dark:bg-slate-900/30 sm:py-28">
      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative mx-auto w-full max-w-md lg:mx-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-slate-200 via-slate-300 to-indigo-200 shadow-xl shadow-slate-950/5 dark:border-white/10 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950 dark:shadow-none">
              <div
                className="absolute left-1/2 top-[18%] h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-400/30 blur-3xl dark:bg-indigo-500/20"
                aria-hidden="true"
              />
              <Image
                src="/imagen-about.jpeg"
                alt={copy.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-center"
                unoptimized
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <p className="section-kicker">{copy.about.kicker}</p>
            <h2 className="section-title">{copy.about.title}</h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-slate-600 dark:text-slate-400">
              {copy.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              {copy.about.principles.map((principle) => (
                <div key={principle} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">{principle}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="/cv-antonio-morales.pdf"
                download
                className="inline-flex h-12 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400"
              >
                <Download size={17} /> {copy.about.downloadCv}
              </a>
              <div className="flex h-12 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 dark:border-white/10 dark:bg-white/5">
                <span className="text-2xl font-semibold tracking-tight text-indigo-600 dark:text-indigo-400">4+</span>
                <span className="max-w-20 text-[11px] font-medium leading-4 text-slate-500 dark:text-slate-400">
                  {copy.about.years}
                </span>
              </div>
              <a
                href="#contact"
                className="text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
              >
                {copy.about.projectLink}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
