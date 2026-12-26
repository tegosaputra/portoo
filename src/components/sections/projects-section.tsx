import { useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, FileText } from "lucide-react"
import { SectionReveal } from "@/components/section-reveal"
import { PearlButton } from "@/components/ui/pearl-button"
import ReadingMorphCard, { type ReadingStat } from "@/components/ui/reading-morph-card"
import { projects } from "@/data/portfolio"
import type { Project } from "@/data/types"

interface ProjectsSectionProps {
  onOpenProject: (project: Project) => void
}

const SHORT_TAB_NAMES: Record<string, string> = {
  absenapel: "ABSENAPEL",
  carimakan: "CARIMAKAN",
  photobooth: "PHOTOBOOTH",
  decormoment: "DECORMOMENT",
  venueconnect: "VENUECONNECT",
  "sim-ormawa-hmj": "SIM ORMAWA",
}

function getProjectStats(project: Project): ReadingStat[] {
  const primaryUi = project.tech[0] ?? "React"
  const rawBackend =
    project.tech.find((item) => ["PostgreSQL", "MySQL", "Supabase", "Express", "Node.js"].includes(item)) ??
    project.tech[2] ??
    "Static"
  const backendOrData =
    rawBackend === "PostgreSQL" ? "Postgres" : rawBackend === "CSS Modules" ? "Static SEO" : rawBackend
  const hasHki = Boolean(project.roleBadge?.includes("HKI"))

  return [
    { value: primaryUi, label: "Frontend" },
    { value: backendOrData, label: "Core Stack" },
    { value: `${project.features.length} Core`, label: "Features" },
    { value: hasHki ? "HKI" : "Live", label: "Status", restOnly: true },
  ]
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const [selected, setSelected] = useState(0)
  const count = projects.length
  const project = projects[selected] ?? projects[0]
  const extraTechCount = Math.max(0, project.tech.length - 6)

  const stepProject = (delta: number) => {
    setSelected((prev) => (prev + delta + count) % count)
  }

  return (
    <section id="portfolio" className="section-shell portfolio-section">
      <SectionReveal className="paper-sheet portfolio-paper">
        <div className="projects-topline">
          <span>Selected works</span>
          <span>2025–2026 edition</span>
        </div>
        <div className="projects-heading">
          <span>Digital architecture</span>
          <h2>Selected Work</h2>
          <span>{String(count).padStart(2, "0")} projects</span>
        </div>

        <div className="project-folder-shell">
          <div
            className="project-folder-tabs"
            role="tablist"
            aria-label="Choose a project folder"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault()
                stepProject(1)
              } else if (event.key === "ArrowLeft") {
                event.preventDefault()
                stepProject(-1)
              } else if (event.key === "Home") {
                event.preventDefault()
                setSelected(0)
              } else if (event.key === "End") {
                event.preventDefault()
                setSelected(count - 1)
              }
            }}
          >
            {projects.map((item, index) => {
              const active = selected === index
              const hasHki = Boolean(item.roleBadge?.includes("HKI"))
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  id={`project-tab-${item.slug}`}
                  aria-selected={active}
                  aria-controls={`project-panel-${item.slug}`}
                  className={`project-folder-tab${active ? " is-active" : ""}`}
                  onClick={() => setSelected(index)}
                >
                  <span className="project-folder-tab-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="project-folder-tab-name">{SHORT_TAB_NAMES[item.slug] ?? item.name}</span>
                  {hasHki ? <span className="project-folder-tab-pill">HKI</span> : null}
                </button>
              )
            })}
          </div>

          <div
            className="project-folder-body"
            role="tabpanel"
            id={`project-panel-${project.slug}`}
            aria-labelledby={`project-tab-${project.slug}`}
          >
            <div className="project-folder-stage">
              <ReadingMorphCard
                key={project.slug}
                className="project-morph-card"
                title={project.name}
                author={project.roleBadge ? `${project.subtitle} · ${project.roleBadge}` : project.subtitle}
                synopsis={project.impactSummary ?? project.description}
                stats={getProjectStats(project)}
                scenes={[{ src: project.screenshot, alt: `Preview ${project.name}` }]}
                resumeLabel="Case Study"
                onResume={() => onOpenProject(project)}
                imageFit="contain"
                roleDescription="project card"
                width="100%"
                height="var(--project-folder-card-h, 436px)"
                fontHref={null}
              />
              <p className="project-folder-caption">
                Hover atau tap kartu untuk morph preview — screenshot tampil utuh tanpa terpotong.
              </p>
            </div>

            <div className="project-folder-info">
              <div className="project-folder-topbar">
                <div className="project-folder-kicker">
                  <span className="project-index">
                    Folder {String(selected + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                  {project.roleBadge ? <span className="project-role-badge">{project.roleBadge}</span> : null}
                </div>
                <div className="project-folder-pager">
                  <button
                    type="button"
                    className="project-folder-nav-btn"
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="project-folder-nav-btn"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                  >
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="project-folder-head">
                <h3>{project.name}</h3>
                <strong>{project.subtitle}</strong>
              </div>

              <p className="project-folder-summary" lang="id">
                {project.impactSummary ?? project.description}
              </p>

              <ul className="project-folder-highlights" lang="id">
                {project.features.slice(0, 3).map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="project-folder-tags" aria-label={`Technologies used in ${project.name}`}>
                {project.tech.slice(0, 6).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
                {extraTechCount > 0 ? <span className="is-more">+{extraTechCount}</span> : null}
              </div>

              <div className="project-folder-actions">
                <PearlButton size="md" variant="primary" onClick={() => onOpenProject(project)}>
                  <FileText size={15} aria-hidden="true" /> Case Study
                </PearlButton>
                <PearlButton size="md" variant="secondary" href={project.live} target="_blank" rel="noopener noreferrer">
                  Live Demo <ArrowUpRight size={15} aria-hidden="true" />
                </PearlButton>
                <PearlButton size="md" variant="secondary" href={project.repo} target="_blank" rel="noopener noreferrer">
                  <Code2 size={15} aria-hidden="true" /> Source Code
                </PearlButton>
              </div>
            </div>
          </div>
        </div>

        <div className="projects-footer-note">
          <span>TEGO SAPUTRA</span>
          <span>{count} projects / Web development</span>
        </div>
      </SectionReveal>
    </section>
  )
}
