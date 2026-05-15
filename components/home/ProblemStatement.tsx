'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { AlertTriangle, Shuffle, ShieldOff, GitBranch } from 'lucide-react'
import { PROBLEMS } from '@/lib/constants'

const iconMap: Record<string, LucideIcon> = {
  AlertTriangle,
  Shuffle,
  ShieldOff,
  GitBranch,
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.08, ease: 'easeOut' },
  }),
}

export default function ProblemStatement() {
  return (
    <section className="bg-off-white py-24 lg:py-32" aria-label="Problem statement">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Why ArcMart Exists</p>
          <h2
            className="section-heading text-navy-deep max-w-2xl mx-auto"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
          >
            Building a home in India is unnecessarily hard.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROBLEMS.map((problem, i) => {
            const Icon = iconMap[problem.icon]
            return (
              <motion.div
                key={problem.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group bg-white rounded-2xl p-6 border border-light-border hover:border-navy-light/40 hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-deep/5 flex items-center justify-center mb-4 group-hover:bg-navy-mid/10 transition-colors duration-300">
                  {Icon && <Icon size={20} className="text-navy-mid" />}
                </div>
                <h3 className="font-heading font-semibold text-navy-deep text-base mb-2">
                  {problem.title}
                </h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
