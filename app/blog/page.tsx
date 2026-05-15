import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BLOG_POSTS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Blog — ArcMart',
  description:
    'Home construction guides, cost estimates, contractor tips and platform updates from the ArcMart team.',
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function BlogPage() {
  return (
    <div className="bg-off-white min-h-screen">
      <section className="bg-navy-deep pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label mb-4">Blog</p>
          <h1
            className="font-heading font-bold text-off-white text-balance"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.15 }}
          >
            Guides, insights and updates
          </h1>
          <p className="mt-4 text-brand-muted">
            Everything you need to know about building a home in India — from costs to contractors.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-light-border overflow-hidden hover:shadow-md hover:border-navy-light/30 transition-all duration-300 group"
            >
              <div className="h-36 bg-navy-mid/20 border-b border-light-border flex items-center justify-center">
                <span className="text-xs font-semibold tracking-widest uppercase text-light-border px-3 py-1.5 border border-light-border rounded-full">
                  {post.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-brand-muted mb-3">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-heading font-semibold text-navy-deep text-base leading-snug mb-3 group-hover:text-navy-mid transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-brand-slate leading-relaxed line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-mid hover:text-navy-deep transition-colors duration-200"
                  aria-label={`Read: ${post.title}`}
                >
                  Read More
                  <ArrowRight size={12} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center py-10 border border-dashed border-light-border rounded-2xl">
          <p className="text-brand-slate text-sm mb-2 font-medium">More articles coming soon</p>
          <p className="text-brand-muted text-xs">
            Join the waitlist and we&#39;ll notify you when we publish new guides.
          </p>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 mt-5 h-10 px-6 text-sm font-semibold text-navy-deep bg-navy-deep/8 border border-light-border rounded-lg hover:bg-navy-deep hover:text-off-white transition-all duration-200"
          >
            Join Waitlist
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  )
}
