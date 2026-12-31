import type { ReactNode } from 'react'
import { site } from '../data/site'
import { asset, cx } from '../lib/utils'
import { ArrowUpRight } from './Icons'

/** Resolved résumé URL, or undefined when no résumé is configured. */
export const resumeUrl = site.resume ? asset(site.resume.url) : undefined
export const resumeLabel = site.resume?.label ?? 'Résumé'

/** Link to the résumé (e.g. a Google Drive file). Always opens in a new tab. */
export function ResumeLink({
  className,
  children,
  icon = true,
}: {
  className?: string
  children?: ReactNode
  icon?: boolean
}) {
  if (!resumeUrl) return null
  return (
    <a
      href={resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cx('inline-flex items-center gap-1.5', className)}
    >
      {children ?? resumeLabel}
      {icon && <ArrowUpRight size={15} aria-hidden />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
