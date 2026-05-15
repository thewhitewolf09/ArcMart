'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&q=80',
    alt: 'Modern home exterior — architecture and construction in India',
    label: 'Modern Builds',
    className: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&auto=format&q=80',
    alt: 'Contemporary modular kitchen interior design',
    label: 'Modular Kitchens',
    className: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&auto=format&q=80',
    alt: 'Architect reviewing construction blueprints and drawings',
    label: 'Verified Architects',
    className: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&q=80',
    alt: 'Building material showroom with tiles and stone',
    label: 'Material Suppliers',
    className: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&q=80',
    alt: 'Skilled construction workers on a building site',
    label: 'Skilled Professionals',
    className: '',
  },
]

export default function ImageShowcase() {
  return (
    <section className="bg-navy-mid py-20 lg:py-28 overflow-hidden" aria-label="Platform showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-4">Built for India</p>
          <h2
            className="section-heading text-off-white max-w-2xl mx-auto"
            style={{ fontSize: 'clamp(26px, 3vw, 40px)' }}
          >
            From blueprint to beautiful home.
          </h2>
          <p className="mt-4 text-brand-muted text-sm max-w-lg mx-auto leading-relaxed">
            ArcMart connects every part of your home-building journey — design, materials, and
            the skilled hands that bring it to life.
          </p>
        </motion.div>

        {/* Desktop: asymmetric 4-col grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden lg:grid lg:grid-cols-4 lg:grid-rows-2 gap-3"
          style={{ height: '520px' }}
        >
          {IMAGES.map((img) => (
            <div
              key={img.alt}
              className={`relative rounded-xl overflow-hidden group ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-navy-deep/80 backdrop-blur-sm border border-navy-light/40 rounded-lg text-xs font-semibold text-off-white">
                {img.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Mobile: 2-col equal grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:hidden grid grid-cols-2 gap-3"
        >
          {IMAGES.slice(0, 4).map((img) => (
            <div key={img.alt} className="relative rounded-xl overflow-hidden aspect-[4/3] group">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2 px-2 py-1 bg-navy-deep/80 backdrop-blur-sm border border-navy-light/40 rounded-md text-xs font-semibold text-off-white">
                {img.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
