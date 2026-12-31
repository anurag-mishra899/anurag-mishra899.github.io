import { useState } from 'react'
import { education, experience } from '../data/experience'
import type { Role } from '../data/types'
import { Reveal, Section } from './Section'

/** Highlights shown per role before "Show more". */
const VISIBLE = 2

export function Experience() {
  return (
    <Section id="experience" label="Career" title="Professional experience">
      <ol>
        {experience.map((role, i) => (
          <Reveal as="li" key={`${role.company}-${role.start}`}>
            <RoleItem role={role} current={i === 0 && role.end.toLowerCase() === 'present'} />
          </Reveal>
        ))}
      </ol>

      {education.length > 0 && (
        <Reveal className="mt-2 grid gap-x-10 md:grid-cols-[11rem_minmax(0,1fr)]">
          <p className="text-[0.8rem] font-bold tracking-[0.06em] text-ink uppercase md:pt-0.5">Education</p>
          <ul className="mt-1 border-l border-transparent md:mt-0 md:pl-10">
            {education.map((e) => (
              <li key={e.school} className="text-[1rem]">
                <span className="font-bold text-ink">{e.degree}</span>
                <span className="text-muted">
                  {' '}
                  — {e.school}, {e.start}–{e.end}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  )
}

function RoleItem({ role, current }: { role: Role; current: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? role.highlights : role.highlights.slice(0, VISIBLE)
  const hidden = role.highlights.length - VISIBLE

  return (
    <div className="grid gap-x-10 md:grid-cols-[11rem_minmax(0,1fr)]">
      <p className="pb-1.5 text-[0.92rem] font-semibold text-accent md:pt-1 md:pb-0">
        {role.start} – {role.end}
      </p>
      <div className="relative border-l border-line-strong pb-9 pl-7 md:pl-10">
        <span
          aria-hidden
          className={
            'absolute top-[0.55rem] -left-[6px] size-[11px] border-2 ' +
            (current ? 'border-accent bg-accent' : 'border-line-strong bg-bg')
          }
        />
        <h3 className="text-[1.25rem] leading-tight font-bold text-ink">
          {role.company}
          <span className="font-semibold text-muted"> · {role.title}</span>
        </h3>
        <ul className="mt-3 space-y-2">
          {shown.map((h, j) => (
            <li key={j} className="flex gap-3 text-[0.98rem] leading-relaxed text-ink-soft">
              <span className="mt-[0.6rem] size-1.5 shrink-0 bg-line-strong" aria-hidden />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            className="mt-2 ml-[1.125rem] text-[0.92rem] font-semibold text-accent hover:underline hover:underline-offset-4"
          >
            {expanded ? 'Show less' : `Show ${hidden} more`}
          </button>
        )}
      </div>
    </div>
  )
}
