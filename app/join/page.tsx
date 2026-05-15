import { Suspense } from 'react'
import type { Metadata } from 'next'
import WaitlistTabs from '@/components/forms/WaitlistTabs'

export const metadata: Metadata = {
  title: 'Join the Waitlist — ArcMart',
  description:
    'Join the ArcMart waitlist as a homeowner, supplier, service professional or contractor. Get early access at launch.',
}

function WaitlistSection() {
  return (
    <div className="min-h-screen bg-navy-deep pt-32 pb-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="section-label mb-4">Early Access</p>
          <h1
            className="font-heading font-bold text-off-white text-balance"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.15 }}
          >
            Join the ArcMart Waitlist
          </h1>
          <p className="mt-4 text-brand-muted text-base leading-relaxed">
            Select your role below and sign up. We&#39;ll reach out when we launch in your city.
          </p>
        </div>

        <div className="bg-navy-mid rounded-2xl border border-navy-light p-6 sm:p-8">
          <WaitlistTabs theme="dark" />
          <p className="text-center text-xs text-brand-slate mt-5">
            No spam. Just your launch invite when we go live.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            { value: '1,200+', label: 'On Waitlist' },
            { value: '6 months', label: 'Free for Suppliers' },
            { value: '500', label: 'Free BoQ Reports' },
          ].map((stat) => (
            <div key={stat.label} className="bg-navy-mid/40 border border-navy-light/50 rounded-xl p-4">
              <p className="font-heading font-bold text-off-white text-lg">{stat.value}</p>
              <p className="text-xs text-brand-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function JoinPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-navy-deep" />}>
      <WaitlistSection />
    </Suspense>
  )
}
