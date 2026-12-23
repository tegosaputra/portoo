import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowDownRight } from "lucide-react"

export interface BlueprintPreloaderProps {
  /** Brand label in top-left corner, e.g. "TEGO.DEV" */
  brand?: string
  /** Edition label in top-right corner, e.g. "2025—2026 / VOL. 01" */
  edition?: string
  /** Primary display name, e.g. "Tego Saputra" */
  name?: string
  /** Role / location eyebrow above name */
  role?: string
  /** Bottom-left footer metadata */
  location?: string
  /** Bottom-right tech signature */
  stack?: string
  /** Total counter duration in ms before curtain split. Defaults to 1150ms. */
  durationMs?: number
  /** Fired as soon as the split curtain begins opening so page scroll unlocks immediately. */
  onExitStart?: () => void
  /** Fired once the curtain has fully exited and the component can unmount. */
  onComplete?: () => void
}

type Phase = "loading" | "ready" | "exiting" | "done"

const STATUS_LINES = ["INITIALIZING ARCHIVE", "LOADING PROJECTS", "COMPILING INDEX", "READY — VOL. 01"]
const READY_HOLD_MS = 160
const EXIT_MS = 700
const REDUCED_HOLD_MS = 180
const REDUCED_EXIT_MS = 220

// Slight non-linear acceleration with a crisp finish so the 00 -> 100 roll feels tactile.
function easeBlueprint(t: number): number {
  if (t <= 0) return 0
  if (t >= 1) return 1
  return 1 - Math.pow(1 - t, 2.6)
}

export function BlueprintPreloader({
  brand = "TEGO.DEV",
  edition = "2025—2026 / VOL. 01",
  name = "Tego Saputra",
  role = "Full-Stack Web Developer · Portfolio",
  location = "BANDAR LAMPUNG, ID // GMT+7",
  stack = "REACT · NEXT.JS · TYPESCRIPT · NODE.JS",
  durationMs = 1150,
  onExitStart,
  onComplete,
}: BlueprintPreloaderProps) {
  const [phase, setPhase] = useState<Phase>("loading")
  const [progress, setProgress] = useState(0)
  const phaseRef = useRef<Phase>("loading")
  const onExitStartRef = useRef(onExitStart)
  const onCompleteRef = useRef(onComplete)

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

  // Drive the 00 -> 100 counter smoothly via requestAnimationFrame.
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduced) {
      phaseRef.current = "ready"
      setProgress(100)
      setPhase("ready")
      const timer = window.setTimeout(() => triggerExit(), REDUCED_HOLD_MS)
      return () => window.clearTimeout(timer)
    }

    let raf = 0
    let lastShown = -1
    const start = performance.now()
    const total = Math.max(400, durationMs)

    const tick = (now: number) => {
      if (phaseRef.current !== "loading") return
      const elapsed = now - start
      const t = Math.min(1, elapsed / total)
      const value = Math.round(easeBlueprint(t) * 100)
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
  }, [durationMs, triggerExit])

  // Brief beat at 100% before splitting the curtains open.
  useEffect(() => {
    if (phase !== "ready") return
    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return
    const timer = window.setTimeout(() => triggerExit(), READY_HOLD_MS)
    return () => window.clearTimeout(timer)
  }, [phase, triggerExit])

  // Notify parent once curtain split finishes so the overlay unmounts.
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

  // Allow Escape to skip immediately.
  useEffect(() => {
    if (phase === "exiting" || phase === "done") return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        triggerExit()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [phase, triggerExit])

  if (phase === "done") return null

  const statusIndex = Math.min(
    STATUS_LINES.length - 1,
    Math.floor((progress / 100) * (STATUS_LINES.length - 1) + (progress === 100 ? 1 : 0)),
  )
  const formattedCount = String(progress).padStart(2, "0")

  return (
    <div
      className="bp-root"
      data-bp-ready="true"
      data-bp-phase={phase}
      role="progressbar"
      aria-label={`${name} portfolio loading`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      {/* Top Curtain Half */}
      <div className="bp-curtain bp-curtain--top">
        <div className="bp-grid" aria-hidden="true" />
        <div className="bp-inner bp-inner--top">
          <div className="bp-topbar">
            <span className="bp-brand">{brand}</span>
            <span className="bp-edition">{edition}</span>
          </div>

          <div className="bp-identity">
            <p className="bp-role">{role}</p>
            <div className="bp-name-mask">
              <p className="bp-name">{name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Center Blueprint Axis & Live Progress Rule */}
      <div className="bp-seam" aria-hidden="true">
        <div className="bp-seam-inner">
          <span className="bp-cross bp-cross--left">+</span>
          <div className="bp-track">
            <div
              className="bp-fill"
              style={{ transform: `scaleX(${(progress / 100).toFixed(4)})` }}
            />
          </div>
          <span className="bp-cross bp-cross--right">+</span>
        </div>
      </div>

      {/* Bottom Curtain Half */}
      <div className="bp-curtain bp-curtain--bottom">
        <div className="bp-grid bp-grid--bottom" aria-hidden="true" />
        <div className="bp-inner bp-inner--bottom">
          <div className="bp-readout-row">
            <div className="bp-status-col">
              <span className="bp-status-text">
                <span className="bp-status-dot" aria-hidden="true" />
                <span>{STATUS_LINES[statusIndex]}</span>
              </span>
              <button
                type="button"
                className="bp-skip"
                data-bp-enter
                onClick={triggerExit}
              >
                <span>Enter</span>
                <ArrowDownRight size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="bp-counter" aria-hidden="true">
              <span className="bp-counter-num">{formattedCount}</span>
              <span className="bp-counter-unit">%</span>
            </div>
          </div>

          <div className="bp-bottombar">
            <span>{location}</span>
            <span className="bp-stack">{stack}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
