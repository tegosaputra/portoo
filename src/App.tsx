import { useCallback, useEffect, useMemo, useState } from "react"
import { ArrowUp } from "lucide-react"
import { FlickeringGrid } from "@/components/background/FlickeringGrid"
import { Header } from "@/components/layout/header"
import { CvModal, ProjectModal } from "@/components/modals/portfolio-modals"
import { ScrollProgress } from "@/components/scroll-progress"
import { AboutSection } from "@/components/sections/about-section"
import { CertificateSection } from "@/components/sections/certificate-section"
import { ContactSection } from "@/components/sections/contact-section"
import { HeroSection } from "@/components/sections/hero-section"
import { BlueprintPreloader } from "@/components/ui/blueprint-preloader"
import { ProjectsSection } from "@/components/sections/projects-section"
import { TechSection } from "@/components/sections/tech-section"
import { profile } from "@/data/portfolio"
import type { Project } from "@/data/types"
import { useLenis } from "@/hooks/use-lenis"
import { scrollTop, setLenis } from "@/lib/scroll"

function App() {
  const year = useMemo(() => new Date().getFullYear(), [])
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [certificateOpen, setCertificateOpen] = useState(false)
  const [showCv, setShowCv] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [introExiting, setIntroExiting] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const closeProject = useCallback(() => setActiveProject(null), [])
  const closeCv = useCallback(() => setShowCv(false), [])
  const handleIntroExit = useCallback(() => setIntroExiting(true), [])
  const handleIntroComplete = useCallback(() => {
    setIntroExiting(true)
    setIntroDone(true)
  }, [])
  const hasModal = Boolean(activeProject || certificateOpen || showCv)
  const introBlocking = !introExiting && !introDone

  const { lenisRef } = useLenis()

  useEffect(() => {
    setLenis(lenisRef.current)
  }, [lenisRef])

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > window.innerHeight * 0.7)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    document.body.classList.toggle("modal-open", hasModal)
    document.body.classList.toggle("preloader-open", introBlocking)
    if (hasModal || introBlocking) {
      lenis?.stop()
    } else {
      lenis?.start()
    }

    return () => {
      document.body.classList.remove("modal-open")
      document.body.classList.remove("preloader-open")
      lenis?.start()
    }
  }, [hasModal, introBlocking, lenisRef])

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={() => {
          setIntroExiting(true)
          setIntroDone(true)
        }}
      >
        Skip to main content
      </a>
      {!introDone ? (
        <BlueprintPreloader
          name={profile.name}
          onExitStart={handleIntroExit}
          onComplete={handleIntroComplete}
        />
      ) : null}
      <FlickeringGrid />
      <ScrollProgress />
      <div inert={introBlocking || undefined}>
        <Header />
        <main id="main-content">
          <HeroSection onOpenProject={setActiveProject} />
          <AboutSection onOpenCv={() => setShowCv(true)} />
          <ProjectsSection onOpenProject={setActiveProject} />
          <CertificateSection onOpenChange={setCertificateOpen} />
          <TechSection />
          <ContactSection />
        </main>
        {showTop ? (
          <button className="scroll-top" type="button" onClick={scrollTop} aria-label="Scroll to top">
            <ArrowUp size={18} />
          </button>
        ) : null}
        <footer className="site-footer">
          <span>{profile.name}</span>
          <span>{year}</span>
          <span>Portfolio and selected work</span>
        </footer>
      </div>
      {activeProject ? (
        <ProjectModal project={activeProject} onClose={closeProject} />
      ) : null}
      {showCv ? <CvModal onClose={closeCv} /> : null}
    </>
  )
}

export default App
