import { useEffect, useState } from 'react'
import aissa from '@/assets/aissa-thumb.png'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Intro() {
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem('portfolio-intro') } catch { return true }
  })
  const [leaving, setLeaving] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!visible) return
    try { sessionStorage.setItem('portfolio-intro', 'shown') } catch { /* Ignore. */ }
    const leave = window.setTimeout(() => setLeaving(true), reduced ? 60 : 1250)
    const done = window.setTimeout(() => setVisible(false), reduced ? 120 : 1750)
    return () => { window.clearTimeout(leave); window.clearTimeout(done) }
  }, [visible, reduced])

  if (!visible) return null
  return (
    <div className={leaving ? 'cx-intro leaving' : 'cx-intro'} role="presentation" onClick={() => setVisible(false)}>
      <div className="cx-intro-disc"><img src={aissa} alt="" width={96} height={96} /></div>
      <p className="cx-intro-title">Aissa</p>
      <p className="cx-intro-sub mono">loading profile</p>
      <div className="cx-intro-bar"><i /></div>
    </div>
  )
}
