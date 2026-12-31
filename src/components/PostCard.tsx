import type { Post } from '../data/types'
import { asset, cx, formatDate } from '../lib/utils'
import { CoverArt } from './CoverArt'
import { ArrowUpRight } from './Icons'

/**
 * Compact article card: thumbnail beside title, excerpt and meta.
 * Published posts link to their external URL; drafts show "In progress".
 */
export function PostCard({ post }: { post: Post }) {
  const isLive = post.status === 'published' && !!post.url

  const body = (
    <>
      <div className="relative size-20 shrink-0 overflow-hidden border border-line bg-fog sm:size-24">
        {post.coverImage ? (
          <img src={asset(post.coverImage)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <CoverArt seed={post.id} label={post.title} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-2 text-[0.78rem] font-semibold tracking-[0.06em] uppercase">
          <span className="text-accent">{post.tags[0] ?? 'Article'}</span>
          <span className="text-line-strong" aria-hidden>
            ·
          </span>
          <span className="text-muted">
            {isLive && post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : 'In progress'}
          </span>
        </p>
        <h3
          className={cx(
            'mt-1 text-[1.1rem] leading-snug font-bold text-ink transition-colors',
            isLive && 'group-hover:text-accent',
          )}
        >
          {post.title}
          {isLive && <ArrowUpRight size={14} className="ml-1 inline-block -translate-y-px" />}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[0.95rem] leading-relaxed text-muted">{post.excerpt}</p>
      </div>
    </>
  )

  const shell = 'flex h-full gap-4 border border-line bg-surface p-4 transition-colors sm:gap-5 sm:p-5'

  return (
    <article className="group h-full">
      {isLive ? (
        <a href={post.url} target="_blank" rel="noopener noreferrer" className={cx(shell, 'hover:border-line-strong')}>
          {body}
        </a>
      ) : (
        <div className={shell}>{body}</div>
      )}
    </article>
  )
}
