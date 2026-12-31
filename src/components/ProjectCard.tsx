import type { ReactNode } from 'react'
import type { Project } from '../data/types'
import { cx } from '../lib/utils'
import { ArrowUpRight, GitHubIcon, PlusIcon } from './Icons'

interface ProjectCardProps {
  project: Project
  open: boolean
  onToggle: () => void
}

/**
 * Expandable project card. Collapsed: category, title and description.
 * Expanded: problem, approach, outcomes, stack and links.
 * All content comes from `src/data/projects.ts`.
 */
export function ProjectCard({ project, open, onToggle }: ProjectCardProps) {
  const panelId = `project-${project.id}-panel`
  const buttonId = `project-${project.id}-button`

  return (
    <article
      id={`project-${project.id}`}
      className={cx(
        'group/card border border-line bg-surface transition-[border-color,box-shadow] duration-300',
        open ? 'border-l-4 border-l-accent shadow-[0_10px_30px_-18px_rgb(0_0_0/0.25)]' : 'hover:border-line-strong',
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="grid w-full grid-cols-[1fr_auto] items-start gap-x-6 p-5 text-left md:px-7 md:py-6"
        >
          <span className="min-w-0">
            <span className="kicker block">
              {project.category}
              {project.year && <span className="font-normal text-muted"> · {project.year}</span>}
            </span>
            <span className="mt-1.5 block text-[1.3rem] leading-snug font-bold text-ink transition-colors group-hover/card:text-accent md:text-[1.45rem]">
              {project.title}
            </span>
            <span className="mt-1.5 block max-w-3xl text-[0.98rem] leading-relaxed text-muted">
              {project.description}
            </span>
          </span>

          <span
            aria-hidden
            className={cx(
              'mt-0.5 grid size-9 place-items-center border-2 transition-all duration-300',
              open ? 'border-accent bg-accent text-accent-ink' : 'border-ink text-ink group-hover/card:border-accent group-hover/card:text-accent',
            )}
          >
            <PlusIcon size={18} className={cx('transition-transform duration-300', open && 'rotate-45')} />
          </span>
        </button>
      </h3>

      <div id={panelId} role="region" aria-labelledby={buttonId} className="collapsible" data-open={open}>
        <div>
          <div
            className={cx(
              'grid grid-cols-1 gap-8 border-t border-line px-5 py-7 transition-opacity duration-500 md:px-7 lg:grid-cols-12 lg:gap-10',
              open ? 'opacity-100' : 'opacity-0',
            )}
            inert={!open}
          >
            {/* Problem + approach */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h4 className="text-[0.85rem] font-bold tracking-[0.06em] text-ink uppercase">The problem</h4>
                <p className="mt-3 text-[1.05rem] leading-[1.75] text-ink-soft">{project.problem}</p>
              </div>
              <div>
                <h4 className="text-[0.85rem] font-bold tracking-[0.06em] text-ink uppercase">Approach</h4>
                <ol className="mt-4 space-y-3">
                  {project.approach.map((step, i) => (
                    <li key={i} className="flex gap-4 text-[1.02rem] leading-relaxed text-ink-soft">
                      <span className="grid size-6 shrink-0 place-items-center bg-accent-soft text-[0.8rem] font-bold text-accent tabular-nums">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Outcomes, stack, links */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h4 className="text-[0.85rem] font-bold tracking-[0.06em] text-ink uppercase">Outcomes</h4>
                <dl className="mt-4 grid grid-cols-3 border-t-2 border-accent">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border-r border-b border-line px-3 py-4 last:border-r-0"
                      title={m.placeholder ? 'Placeholder — update in src/data/projects.ts' : undefined}
                    >
                      <dt className="sr-only">{m.label}</dt>
                      <dd>
                        <span
                          className={cx(
                            'block font-serif text-[1.7rem] leading-none font-semibold',
                            m.placeholder
                              ? 'text-line-strong underline decoration-dotted decoration-1 underline-offset-[6px]'
                              : 'text-accent',
                          )}
                        >
                          {m.value}
                        </span>
                        <span className="mt-2.5 block text-[0.85rem] leading-snug text-muted">{m.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h4 className="text-[0.85rem] font-bold tracking-[0.06em] text-ink uppercase">Technology</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t} className="border border-line bg-fog px-2.5 py-1 text-[0.88rem] text-ink-soft">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <ProjectLink href={project.links.github} primary>
                  <GitHubIcon size={16} /> Repository
                </ProjectLink>
                {project.links.demo && <ProjectLink href={project.links.demo}>Live demo</ProjectLink>}
                {project.links.caseStudy && <ProjectLink href={project.links.caseStudy}>Case study</ProjectLink>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectLink({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cx('btn btn-sm', primary ? 'btn-primary' : 'btn-secondary')}
    >
      {children}
      <ArrowUpRight size={14} />
    </a>
  )
}
