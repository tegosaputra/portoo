import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react"
import { ArrowRight } from "lucide-react"
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react"
import { PearlButton } from "@/components/ui/pearl-button"

export interface BlueprintPreloaderProps {
  /** Brand label in top-left corner, e.g. "TEGO.DEV" */
  brand?: string
  /** Edition label, e.g. "2025—2026 · VOL. 01" */
  edition?: string
  /** Primary display name, e.g. "Tego Saputra" */
  name?: string
  /** Role / location eyebrow above name */
  role?: string
  /** Total counter duration in ms before reaching 100% ready state. Defaults to 1100ms. */
  durationMs?: number
  /** Fired as soon as the glass veil begins dissolving so page scroll unlocks immediately. */
  onExitStart?: () => void
  /** Fired once the veil has fully exited and the component can unmount. */
  onComplete?: () => void
}

type Phase = "loading" | "ready" | "exiting" | "done"

const STATUS_LINES = ["Preparing portfolio", "Loading selected work", "Ready — Press Enter"]
const EXIT_MS = 560
const REDUCED_EXIT_MS = 200
const CARD_SPRING = { stiffness: 200, damping: 22, mass: 0.7 }

function easeOutCubic(t: number): number {
  if (t <= 0) return 0
  if (t >= 1) return 1
  return 1 - Math.pow(1 - t, 2.6)
}

export function BlueprintPreloader({
  brand = "TEGO.DEV",
  edition = "2025—2026 · VOL. 01",
  name = "Tego Saputra",
  role = "Software Engineer · Indonesia",
  durationMs = 1100,
  onExitStart,
  onComplete,
}: BlueprintPreloaderProps) {
  const [phase, setPhase] = useState<Phase>("loading")
  const [progress, setProgress] = useState(0)
  const phaseRef = useRef<Phase>("loading")
  const rootRef = useRef<HTMLDivElement>(null)
  const onExitStartRef = useRef(onExitStart)
  const onCompleteRef = useRef(onComplete)
  const reducedMotion = useReducedMotion()
  const pointerX = useSpring(0.5, CARD_SPRING)
  const pointerY = useSpring(0.5, CARD_SPRING)
  const engagement = useSpring(0, CARD_SPRING)
  const rotateX = useTransform(pointerY, [0, 1], [12, -12])
  const rotateY = useTransform(pointerX, [0, 1], [-14, 14])
  const scale = useTransform(engagement, [0, 1], [1, 1.025])
  const lightX = useTransform(pointerX, (value) => `${value * 100}%`)
  const lightY = useTransform(pointerY, (value) => `${value * 100}%`)
  const foilStyle = { "--bp-light-x": lightX, "--bp-light-y": lightY, opacity: engagement }

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || !event.isPrimary || phaseRef.current === "exiting") return

    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set(Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)))
    pointerY.set(Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)))
    engagement.set(1)
  }

  function resetPointer() {
    pointerX.set(0.5)
    pointerY.set(0.5)
    engagement.set(0)
  }

  useEffect(() => {
    onExitStartRef.current = onExitStart
    onCompleteRef.current = onComplete
  }, [onExitStart, onComplete])

  const triggerExit = useCallback(() => {
    if (phaseRef.current === "exiting" || phaseRef.current === "done") return
    phaseRef.current = "exiting"
    setProgress(100)
    setPhase("exiting")
    onExitStartRef.current?.()
  }, [])

  // Roll counter from 00% -> 100%, then hold at "ready" until the user clicks or presses Enter.
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduced) {
      phaseRef.current = "ready"
      setProgress(100)
      setPhase("ready")
      return
    }

    let raf = 0
    let lastShown = -1
    const start = performance.now()
    const total = Math.max(400, durationMs)

    const tick = (now: number) => {
      if (phaseRef.current !== "loading") return
      const elapsed = now - start
      const t = Math.min(1, elapsed / total)
      const value = Math.round(easeOutCubic(t) * 100)
      if (value !== lastShown) {
        lastShown = value
        setProgress(value)
      }
      if (t >= 1) {
        phaseRef.current = "ready"
        setProgress(100)
        setPhase("ready")
        return
      }
      raf = window.requestAnimationFrame(tick)
    }

    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [durationMs])

  // Focus the Enter button once loading reaches 100% so pressing Enter/Space works naturally.
  useEffect(() => {
    if (phase !== "ready") return
    const enterBtn = rootRef.current?.querySelector<HTMLButtonElement>("[data-bp-enter]")
    enterBtn?.focus({ preventScroll: true })
  }, [phase])

  // Unmount overlay once the glass dissolve animation finishes.
  useEffect(() => {
    if (phase !== "exiting") return
    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = window.setTimeout(() => {
      phaseRef.current = "done"
      setPhase("done")
      onCompleteRef.current?.()
    }, reduced ? REDUCED_EXIT_MS : EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [phase])

  // Allow Enter, Space, or Escape anywhere on the page to enter immediately.
  useEffect(() => {
    if (phase === "exiting" || phase === "done") return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " " || event.key === "Escape") {
        event.preventDefault()
        triggerExit()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [phase, triggerExit])

  if (phase === "done") return null

  const statusIndex = progress >= 100 ? 2 : progress >= 48 ? 1 : 0
  const formattedCount = String(progress).padStart(2, "0")

  return (
    <div
      ref={rootRef}
      className="bp-root"
      data-bp-ready="true"
      data-bp-phase={phase}
      role="region"
      aria-label={`${name} portfolio welcome screen`}
    >
      <div className="bp-backdrop" aria-hidden="true">
        <div className="bp-orb bp-orb--cyan" />
        <div className="bp-orb bp-orb--sapphire" />
        <div className="bp-grid" />
      </div>

      <div
        className="bp-stage"
        onPointerEnter={trackPointer}
        onPointerMove={trackPointer}
        onPointerLeave={resetPointer}
        onPointerCancel={resetPointer}
        onPointerUp={(event) => {
          if (event.pointerType === "touch" && event.isPrimary) resetPointer()
        }}
      >
        <motion.div className="bp-card" style={{ rotateX, rotateY, scale }}>
          <div className="bp-card-sheen" aria-hidden="true" />
          <motion.div className="bp-card-foil" aria-hidden="true" style={foilStyle} />

          <div className="bp-card-top">
            <span className="bp-brand-pill">{brand}</span>
            <span className="bp-edition">{edition}</span>
          </div>

          <div className="bp-identity">
            <p className="bp-role">{role}</p>
            <p className="bp-name">{name}</p>
          </div>

          <div
            className="bp-progress-block"
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div className="bp-track">
              <div
                className="bp-fill"
                style={{ transform: `scaleX(${(progress / 100).toFixed(4)})` }}
              />
            </div>
          </div>

          <div className="bp-card-bottom">
            <div className="bp-status-wrap">
              <span className="bp-status-dot" aria-hidden="true" />
              <span className="bp-status-label">{STATUS_LINES[statusIndex]}</span>
              <span className="bp-counter" aria-hidden="true">
                {formattedCount}%
              </span>
            </div>

            <PearlButton
              size="sm"
              variant="primary"
              className="bp-skip-pearl"
              data-bp-enter
              onClick={triggerExit}
            >
              Enter <ArrowRight size={13} aria-hidden="true" />
            </PearlButton>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
