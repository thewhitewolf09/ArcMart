'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Home, Package, HardHat, Building2, ArrowRight } from 'lucide-react'
import { AUDIENCES } from '@/lib/constants'

const iconMap: Record<string, LucideIcon> = {
  Home,
  Package,
  HardHat,
  Building2,
}

export default function WhoItsFor() {
  return (
    <section className="bg-off-white py-24 lg:py-32" aria-label="Who ArcMart is for">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Who It&#39;s For</p>
          <h2
            className="section-heading text-navy-deep max-w-2xl mx-auto"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
          >
            Built for everyone who touches a home project.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {AUDIENCES.map((audience, i) => {
            const Icon = iconMap[audience.icon]
            return (
              <motion.div
                key={audience.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white rounded-2xl p-7 border border-light-border hover:border-navy-light/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-navy-deep/5 flex items-center justify-center group-hover:bg-navy-mid/10 transition-colors duration-300">
                    {Icon && <Icon size={22} className="text-navy-mid" />}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading font-semibold text-navy-deep text-base mb-2">
                      {audience.title}
                    </h3>
                    <p className="text-sm text-brand-slate leading-relaxed mb-4">
                      {audience.description}
                    </p>
                    <Link
                      href={audience.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-mid hover:text-navy-deep transition-colors duration-200"
                    >
                      Join Waitlist
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
