import { useState } from 'react'
import { site } from '../data/site'
import { ArrowUpRight, CheckIcon, CopyIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { ResumeLink, resumeLabel, resumeUrl } from './Resume'
import { Reveal } from './Section'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.socials.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.socials.email}`
    }
  }

  const links = [
    { label: 'Email', value: site.socials.email, href: `mailto:${site.socials.email}`, Icon: MailIcon, external: false },
    { label: 'GitHub', value: handle(site.socials.github), href: site.socials.github, Icon: GitHubIcon, external: true },
    { label: 'LinkedIn', value: 'Connect on LinkedIn', href: site.socials.linkedin, Icon: LinkedInIcon, external: true },
    ...(resumeUrl
      ? [{ label: resumeLabel, value: 'View on Google Drive', href: resumeUrl, Icon: FileIcon, external: true }]
      : []),
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-band py-14 text-white md:py-20">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <span className="block h-1 w-12 bg-white" aria-hidden />
          <p className="mt-5 text-[0.8rem] font-semibold tracking-[0.06em] text-white/80 uppercase">Contact</p>
          <h2
            id="contact-title"
            className="mt-3 font-serif text-[2rem] leading-[1.15] font-semibold tracking-[-0.01em] md:text-[2.6rem]"
          >
            {site.contact.heading}
          </h2>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-white/85">{site.contact.body}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.socials.email}`}
              className="btn bg-white text-[#8c1515] hover:bg-white/90"
            >
              <MailIcon size={18} />
              Say hello
            </a>
            <button
              type="button"
              onClick={copy}
              className="btn border-white/70 text-white hover:border-white hover:bg-white/10"
              aria-live="polite"
            >
              {copied ? <CheckIcon size={17} /> : <CopyIcon size={17} />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <ResumeLink className="btn border-white/70 text-white hover:border-white hover:bg-white/10">
              View Résumé
            </ResumeLink>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <ul className="border-t border-white/30">
            {links.map(({ label, value, href, Icon, external }) => (
              <li key={label} className="border-b border-white/30">
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <Icon size={20} className="shrink-0 text-white/80" />
                    <span className="min-w-0">
                      <span className="block text-[0.78rem] font-semibold tracking-[0.06em] text-white/70 uppercase">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate text-[1.02rem] font-semibold">{value}</span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-white/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function handle(url: string) {
  return '@' + url.replace(/\/+$/, '').split('/').pop()
}
