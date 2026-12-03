import { useEffect, useState } from 'react'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const terminalLines = [
  '$ whoami', 'aissa_dahmani, AI and software developer',
  '$ cat focus.txt', 'deep learning · LLM agents · MLOps · backend systems',
  '$ cat how_i_think.txt', 'define first, prototype fast, measure honestly.',
  '$ ./ship --now', '✔ building and shipping useful systems',
]

function TerminalLine({ text }: { text: string }) {
  if (text.startsWith('$ ')) {
    return (
      <>
        <span className="terminal-prompt">$</span>{' '}
        <span className="terminal-command">{text.slice(2)}</span>
      </>
    )
  }
  if (text.startsWith('✔')) {
    return <span className="terminal-success">{text}</span>
  }
  return <span className="terminal-output">{text}</span>
}

export function About() {
  const [line, setLine] = useState(0)
  const [character, setCharacter] = useState(0)
  const [text, setText] = useState('')
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) {
      const timer = window.setTimeout(() => { setLine(terminalLines.length); setText(terminalLines.join('\n')) }, 0)
      return () => window.clearTimeout(timer)
    }
    if (line >= terminalLines.length) {
      const timer = window.setTimeout(() => { setLine(0); setCharacter(0); setText('') }, 1800)
      return () => window.clearTimeout(timer)
    }
    if (character < terminalLines[line].length) {
      const timer = window.setTimeout(() => {
        setText((value) => value + terminalLines[line][character])
        setCharacter((value) => value + 1)
      }, 24)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => {
      setLine((value) => value + 1)
      setCharacter(0)
      setText((value) => value + '\n')
    }, 350)
    return () => window.clearTimeout(timer)
  }, [line, character, reduced])
  return <Section id="about" label="// 01 · about" title="A little context">
    <div className="about-grid">
      <div className="about-copy"><p className="about-kicker mono">AI ENGINEERING / ALGERIA</p><p>{profile.bio}</p><p className="about-community">Developer focused on AI, software, and open-source work</p></div>
      <div className="terminal-card" aria-label="Typing introduction terminal">
        <div className="terminal-chrome">
          <div className="terminal-dots" aria-hidden="true"><span /><span /><span /></div>
          <b className="mono">aissa@portfolio</b>
          <span className="terminal-state"><i /> live</span>
        </div>
        <pre aria-live="polite">
          {text.split('\n').map((line, index) => (
            <span className="terminal-line" key={`${index}-${line}`}>
              <TerminalLine text={line} />
            </span>
          ))}
          <span className="terminal-caret" />
        </pre>
      </div>
    </div>
    <div className="principles-grid">
      <article><span>01</span><h3>Learn deliberately</h3><p>Study the idea, then make it concrete.</p></article>
      <article><span>02</span><h3>Build honestly</h3><p>Measure what matters and expose tradeoffs.</p></article>
      <article><span>03</span><h3>Share clearly</h3><p>Turn useful knowledge into simple explanations.</p></article>
    </div>
  </Section>
}
