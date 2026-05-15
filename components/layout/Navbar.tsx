'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

function ArcMartLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative w-12 h-12">
        <Image
          src="/arcmart.png"
          alt="ArcMart logo"
          fill
          className="object-contain brightness-0 invert"
          priority
        />
      </div>
      <span className="text-[20px] font-heading font-bold text-off-white tracking-tight">
        ArcMart
      </span>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-navy-deep/95 backdrop-blur-md border-b border-navy-light/50'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" aria-label="ArcMart home">
            <ArcMartLogo />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200',
                  pathname === link.href ? 'text-off-white' : 'text-brand-muted hover:text-off-white'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/join"
              className="inline-flex items-center h-10 px-5 text-sm font-semibold text-off-white border border-off-white/35 rounded-lg hover:bg-off-white/10 hover:border-off-white/60 transition-all duration-200"
            >
              Join Waitlist
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 -mr-2 text-off-white rounded-lg hover:bg-navy-light/40 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden bg-navy-deep/98 backdrop-blur-md border-t border-navy-light/50 overflow-hidden"
          >
            <nav className="px-4 pt-4 pb-6 space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200',
                    pathname === link.href
                      ? 'bg-navy-light text-off-white'
                      : 'text-brand-muted hover:text-off-white hover:bg-navy-light/40'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3">
                <Link
                  href="/join"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center h-12 w-full text-sm font-semibold text-navy-deep bg-off-white rounded-lg hover:bg-white transition-colors"
                >
                  Join Waitlist
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
