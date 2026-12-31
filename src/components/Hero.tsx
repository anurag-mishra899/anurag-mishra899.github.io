import { site } from '../data/site'
import { asset } from '../lib/utils'
import { ArrowRight } from './Icons'
import { ResumeLink } from './Resume'
import { SocialLinks } from './SocialLinks'

const rise = (ms: number) => ({ ['--rise-delay' as string]: `${ms}ms` })

export function Hero() {
  return (
    <section id="top" className="border-b border-line bg-bg pt-24 pb-14 md:pt-32 md:pb-16">
      <div className="container-page">
        <div className="flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p className="kicker rise" style={rise(0)}>
              {site.subtitle.join('  ·  ')}
            </p>
            <h1
              className="rise mt-4 font-serif text-[2.3rem] leading-[1.1] font-semibold tracking-[-0.015em] text-ink sm:text-[2.9rem] lg:text-[3.4rem]"
              style={rise(80)}
            >
              {site.headline.replace(/-/g, '\u2011')}
            </h1>
            <p className="rise mt-5 max-w-2xl text-lg leading-[1.65] text-ink-soft" style={rise(160)}>
              {site.intro}
            </p>

            <div className="rise mt-8 flex flex-wrap items-center gap-3" style={rise(240)}>
              <a href="#projects" className="btn btn-primary group">
                View Projects
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <ResumeLink className="btn btn-secondary">View Résumé</ResumeLink>
              <SocialLinks className="-ml-2.5 sm:ml-2" />
            </div>
          </div>

          <div className="rise w-fit shrink-0" style={rise(120)}>
            <Portrait />
          </div>
        </div>

        {/* At a glance */}
        <dl
          className="rise mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 md:grid-cols-4"
          style={rise(320)}
          aria-label="At a glance"
        >
          {site.highlights.map((h) => (
            <div key={h.label}>
              <dt className="sr-only">{h.label}</dt>
              <dd>
                <span className="block font-serif text-[2rem] leading-none font-semibold text-accent">{h.value}</span>
                <span className="mt-2 block text-[0.95rem] leading-snug text-muted">{h.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Round portrait with a thin accent ring. Falls back to initials. */
function Portrait() {
  const initials = site.name
    .split(' ')
    .map((w) => w[0])
    .join('')
  return (
    <div className="w-fit rounded-full border-2 border-accent p-1.5">
      <div className="size-32 overflow-hidden rounded-full bg-fog sm:size-40 lg:size-52">
        {site.photo ? (
          <img
            src={asset(site.photo.src)}
            alt={site.photo.alt}
            width={416}
            height={416}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_28%]"
          />
        ) : (
          <span className="grid h-full w-full place-items-center font-serif text-4xl font-semibold text-muted">
            {initials}
          </span>
        )}
      </div>
    </div>
  )
}
