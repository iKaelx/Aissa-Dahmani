import { useEffect, useState, type PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { profile } from '@/data/profile'
import { useGithub } from '@/hooks/useGithub'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import aissa from '@/assets/aissa.png'

const roles = ['AI & Software Developer', 'Backend & Agent Engineer', 'Open-Source Builder']

const chapters = [
  { n: 'I', title: 'The Builder', text: 'Turning AI ideas into reliable applications and production-minded systems.' },
  { n: 'II', title: 'The Engineer', text: 'Working across Python, APIs, databases, ML workflows, and modern web products.' },
  { n: 'III', title: 'The Developer', text: 'Shipping practical repositories, improving them continuously, and sharing what works.' },
]

// Deterministic "dust" so the layout never jumps between renders.
const motes = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  size: 2 + (i % 3),
  delay: `${(i * 0.9) % 9}s`,
  duration: `${9 + (i % 5) * 2}s`,
}))

export function Hero() {
  const github = useGithub()
  const reduced = useReducedMotion()
  const [role, setRole] = useState(0)
  const numbers = github ?? profile.githubFallback

  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setRole((value) => (value + 1) % roles.length), 2800)
    return () => window.clearInterval(timer)
  }, [reduced])

  // Gentle pointer parallax for the character.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 70, damping: 16 })
  const sy = useSpring(py, { stiffness: 70, damping: 16 })
  const charX = useTransform(sx, [-1, 1], [-16, 16])
  const charY = useTransform(sy, [-1, 1], [-10, 10])
  const onMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType === 'touch') return
    px.set((event.clientX / window.innerWidth - 0.5) * 2)
    py.set((event.clientY / window.innerHeight - 0.5) * 2)
  }

  return (
    <section id="top" className="cx-hero" onPointerMove={onMove}>
      <div className="cx-motes" aria-hidden="true">
        {motes.map((mote, index) => (
          <i key={index} style={{ left: mote.left, width: mote.size, height: mote.size, animationDelay: mote.delay, animationDuration: mote.duration }} />
        ))}
      </div>
      <p className="cx-watermark" aria-hidden="true">PORTFOLIO</p>

      <div className="cx-hero-grid">
        {/* ── left: title card ── */}
        <motion.div
          className="cx-title-card"
          initial={reduced ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <p className="cx-series mono">PORTFOLIO <b>·</b> VOL. 01</p>
          <h1 className="cx-name">
            <span className="cx-name-main"><em>A</em>ISSA</span>
            <span className="cx-name-sign" aria-label="Dahmani">Dahmani</span>
          </h1>

          <dl className="cx-meta">
            <div><dt>Rank /</dt><dd className="cx-stars" aria-label="Four stars">✦ ✦ ✦ ✦</dd></div>
            <div><dt>Class /</dt><dd>{roles[role]}</dd></div>
            <div><dt>Origin /</dt><dd>{profile.location}</dd></div>
            <div><dt>Guild /</dt><dd>iKaelx · GitHub</dd></div>
          </dl>

          <p className="cx-tagline">{profile.tagline}</p>

          <div className="cx-actions">
            <a className="cx-btn cx-btn-primary" href="#projects"><span>Enter the codex</span><i aria-hidden="true">△</i></a>
            <a className="cx-btn" href="#contact"><span>Say hello</span><i aria-hidden="true">○</i></a>
          </div>
          <div className="cx-socials">
            <a href={profile.github} aria-label="GitHub"><BrandIcon brand="github" width={17} height={17} /></a>
            <a href={profile.linkedin} aria-label="LinkedIn"><BrandIcon brand="linkedin" width={17} height={17} /></a>
            <a href={profile.instagramUrl} aria-label="Instagram"><BrandIcon brand="instagram" width={17} height={17} /></a>
          </div>
        </motion.div>

        {/* ── centre: the character ── */}
        <div className="cx-stage">
          <div className="cx-halo" aria-hidden="true" />
          <motion.div
            className="cx-portrait"
            style={reduced ? undefined : { x: charX, y: charY }}
            initial={reduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <img src={aissa} alt="Illustration of Aissa: a young developer with round glasses and messy brown hair, sipping a drink in an oversized sweater" width={1024} height={1024} />
          </motion.div>
          <div className="cx-nameplate">
            <span className="cx-nameplate-name"><em>A</em>issa</span>
            <span className="cx-nameplate-role mono">{roles[role]}</span>
          </div>
        </div>

        {/* ── right: chapters + ledger ── */}
        <motion.aside
          className="cx-side"
          initial={reduced ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <ol className="cx-chapters">
            {chapters.map((chapter) => (
              <li key={chapter.n}>
                <span className="cx-chapter-n">{chapter.n}</span>
                <h2>{chapter.title}</h2>
                <p>{chapter.text}</p>
              </li>
            ))}
          </ol>
          <dl className="cx-ledger" aria-label="GitHub statistics">
            <div><dt>Repositories</dt><i /><dd>{numbers.repos}</dd></div>
            <div><dt>Followers</dt><i /><dd>{numbers.followers}</dd></div>
            <div><dt>Stars</dt><i /><dd>{numbers.stars}</dd></div>
          </dl>
        </motion.aside>
      </div>

      <a href="#about" className="cx-scroll mono" aria-label="Scroll to about">scroll <span>▾</span></a>
    </section>
  )
}
