"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Check, Download } from "lucide-react"

const principles = [
  "Productos útiles, accesibles y centrados en las personas.",
  "Código mantenible que pueda crecer con cada proyecto.",
  "Tecnología e IA aplicadas con un propósito concreto.",
]

export default function About() {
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
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-200 dark:bg-slate-800">
              <Image
                src="/imagen-about.jpeg"
                alt="Antonio Morales, desarrollador de software"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <p className="section-kicker">Sobre mí</p>
            <h2 className="section-title">Software pensado para las personas.</h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-slate-600 dark:text-slate-400">
              <p>
                Soy desarrollador de software y programador freelancer con más de cuatro años de experiencia creando aplicaciones móviles y soluciones web.
              </p>
              <p>
                Me interesa entender cada problema antes de escribir código. Así puedo construir experiencias claras, rápidas y visualmente cuidadas que aporten valor desde el primer día.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {principles.map((principle) => (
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
                <Download size={17} /> Descargar CV
              </a>
              <div className="flex h-12 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 dark:border-white/10 dark:bg-white/5">
                <span className="text-2xl font-semibold tracking-tight text-indigo-600 dark:text-indigo-400">4+</span>
                <span className="max-w-20 text-[11px] font-medium leading-4 text-slate-500 dark:text-slate-400">
                  años creando software
                </span>
              </div>
              <a
                href="#contact"
                className="text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
              >
                Hablemos de tu proyecto →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
