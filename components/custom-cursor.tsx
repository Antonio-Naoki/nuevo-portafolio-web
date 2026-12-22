"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

type CursorVariant = "default" | "link" | "view" | "text"
type Point = { x: number; y: number }

const ringSizes: Record<CursorVariant, number> = {
  default: 32,
  link: 52,
  view: 78,
  text: 32,
}

const textSelector = 'input, textarea, [contenteditable="true"]'
const interactiveSelector = 'a, button, [role="button"], select, [data-cursor], [data-logo-id]'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [variant, setVariant] = useState<CursorVariant>("default")
  const [label, setLabel] = useState("Abrir")
  const [accent, setAccent] = useState<string | null>(null)
  const [ripple, setRipple] = useState<{ id: number; x: number; y: number } | null>(null)

  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const haloRef = useRef<HTMLDivElement>(null)
  const target = useRef<Point>({ x: -100, y: -100 })
  const ringPosition = useRef<Point>({ x: -100, y: -100 })
  const haloPosition = useRef<Point>({ x: -100, y: -100 })
  const velocity = useRef<Point>({ x: 0, y: 0 })
  const currentVariant = useRef<CursorVariant>("default")
  const hasMoved = useRef(false)
  const rippleId = useRef(0)

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateCapability = () => setEnabled(finePointer.matches && !reducedMotion.matches)

    updateCapability()
    finePointer.addEventListener("change", updateCapability)
    reducedMotion.addEventListener("change", updateCapability)

    return () => {
      finePointer.removeEventListener("change", updateCapability)
      reducedMotion.removeEventListener("change", updateCapability)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("custom-cursor-active")
      return
    }

    let animationFrame = 0

    const render = () => {
      const ringEase = currentVariant.current === "view" ? 0.24 : 0.17
      ringPosition.current.x += (target.current.x - ringPosition.current.x) * ringEase
      ringPosition.current.y += (target.current.y - ringPosition.current.y) * ringEase
      haloPosition.current.x += (target.current.x - haloPosition.current.x) * 0.075
      haloPosition.current.y += (target.current.y - haloPosition.current.y) * 0.075

      const speed = Math.hypot(velocity.current.x, velocity.current.y)
      const isDefault = currentVariant.current === "default"
      const angle = isDefault ? Math.atan2(velocity.current.y, velocity.current.x) : 0
      const stretch = isDefault ? Math.min(speed / 130, 0.24) : 0

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosition.current.x}px, ${ringPosition.current.y}px, 0) rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch * 0.55})`
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0)`
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloPosition.current.x}px, ${haloPosition.current.y}px, 0)`
      }

      velocity.current.x *= 0.82
      velocity.current.y *= 0.82
      animationFrame = requestAnimationFrame(render)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return

      const nextPosition = { x: event.clientX, y: event.clientY }
      if (!hasMoved.current) {
        ringPosition.current = nextPosition
        haloPosition.current = nextPosition
        hasMoved.current = true
        document.documentElement.classList.add("custom-cursor-active")
      }

      velocity.current = {
        x: nextPosition.x - target.current.x,
        y: nextPosition.y - target.current.y,
      }
      target.current = nextPosition
      setVisible(true)

      const element = event.target instanceof Element ? event.target : null
      const cursorElement = element?.closest<HTMLElement>("[data-cursor]")
      const logoElement = element?.closest<HTMLElement>("[data-logo-color]")
      let nextVariant: CursorVariant = "default"

      if (element?.closest(textSelector)) nextVariant = "text"
      else if (cursorElement?.dataset.cursor === "view") nextVariant = "view"
      else if (element?.closest(interactiveSelector)) nextVariant = "link"

      currentVariant.current = nextVariant
      setVariant(nextVariant)
      setLabel(cursorElement?.dataset.cursorLabel || (document.documentElement.lang === "en" ? "Open" : "Abrir"))
      setAccent(cursorElement?.dataset.cursorColor || logoElement?.dataset.logoColor || null)
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      setPressed(true)
      rippleId.current += 1
      setRipple({ id: rippleId.current, x: event.clientX, y: event.clientY })
    }

    const handlePointerUp = () => setPressed(false)
    const handleMouseLeave = () => {
      setVisible(false)
      setPressed(false)
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.addEventListener("pointerdown", handlePointerDown, { passive: true })
    window.addEventListener("pointerup", handlePointerUp)
    window.addEventListener("pointercancel", handlePointerUp)
    window.addEventListener("blur", handleMouseLeave)
    document.documentElement.addEventListener("mouseleave", handleMouseLeave)
    animationFrame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrame)
      document.documentElement.classList.remove("custom-cursor-active")
      document.removeEventListener("pointermove", handlePointerMove)
      document.removeEventListener("pointerdown", handlePointerDown)
      window.removeEventListener("pointerup", handlePointerUp)
      window.removeEventListener("pointercancel", handlePointerUp)
      window.removeEventListener("blur", handleMouseLeave)
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      className="custom-cursor"
      aria-hidden="true"
      style={{ "--cursor-accent-current": accent || "var(--cursor-accent)" } as CSSProperties}
    >
      <div ref={haloRef} className="pointer-events-none fixed left-0 top-0 z-[100]">
        <motion.div
          className="custom-cursor-halo absolute h-20 w-20 rounded-full"
          style={{ x: "-50%", y: "-50%" }}
          initial={false}
          animate={{ opacity: visible && variant !== "text" ? (variant === "view" ? 0 : 0.5) : 0 }}
          transition={{ duration: 0.25 }}
        />
      </div>

      <div ref={ringRef} className="pointer-events-none fixed left-0 top-0 z-[101]">
        <motion.div
          className="custom-cursor-ring absolute flex items-center justify-center overflow-hidden rounded-full border"
          style={{ x: "-50%", y: "-50%" }}
          initial={false}
          animate={{
            width: ringSizes[variant],
            height: ringSizes[variant],
            opacity: visible && variant !== "text" ? 1 : 0,
            scale: pressed ? 0.86 : 1,
            backgroundColor: variant === "view" ? "var(--cursor-accent-current)" : "var(--cursor-hover)",
          }}
          transition={{ type: "spring", stiffness: 480, damping: 32, mass: 0.65 }}
        >
          <motion.span
            className="flex items-center gap-1 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.14em] text-white"
            initial={false}
            animate={{ opacity: variant === "view" ? 1 : 0, scale: variant === "view" ? 1 : 0.7 }}
            transition={{ duration: 0.16 }}
          >
            {label}
            <ArrowUpRight size={14} strokeWidth={2} />
          </motion.span>
        </motion.div>
      </div>

      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[102]">
        <motion.div
          className="custom-cursor-dot absolute h-1.5 w-1.5 rounded-full"
          style={{ x: "-50%", y: "-50%" }}
          initial={false}
          animate={{
            opacity: visible && variant !== "view" && variant !== "text" ? 1 : 0,
            scale: pressed ? 0.6 : variant === "link" ? 0.75 : 1,
          }}
          transition={{ duration: 0.15 }}
        />
      </div>

      <AnimatePresence>
        {ripple && (
          <motion.div
            key={ripple.id}
            className="custom-cursor-ripple pointer-events-none fixed z-[100] h-9 w-9 rounded-full border"
            style={{ left: ripple.x, top: ripple.y, x: "-50%", y: "-50%" }}
            initial={{ opacity: 0.55, scale: 0.35 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
