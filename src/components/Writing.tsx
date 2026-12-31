import { posts } from '../data/posts'
import { site } from '../data/site'
import { ArrowUpRight } from './Icons'
import { PostCard } from './PostCard'
import { Reveal, Section } from './Section'

/** Published posts first (newest → oldest), then drafts in file order. */
function sortPosts() {
  const published = posts
    .filter((p) => p.status === 'published')
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  const drafts = posts.filter((p) => p.status !== 'published')
  return [...published, ...drafts]
}

export function Writing() {
  const list = sortPosts()
  const hasPublished = list.some((p) => p.status === 'published')

  return (
    <Section
      id="writing"
      label="Writing"
      title="Blogs & technical writing"
      intro={
        hasPublished
          ? 'Notes on building with language models, from inference internals to retrieval and agents.'
          : 'Upcoming articles on building with language models, from inference internals to retrieval and agents.'
      }
      aside={
        site.socials.medium && (
          <a
            href={site.socials.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex items-center gap-1 text-[0.98rem]"
          >
            All writing on Medium
            <ArrowUpRight size={15} />
          </a>
        )
      }
    >
      <ul className="grid gap-4 lg:grid-cols-2">
        {list.map((post, i) => (
          <Reveal as="li" key={post.id} delay={(i % 2) * 60}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
