import { site } from '../data/site'
import { resumeLabel, resumeUrl } from './Resume'
import { SocialLinks } from './SocialLinks'

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#writing', label: 'Writing' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-[1.5rem] font-semibold">{site.name}</p>
          <p className="mt-1 text-[0.98rem] text-white/70">
            {site.role}
            {site.location && <> · {site.location}</>}
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-5">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[0.98rem] sm:grid-cols-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-white/80 transition-colors hover:text-white hover:underline">
                  {n.label}
                </a>
              </li>
            ))}
            {resumeUrl && (
              <li>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white transition-colors hover:underline"
                >
                  {resumeLabel} ↗
                </a>
              </li>
            )}
          </ul>
        </nav>
        <div className="md:col-span-2 md:justify-self-end">
          <SocialLinks inverted className="-ml-2.5 md:-mr-2.5 md:ml-0" />
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-5 text-[0.88rem] text-white/60">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#top" className="transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
