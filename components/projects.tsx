"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { useLanguage } from "./language-provider"
import type { ProjectTranslationKey } from "@/lib/translations"

const projects = [
  {
    id: 8,
    title: "Ubiko Mobile",
    description:
      "Proyecto en el que trabajo actualmente: aplicación inmobiliaria para descubrir y gestionar propiedades en Venezuela, con mapas interactivos, tours virtuales 360°, favoritos y notificaciones en tiempo real.",
    image: "/images/ubiko.svg",
    technologies: ["Flutter", "Dart", "Firebase", "Google Maps", "BLoC"],
    github: "https://github.com/Ubiko-C-A/Ubiko-Mobile/tree/develop",
    live: "https://play.google.com/store/apps/details?id=ve.com.ubiko.app",
    type: "Aplicación móvil (Flutter)",
    featured: true,
  },
  {
    id: 1,
    title: "DigiMedApp",
    description:
      "Sistema de gestión de consultas médicas con integración de inteligencia artificial para apoyar el diagnóstico predictivo.",
    image: "/images/digimedapp.svg",
    technologies: ["Flutter", "Firebase", "GraphQL", "IA"],
    github: "https://github.com/Antonio-Naoki/digimedapp",
    live: "https://play.google.com/store/apps/details?id=app.priver.digimed",
    type: "Aplicación móvil (Flutter)",
    featured: false,
  },
  {
    id: 11,
    title: "Quo",
    description:
      "Aplicación financiera para pagar compras y servicios en cuotas sin intereses, con plazos flexibles y una cuota inicial mínima.",
    image: "/images/quo.png",
    technologies: ["Flutter"],
    live: "https://play.google.com/store/apps/details?id=com.menoroigual.app",
    type: "Aplicación móvil (Flutter)",
    featured: false,
  },
  {
    id: 9,
    title: "Analizador de Inteligencia IP",
    description:
      "Herramienta OSINT para analizar direcciones IP con inteligencia de amenazas, DNS, WHOIS, geolocalización y exportación de reportes.",
    image: "/images/analizador-ip.svg",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Tailwind CSS"],
    github: "https://github.com/Antonio-Naoki/Analizador-de-inteligencia-IP",
    live: "https://analizador-de-inteligencia-ip.vercel.app/",
    type: "Aplicación web (OSINT)",
    featured: false,
  },
  {
    id: 10,
    title: "Convertidor de PDF a ENT",
    description:
      "Script que extrae datos de facturas PDF y genera archivos .ent compatibles con lectores fiscales, automatizando el proceso de conversión.",
    image: "/images/convertidor-pdf-ent.svg",
    technologies: ["Python", "PyPDF2", "Automatización"],
    github: "https://github.com/Antonio-Naoki/convertidor-de-.pdf-a-.ent",
    live: "#",
    type: "Automatización (Python)",
    featured: false,
  },
  {
    id: 2,
    title: "ClickOnInformationDanger",
    description:
      "Demostración educativa sobre huella digital que muestra en tiempo real la información que los sitios web pueden recopilar de un dispositivo.",
    image: "/images/clickon-information-danger.svg",
    technologies: ["HTML5", "CSS3", "JavaScript", "Geolocalización"],
    github: "https://github.com/Antonio-Naoki/ClickOnInformationDanger",
    live: "https://clickoninformationdanger.netlify.app",
    type: "Proyecto educativo (Web)",
    featured: false,
  },
  {
    id: 3,
    title: "Nuevo Portafolio Web",
    description:
      "Portafolio personal con diseño responsive, modo oscuro y animaciones discretas para presentar experiencia, proyectos y servicios.",
    image: "/images/nuevo-portafolio-web.svg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Antonio-Naoki/nuevo-portafolio-web",
    live: "https://antonio-morales.vercel.app/",
    type: "Aplicación web (Next.js)",
    featured: false,
  },
  {
    id: 4,
    title: "Priver Movie App",
    description: "Catálogo de películas con datos consumidos de una API externa.",
    image:
      "https://s3-figma-hubfile-images-production.figma.com/hub/file/carousel/img/000d6547b05342ab3f85af7810d0c11cb3b3cc72",
    technologies: ["Flutter", "REST API"],
    github: "https://github.com/Antonio-Naoki/priver_movie_app",
    live: "#",
    type: "Aplicación móvil (Flutter)",
    featured: false,
  },
  {
    id: 5,
    title: "Cerdo App",
    description: "Calcula el peso de cerdos sin balanza usando algoritmos basados en medidas corporales.",
    image:
      "https://imgs.search.brave.com/ARGAfmPr8nh9B7792t2Cbd0r5GzZm58Z1uFthZ5zSUw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzMxLzM3/L2JiLzMxMzdiYjIx/NzRmMWU4ZjQ1ZDIz/ZWQwNWU1ODk2MWEw/LmpwZw",
    technologies: ["Flutter", "Firebase"],
    github: "https://github.com/Antonio-Naoki/cerdo_app",
    live: "#",
    type: "Aplicación móvil (Flutter)",
    featured: false,
  },
  {
    id: 6,
    title: "Dolar Estado VE",
    description: "Extrae y muestra tasas de cambio del dólar (BCV y paralelo) en tiempo real.",
    image:
      "https://imgs.search.brave.com/jgxufkBD-A3mGcqRzKNOb8G0VREazbQEtVEqhd169Q0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTUy/MjI0MDE4MS9waG90/by91cy0xLWRvbGxh/ci1iaWxsLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1BTXZQ/S1I0MmNHN1RWWS14/VTBpOTk1TFpxUmN0/UjZRTG1OcUM3VHdj/RERFPQ",
    technologies: ["Python", "BeautifulSoup", "Requests"],
    github: "https://github.com/Antonio-Naoki/dolar_estado_ve",
    live: "#",
    type: "Web scraping (Python)",
    featured: false,
  },
  {
    id: 7,
    title: "Filter Emails",
    description: "Limpia y formatea archivos Excel (.xlsx) para gestión de correos masivos.",
    image:
      "https://imgs.search.brave.com/L0uDTnOBUPxkY5Voip1y-SfZ_4LDBziiQN1vPQL4B98/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTYw/OTQ4NzMxL3Bob3Rv/L2tleWJvYXJkLW1l/c3NhZ2UtbWFpbC5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/REhubzNNX2NQSUd4/cjhRdHA4M0tSVmVB/VXIxRjFPSDRaa0xV/TFhqWGtWWT0",
    technologies: ["Flask", "Firebase", "Pandas"],
    github: "https://github.com/Antonio-Naoki/filter-emails",
    live: "#",
    type: "Aplicación web (Python)",
    featured: false,
  },
]

type Project = (typeof projects)[number]

const projectKeys: Record<number, ProjectTranslationKey> = {
  8: "ubiko",
  1: "digimed",
  11: "quo",
  9: "ipAnalyzer",
  10: "pdfConverter",
  2: "clickOn",
  3: "portfolio",
  4: "movieApp",
  5: "cerdoApp",
  6: "dolarEstado",
  7: "filterEmails",
}

export default function Projects() {
  const { copy } = useLanguage()
  const translatedProjects = projects.map((project) => ({
    ...project,
    ...copy.projects.items[projectKeys[project.id]],
  }))
  const featuredProject = translatedProjects.find((project) => project.featured)
  const otherProjects = translatedProjects.filter((project) => !project.featured)

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <p className="section-kicker">{copy.projects.kicker}</p>
            <h2 className="section-title">{copy.projects.title}</h2>
          </div>
          <a
            href="https://github.com/Antonio-Naoki"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            {copy.projects.explore} <ArrowUpRight size={17} />
          </a>
        </motion.div>

        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.035]"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-64 overflow-hidden sm:min-h-80 lg:min-h-[440px]">
                <Image
                  src={featuredProject.image}
                  alt={`${copy.projects.coverAlt} ${featuredProject.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">{copy.projects.current}</span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{featuredProject.type}</span>
                </div>
                <h3 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  {featuredProject.title}
                </h3>
                <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">{featuredProject.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ProjectLinks project={featuredProject} featured />
              </div>
            </div>
          </motion.article>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {otherProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectLinks({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { copy } = useLanguage()

  return (
    <div className={`mt-7 flex flex-wrap gap-3 ${featured ? "" : "mt-auto pt-1"}`}>
      {project.live !== "#" && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="view"
          data-cursor-label={copy.projects.openLabel}
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400"
        >
          <ExternalLink size={16} /> {copy.projects.demo}
        </a>
      )}
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { copy } = useLanguage()

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
      viewport={{ once: true }}
      className="surface-card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-slate-950/5 dark:hover:border-indigo-400/30"
    >
      <div
        className={`relative aspect-[16/9] overflow-hidden ${
          project.id === 11
            ? "bg-gradient-to-br from-lime-100 via-white to-cyan-100 dark:from-lime-950 dark:via-slate-900 dark:to-cyan-950"
            : "bg-slate-100 dark:bg-slate-900"
        }`}
      >
        {project.id === 11 ? (
          <div className="absolute inset-0 p-10 sm:p-12">
            <div className="relative mx-auto aspect-square h-full overflow-hidden rounded-[2rem]">
              <Image
                src={project.image}
                alt={`${copy.projects.coverAlt} ${project.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        ) : (
          <Image
            src={project.image}
            alt={`${copy.projects.coverAlt} ${project.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="mb-3 text-xs font-medium text-indigo-600 dark:text-indigo-400">{project.type}</p>
        <h3 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{project.description}</p>
        <div className="my-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-400">
              {tech}
            </span>
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>
    </motion.article>
  )
}
