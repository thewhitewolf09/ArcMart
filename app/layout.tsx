import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
  weight: ['500', '600', '700', '800'],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://arcmart.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ArcMart — Design your home. Know your cost. Build it right.',
    template: '%s | ArcMart',
  },
  description:
    "India's first AI-powered platform connecting homeowners with verified architects, suppliers and service professionals.",
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'ArcMart',
    title: 'ArcMart — Design your home. Know your cost. Build it right.',
    description:
      "India's first AI-powered platform connecting homeowners with verified architects, suppliers and service professionals.",
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ArcMart' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ArcMart — Design your home. Know your cost. Build it right.',
    description:
      "India's first AI-powered platform connecting homeowners with verified architects, suppliers and service professionals.",
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/arcmart_logo.png' },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ArcMart',
  description:
    "India's first AI-powered platform connecting homeowners with verified architects, suppliers and service professionals.",
  url: siteUrl,
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@arcmart.in',
    contactType: 'customer service',
  },
  sameAs: [
    'https://instagram.com/arcmart_in',
    'https://linkedin.com/company/arcmart',
    'https://twitter.com/arcmart_in',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans bg-navy-deep">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
