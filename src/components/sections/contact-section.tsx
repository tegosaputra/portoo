import type { FormEvent } from "react"
import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Check, Copy, Mail, Send } from "lucide-react"
import { SectionReveal } from "@/components/section-reveal"
import { PearlButton } from "@/components/ui/pearl-button"
import { profile, socials } from "@/data/portfolio"
import { staggerContainer, staggerItem } from "@/lib/motion"

export function ContactSection() {
  const reduced = useReducedMotion()
  const [toast, setToast] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)
  const configured = Boolean(profile.formspreeEndpoint)
  const contactSocials = socials.filter((social) => social.label.toLowerCase() !== "email")

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      const textarea = document.createElement("textarea")
      textarea.value = profile.email
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    const form = event.currentTarget
    const data = Object.fromEntries(new window.FormData(form))
    const payload = {
      name: String(data.name || "").trim(),
      email: String(data.email || "").trim(),
      projectType: String(data.project_type || "web_dev").trim(),
      message: String(data.message || "").trim(),
      source: "tego-saputra-portfolio",
      _gotcha: String(data._gotcha || "").trim(),
    }

    if (!form.reportValidity() || !payload.name || !payload.email || !payload.message) {
      setToast("Please enter your name, email address, and project details.")
      return
    }
    if (payload._gotcha) {
      setToast("Message not sent. Please reload the page and try again.")
      return
    }
    if (!configured) {
      setToast("Messaging is temporarily unavailable. Please try again later.")
      return
    }

    setSubmitting(true)
    setToast("")
    try {
      const response = await fetch(profile.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      })
      if (response.status === 429) {
        setToast("Message not sent. Too many requests; please wait a moment and try again.")
        return
      }
      if (!response.ok) throw new Error("Form request failed")
      form.reset()
      setToast("Message sent. I’ll reply to your email soon!")
    } catch {
      setToast("Message not sent. Please try again. Your details have been kept in the form.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-shell contact-section">
      <SectionReveal className="paper-sheet contact-paper">
        <div className="contact-hero-heading">
          <div>
            <p className="section-kicker">Contact / Collaboration</p>
            <h2>Work<br />with me.</h2>
            <p className="contact-hero-copy">
              Open to software engineering roles, select freelance projects, and meaningful technical collaborations. Reach out directly or share your brief below.
            </p>
          </div>
          <aside className="contact-card">
            <div className="contact-card-heading">
              <span>Contact me</span>
              <Check size={18} />
            </div>
            <div className="contact-email-row">
              <a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a>
              <PearlButton
                size="sm"
                variant="secondary"
                className="copy-email-pearl"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? "Email copied!" : "Copy Email"}</span>
              </PearlButton>
            </div>
            {contactSocials.map(({ label, handle, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                <Icon size={17} aria-hidden="true" /> {label}{handle && ` / ${handle}`}
              </a>
            ))}
          </aside>
        </div>

        <div className="contact-divider" />

        <div className="contact-work-grid">
          <div className="inquiry-form-wrap">
            <div className="folder-tab contact-folder-tab">Inquiry.form</div>
            <div className="inquiry-form-panel">
              <p className="form-status">
                {configured ? "Send a message directly from this form." : "Messaging is temporarily unavailable. Please try again later."}
              </p>
              <motion.form
                className="contact-form"
                onSubmit={submit}
                aria-busy={submitting}
                initial={reduced ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
              >
                <div hidden aria-hidden="true">
                  <label>
                    Leave this field empty
                    <input name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
                <div className="contact-form-two-col">
                  <motion.label variants={staggerItem}>
                    Name
                    <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
                  </motion.label>
                  <motion.label variants={staggerItem}>
                    Email address
                    <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                  </motion.label>
                </div>
                <motion.label variants={staggerItem}>
                  Project type
                  <select name="project_type" defaultValue="web_dev">
                    <option value="web_dev">Web development</option>
                    <option value="ui_design">UI/UX design</option>
                    <option value="full_stack">Full-stack application</option>
                    <option value="consulting">Technical consulting</option>
                  </select>
                </motion.label>
                <motion.label variants={staggerItem}>
                  Project details
                    <textarea name="message" aria-label="Message" rows={5} placeholder="Describe your project, timeline, and goals..." required />
                </motion.label>
                <motion.div className="contact-submit-row" variants={staggerItem}>
                  <PearlButton size="md" variant="primary" type="submit" disabled={submitting || !configured}>
                    <Send size={15} aria-hidden="true" /> {submitting ? "Sending" : "Send message"}
                  </PearlButton>
                </motion.div>
              </motion.form>
              {toast ? <div className="form-toast" role="status">
                {toast}
              </div> : null}
            </div>
          </div>

          <aside className="contact-side-info">
            <div className="status-card">
              <div className="status-card-heading"><span /> <h3>Current status</h3></div>
              <p>Currently <strong>available</strong> for freelance projects, internships, and full-time engineering opportunities.</p>
              <div className="status-tags"><span>Full-Stack</span><span>Frontend &amp; API</span></div>
            </div>
            <div className="operating-base">
              <span>Operating base</span>
              <strong>Indonesia,<br />GMT+7</strong>
              <small>Available for remote &amp; on-site collaboration</small>
            </div>
          </aside>
        </div>
      </SectionReveal>
    </section>
  )
}
