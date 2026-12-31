import { site } from '../data/site'
import { cx } from '../lib/utils'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

export const socialItems = [
  { label: 'GitHub', href: site.socials.github, Icon: GitHubIcon, external: true },
  { label: 'LinkedIn', href: site.socials.linkedin, Icon: LinkedInIcon, external: true },
  { label: 'Email', href: `mailto:${site.socials.email}`, Icon: MailIcon, external: false },
]

/** Icon-only social links (GitHub, LinkedIn, Email). */
export function SocialLinks({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <ul className={cx('flex items-center gap-1', className)}>
      {socialItems.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={label}
            title={label}
            className={cx(
              'grid size-10 place-items-center transition-colors',
              inverted ? 'text-white/75 hover:text-white' : 'text-muted hover:text-accent',
            )}
          >
            <Icon size={label === 'Email' ? 20 : 18} />
          </a>
        </li>
      ))}
    </ul>
  )
}
