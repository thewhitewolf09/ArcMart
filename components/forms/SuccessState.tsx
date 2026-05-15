'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

interface SuccessStateProps {
  theme?: 'light' | 'dark'
}

export default function SuccessState({ theme = 'light' }: SuccessStateProps) {
  const shareText = encodeURIComponent(
    "I just joined the ArcMart waitlist — India's AI-powered platform for home construction. Join me: https://arcmart.in"
  )

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center text-center py-8 px-4"
    >
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 ${
          theme === 'light' ? 'bg-navy-deep/8' : 'bg-navy-light/50'
        }`}
      >
        <CheckCircle2
          size={28}
          className={theme === 'light' ? 'text-navy-mid' : 'text-off-white'}
        />
      </div>

      <h3
        className={`font-heading font-bold text-xl mb-2 ${
          theme === 'light' ? 'text-navy-deep' : 'text-off-white'
        }`}
      >
        You&#39;re on the list!
      </h3>
      <p
        className={`text-sm leading-relaxed mb-8 max-w-xs ${
          theme === 'light' ? 'text-brand-slate' : 'text-brand-muted'
        }`}
      >
        We&#39;ll reach out when ArcMart launches in your city. Keep an eye on your inbox.
      </p>

      <div className="flex items-center gap-3">
        <a
          href={`https://wa.me/?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-9 px-4 text-xs font-semibold rounded-lg bg-[#25D366] text-white hover:opacity-90 transition-opacity"
          aria-label="Share on WhatsApp"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Share on WhatsApp
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 h-9 px-4 text-xs font-semibold rounded-lg border transition-colors ${
            theme === 'light'
              ? 'border-light-border text-brand-slate hover:border-navy-light hover:text-navy-mid'
              : 'border-navy-light text-brand-muted hover:border-brand-slate hover:text-off-white'
          }`}
          aria-label="Share on X (Twitter)"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Share on X
        </a>
      </div>
    </motion.div>
  )
}
