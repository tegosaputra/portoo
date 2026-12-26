import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Download, Mail } from "lucide-react"
import GlassFolder, {
  type ArtRecipe,
  type FolderArt,
  type FolderFile,
  type FolderMenuItem,
} from "@/components/ui/glass-folder-cards"
import { PearlButton } from "@/components/ui/pearl-button"
import { certificates, profile, projects, techStack } from "@/data/portfolio"
import type { Project } from "@/data/types"
import { staggerContainer, staggerItem } from "@/lib/motion"
import { scrollTo } from "@/lib/scroll"

interface HeroSectionProps {
  onOpenProject?: (project: Project) => void
}

const COBALT_ART: ArtRecipe = {
  style: "marble",
  colors: ["#031329", "#003e7f", "#0066cc", "#38bdf8", "#8ed7e5", "#e1f6f8"],
  scale: 0.68,
  warp: 3.1,
  angle: -0.45,
  gloss: 0.52,
  veins: 0.45,
}

type HeroFolderConfig = {
  target: string
  index: string
  label: string
  meta: string
  detail: string
  tone: "light" | "dark"
  art: FolderArt
  seed: number
  appearDelay: number
  files: (FolderFile & { projectSlug?: string })[]
  menu: FolderMenuItem[]
}

export function HeroSection({ onOpenProject }: HeroSectionProps) {
  const featuredProject = projects[0]
  const shouldReduce = useReducedMotion()
  const firstSlotRef = useRef<HTMLDivElement>(null)
  const [folderWidth, setFolderWidth] = useState(272)
  const [openFolder, setOpenFolder] = useState<string | null>(null)

  useEffect(() => {
    const slot = firstSlotRef.current
    if (!slot || typeof ResizeObserver === "undefined") return

    const updateWidth = (rawWidth: number) => {
      if (!rawWidth) return
      const next = Math.max(180, Math.min(292, Math.floor(rawWidth - 4)))
      setFolderWidth((prev) => (Math.abs(prev - next) >= 2 ? next : prev))
    }

    updateWidth(slot.getBoundingClientRect().width)
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0
      updateWidth(width)
    })
    ro.observe(slot)
    return () => ro.disconnect()
  }, [])

  const heroFolders = useMemo<HeroFolderConfig[]>(
    () => [
      {
        target: "certificates",
        index: "01",
        label: "Certificates",
        meta: `${certificates.length} credentials`,
        detail: "Certificate archive",
        tone: "light",
        art: "glacier",
        seed: 7,
        appearDelay: 0,
        files: [
          {
            name: "AI Foundations",
            meta: "OpenAI · 2026",
            image: "/assets/certificate-qcvcdqayjl.png",
          },
          {
            name: "HKI · SIM ORMAWA",
            meta: "No. 001584450",
            image: "/assets/hki-ormawa-hmj.png",
          },
          {
            name: "HKI · SMART ATTENDANCE",
            meta: "No. 001678309",
            image: "/assets/hki-smart-attendance.png",
          },
          {
            name: "HKI · POINTER PHOTOBOOTH",
            meta: "No. 001684039",
            image: "/assets/hki-pointer-photobooth.png",
          },
        ],
        menu: [
          { label: "Go to Certificates", onSelect: () => scrollTo("certificates") },
          { label: "View 3 HKI & 10 Certs", onSelect: () => scrollTo("certificates") },
        ],
      },
      {
        target: "tech",
        index: "02",
        label: "Tech Stack",
        meta: `${techStack.length} domains`,
        detail: "Tools & capabilities",
        tone: "dark",
        art: COBALT_ART,
        seed: 14,
        appearDelay: 110,
        files: [
          { name: "Security & AI", meta: "JWT · Gemini · Zod", art: "dusk" },
          { name: "Database", meta: "PostgreSQL · Supabase", art: "verdant" },
          { name: "Backend & API", meta: "Node · Express · Prisma" },
          { name: "Frontend", meta: "React 19 · Next.js · TS", art: "glacier" },
        ],
        menu: [
          { label: "Go to Tech Stack", onSelect: () => scrollTo("tech") },
          { label: "React · Node · Prisma · PG", onSelect: () => scrollTo("tech") },
        ],
      },
      {
        target: "portfolio",
        index: "03",
        label: "Projects",
        meta: `${projects.length} web apps`,
        detail: "Selected projects",
        tone: "light",
        art: "aurora",
        seed: 3,
        appearDelay: 220,
        files: [
          {
            name: "POINTER PHOTOBOOTH",
            meta: "HKI #001684039",
            image: "/assets/project-photobooth.png",
            projectSlug: "photobooth",
          },
          {
            name: "SIM ORMAWA & HMJ",
            meta: "HKI #001584450",
            image: "/assets/project-sim-ormawa.jpg",
            projectSlug: "sim-ormawa-hmj",
          },
          {
            name: "VENUECONNECT",
            meta: "15 Campus Venues",
            image: "/assets/project-venueconnect.jpg",
            projectSlug: "venueconnect",
          },
          {
            name: "ABSENAPEL",
            meta: "HKI #001678309",
            image: "/assets/project-absenapel.png",
            projectSlug: "absenapel",
          },
        ],
        menu: [
          { label: "Go to Projects", onSelect: () => scrollTo("portfolio") },
          {
            label: "Featured: ABSENAPEL",
            onSelect: () => {
              if (onOpenProject) onOpenProject(featuredProject)
              else scrollTo("portfolio")
            },
          },
        ],
      },
      {
        target: "about",
        index: "04",
        label: "About",
        meta: "Polinela · 2024–26",
        detail: "Profile & experience",
        tone: "dark",
        art: "ember",
        seed: 11,
        appearDelay: 330,
        files: [
          { name: "Curriculum Vitae", meta: "PDF · 2026", href: profile.cv },
          { name: "6 Web Apps & 3 HKI", meta: "2025 — 2026", art: "aurora" },
          { name: "Polinela · D3 MI", meta: "2024 — Sekarang", art: "glacier" },
          { name: profile.name, meta: "Full-Stack Dev", image: profile.photo },
        ],
        menu: [
          { label: "Go to About", onSelect: () => scrollTo("about") },
          { label: "Go to Contact", onSelect: () => scrollTo("contact") },
        ],
      },
    ],
    [featuredProject, onOpenProject],
  )

  return (
    <section id="home" className="section-shell hero-section">
      <motion.div
        className="hero-stage"
        initial={shouldReduce ? false : "hidden"}
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div className="hero-collection-label" variants={staggerItem}>
          <span>PORTFOLIO / DEVELOPER</span>
          <span>2025—2026 / VOL. 01</span>
        </motion.div>

        <nav className="hero-layer-stack hero-folder-grid" aria-label="Portfolio sections">
          {heroFolders.map((folder, index) => {
            const isOpen = openFolder === folder.target
            return (
              <div
                className={`hero-folder-slot${isOpen ? " is-open" : ""}`}
                key={folder.target}
                ref={index === 0 ? firstSlotRef : undefined}
              >
                <GlassFolder
                  label={folder.label}
                  meta={folder.meta}
                  tone={folder.tone}
                  art={folder.art}
                  seed={folder.seed}
                  files={folder.files}
                  action="more"
                  menu={folder.menu}
                  labelPlacement="bottom-left"
                  width={folderWidth}
                  appear={!shouldReduce}
                  appearDelay={folder.appearDelay}
                  open={isOpen}
                  onOpenChange={(next) => setOpenFolder(next ? folder.target : null)}
                  onFileSelect={(file) => {
                    const matched = folder.files.find((item) => item.name === file.name)
                    setOpenFolder(null)
                    if (matched?.projectSlug && onOpenProject) {
                      const project = projects.find((item) => item.slug === matched.projectSlug)
                      if (project) {
                        onOpenProject(project)
                        return
                      }
                    }
                    if (!file.href) {
                      scrollTo(folder.target)
                    }
                  }}
                />
                <a
                  className="hero-layer-tab hero-folder-jump"
                  href={`#${folder.target}`}
                  onClick={(event) => {
                    event.preventDefault()
                    setOpenFolder(null)
                    scrollTo(folder.target)
                  }}
                  aria-label={`${folder.label} — ${folder.detail}`}
                >
                  <span className="hero-folder-jump-index">{folder.index}</span>
                  <span className="hero-folder-jump-detail">{folder.detail}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            )
          })}
        </nav>

        <p className="hero-folder-hint" aria-hidden="true">
          Swipe / hover to explore · Click folder to fan files · Use ··· or link below to jump
        </p>

        <motion.div className="hero-cover" variants={staggerItem}>
          <div className="hero-cover-topline">
            <div className="hero-topline-left" />
            <div className="hero-volume">
              <span>PROJECT</span>
              <span>COMPILATION</span>
              <strong>VOL. 01</strong>
            </div>
          </div>

          <div className="hero-cover-title">
            <p className="hero-role-eyebrow">{profile.role} / Indonesia</p>
            <h1>{profile.name}</h1>
            <p className="hero-value-headline" lang="id">
              Membangun aplikasi web full-stack yang rapi, cepat, dan siap pakai
            </p>
          </div>

          <div className="hero-cover-bottom">
            <p lang="id">{profile.tagline}</p>
            <div className="hero-cover-actions">
              <PearlButton
                size="md"
                variant="primary"
                href="#portfolio"
                onClick={(event) => {
                  event.preventDefault()
                  scrollTo("portfolio")
                }}
              >
                View projects <ArrowRight size={15} aria-hidden="true" />
              </PearlButton>
              <PearlButton size="md" variant="secondary" href={profile.cv} download>
                <Download size={14} aria-hidden="true" /> Download CV
              </PearlButton>
              <PearlButton
                size="md"
                variant="secondary"
                href="#contact"
                onClick={(event) => {
                  event.preventDefault()
                  scrollTo("contact")
                }}
              >
                <Mail size={14} aria-hidden="true" /> Contact
              </PearlButton>
              {onOpenProject ? (
                <PearlButton
                  size="md"
                  variant="subtle"
                  onClick={() => onOpenProject(featuredProject)}
                >
                  Featured case study <ArrowRight size={14} aria-hidden="true" />
                </PearlButton>
              ) : null}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
