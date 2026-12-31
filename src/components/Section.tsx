import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'
import { cx } from '../lib/utils'

interface SectionProps {
  id: string
  /** Small uppercase label above the title. */
  label: string
  title: ReactNode
  intro?: ReactNode
  /** Optional element aligned to the right of the heading (e.g. a link). */
  aside?: ReactNode
  /** Background band: plain white or light grey. */
  tone?: 'white' | 'fog'
  children: ReactNode
}

/** Full-width band with an accent rule, kicker, bold heading and optional intro. */
export function Section({ id, label, title, intro, aside, tone = 'white', children }: SectionProps) {
  const headRef = useReveal<HTMLDivElement>()
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cx('py-14 md:py-20', tone === 'fog' ? 'bg-fog' : 'bg-bg')}
    >
      <div className="container-page">
        <div
          ref={headRef}
          className="reveal mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-3xl">
            <span className="rule" aria-hidden />
            <p className="kicker mt-4">{label}</p>
            <h2
              id={`${id}-title`}
              className="mt-1.5 text-[1.85rem] leading-[1.15] font-bold tracking-[-0.01em] text-ink md:text-[2.25rem]"
            >
              {title}
            </h2>
            {intro && <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">{intro}</p>}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}

/** Wrapper that fades its children in on scroll. */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'article'
}) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag
      ref={ref as never}
      className={cx('reveal', className)}
      style={{ ['--reveal-delay' as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
