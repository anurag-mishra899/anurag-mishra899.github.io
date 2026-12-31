import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { useTheme } from '../hooks/useTheme'
import { cx } from '../lib/utils'
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'
import { ResumeLink, resumeLabel, resumeUrl } from './Resume'

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#writing', label: 'Writing' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
]

export function Header() {
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={cx('fixed inset-x-0 top-0 z-40 bg-bg transition-shadow duration-300', scrolled && 'shadow-[0_1px_0_var(--line),0_6px_20px_-12px_rgb(0_0_0/0.25)]')}>
      <div className={cx('border-b', scrolled || open ? 'border-line' : 'border-transparent')}>
        <div className="container-page flex h-16 items-center justify-between md:h-[4.5rem]">
          <a href="#top" className="group flex flex-col leading-none" aria-label={`${site.name} — back to top`}>
            <span className="font-serif text-[1.45rem] font-semibold tracking-[-0.01em] text-ink md:text-[1.6rem]">
              {site.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden h-full items-stretch lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? 'true' : undefined}
                className={cx(
                  'relative flex items-center px-3.5 text-[0.98rem] font-semibold transition-colors lg:px-4',
                  'after:absolute after:inset-x-3.5 after:bottom-0 after:h-[3px] after:bg-accent after:transition-transform after:duration-300 lg:after:inset-x-4',
                  active === item.href
                    ? 'text-ink after:scale-x-100'
                    : 'text-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100',
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ResumeLink className="px-2 text-[0.98rem] font-semibold text-accent transition-colors hover:text-accent-hover" />
            <a href="#contact" className="btn btn-primary btn-sm hidden md:inline-flex">
              Contact
            </a>
            <button
              type="button"
              onClick={toggle}
              className="grid size-10 place-items-center text-muted transition-colors hover:text-accent lg:-mr-2.5"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            >
              {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="-mr-2.5 grid size-10 place-items-center text-ink lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-nav" className="collapsible lg:hidden" data-open={open}>
        <div>
          <nav aria-label="Mobile" className="container-page flex flex-col pt-1 pb-5">
            {[...NAV, { href: '#contact', label: 'Contact' }].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="border-b border-line py-3.5 text-lg font-semibold text-ink"
              >
                {item.label}
              </a>
            ))}
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="mt-4 btn btn-primary justify-center"
              >
                {resumeLabel} ↗
              </a>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
