import { useState } from 'react'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { ProjectCard } from './ProjectCard'
import { Reveal, Section } from './Section'
import { ArrowUpRight } from './Icons'

export function Projects() {
  // Featured projects start open; everything else starts collapsed.
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(projects.filter((p) => p.featured).map((p) => p.id)),
  )

  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const allOpen = openIds.size === projects.length

  return (
    <Section
      id="projects"
      tone="fog"
      label="Selected work"
      title="Featured projects"
      intro="Select a project to see the problem, approach and outcomes."
      aside={
        <div className="flex items-center gap-6 text-[0.98rem]">
          <button
            type="button"
            onClick={() => setOpenIds(allOpen ? new Set() : new Set(projects.map((p) => p.id)))}
            className="font-semibold text-muted transition-colors hover:text-ink"
          >
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex items-center gap-1"
          >
            All repositories
            <ArrowUpRight size={15} />
          </a>
        </div>
      }
    >
      <ol className="space-y-3">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.id} delay={Math.min(i, 4) * 50}>
            <ProjectCard project={project} open={openIds.has(project.id)} onToggle={() => toggle(project.id)} />
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
