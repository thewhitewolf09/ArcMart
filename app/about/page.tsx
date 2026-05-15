import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About — ArcMart',
  description:
    "Learn about ArcMart's mission to make home construction in India transparent, trusted and technology-enabled.",
}

const VALUES = [
  {
    title: 'Trust',
    description:
      'Every supplier is GST-verified. Every professional is rated by real homeowners. We earn your trust by demanding it from everyone on the platform.',
  },
  {
    title: 'Transparency',
    description:
      'Real price ranges, not vague ballparks. Detailed BoQ reports, not back-of-napkin estimates. We believe homeowners deserve to know exactly what they\'re paying for.',
  },
  {
    title: 'Accountability',
    description:
      'Escrow payments that protect homeowners. Ratings that follow professionals. Records that can\'t be deleted. When something goes wrong, we don\'t disappear.',
  },
  {
    title: 'Simplicity',
    description:
      'Building a home is already complex. ArcMart shouldn\'t add to that complexity. We obsess over making every step — from design to delivery — as simple as possible.',
  },
]

const TEAM = [
  { name: 'Founders', role: 'Co-Founders', initials: 'AM' },
  { name: 'Technology', role: 'Engineering Lead', initials: 'TL' },
  { name: 'Growth', role: 'Growth & Partnerships', initials: 'GP' },
  { name: 'Design', role: 'Product Design', initials: 'PD' },
]

export default function AboutPage() {
  return (
    <div className="bg-navy-deep">
      <section className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-5">About ArcMart</p>
          <h1
            className="font-heading font-bold text-off-white text-balance mb-8"
            style={{ fontSize: 'clamp(30px, 4vw, 52px)', lineHeight: 1.1 }}
          >
            We&#39;re building the platform we wish existed when we were building our own homes.
          </h1>
          <div className="space-y-5 text-brand-muted text-base leading-relaxed">
            <p>
              India builds more homes than almost any country on earth. But the experience of
              building that home — the contractors, the suppliers, the coordination, the costs —
              remains one of the most frustrating experiences in modern Indian life.
            </p>
            <p>
              You start with hope and a rough budget. You end up with cost overruns, disputes,
              ghosted contractors, and zero documentation. The information asymmetry between
              homeowners and the construction ecosystem is enormous — and it costs homeowners
              lakhs of rupees every year.
            </p>
            <p>
              ArcMart was started to fix that. We&#39;re building a platform where AI generates
              your floor plan, verified suppliers compete transparently for your business, and
              every rupee you pay a professional is protected until the work is confirmed done.
            </p>
            <p>
              We&#39;re a small team building fast, listening carefully, and obsessing over one
              thing: making home construction in India fair, transparent and trustworthy.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 bg-navy-mid/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-12">Our values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map((v, i) => (
              <div key={v.title} className="bg-navy-deep/60 border border-navy-light rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold text-brand-slate font-heading opacity-50">0{i + 1}</span>
                  <h3 className="font-heading font-bold text-off-white text-lg">{v.title}</h3>
                </div>
                <p className="text-sm text-brand-muted leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-12">The team</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {TEAM.map((member) => (
              <div key={member.name} className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-navy-mid border border-navy-light flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-brand-muted text-lg">{member.initials}</span>
                </div>
                <p className="font-semibold text-off-white text-sm">{member.name}</p>
                <p className="text-xs text-brand-muted mt-0.5">{member.role}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-brand-slate text-sm mt-8">
            We&#39;re growing. <Link href="/contact" className="text-off-white underline underline-offset-2">Say hello</Link> if you&#39;d like to join us.
          </p>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-heading font-bold text-off-white text-2xl mb-4">
            Believe in what we&#39;re building?
          </h2>
          <p className="text-brand-muted mb-8">
            Join the waitlist and be among the first to use ArcMart when we launch in your city.
          </p>
          <Link
            href="/join"
            className="inline-flex items-center gap-2 h-12 px-8 text-sm font-semibold text-navy-deep bg-off-white rounded-lg hover:bg-white transition-all duration-200"
          >
            Join the Waitlist
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
