import { Section } from '@/components/ui/Section'
import { timeline } from '@/data/timeline'
export function Timeline() {
  return <Section id="timeline" label="// 04 · journey" title="Along the way">
    <div className="timeline">
      {timeline.map((item, index) => (
        <article key={item.title}>
          <div className="timeline-meta">
            <span className="timeline-dot" aria-hidden="true" />
            <span className="mono">0{index + 1}</span>
            <span className="mono">{item.period}</span>
          </div>
          <div className="timeline-content">
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </div>
        </article>
      ))}
    </div>
  </Section>
}
