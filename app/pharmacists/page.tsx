import type { Metadata } from 'next'
import PharmacistsPageClient from './PharmacistsPageClient'

export const metadata: Metadata = {
  title: 'Join Our Pharmacist Network — HMR Care Australia',
  description:
    'Join HMR Care Australia as a credentialled pharmacist. Receive consistent HMR referrals and grow your practice across Australia.',
}

export default function PharmacistsPage() {
  return <PharmacistsPageClient />
}
