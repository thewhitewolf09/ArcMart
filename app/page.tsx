import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import ProblemStatement from '@/components/home/ProblemStatement'
import HowItWorks from '@/components/home/HowItWorks'
import WhoItsFor from '@/components/home/WhoItsFor'
import ImageShowcase from '@/components/home/ImageShowcase'
import Features from '@/components/home/Features'
import EarlyAccess from '@/components/home/EarlyAccess'
import Marquee from '@/components/home/Marquee'
import FAQ from '@/components/home/FAQ'
import FinalCTA from '@/components/home/FinalCTA'

export const metadata: Metadata = {
  title: 'ArcMart — Design your home. Know your cost. Build it right.',
  description:
    "India's first AI-powered platform for home design, verified supplier discovery, and trusted service professionals. Join the waitlist.",
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemStatement />
      <HowItWorks />
      <WhoItsFor />
      <ImageShowcase />
      <Features />
      <EarlyAccess />
      <Marquee />
      <FAQ />
      <FinalCTA />
    </>
  )
}
