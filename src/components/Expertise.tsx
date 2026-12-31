import { certifications, coreTools, skills } from '../data/skills'
import { Reveal, Section } from './Section'

export function Expertise() {
  return (
    <Section id="expertise" tone="fog" label="Expertise" title="Technical expertise">
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((cat, i) => (
          <Reveal key={cat.title} delay={(i % 3) * 50} className="bg-surface">
            <div className="h-full border-t-[3px] border-accent p-5 md:p-6">
              <h3 className="text-[1.08rem] font-bold text-ink">{cat.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{cat.items.join(' · ')}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-[0.8rem] font-bold tracking-[0.06em] text-ink uppercase">Core toolkit</h3>
          <p className="mt-2 text-[1rem] font-semibold text-ink-soft">{coreTools.join(' · ')}</p>
        </div>
        <div>
          <h3 className="text-[0.8rem] font-bold tracking-[0.06em] text-ink uppercase">Certifications</h3>
          <p className="mt-2 text-[0.98rem] text-ink-soft">{certifications.join(' · ')}</p>
        </div>
      </Reveal>
    </Section>
  )
}
