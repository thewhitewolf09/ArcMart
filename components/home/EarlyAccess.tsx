'use client'

import { Suspense } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { EARLY_ACCESS_BULLETS } from '@/lib/constants'
import WaitlistTabs from '@/components/forms/WaitlistTabs'

export default function EarlyAccess() {
  return (
    <section className="bg-off-white py-24 lg:py-32" aria-label="Early access signup">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left: Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="section-label mb-4">Early Access</p>
            <h2
              className="section-heading text-navy-deep mb-5"
              style={{ fontSize: 'clamp(28px, 3.5vw, 42px)' }}
            >
              Be among the first on ArcMart.
            </h2>
            <p className="text-brand-slate text-base leading-relaxed mb-7">
              We&#39;re opening up early access before the public launch. Here&#39;s what you get by signing up today.
            </p>

            <ul className="space-y-4 mb-8">
              {EARLY_ACCESS_BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-navy-deep flex items-center justify-center mt-0.5">
                    <Check size={11} className="text-off-white" />
                  </span>
                  <span className="text-navy-mid text-sm font-medium leading-snug">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Real estate image */}
            <div className="relative rounded-2xl overflow-hidden h-52 border border-light-border">
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&q=80"
                alt="Modern home construction project — ArcMart helps you build smarter"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="inline-block px-3 py-1.5 bg-navy-deep/80 backdrop-blur-sm border border-navy-light/40 rounded-lg">
                  <p className="text-xs font-semibold text-off-white">Join 1,200+ on the waitlist</p>
                  <div className="mt-1.5 w-full h-1 bg-navy-light/40 rounded-full overflow-hidden">
                    <div className="h-full w-[68%] bg-off-white/70 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl border border-light-border p-6 sm:p-8 shadow-card"
          >
            <Suspense fallback={<div className="h-64 animate-pulse bg-off-white rounded-xl" />}>
              <WaitlistTabs theme="light" />
            </Suspense>
            <p className="text-center text-xs text-brand-muted mt-5">
              No spam. Just your launch invite when we go live.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
