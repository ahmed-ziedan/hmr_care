import type { Metadata } from 'next'
import PatientsPageClient from './PatientsPageClient'

export const metadata: Metadata = {
  title: 'For Patients — HMR Care Australia',
  description:
    'Learn about free Home Medicines Reviews available to Medicare cardholders across Australia.',
}

export default function PatientsPage() {
  return <PatientsPageClient />
}
