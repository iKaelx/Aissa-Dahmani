import type { ReactNode } from 'react'
import { roman } from '@/lib/roman'

/** label looks like "// 02 · projects" — the number becomes a roman chapter mark. */
export function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  const match = label.match(/(\d+)\s*·\s*(.+)$/)
  const chapter = match ? roman(Number(match[1])) : null
  const name = match ? match[2] : label
  return (
    <section className="section" id={id}>
      <div className="container">
        <header className="section-heading">
          <p className="section-label mono">
            {chapter && <span className="chapter-mark">{chapter}</span>}
            <span className="chapter-name">{name}</span>
          </p>
          <h2>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  )
}
