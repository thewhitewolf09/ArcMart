import { Suspense } from 'react'
import type { Metadata } from 'next'
import { Check, X, TrendingUp, MapPin, ShieldCheck, BarChart3 } from 'lucide-react'
import { SUPPLIER_TIERS } from '@/lib/constants'
import WaitlistTabs from '@/components/forms/WaitlistTabs'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'For Suppliers — ArcMart',
  description:
    'List your building material business on ArcMart and reach high-intent homeowners actively planning their builds. First 6 months free.',
}

const PAIN_POINTS = [
  'Cold leads from JustDial who are just browsing',
  'No way to know if the homeowner is actually serious',
  'Paying for clicks that never convert',
  'Zero visibility into your lead pipeline',
  'Competing on price with unverified vendors',
]

const BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Plan-Contextual Leads',
    description:
      'When a homeowner clicks your product category inside their AI-generated floor plan, your listing appears. The highest purchase intent possible.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Supplier Badge',
    description:
      'GST verification, business registration, and customer ratings. Homeowners trust verified suppliers — and convert at higher rates.',
  },
  {
    icon: MapPin,
    title: 'Targeted by Geography',
    description:
      'Only show up in searches from homeowners in your city and distribution area. No irrelevant leads from cities you can\'t serve.',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description:
      'Track impressions, clicks, enquiries, and conversion rates. Know exactly what\'s working and what isn\'t.',
  },
]

const COMPARISON = [
  { feature: 'Lead intent level', justdial: 'Low (browsing)', arcmart: 'Very high (active planning)' },
  { feature: 'Buyer context', justdial: 'None', arcmart: 'Know their budget, project type, city' },
  { feature: 'Geographic targeting', justdial: 'Limited', arcmart: 'Precise locality targeting' },
  { feature: 'GST verification', justdial: 'Not required', arcmart: 'Mandatory — builds trust' },
  { feature: 'Analytics dashboard', justdial: 'Basic', arcmart: 'Full funnel analytics' },
  { feature: 'Early supplier price', justdial: '₹4,000–₹20,000/month', arcmart: 'Free for 6 months' },
]

function PricingCard({ tier }: { tier: typeof SUPPLIER_TIERS[number] }) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 border',
        tier.highlighted
          ? 'bg-off-white border-off-white'
          : 'bg-navy-mid border-navy-light'
      )}
    >
      {tier.highlighted && (
        <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider uppercase text-navy-deep bg-navy-light/20 rounded-full">
          Most Popular
        </span>
      )}
      <p className={`font-heading font-bold text-xl mb-1 ${tier.highlighted ? 'text-navy-deep' : 'text-off-white'}`}>
        {tier.name}
      </p>
      <div className="flex items-baseline gap-1 mb-6">
        <span className={`font-heading font-bold text-3xl ${tier.highlighted ? 'text-navy-deep' : 'text-off-white'}`}>
          {tier.price}
        </span>
        <span className={`text-sm ${tier.highlighted ? 'text-brand-slate' : 'text-brand-muted'}`}>{tier.period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Check size={14} className={`mt-0.5 shrink-0 ${tier.highlighted ? 'text-navy-mid' : 'text-brand-muted'}`} />
            <span className={tier.highlighted ? 'text-brand-slate' : 'text-brand-muted'}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function SuppliersPage() {
  return (
    <div className="bg-navy-deep">
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label mb-4">For Suppliers</p>
          <h1
            className="font-heading font-bold text-off-white text-balance"
            style={{ fontSize: 'clamp(30px, 4.5vw, 52px)', lineHeight: 1.1 }}
          >
            Reach homeowners who are actively planning their build.
          </h1>
          <p className="mt-5 text-brand-muted text-lg leading-relaxed max-w-2xl mx-auto">
            Not cold leads. Not browsers. Homeowners who have opened their AI-generated floor plan
            and clicked on your exact product category.
          </p>
          <div className="mt-3 inline-block px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold">
            First 6 months free for early suppliers
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-navy-light/40 bg-navy-mid/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-off-white text-2xl mb-6">
                The problem with directory leads
              </h2>
              <ul className="space-y-3">
                {PAIN_POINTS.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <X size={15} className="text-red-400/70 mt-0.5 shrink-0" />
                    <span className="text-sm text-brand-muted">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-navy-mid border border-navy-light rounded-2xl p-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-brand-muted mb-4">With ArcMart</p>
              <p className="font-heading font-bold text-off-white text-xl mb-3">
                Your buyer has already decided to build.
              </p>
              <p className="text-brand-muted text-sm leading-relaxed">
                They have a floor plan. They know their budget. They clicked on your category.
                All you have to do is show up — and we handle the targeting for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-12">
            What you get on ArcMart
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-navy-mid/40 border border-navy-light rounded-xl p-6">
                <b.icon size={22} className="text-brand-muted mb-4" />
                <h3 className="font-heading font-semibold text-off-white text-base mb-2">{b.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 bg-navy-mid/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-10">
            ArcMart vs. directory listings
          </h2>
          <div className="rounded-2xl border border-navy-light overflow-hidden">
            <div className="grid grid-cols-3 bg-navy-mid px-6 py-4 text-xs font-semibold uppercase tracking-wider">
              <span className="text-brand-muted">Feature</span>
              <span className="text-brand-muted text-center">JustDial / Sulekha</span>
              <span className="text-off-white text-center">ArcMart</span>
            </div>
            {COMPARISON.map((row, i) => (
              <div
                key={row.feature}
                className={cn('grid grid-cols-3 px-6 py-4 text-sm', i % 2 === 0 ? 'bg-navy-deep/40' : 'bg-transparent')}
              >
                <span className="text-brand-muted font-medium">{row.feature}</span>
                <span className="text-brand-slate text-center">{row.justdial}</span>
                <span className="text-off-white text-center font-medium">{row.arcmart}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-3">
            Simple, transparent pricing
          </h2>
          <p className="text-brand-muted text-center text-sm mb-10">
            Lock in early access — first 6 months free, then choose the tier that fits your business.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {SUPPLIER_TIERS.map((tier) => (
              <PricingCard key={tier.name} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 bg-navy-mid/20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-8">
            Join as a Supplier
          </h2>
          <div className="bg-navy-mid border border-navy-light rounded-2xl p-6 sm:p-8">
            <Suspense fallback={<div className="h-64 animate-pulse bg-navy-light/20 rounded-xl" />}>
              <WaitlistTabs theme="dark" defaultTab="supplier" />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  )
}
