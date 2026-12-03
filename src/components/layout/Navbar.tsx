import { useCallback, useEffect, useState } from 'react'
import { Command, Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { profile } from '@/data/profile'
import { roman } from '@/lib/roman'
import aissa from '@/assets/aissa-thumb.png'

const tabs = [
  { label: 'Profile', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Stack', id: 'stack' },
  { label: 'Journey', id: 'timeline' },
  { label: 'Contact', id: 'contact' },
]

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('top')
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const scroll = () => {
      setScrolled(window.scrollY > 24)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total ? window.scrollY / total * 100 : 0)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    window.addEventListener('scroll', scroll, { passive: true }); scroll()
    return () => { window.removeEventListener('scroll', scroll); observer.disconnect() }
  }, [])

  // Q / E flip through the tabs, like shoulder buttons on a game menu.
  const step = useCallback((direction: 1 | -1) => {
    const index = tabs.findIndex((tab) => tab.id === active)
    const next = tabs[(Math.max(index, 0) + direction + tabs.length) % tabs.length]
    document.getElementById(next.id)?.scrollIntoView({ behavior: 'smooth' })
  }, [active])

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      if (document.querySelector('.modal-backdrop')) return
      if (event.key.toLowerCase() === 'q') step(-1)
      if (event.key.toLowerCase() === 'e') step(1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [step])

  return <>
    <div className="scroll-progress" style={{ width: `${progress}%` }} />
    <header className={scrolled ? 'cx-nav scrolled' : 'cx-nav'}>
      <nav className="cx-nav-inner" aria-label="Main navigation">
        <a className="cx-monogram" href="#top" aria-label="Aissa Dahmani home">
          <img src={aissa} alt="" width={40} height={40} />
        </a>
        <div className="cx-tabs">
          <kbd className="cx-key" aria-hidden="true" title="Previous tab">Q</kbd>
          {tabs.map((tab) => (
            <a key={tab.id} className={active === tab.id ? 'cx-tab active' : 'cx-tab'} href={`#${tab.id}`}>
              {tab.label}
            </a>
          ))}
          <kbd className="cx-key" aria-hidden="true" title="Next tab">E</kbd>
        </div>
        <div className="cx-nav-actions">
          <button className="cx-icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button>
          <a className="cx-cv" href={profile.cvUrl} target="_blank" rel="noreferrer">CV</a>
          <button className="cx-icon-btn cx-palette" onClick={onOpenPalette} aria-label="Open command palette"><Command size={14} /><span className="mono">K</span></button>
          <button className="cx-icon-btn cx-burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </nav>
    </header>
    {open && (
      <div className="cx-mobile-menu">
        {tabs.map((tab, index) => (
          <a key={tab.id} onClick={() => setOpen(false)} href={`#${tab.id}`}>
            <span className="mono">{roman(index + 1)}</span>{tab.label}
          </a>
        ))}
      </div>
    )}
  </>
}
