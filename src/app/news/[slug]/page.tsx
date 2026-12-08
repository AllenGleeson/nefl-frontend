import { notFound } from 'next/navigation'
import { formatNewsDate, getAllNewsPosts, getNewsBySlug } from '@/utils/news'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Calendar, Tag } from 'lucide-react'
import RelatedArticles from '@/components/News/NewsPost/RelatedArticles'
import { assetUrl } from '@/utils/assetUrl'
import type { NewsPost } from '@/data/newsPosts'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

// Generate static params for all news slugs
export async function generateStaticParams() {
  const allPosts = getAllNewsPosts()
  return allPosts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const newsPost = getNewsBySlug(slug)

  if (!newsPost) {
    notFound()
  }

  const copy = articleCopy(newsPost)

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back Navigation */}
        <Link 
          href="/news" 
          className="inline-flex items-center text-[var(--md-primary)] hover:text-[var(--md-primary)]/80 mb-8 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to News
        </Link>

        {/* Article Header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--md-on-surface)] mb-6 leading-tight tracking-tight">
            {newsPost.title.replace(/^\*WATCH\*\s*/i, '').replace(/^\*/g, '').replace(/\*/g, '')}
          </h1>
          
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-[var(--md-on-surface-variant)] mb-6 pb-6 border-b border-[var(--md-outline-variant)]">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-[var(--md-primary)]" />
              <time dateTime={newsPost.date}>
              {formatNewsDate(newsPost.date, 'long')}
              </time>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {newsPost.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1.5 text-xs font-semibold bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] border border-[var(--md-primary-container)] hover:bg-[var(--md-primary-hover)] transition-colors"
              >
                <Tag className="w-3 h-3 mr-1.5" />
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Featured Image */}
        <div className="mb-10">
          <div className="relative w-full aspect-video overflow-hidden shadow-xl">
          <Image
            src={assetUrl(newsPost.image)}
            alt={newsPost.title}
            width={1200}
              height={675}
              className="w-full h-full object-cover"
              priority
          />
          </div>
          <p className="text-xs text-[var(--md-on-surface-variant)] mt-2 italic">
            Photo credit: SFL Official
          </p>
        </div>

        {/* Article Content */}
        <article className="max-w-none">
          {/* Excerpt */}
          <div className="bg-gradient-to-r from-[var(--md-primary-container)] to-[var(--md-primary-fixed)] border-l-4 border-[var(--md-primary)] p-6 mb-8">
            <p className="text-lg text-[var(--md-on-primary-container)] font-semibold leading-relaxed italic">
              {newsPost.excerpt}
            </p>
          </div>

          {/* Main Article Content */}
          <div className="space-y-6 text-[var(--md-on-surface)] leading-relaxed">
            <p className="text-lg font-medium text-[var(--md-on-surface)] leading-relaxed first-letter:text-6xl first-letter:font-bold first-letter:text-[var(--md-primary)] first-letter:float-left first-letter:mr-3 first-letter:leading-none">
              {copy.intro}
            </p>

            <p className="text-base leading-7 text-[var(--md-on-surface)]">{copy.body}</p>

            <blockquote className="border-l-4 border-[var(--md-primary)] pl-6 py-4 my-8 bg-[var(--md-surface-container-low)] italic text-[var(--md-on-surface)]">
              <p className="text-lg mb-2">&ldquo;{copy.quote}&rdquo;</p>
              <footer className="text-sm text-[var(--md-on-surface-variant)] mt-2 not-italic">— {copy.quoteBy}</footer>
            </blockquote>

            <p className="text-base leading-7 text-[var(--md-on-surface)]">{copy.more}</p>

            <h2 className="text-2xl font-bold text-[var(--md-on-surface)] mt-10 mb-4 pt-6 border-t border-[var(--md-outline-variant)]">
              {copy.heading}
            </h2>

            <p className="text-base leading-7 text-[var(--md-on-surface)]">{copy.detail}</p>

            <p className="text-base leading-7 text-[var(--md-on-surface)] pt-4">{copy.closing}</p>
          </div>
        </article>

        {/* Related Articles Section */}
        <RelatedArticles currentPostId={newsPost.id} limit={3} />
      </div>
    </div>
  )
}

type ArticleCopy = {
  intro: string
  body: string
  quote: string
  quoteBy: string
  more: string
  heading: string
  detail: string
  closing: string
}

// Placeholder article text (the site is a display-only demo). Each kind of
// story gets its own wording; the excerpt in the highlighted box above says
// what the story is about.
function articleCopy(post: NewsPost): ArticleCopy {
  const { title } = post

  if (title.includes('WATCH')) {
    return {
      intro: 'Goals, near misses and a big crowd on the sideline: this was the kind of game that shows why people love local football.',
      body: 'Both sides went for it from the first whistle, and the lead changed hands more than once. Neither manager was happy with the defending, but nobody watching was complaining.',
      quote: "That's as entertaining a game as we've had all season. Credit to both teams for the way they played it.",
      quoteBy: 'Match referee',
      more: 'The highlights were filmed by a club volunteer and cover every goal, along with the best of the chances and saves.',
      heading: 'What it means',
      detail: 'The result tightens things in the table, and both clubs have a busy run of fixtures ahead. The return game later in the season is already one to look forward to.',
      closing: 'Thanks to everyone who came out to support, and to the volunteers who made the day happen.',
    }
  }

  if (title.includes('Preview')) {
    return {
      intro: "It's the biggest day of the season for both clubs, and supporters are expected in good numbers at Summit Park.",
      body: 'Both teams have come through tough draws to get here, and both have players back from injury for the final. The managers have kept their line-ups close to their chests.',
      quote: "We'll treat it like any other game, but everyone knows what a final means to this club and this town.",
      quoteBy: 'Club manager',
      more: 'The last meeting between the sides finished level, so there is little to separate them on form.',
      heading: 'Matchday information',
      detail: 'Kick-off is at 2pm. Entry is free for under-16s, parking is available on site, and the bar and tea hut will be open before and after the game.',
      closing: 'The cup will be presented on the pitch after the final whistle. Come along and support your team.',
    }
  }

  if (title.startsWith('Match Report')) {
    return {
      intro: 'Nobody who was there will forget this one in a hurry.',
      body: 'The home side led at the break and looked comfortable, but the visitors changed shape after half time and took over. Once the equaliser went in, the goals kept coming.',
      quote: "At half time we just told the lads to keep playing. They never stopped believing, and that's what won it.",
      quoteBy: 'Away team manager',
      more: 'The home side will take some positives from a strong first half, but the defeat leaves them with work to do before next weekend.',
      heading: 'Up next',
      detail: 'Both clubs are back in league action next weekend, with home games for each.',
      closing: 'Full results and the updated table are on the fixtures and leagues pages.',
    }
  }

  if (title.includes('Fixtures')) {
    return {
      intro: 'The latest fixtures are now confirmed. Check the details carefully, as kick-off times and venues can change.',
      body: 'Fixtures are arranged by the league with each club, taking into account pitch availability, travel and the cup calendar.',
      quote: 'We ask every club to confirm pitch availability early in the week, so we can let everyone know about changes in good time.',
      quoteBy: 'League fixtures secretary',
      more: "If a game is called off because of the weather, the home club tells the league and their opponents, and the game is rescheduled as soon as possible.",
      heading: 'Staying up to date',
      detail: 'The fixtures page is updated as soon as changes are confirmed. Clubs should also share updates with their own players and supporters.',
      closing: 'Good luck to all clubs in the games ahead.',
    }
  }

  return {
    intro: "Here's the latest from around the league.",
    body: 'The league is run by volunteers on behalf of its member clubs, and news like this is shared with every club secretary as well as here on the website.',
    quote: "None of this happens without the people who give up their time every week. We're lucky to have them.",
    quoteBy: 'League chairperson',
    more: 'If you have questions, contact your club secretary in the first instance, or get in touch with the league directly.',
    heading: 'Get involved',
    detail: 'Clubs are always looking for players, coaches, referees and volunteers. If you would like to help, contact your local club or the league office.',
    closing: 'Keep an eye on the news page for more updates through the season.',
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const newsPost = getNewsBySlug(slug)

  if (!newsPost) {
    return {
      title: 'Article Not Found',
    }
  }

  return {
    title: `${newsPost.title} | SFL News`,
    description: newsPost.excerpt,
    openGraph: {
      title: newsPost.title,
      description: newsPost.excerpt,
      images: [assetUrl(newsPost.image)],
      type: 'article',
      publishedTime: newsPost.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: newsPost.title,
      description: newsPost.excerpt,
      images: [assetUrl(newsPost.image)],
    },
  }
}
