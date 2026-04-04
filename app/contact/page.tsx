import type { Metadata } from 'next'
import ContactPageClient from './ContactPageClient'

export const metadata: Metadata = {
  title: 'Contact Us — HMR Care Australia',
  description:
    "Get in touch with HMR Care Australia. We're here to help GPs, patients, and pharmacists.",
}

export default function ContactPage() {
  return <ContactPageClient />
}
