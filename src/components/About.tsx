import { site } from '../data/site'
import { Reveal, Section } from './Section'

export function About() {
  return (
    <Section id="about" label="About" title="From research ideas to systems people rely on">
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="space-y-4 lg:col-span-7">
          {site.about.paragraphs.map((p, i) => (
            <p key={i} className="font-serif text-[1.25rem] leading-[1.6] text-ink md:text-[1.35rem]">
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={100} className="lg:col-span-5">
          <dl className="grid grid-cols-2 gap-px border border-line bg-line">
            {site.about.facts.map((f) => (
              <div key={f.label} className="bg-bg p-4">
                <dt className="text-[0.78rem] font-semibold tracking-[0.06em] text-muted uppercase">{f.label}</dt>
                <dd className="mt-1 text-[0.98rem] leading-snug font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
