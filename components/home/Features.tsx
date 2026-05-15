'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Cpu, MousePointerClick, ShieldCheck, IndianRupee, Lock, FileText } from 'lucide-react'
import { FEATURES } from '@/lib/constants'

const iconMap: Record<string, LucideIcon> = {
  Cpu,
  MousePointerClick,
  ShieldCheck,
  IndianRupee,
  Lock,
  FileText,
}

export default function Features() {
  return (
    <section className="bg-navy-mid py-24 lg:py-32" aria-label="Platform features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Platform Features</p>
          <h2
            className="section-heading text-off-white max-w-xl mx-auto"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
          >
            Everything you need. Nothing you don&#39;t.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon]
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group bg-navy-deep/40 border border-navy-light/60 rounded-xl p-6 hover:bg-navy-deep/60 hover:border-brand-slate/40 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-navy-light/50 flex items-center justify-center mb-4 group-hover:bg-navy-light transition-colors duration-300">
                  {Icon && <Icon size={18} className="text-brand-muted" />}
                </div>
                <h3 className="font-heading font-semibold text-off-white text-sm mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
