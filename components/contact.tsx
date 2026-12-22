"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import {
  AlertCircle,
  CheckCircle,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  XCircle,
} from "lucide-react"
import emailjs from "@emailjs/browser"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "./language-provider"

type EmailJSConfig = {
  publicKey: string
  serviceId: string
  templateId: string
}

const socialLinks = [
  { name: "GitHub", url: "https://github.com/Antonio-Naoki", icon: Github },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/antonio-morales-23b781266", icon: Linkedin },
  { name: "Instagram", url: "https://www.instagram.com/antoniomorales2129?igsh=YzljYTk1ODg3Zg==", icon: Instagram },
  { name: "WhatsApp", url: "https://wa.me/584144026495", icon: MessageSquare },
]

export default function Contact() {
  const { copy } = useLanguage()
  const formRef = useRef<HTMLFormElement>(null)
  const [formData, setFormData] = useState({ user_name: "", user_email: "", message: "" })
  const [errors, setErrors] = useState({ user_name: "", user_email: "", message: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [emailJSConfig, setEmailJSConfig] = useState<EmailJSConfig | null>(null)
  const [configLoaded, setConfigLoaded] = useState(false)

  useEffect(() => {
    async function loadEmailJSConfig() {
      try {
        const response = await fetch("/api/emailjs-config")
        const data = await response.json()
        setEmailJSConfig(data)
        if (data.publicKey) emailjs.init(data.publicKey)
      } catch (error) {
        console.error("Error al cargar la configuración de EmailJS:", error)
      } finally {
        setConfigLoaded(true)
      }
    }

    loadEmailJSConfig()
  }, [])

  const validateField = (name: string, value: string) => {
    let error = ""

    switch (name) {
      case "user_name":
        if (!value.trim()) error = copy.contact.errors.nameRequired
        break
      case "user_email":
        if (!value.trim()) error = copy.contact.errors.emailRequired
        else if (!/\S+@\S+\.\S+/.test(value)) error = copy.contact.errors.emailInvalid
        break
      case "message":
        if (!value.trim()) error = copy.contact.errors.messageRequired
        break
    }

    setErrors((prev) => ({ ...prev, [name]: error }))
    return !error
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    validateField(name, value)
  }

  const validateForm = () => {
    const nameValid = validateField("user_name", formData.user_name)
    const emailValid = validateField("user_email", formData.user_email)
    const messageValid = validateField("message", formData.message)
    return nameValid && emailValid && messageValid
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!validateForm()) return

    try {
      setStatus("loading")
      setErrorMessage("")

      if (!emailJSConfig?.publicKey || !emailJSConfig?.serviceId || !emailJSConfig?.templateId) {
        throw new Error(copy.contact.errors.notConfigured)
      }

      await emailjs.sendForm(emailJSConfig.serviceId, emailJSConfig.templateId, formRef.current!)
      setStatus("success")
      setFormData({ user_name: "", user_email: "", message: "" })
      setTimeout(() => setStatus("idle"), 5000)
    } catch (error) {
      console.error("Error al enviar email:", error)
      setStatus("error")
      setErrorMessage(
        error instanceof Error && error.message === copy.contact.errors.notConfigured
          ? error.message
          : copy.contact.errors.sendFailed,
      )
      setTimeout(() => {
        setStatus("idle")
        setErrorMessage("")
      }, 5000)
    }
  }

  const inputClassName =
    "h-12 rounded-xl border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl"
        >
          <p className="section-kicker">{copy.contact.kicker}</p>
          <h2 className="section-title">{copy.contact.title}</h2>
          <p className="mt-5 leading-7 text-slate-600 dark:text-slate-400">
            {copy.contact.intro}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-950/5 dark:border-white/10 dark:bg-white/[0.035] dark:shadow-none"
        >
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative overflow-hidden bg-slate-950 p-8 text-white sm:p-10">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400">{copy.contact.sideKicker}</p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight">{copy.contact.sideTitle}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  {copy.contact.sideDescription}
                </p>

                <div className="mt-10 space-y-6">
                  <a href="mailto:antoniomorale111@gmail.com" className="group flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-indigo-400">
                      <Mail size={19} />
                    </span>
                    <span>
                      <span className="block text-xs text-slate-500">{copy.contact.email}</span>
                      <span className="mt-1 block break-all text-sm text-slate-200 transition-colors group-hover:text-white">
                        antoniomorale111@gmail.com
                      </span>
                    </span>
                  </a>
                  <a href="tel:+584144026495" className="group flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-indigo-400">
                      <Phone size={19} />
                    </span>
                    <span>
                      <span className="block text-xs text-slate-500">{copy.contact.phone}</span>
                      <span className="mt-1 block text-sm text-slate-200 group-hover:text-white">+58 414-4026495</span>
                    </span>
                  </a>
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-indigo-400">
                      <MapPin size={19} />
                    </span>
                    <span>
                      <span className="block text-xs text-slate-500">{copy.contact.location}</span>
                      <span className="mt-1 block text-sm text-slate-200">{copy.contact.locationValue}</span>
                    </span>
                  </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-7">
                  <p className="mb-4 text-xs font-medium text-slate-500">{copy.contact.social}</p>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-indigo-400 hover:text-white"
                      >
                        <social.icon size={17} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-7 sm:p-10">
              <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{copy.contact.formTitle}</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{copy.contact.formSubtitle}</p>

              {!configLoaded ? (
                <div className="flex justify-center py-20">
                  <Loader2 className="h-7 w-7 animate-spin text-indigo-500" aria-label={copy.contact.loading} />
                </div>
              ) : !emailJSConfig?.publicKey ? (
                <div className="mt-8 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300">
                  <AlertCircle size={20} className="shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">{copy.contact.unavailableTitle}</p>
                    <p className="mt-1 text-sm leading-6">{copy.contact.unavailableDescription}</p>
                  </div>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {status === "success" && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                      <CheckCircle size={18} /> {copy.contact.success}
                    </div>
                  )}
                  {status === "error" && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300">
                      <XCircle size={18} className="mt-0.5 shrink-0" /> {errorMessage}
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="user_name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                        {copy.contact.name}
                      </label>
                      <Input
                        id="user_name"
                        name="user_name"
                        placeholder={copy.contact.namePlaceholder}
                        value={formData.user_name}
                        onChange={handleChange}
                        className={`${inputClassName} ${errors.user_name ? "border-red-500" : ""}`}
                        disabled={status === "loading"}
                      />
                      {errors.user_name && <p className="mt-1.5 text-xs text-red-500">{errors.user_name}</p>}
                    </div>
                    <div>
                      <label htmlFor="user_email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email
                      </label>
                      <Input
                        id="user_email"
                        name="user_email"
                        type="email"
                        placeholder={copy.contact.emailPlaceholder}
                        value={formData.user_email}
                        onChange={handleChange}
                        className={`${inputClassName} ${errors.user_email ? "border-red-500" : ""}`}
                        disabled={status === "loading"}
                      />
                      {errors.user_email && <p className="mt-1.5 text-xs text-red-500">{errors.user_email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                      {copy.contact.message}
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder={copy.contact.messagePlaceholder}
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`${inputClassName} min-h-36 resize-none py-3 ${errors.message ? "border-red-500" : ""}`}
                      disabled={status === "loading"}
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    className="h-12 w-full rounded-full bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-500"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <Loader2 size={17} className="animate-spin" /> {copy.contact.sending}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        {copy.contact.send} <Send size={16} />
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
