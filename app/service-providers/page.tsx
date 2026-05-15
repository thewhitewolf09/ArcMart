import { Suspense } from 'react'
import type { Metadata } from 'next'
import { MapPin, Lock, Star, ArrowRight } from 'lucide-react'
import WaitlistTabs from '@/components/forms/WaitlistTabs'

export const metadata: Metadata = {
  title: 'For Service Professionals — ArcMart',
  description:
    'Get local job leads, escrow-backed payments, and build your verified reputation on ArcMart. Free to join — plumbers, electricians, painters, contractors welcome.',
}

const BENEFITS = [
  {
    icon: MapPin,
    title: 'Jobs in your area',
    titleHindi: 'Apne area mein kaam',
    description:
      'We match you with homeowners in your locality who need your exact trade. No more relying on word-of-mouth alone.',
  },
  {
    icon: Lock,
    title: 'Payment when you complete',
    titleHindi: 'Kaam ke baad payment',
    description:
      'Your payment is held safely and released only when the homeowner confirms work is done. No more chasing payment.',
  },
  {
    icon: Star,
    title: 'Build your reputation',
    titleHindi: 'Apna naam banao',
    description:
      'Every job adds to your verified rating. Good ratings mean more jobs, better rates, and a profile you can be proud of.',
  },
]

const STEPS = [
  {
    step: '1',
    title: 'Sign up free',
    description: 'Create your profile, select your trade, and tell us which areas you cover. Takes 5 minutes.',
  },
  {
    step: '2',
    title: 'Get job notifications',
    description:
      'We\'ll send you job leads on WhatsApp or the app when homeowners in your area need your trade.',
  },
  {
    step: '3',
    title: 'Do the work, get paid',
    description:
      'Complete the job, the homeowner confirms, and payment lands in your account within 24 hours.',
  },
]

const TRADES = ['Plumber', 'Electrician', 'Painter', 'Civil Labour / Mason', 'Carpenter', 'Tile Layer', 'HVAC Technician', 'Waterproofing']

export default function ServiceProvidersPage() {
  return (
    <div className="bg-navy-deep">
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label mb-4">For Service Professionals</p>
          <h1
            className="font-heading font-bold text-off-white text-balance"
            style={{ fontSize: 'clamp(28px, 4vw, 50px)', lineHeight: 1.1 }}
          >
            <span className="block text-brand-muted text-2xl sm:text-3xl mb-2 font-semibold">
              Apne area mein kaam paao.
            </span>
            Get local jobs.
            <br />
            Get paid on time.
          </h1>
          <p className="mt-5 text-brand-muted text-lg leading-relaxed max-w-2xl mx-auto">
            ArcMart connects skilled tradespeople with homeowners who are actively building.
            Free to join. No commission until you earn.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {TRADES.map((trade) => (
              <span
                key={trade}
                className="px-3 py-1.5 text-xs font-medium text-brand-muted border border-navy-light rounded-lg"
              >
                {trade}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-navy-mid/40 border border-navy-light rounded-2xl p-7 text-center">
                <div className="w-12 h-12 rounded-xl bg-navy-deep/40 border border-navy-light flex items-center justify-center mx-auto mb-5">
                  <b.icon size={22} className="text-brand-muted" />
                </div>
                <p className="text-brand-slate text-xs mb-1">{b.titleHindi}</p>
                <h3 className="font-heading font-semibold text-off-white text-lg mb-3">{b.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 bg-navy-mid/20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-12">
            Kaise kaam karta hai? <span className="text-brand-muted font-normal text-lg">(How it works)</span>
          </h2>
          <div className="space-y-6">
            {STEPS.map((step, i) => (
              <div key={step.step} className="flex gap-5 items-start">
                <div className="shrink-0 w-10 h-10 rounded-full bg-navy-deep border border-navy-light flex items-center justify-center text-sm font-bold font-heading text-brand-muted">
                  {step.step}
                </div>
                <div className="flex-1 pb-6 border-b border-navy-light/40 last:border-0">
                  <h3 className="font-heading font-semibold text-off-white text-base mb-1.5">{step.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-navy-light/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            {[
              { value: 'Free', label: 'To join ArcMart', note: 'No upfront cost' },
              { value: '0%', label: 'Commission until you earn', note: 'Pay only after getting paid' },
              { value: '24hrs', label: 'Payment release', note: 'After homeowner confirmation' },
            ].map((s) => (
              <div key={s.label} className="bg-navy-mid/40 border border-navy-light rounded-xl p-5">
                <p className="font-heading font-bold text-off-white text-2xl mb-1">{s.value}</p>
                <p className="text-sm font-semibold text-brand-muted mb-0.5">{s.label}</p>
                <p className="text-xs text-brand-slate">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-navy-light/40 bg-navy-mid/20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-bold text-off-white text-2xl text-center mb-2">
            Sign up as a Professional
          </h2>
          <p className="text-brand-muted text-center text-sm mb-8">
            Free to join. We&#39;ll notify you on WhatsApp when jobs come in your area.
          </p>
          <div className="bg-navy-mid border border-navy-light rounded-2xl p-6 sm:p-8">
            <Suspense fallback={<div className="h-64 animate-pulse bg-navy-light/20 rounded-xl" />}>
              <WaitlistTabs theme="dark" defaultTab="service_provider" />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  )
}
