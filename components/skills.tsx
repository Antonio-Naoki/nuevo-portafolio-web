"use client"

import { motion } from "framer-motion"
import { Code2, Database, Smartphone } from "lucide-react"

const skills = [
  {
    category: "Desarrollo móvil",
    description: "Aplicaciones multiplataforma y experiencias nativas.",
    icon: Smartphone,
    items: ["Flutter", "Dart", "Android Studio"],
  },
  {
    category: "Web & Backend",
    description: "Interfaces modernas, APIs y lógica de negocio.",
    icon: Code2,
    items: ["Python", "Flask", "Django", "HTML", "CSS", "GraphQL", "REST API"],
  },
  {
    category: "Datos & DevOps",
    description: "Infraestructura, datos y herramientas de entrega.",
    icon: Database,
    items: ["Firebase", "PostgreSQL", "Git/GitHub", "Docker"],
  },
]

const iconMap: Record<string, string> = {
  Flutter: "devicon-flutter-plain",
  Dart: "devicon-dart-plain",
  "Android Studio": "devicon-android-plain",
  Python: "devicon-python-plain",
  Flask: "devicon-flask-original",
  Django: "devicon-django-plain",
  HTML: "devicon-html5-plain",
  CSS: "devicon-css3-plain",
  GraphQL: "devicon-graphql-plain",
  "REST API": "devicon-nodejs-plain",
  Firebase: "devicon-firebase-plain",
  PostgreSQL: "devicon-postgresql-plain",
  "Git/GitHub": "devicon-github-original",
  Docker: "devicon-docker-plain",
}

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 py-24 dark:bg-slate-900/30 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl"
        >
          <p className="section-kicker">Habilidades</p>
          <h2 className="section-title">Tecnologías para llevar una idea a producción.</h2>
          <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
            Herramientas que utilizo para diseñar, construir y mantener productos digitales.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => (
            <motion.article
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="surface-card p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
                <group.icon size={23} strokeWidth={1.8} />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{group.category}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{group.description}</p>
              <div className="mt-7 space-y-2">
                {group.items.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 dark:border-white/5 dark:bg-white/[0.025]"
                  >
                    <i className={`${iconMap[skill]} text-xl text-indigo-600 dark:text-indigo-400`} aria-hidden="true" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
