import { useEffect, useState } from 'react'
import './App.css'

const bootLines = [
  'SYNKOSAN BOOT SEQUENCE',
  'INITIALIZING WEB DEVELOPMENT ENGINE',
  'LOAD: UX / UI / CMS / PERFORMANCE',
  'SYNCING MAINTENANCE PIPELINE',
  'SYSTEM READY'
]

function App() {
  const [lineCount, setLineCount] = useState(0)
  const [bootVisible, setBootVisible] = useState(true)

  useEffect(() => {
    if (lineCount < bootLines.length) {
      const lineTimer = window.setTimeout(() => setLineCount((count) => count + 1), 500)
      return () => window.clearTimeout(lineTimer)
    }

    const hideTimer = window.setTimeout(() => setBootVisible(false), 1200)
    return () => window.clearTimeout(hideTimer)
  }, [lineCount])

  return (
    <div className="app-shell">
      <div className={`boot-screen ${bootVisible ? '' : 'boot-screen-hidden'}`}>
        <div className="boot-status">
          <span className="boot-brand">SYNKOSAN</span>
          <div className="boot-messages">
            {bootLines.slice(0, lineCount).map((line, index) => (
              <p key={index}>{line}</p>
            ))}
            {lineCount < bootLines.length && <p className="boot-cursor">▉</p>}
          </div>
        </div>
      </div>

      <main className="page-grid">
        <header className="hero-panel">
          <div className="hero-copy">
            <span className="eyebrow">synkosan at your service</span>
            <h1>Synkosan builds and maintains websites that feel alive.</h1>
            <p>
              We craft resilient company profiles, business websites and digital
              experiences with analog-digital polish, reliable maintenance, and
              a voice that commands trust.
            </p>
            <div className="hero-actions">
              <a href="#services" className="btn btn-primary">Request a quote</a>
              <a href="#services" className="btn btn-secondary">Explore services</a>
            </div>
          </div>

          <div className="hero-preview">
            <div className="hero-card">
              <div className="hero-card-header">
                <span>Live status</span>
                <strong>24/7 maintenance ready</strong>
              </div>
              <div className="hero-card-grid">
                <div>
                  <p>Uptime</p>
                  <strong>99.98%</strong>
                </div>
                <div>
                  <p>Deploys</p>
                  <strong>Weekly</strong>
                </div>
              </div>
              <div className="hero-card-list">
                <span>Web development</span>
                <span>Performance tuning</span>
                <span>Content updates</span>
              </div>
            </div>
          </div>
        </header>

        <section id="services" className="service-grid">
          <article className="service-card">
            <span className="card-tag">Development</span>
            <h2>Website creation</h2>
            <p>
              Custom company profiles, product pages and branded microsites that
              launch quickly and stay secure.
            </p>
          </article>
          <article className="service-card">
            <span className="card-tag">Maintenance</span>
            <h2>Ongoing support</h2>
            <p>
              Regular updates, backups, and monitoring so your site stays fast,
              safe and always online.
            </p>
          </article>
          <article className="service-card">
            <span className="card-tag">Optimization</span>
            <h2>Performance tuning</h2>
            <p>
              A/V-ready assets, responsive builds, and smooth interactions that
              keep customers engaged.
            </p>
          </article>
        </section>

        <section className="feature-panel">
          <div>
            <h2>Analog spirit. Digital reliability.</h2>
            <p>
              Synkosan brings vintage tech atmosphere to modern websites, using a
              clean development workflow with dependable maintenance and fast
              iteration.
            </p>
          </div>
          <div className="feature-list">
            <div>
              <strong>Command-line care</strong>
              <p>Clear communication, structured project milestones, and practical
              updates.</p>
            </div>
            <div>
              <strong>Visual identity</strong>
              <p>Bold headings, CRT-inspired glow, and design that stands apart.
              </p>
            </div>
            <div>
              <strong>Operational uptime</strong>
              <p>Monitoring, backups, and proactive maintenance for every release.</p>
            </div>
          </div>
        </section>

        <section className="cta-panel">
          <div>
            <span className="eyebrow">Ready for your next website</span>
            <h2>Launch your company profile with Synkosan.</h2>
          </div>
          <a href="mailto:hello@synkosan.com" className="btn btn-primary">Contact us</a>
        </section>
      </main>
    </div>
  )
}

export default App
