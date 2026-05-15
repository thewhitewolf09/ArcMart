import type { Metadata } from 'next'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ArrowRight, Cpu, Store, BadgeCheck, FileText, Lock, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'How It Works — ArcMart',
  description:
    'Learn how ArcMart helps homeowners design homes, discover suppliers, and book trusted professionals — all in one platform.',
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label mb-4">{children}</p>
}

function Step({
  number,
  icon: Icon,
  title,
  description,
  details,
}: {
  number: string
  icon: LucideIcon
  title: string
  description: string
  details: string[]
}) {
  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div className="flex flex-col">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-5xl font-heading font-bold text-navy-light/60 leading-none">{number}</span>
          <div className="w-12 h-12 rounded-xl bg-navy-mid border border-navy-light flex items-center justify-center">
            <Icon size={22} className="text-off-white" />
          </div>
        </div>
        <h3 className="font-heading font-bold text-off-white text-2xl mb-3">{title}</h3>
        <p className="text-brand-muted leading-relaxed mb-6">{description}</p>
        <ul className="space-y-2.5">
          {details.map((d) => (
            <li key={d} className="flex items-start gap-2.5 text-sm text-brand-slate">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-slate/60 shrink-0" />
              {d}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-navy-mid/60 border border-navy-light rounded-2xl h-48 lg:h-56 flex items-center justify-center">
        <Icon size={64} className="text-navy-light/60" />
      </div>
    </div>
  )
}

const homeownerSteps = [
  {
    number: '01',
    icon: Cpu,
    title: 'Generate Your Floor Plan',
    description:
      'Enter your plot dimensions, number of floors, room requirements and budget. Our AI generates 2D and 3D floor plans in seconds.',
    details: [
      'Up to 3 free AI-generated variants',
      'Adjust rooms, dimensions and flow interactively',
      'Export as PDF or share with your architect',
      'Vastu-aligned options available',
    ],
  },
  {
    number: '02',
    icon: Store,
    title: 'Discover Verified Suppliers',
    description:
      'Click any element in your plan — tiles, windows, fittings — and see verified local suppliers with transparent pricing instantly.',
    details: [
      'Plan-contextual product discovery',
      'Real price ranges, not vague estimates',
      'GST-verified suppliers only',
      'Compare multiple suppliers side by side',
    ],
  },
  {
    number: '03',
    icon: FileText,
    title: 'Get Your BoQ Report',
    description:
      'Generate a detailed Bill of Quantities — a line-item cost breakdown for every element of your construction project.',
    details: [
      'Auto-generated from your floor plan',
      'Itemised civil, finishing and MEP costs',
      'Use it to negotiate with contractors',
      'Free for first 500 early access signups',
    ],
  },
  {
    number: '04',
    icon: BadgeCheck,
    title: 'Book Trusted Professionals',
    description:
      'Hire verified plumbers, electricians, painters, masons and contractors. All rated. All accountable. Payment protected.',
    details: [
      'Matched to your location and project type',
      'View ratings and past project reviews',
      'Book with escrow-backed payment',
      'Full payment trail and documentation',
    ],
  },
]

const supplierSteps = [
  {
    number: '01',
    icon: Store,
    title: 'Create Your Verified Listing',
    description:
      'Upload your product catalogue, set price ranges, and complete GST verification. Go live in under 24 hours.',
    details: [
      'GST and business registration verified',
      'Photo and catalogue upload',
      'Category and geography tagging',
      'Earn your Verified Supplier badge',
    ],
  },
  {
    number: '02',
    icon: Cpu,
    title: 'Get Plan-Contextual Leads',
    description:
      'When a homeowner clicks your product category in their AI-generated plan, your listing appears. These are the highest-intent leads possible.',
    details: [
      'Only homeowners actively planning their build',
      'Know their budget, project type and city',
      'Respond in-app or via phone',
      'Track lead conversion in your dashboard',
    ],
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Build Your Reputation',
    description:
      'Every transaction builds your verified rating. Top-rated suppliers get premium placement and more visibility.',
    details: [
      'Star ratings from verified buyers',
      'Response rate badge on your profile',
      'Performance analytics dashboard',
      'Unlock Elite tier for homepage features',
    ],
  },
]

const proSteps = [
  {
    number: '01',
    icon: BadgeCheck,
    title: 'Sign Up & Get Verified',
    description:
      "Create your profile, select your trade, and add your service area. We'll verify your identity and experience.",
    details: [
      'Free to join — no upfront fees',
      'Photo ID verification',
      'Set your service radius',
      'Add past work photos to your profile',
    ],
  },
  {
    number: '02',
    icon: Store,
    title: 'Receive Local Job Leads',
    description:
      'Get matched with homeowners in your area who need your exact trade. No cold calling, no bidding wars.',
    details: [
      'Jobs matched to your trade and location',
      'See project details before accepting',
      'Direct homeowner contact',
      'WhatsApp or in-app notifications',
    ],
  },
  {
    number: '03',
    icon: Lock,
    title: 'Get Paid. On Time.',
    description:
      'Payment is held in escrow and released when the homeowner confirms work is complete. No more payment chasing.',
    details: [
      'Escrow payment protection',
      'Release confirmed by homeowner',
      'Bank transfer within 24 hours of release',
      'Full payment history on your dashboard',
    ],
  },
]

export default function HowItWorksPage() {
  return (
    <div className="bg-navy-deep">
      <section className="pt-32 pb-20 text-center max-w-3xl mx-auto px-4 sm:px-6">
        <SectionLabel>How It Works</SectionLabel>
        <h1
          className="font-heading font-bold text-off-white text-balance"
          style={{ fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: 1.1 }}
        >
          How ArcMart Works
        </h1>
        <p className="mt-5 text-brand-muted text-lg leading-relaxed">
          One platform. Three kinds of users. All working together to make home construction
          in India faster, cheaper and more accountable.
        </p>
      </section>

      <section className="py-20 border-t border-navy-light/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <SectionLabel>For Homeowners</SectionLabel>
            <h2 className="font-heading font-bold text-off-white text-3xl">From plot to move-in</h2>
          </div>
          <div className="space-y-20">
            {homeownerSteps.map((step) => (
              <Step key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 bg-navy-mid/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <SectionLabel>For Suppliers</SectionLabel>
            <h2 className="font-heading font-bold text-off-white text-3xl">Reach the right buyers</h2>
          </div>
          <div className="space-y-20">
            {supplierSteps.map((step) => (
              <Step key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <SectionLabel>For Service Professionals</SectionLabel>
            <h2 className="font-heading font-bold text-off-white text-3xl">More jobs. Better pay.</h2>
          </div>
          <div className="space-y-20">
            {proSteps.map((step) => (
              <Step key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-heading font-bold text-off-white text-2xl mb-4">
            Ready to get started?
          </h2>
          <p className="text-brand-muted mb-8">
            Join the waitlist and be among the first to access ArcMart when we launch in your city.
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
