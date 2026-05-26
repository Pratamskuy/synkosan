import { useEffect, useState } from 'react'
import './App.css'
import PixelBlast from './component/PixelBlast'
import ShapeGrid from './component/ShapeGrid'
import { div } from 'three/tsl'
// 1. Array untuk animasi boot komputer jadul
const bootLines = [
  'SYNKOSAN BOOT SEQUENCE',
  'INITIALIZING WEB DEVELOPMENT ENGINE',
  'LOAD: UX / UI / CMS / PERFORMANCE',
  'SYNCING MAINTENANCE PIPELINE',
  'SYSTEM READY'
]

// 2. Daftar kata yang akan berganti secara berkala di bagian Hero
const words = ['NEEDS', 'GOALS', 'PASSION', 'VIBES']

function App() {
  // --- STATE ANIMASI BOOT SCREEN ---
  const [lineCount, setLineCount] = useState(0)
  const [bootVisible, setBootVisible] = useState(true)

  // --- STATE ANIMASI TEKS BERGANTI (HERO) ---
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [fade, setFade] = useState(true)

  // --- EFFECT 1: Mengatur Timer Layar Boot ---
  useEffect(() => {
    if (lineCount < bootLines.length) {
      const lineTimer = window.setTimeout(() => setLineCount((count) => count + 1), 500)
      return () => window.clearTimeout(lineTimer)
    }

    const hideTimer = window.setTimeout(() => setBootVisible(false), 1200)
    return () => window.clearTimeout(hideTimer)
  }, [lineCount])

  // --- EFFECT 2: Mengatur Pergantian Kata Berkala ---
  useEffect(() => {
    const wordId = setInterval(() => {
      setFade(false) // Mulai efek memudar keluar (fade out)
      
      setTimeout(() => {
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length)
        setFade(true) // Mulai efek muncul kembali (fade in)
      }, 300) // Durasi transisi keluar (300ms)

    }, 3000) // Ganti kata setiap 3 detik

    return () => clearInterval(wordId)
  }, [])

  return (
    // `.app-shell`: Pembungkus utama seluruh aplikasi
    <div className="app-shell">
      {/* 3. LAYAR BOOT SCREEN */}
      <div className={`boot-screen ${bootVisible ? '' : 'boot-screen-hidden'}`}>
        
        <div className="boot-status">
          <PixelBlast
              variant="circle"
              pixelSize={6}
              color="#33ff00"
              patternScale={3}
              patternDensity={1.2}
              pixelSizeJitter={0.5}
              enableRipples
              rippleSpeed={0.4}
              rippleThickness={0.12}
              rippleIntensityScale={1.5}
              liquid
              liquidStrength={0.12}
              liquidRadius={1.2}
              liquidWobbleSpeed={5}
              speed={0.6}
              edgeFade={0.25}
              transparent
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            />
          <span className="boot-brand">SYNKOSAN</span>
          <div className="boot-messages">
            {bootLines.slice(0, lineCount).map((line, index) => (
              <p key={index}>{line}</p>
            ))}
            {lineCount < bootLines.length && <p className="boot-cursor">▉</p>}
          </div>
        </div>
      </div>
      {/* 4. KONTEN UTAMA WEBSITE */}
      <main className="page-grid">

        {/* HERO SECTION */}
        <header className="hero-panel">
          {/* SISI KIRI HERO: Teks Utama & Tombol Aksi */}
          <div className="hero-copy">
            <span className="eyebrow">synkosan at your service</span>
            <h1>
              Synkosan builds and maintains websites that match your{' '}
              <span className={`changing-text ${fade ? 'fade-in' : 'fade-out'}`}>
                {words[currentWordIndex]}
              </span>
            </h1>
            <p>
              We create custom company profiles, portfolios, and branded microsites that launch quickly and stay secure with ongoing maintenance and performance tuning.
            </p>
            <div className="hero-actions">
              <a href="https://wa.me/087762006122" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Get started
              </a>
              <a href="#services" className="btn btn-secondary">
                Explore services
              </a>
            </div>
          </div>

          {/* SISI KANAN HERO: Kartu Status Live */}
          <div className="hero-preview">
            <div className="hero-card">
              {/* Bagian Atas Kartu: Status Utama */}
              <div className="hero-card-header">
                <span>Live status</span>
                <strong>24/7 maintenance ready</strong>
              </div>
              
              {/* Bagian Tengah Kartu: Info Angka */}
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
              
              {/* Bagian Bawah Kartu: List Layanan */}
              <div className="hero-card-list">
                <span>Web development</span>
                <span>Performance tuning</span>
                <span>Content updates</span>
              </div>
              
            </div>
          </div>
        </header>

        {/* SECTION 2: Layanan Kami */}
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

        {/* SECTION 3: Fitur Unggulan */}
        <section className="feature-panel">
          <div>
            <h2>We build both style and trust</h2>
            <p>
             We always make sure to communicate clearly, be transparent about timelines, and provide practical updates so you know exactly what to expect at every stage of the project.
            </p>
          </div>
          <div className="feature-list">
            <div>
              <strong>Command-line care</strong>
              <p>Clear communication, structured project milestones, and practical updates.</p>
            </div>
            <div>
              <strong>Visual identity</strong>
              <p>Bold headings, CRT-inspired glow, and design that stands apart.</p>
            </div>
            <div>
              <strong>Operational uptime</strong>
              <p>Monitoring, backups, and proactive maintenance for every release.</p>
            </div>
          </div>
        </section>

        {/* SECTION 4: Call To Action */}
        <section className="cta-panel">
          <div>
            <span className="eyebrow">Ready for your next website</span>
            <h2>Launch your company profile with Synkosan.</h2>
          </div>
          <a href="https://wa.me/087762006122" target='_blank' className="btn btn-primary">Contact us</a>
        </section>
      </main>
    </div>
  )
}

export default App