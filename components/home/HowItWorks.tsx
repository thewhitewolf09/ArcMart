'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import FloorPlanSVG from './FloorPlanSVG'

const STEPS = [
  {
    step: '01',
    title: 'Generate Your Plan',
    description:
      'Enter your plot size, rooms, budget and style preferences. Our AI generates 2D and 3D floor plans in seconds — free for up to 3 variants.',
    bullets: [
      'Accurate 2D and 3D floor plan variants',
      'Vastu-aligned layout options',
      'Download as PDF or share with your architect',
    ],
    visual: 'floorplan' as const,
    flip: false,
  },
  {
    step: '02',
    title: 'Discover Verified Suppliers',
    description:
      'Click any element in your plan — tiles, fittings, windows — and instantly see verified local suppliers with real price ranges. No cold calls.',
    bullets: [
      'GST-verified suppliers only',
      'Real market rate ranges, not ballparks',
      'Compare side by side before contacting',
    ],
    visual: 'suppliers' as const,
    flip: true,
  },
  {
    step: '03',
    title: 'Book Trusted Professionals',
    description:
      'Hire verified plumbers, electricians, painters, masons and contractors. All rated. All accountable. Every rupee protected with escrow.',
    bullets: [
      'Matched to your location and trade',
      'Escrow-backed payment release',
      'Full rating and review history',
    ],
    visual: 'professionals' as const,
    flip: false,
  },
]

const IMAGES = {
  suppliers: {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&q=80',
    alt: 'Building material showroom with tiles and fittings',
  },
  professionals: {
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&q=80',
    alt: 'Construction professionals working on a building site',
  },
}

function StepVisual({ type }: { type: 'floorplan' | 'suppliers' | 'professionals' }) {
  if (type === 'floorplan') {
    return (
      <div className="rounded-2xl overflow-hidden border border-navy-light bg-off-white/5 shadow-card-dark">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-navy-deep/60 border-b border-navy-light">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => <div key={i} className="w-2 h-2 rounded-full bg-navy-light" />)}
          </div>
          <span className="text-xs text-brand-muted ml-1">ArcMart · Floor Plan · 3BHK</span>
        </div>
        <div className="p-3 bg-white/5">
          <FloorPlanSVG />
        </div>
      </div>
    )
  }

  const img = IMAGES[type]
  return (
    <div className="relative rounded-2xl overflow-hidden border border-navy-light shadow-card-dark aspect-[4/3]">
      <Image
        src={img.src}
        alt={img.alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-navy-deep/20" />
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section className="bg-navy-deep py-24 lg:py-32" aria-label="How ArcMart works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <p className="section-label mb-4">The ArcMart Way</p>
          <h2
            className="section-heading text-off-white max-w-xl mx-auto"
            style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
          >
            From idea to built — one platform.
          </h2>
        </motion.div>

        <div className="space-y-20 lg:space-y-28">
          {STEPS.map((step) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Text */}
              <div className={step.flip ? 'lg:order-2' : ''}>
                <span className="text-5xl font-heading font-bold text-navy-light/40 leading-none block mb-5">
                  {step.step}
                </span>
                <h3 className="font-heading font-bold text-off-white text-2xl mb-4">{step.title}</h3>
                <p className="text-brand-muted leading-relaxed mb-6">{step.description}</p>
                <ul className="space-y-3">
                  {step.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-brand-slate">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-slate/50 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className={step.flip ? 'lg:order-1' : ''}>
                <StepVisual type={step.visual} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-20"
        >
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-off-white transition-colors duration-200"
          >
            See the full walkthrough
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
