'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HERO_STATS } from '@/lib/constants'
import FloorPlanSVG from './FloorPlanSVG'

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

function StatCard({ value, label, suffix, started }: {
  value: number; label: string; suffix: string; started: boolean
}) {
  const count = useCountUp(value, 1600, started)
  return (
    <div className="flex-1 text-center px-4 py-3.5 rounded-xl border border-navy-light/60 bg-navy-mid/40 backdrop-blur-sm">
      <p className="text-xl font-heading font-bold text-off-white tabular-nums">
        {count.toLocaleString('en-IN')}{suffix}
      </p>
      <p className="text-xs text-brand-muted mt-1 font-medium">{label}</p>
    </div>
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  const [statsStarted, setStatsStarted] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setStatsStarted(true), 700)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center bg-navy-deep blueprint-grid overflow-hidden"
      aria-label="Hero"
    >
      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(18,39,80,0.5) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Text content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-navy-light/70 bg-navy-mid/50 text-xs font-semibold tracking-widest text-brand-muted uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Early access now open
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-heading font-bold text-off-white text-balance"
              style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: 1.1, letterSpacing: '-0.025em' }}
            >
              Build Your Dream Home
              <span className="block text-brand-muted mt-1">Without the Chaos.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 text-base sm:text-lg text-brand-muted leading-relaxed"
            >
              AI-generated floor plans. Verified suppliers. Trusted professionals.
              India&#39;s first end-to-end home construction platform.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row items-start gap-3"
            >
              <Link
                href="/join"
                className="inline-flex items-center gap-2 h-12 px-7 text-sm font-semibold text-navy-deep bg-off-white rounded-lg hover:bg-white transition-all duration-200 shadow-lg shadow-black/20"
              >
                Get Early Access
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 h-12 px-7 text-sm font-semibold text-off-white border border-off-white/30 rounded-lg hover:bg-off-white/10 transition-all duration-200"
              >
                See How It Works
              </Link>
            </motion.div>

            <motion.p variants={itemVariants} className="mt-5 text-xs text-brand-slate">
              Join 1,200+ homeowners, suppliers and professionals already on the waitlist
            </motion.p>

            {/* Stats */}
            <motion.div
              ref={statsRef}
              variants={itemVariants}
              className="mt-8 flex gap-3"
            >
              {HERO_STATS.map((stat) => (
                <StatCard key={stat.label} {...stat} started={statsStarted} />
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Floor plan visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Glow behind card */}
            <div
              className="absolute -inset-4 rounded-3xl opacity-20 blur-2xl"
              style={{ background: 'radial-gradient(ellipse at center, #344266 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            {/* Platform preview card */}
            <div className="relative bg-navy-mid border border-navy-light rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              {/* Top bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-navy-light bg-navy-deep/60">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-navy-light" />
                  <div className="w-2.5 h-2.5 rounded-full bg-navy-light" />
                  <div className="w-2.5 h-2.5 rounded-full bg-navy-light" />
                </div>
                <span className="text-xs text-brand-muted font-medium">ArcMart · AI Floor Plan Generator</span>
                <div className="w-16 h-5 rounded-md bg-navy-light/50" />
              </div>

              {/* Floor plan */}
              <div className="p-4 bg-off-white/5">
                <FloorPlanSVG className="w-full rounded-lg" />
              </div>

              {/* Bottom info bar */}
              <div className="px-4 py-3 border-t border-navy-light/50 flex items-center justify-between bg-navy-deep/40">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-off-white">3 BHK · 1,200 sqft</p>
                  <p className="text-xs text-brand-muted">Est. cost: ₹48–64 lakhs</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-navy-light text-brand-muted">Variant 1/3</span>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-off-white/10 text-off-white border border-off-white/20">View BoQ →</span>
                </div>
              </div>
            </div>

            {/* Floating supplier chip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg shadow-black/20 border border-light-border px-4 py-3 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-navy-mid/10 flex items-center justify-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#122750" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v6c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <div>
                <p className="text-xs font-bold text-navy-deep leading-none">12 suppliers found</p>
                <p className="text-xs text-brand-slate mt-0.5">for Bathroom Tiles · Delhi NCR</p>
              </div>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.3 }}
              className="absolute -top-3 -right-3 bg-navy-deep border border-navy-light rounded-xl px-3 py-2"
            >
              <p className="text-xs font-semibold text-off-white whitespace-nowrap">✓ GST Verified</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
