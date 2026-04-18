import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react'
import { getAllPosts, type BlogPost } from '@/lib/contentful'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Blog & Resources — HMR Care Australia',
  description:
    'Expert insights on home medicines reviews, medication safety, and patient care from the HMR Care Australia team.',
}

/* ─────────────────────────────────────────
   Helpers
───────────────────────────────────────── */
function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-AU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/* ─────────────────────────────────────────
   Hero Section
───────────────────────────────────────── */
function BlogHero() {
  return (
    <section className="bg-navy py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink text-pink text-xs font-body font-medium tracking-wide mb-6">
          <BookOpen size={13} />
          Resources &amp; Insights
        </span>

        <h1 className="font-display font-extrabold text-5xl lg:text-6xl text-white leading-tight mb-5">
          Medication Safety{' '}
          <span className="text-pink">Insights</span>
        </h1>
        <p className="text-gray-custom-400 text-lg font-body leading-relaxed max-w-xl mx-auto">
          Expert articles on home medicines reviews, patient safety, and best
          practices — from the HMR Care Australia team.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Post Card
───────────────────────────────────────── */
function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col bg-white rounded-2xl border border-gray-custom-200 overflow-hidden shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-300"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/9] bg-gray-custom-50 overflow-hidden">
        {post.coverImage ? (
          <Image
            src={post.coverImage.url}
            priority
            alt={post.coverImage.title || post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          /* Placeholder when no cover image */
          <div className="absolute inset-0 bg-gradient-to-br from-purple-card to-navy flex items-center justify-center">
            <BookOpen size={40} className="text-pink/40" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-body text-gray-custom-400">
          {post.publishedDate && (
            <span className="flex items-center gap-1.5">
              <Calendar size={13} className="text-pink shrink-0" />
              {formatDate(post.publishedDate)}
            </span>
          )}
          {post.author && (
            <span className="flex items-center gap-1.5">
              <User size={13} className="text-pink shrink-0" />
              {post.author}
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="font-display font-bold text-xl text-gray-custom-800 leading-snug group-hover:text-pink transition-colors duration-200 line-clamp-2">
          {post.title}
        </h2>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-custom-400 text-sm font-body leading-relaxed line-clamp-3 flex-1">
            {post.excerpt}
          </p>
        )}

        {/* CTA */}
        <span className="inline-flex items-center gap-1.5 text-pink text-sm font-body font-medium group-hover:gap-3 transition-all duration-200 mt-auto pt-2 border-t border-gray-custom-200">
          Read Article
          <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  )
}

/* ─────────────────────────────────────────
   Empty State
───────────────────────────────────────── */
function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 rounded-full bg-pink-muted flex items-center justify-center mb-5">
        <BookOpen size={28} className="text-pink" />
      </div>
      <h3 className="font-display font-bold text-xl text-gray-custom-800 mb-2">
        Articles Coming Soon
      </h3>
      <p className="text-gray-custom-400 text-sm font-body max-w-xs">
        We&apos;re working on helpful resources. Check back soon.
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <>
      <BlogHero />

      <section className="bg-off-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.length === 0 ? (
              <EmptyState />
            ) : (
              posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))
            )}
          </div>

        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-navy py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-custom-400 text-sm font-body mb-2 tracking-wide uppercase">
            Ready to get started?
          </p>
          <h2 className="font-display font-bold text-3xl text-white mb-6">
            Refer a Patient Today
          </h2>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 bg-pink hover:bg-pink-light text-white font-body font-semibold text-base px-7 py-3.5 rounded-full transition-colors duration-200"
          >
            Start Referring →
          </Link>
        </div>
      </section>
    </>
  )
}
