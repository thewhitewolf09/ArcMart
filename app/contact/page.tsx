import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Contact — ArcMart',
  description:
    'Get in touch with the ArcMart team for questions, partnerships, or press enquiries.',
}

export default function ContactPage() {
  return <ContactClient />
}
