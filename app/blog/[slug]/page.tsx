import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { BLOCKS, INLINES, MARKS } from '@contentful/rich-text-types'
import { Calendar, User, ArrowLeft, ArrowRight } from 'lucide-react'
import { getPostBySlug, getAllSlugs } from '@/lib/contentful'

export const revalidate = 3600

/* ─────────────────────────────────────────
   Static Params
───────────────────────────────────────── */
export async function generateStaticParams() {
  const slugs = await getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

/* ─────────────────────────────────────────
   Metadata
───────────────────────────────────────── */
export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  if (!post) {
    return { title: 'Post Not Found — HMR Care Australia' }
  }

  return {
    title: `${post.title} — HMR Care Australia`,
    description: post.seoDescription || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.seoDescription || post.excerpt,
      ...(post.coverImage && {
        images: [
          {
            url: post.coverImage.url,
            width: post.coverImage.width,
            height: post.coverImage.height,
            alt: post.coverImage.title || post.title,
          },
        ],
      }),
    },
  }
}

/* ─────────────────────────────────────────
   Rich Text renderer options
───────────────────────────────────────── */
const richTextOptions = {
  renderMark: {
    [MARKS.BOLD]: (text: React.ReactNode) => (
      <strong className="font-semibold text-gray-custom-800">{text}</strong>
    ),
    [MARKS.ITALIC]: (text: React.ReactNode) => (
      <em className="italic">{text}</em>
    ),
    [MARKS.CODE]: (text: React.ReactNode) => (
      <code className="bg-gray-custom-50 text-pink text-sm px-1.5 py-0.5 rounded font-mono">
        {text}
      </code>
    ),
  },
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node: unknown, children: React.ReactNode) => (
      <p className="text-gray-custom-800 font-body text-base leading-relaxed mb-5">
        {children}
      </p>
    ),
    [BLOCKS.HEADING_1]: (_node: unknown, children: React.ReactNode) => (
      <h1 className="font-display font-bold text-3xl text-gray-custom-800 mt-10 mb-4 leading-tight">
        {children}
      </h1>
    ),
    [BLOCKS.HEADING_2]: (_node: unknown, children: React.ReactNode) => (
      <h2 className="font-display font-bold text-2xl text-gray-custom-800 mt-10 mb-4 leading-tight">
        {children}
      </h2>
    ),
    [BLOCKS.HEADING_3]: (_node: unknown, children: React.ReactNode) => (
      <h3 className="font-display font-bold text-xl text-gray-custom-800 mt-8 mb-3 leading-snug">
        {children}
      </h3>
    ),
    [BLOCKS.HEADING_4]: (_node: unknown, children: React.ReactNode) => (
      <h4 className="font-display font-semibold text-lg text-gray-custom-800 mt-6 mb-2">
        {children}
      </h4>
    ),
    [BLOCKS.UL_LIST]: (_node: unknown, children: React.ReactNode) => (
      <ul className="list-none space-y-2 mb-5 pl-0">
        {children}
      </ul>
    ),
    [BLOCKS.OL_LIST]: (_node: unknown, children: React.ReactNode) => (
      <ol className="list-none space-y-2 mb-5 pl-0 counter-reset-item">
        {children}
      </ol>
    ),
    [BLOCKS.LIST_ITEM]: (_node: unknown, children: React.ReactNode) => (
      <li className="flex items-start gap-3 text-gray-custom-800 font-body text-base leading-relaxed">
        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pink shrink-0" />
        <span>{children}</span>
      </li>
    ),
    [BLOCKS.QUOTE]: (_node: unknown, children: React.ReactNode) => (
      <blockquote className="border-l-4 border-pink pl-5 my-7 text-gray-custom-400 italic font-body text-base leading-relaxed">
        {children}
      </blockquote>
    ),
    [BLOCKS.HR]: () => (
      <hr className="border-gray-custom-200 my-10" />
    ),
    [BLOCKS.EMBEDDED_ASSET]: (node: any) => {
      const { file, title, description } = node.data.target.fields ?? {}
      if (!file) return null
      const url = 'https:' + file.url
      const { width, height } = file.details?.image ?? { width: 1200, height: 630 }
      return (
        <figure className="my-8 rounded-2xl overflow-hidden border border-gray-custom-200">
          <Image
            src={url}
            alt={title || description || 'Blog image'}
            width={width}
            height={height}
            className="w-full object-cover"
          />
          {description && (
            <figcaption className="px-4 py-2 text-xs text-gray-custom-400 font-body text-center">
              {description}
            </figcaption>
          )}
        </figure>
      )
    },
    [INLINES.HYPERLINK]: (node: any, children: React.ReactNode) => (
      <a
        href={node.data.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="text-pink hover:text-pink-light underline underline-offset-2 transition-colors duration-150"
      >
        {children}
      </a>
    ),
  },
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
   Page
───────────────────────────────────────── */
export default async function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const post = await getPostBySlug(params.slug)
  if (!post) notFound()

  return (
    <>
      {/* Hero / Cover */}
      <section className="bg-navy">
        {post.coverImage && (
          <div className="relative w-full h-[420px] md:h-[520px] overflow-hidden">
            <Image
              src={post.coverImage.url}
              alt={post.coverImage.title || post.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
          </div>
        )}

        {/* Title block */}
        <div
          className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${
            post.coverImage ? '-mt-32 relative z-10 pb-16' : 'py-24'
          }`}
        >
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-gray-custom-400 hover:text-white text-sm font-body transition-colors duration-200 mb-8"
          >
            <ArrowLeft size={15} />
            Back to Blog
          </Link>

          {/* Meta */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-body text-gray-custom-400 mb-6">
            {post.publishedDate && (
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-pink" />
                {formatDate(post.publishedDate)}
              </span>
            )}
            {post.author && (
              <span className="flex items-center gap-1.5">
                <User size={13} className="text-pink" />
                {post.author}
              </span>
            )}
          </div>

          <h1 className="font-display font-extrabold text-4xl lg:text-5xl text-white leading-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-5 text-gray-custom-400 text-lg font-body leading-relaxed max-w-xl mx-auto">
              {post.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Article body */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Divider */}
          <div className="h-px bg-gray-custom-200 mb-12" />

          {/* Rich text */}
          <article className="prose-custom">
            {post.body
              ? documentToReactComponents(post.body, richTextOptions)
              : (
                <p className="text-gray-custom-400 font-body text-base">
                  No content available for this article.
                </p>
              )}
          </article>

          {/* Divider */}
          <div className="h-px bg-gray-custom-200 mt-12 mb-10" />

          {/* Footer nav */}
          <div className="flex items-center justify-between">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-gray-custom-400 hover:text-pink text-sm font-body font-medium transition-colors duration-200"
            >
              <ArrowLeft size={15} />
              All Articles
            </Link>

            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 bg-pink hover:bg-pink-light text-white font-body font-semibold text-sm px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              Refer a Patient
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-off-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy rounded-2xl px-8 py-12 md:py-14 text-center relative overflow-hidden">
            {/* Decorative glow */}
            <div
              className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ background: '#E91E8C' }}
            />
            <p className="text-gray-custom-400 text-sm font-body mb-2 tracking-wide uppercase relative z-10">
              Fully covered under MBS Item 900
            </p>
            <h2 className="font-display font-bold text-3xl text-white mb-6 relative z-10">
              100% Free for Patients &amp; GPs
            </h2>
            <div className="flex flex-wrap gap-4 justify-center relative z-10">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 bg-pink hover:bg-pink-light text-white font-body font-semibold text-base px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Refer a Patient →
              </Link>
              <Link
                href="/patients"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-body font-medium text-base px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Patient Information
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
