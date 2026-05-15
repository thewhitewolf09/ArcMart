'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="bg-navy-deep py-24 lg:py-32" aria-label="Call to action">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="mx-auto mb-8 w-16 h-px bg-gradient-to-r from-transparent via-navy-light to-transparent"
            aria-hidden="true"
          />

          <h2
            className="font-heading font-bold text-off-white text-balance leading-tight mb-6"
            style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}
          >
            India&#39;s homes deserve better.
            <br />
            <span className="text-brand-muted">Let&#39;s build that together.</span>
          </h2>

          <p className="text-brand-muted text-base leading-relaxed max-w-xl mx-auto mb-10">
            Whether you&#39;re building your dream home, supplying materials, or offering skilled
            services — ArcMart is built for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/join#homeowner"
              className="inline-flex items-center gap-2 h-12 px-8 text-sm font-semibold text-navy-deep bg-off-white rounded-lg hover:bg-white transition-all duration-200 shadow-lg shadow-black/20"
            >
              Join as Homeowner
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/join#supplier"
              className="inline-flex items-center gap-2 h-12 px-8 text-sm font-semibold text-off-white border border-off-white/30 rounded-lg hover:bg-off-white/10 hover:border-off-white/50 transition-all duration-200"
            >
              Join as Professional or Supplier
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
