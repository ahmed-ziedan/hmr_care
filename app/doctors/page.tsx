import type { Metadata } from 'next'
import Link from 'next/link'
import {
  CheckCircle2,
  ShieldCheck,
  HeartPulse,
  BookOpen,
  PiggyBank,
  Smile,
  FileText,
  Send,
  Phone,
  ClipboardList,
  AlertTriangle,
  Info,
} from 'lucide-react'
import { CONTACT } from '@/lib/constants'
import ReferralForm from './components/ReferralForm'
import FAQAccordion from './components/FAQAccordion'


export const metadata: Metadata = {
  title: 'Refer Patients for HMR — HMR Care Australia',
  description:
    'Refer eligible patients for a free home medicines review. Comprehensive pharmacist report within 2 weeks. Fully bulk-billed under MBS Item 900.',
}

/* ─────────────────────────────────────────
   S1 — Hero
───────────────────────────────────────── */
const trustItems = [
  '$180.65 per patient — covered by Medicare',
  'No cost to your practice',
  'No extra admin',
  'Report within 2 weeks',
]

function HeroSection() {
  return (
    <section
      className="relative min-h-[80vh] flex items-center"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1666886573531-48d2e3c2b684?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy/65" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="flex flex-col gap-8 items-center text-center max-w-3xl mx-auto">

          {/* Badge */}
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-pink text-pink text-xs font-body font-medium tracking-wide">
            GP Referral Program · MBS Item 900
          </span>

          {/* H1 */}
          <h1 className="font-display font-extrabold text-5xl lg:text-6xl text-white leading-tight">
            Improve Patient Outcomes.
            <br />
            <span className="text-pink">Zero Cost</span> to Your Practice.
          </h1>

          {/* Subtext */}
          <p className="text-gray-custom-400 text-lg font-body leading-relaxed max-w-2xl mx-auto">
            HMR Care Australia conducts accredited, pharmacist-led home
            medication reviews for your patients — fully bulk-billed under MBS
            Item 900, with a comprehensive report delivered within 2 weeks.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <a
              href="#referral-form"
              className="inline-flex items-center gap-2 bg-pink hover:bg-pink-light text-white font-body font-semibold text-base px-7 py-3.5 rounded-full transition-colors duration-200"
            >
              Refer a Patient Now →
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-body font-medium text-base px-7 py-3.5 rounded-full transition-colors duration-200"
            >
              Download Referral Template
            </a>
          </div>

          {/* Trust Bar */}
          <div className="flex flex-wrap gap-x-7 gap-y-2.5 pt-1 justify-center">
            {trustItems.map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm font-body text-white/70">
                <CheckCircle2 size={16} className="text-green-400 shrink-0" />
                {item}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}


/* ─────────────────────────────────────────
   S2 — Benefits for Your Patients
───────────────────────────────────────── */
const benefits = [
  {
    icon: ShieldCheck,
    title: 'Medication Safety',
    body: 'On average, 4 medication-related problems are detected per HMR — the majority can be resolved.',
  },
  {
    icon: HeartPulse,
    title: 'Reduced Hospitalisation',
    body: 'HMRs are associated with reduced hospitalisation rates for patients with heart failure and those on high-risk medications like warfarin.',
  },
  {
    icon: BookOpen,
    title: 'Adherence & Education',
    body: 'Patients receive clear guidance on correct use, storage, and understanding of their medicines.',
  },
  {
    icon: PiggyBank,
    title: 'Reduced Medication Costs',
    body: 'Identifying unnecessary or duplicate medications can reduce overall medication costs.',
  },
  {
    icon: Smile,
    title: 'Improved Quality of Life',
    body: 'A comprehensive medication review helps patients feel more confident and in control of their health.',
  },
]

function BenefitsSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800">
            Benefits for Your Patients
          </h2>
        </div>

        {/* 5 cards — 3 on first row, 2 centered on second */}
        <div className="flex flex-wrap justify-center gap-6">
          {benefits.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="bg-off-white rounded-xl border border-gray-custom-200 p-7 flex flex-col gap-4 hover:shadow-hover transition-shadow duration-300 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div className="w-12 h-12 rounded-lg bg-pink-muted flex items-center justify-center shrink-0">
                <Icon size={22} className="text-pink" />
              </div>
              <h3 className="font-display font-bold text-lg text-gray-custom-800">
                {title}
              </h3>
              <p className="text-gray-custom-400 text-sm font-body leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S3 — Who to Refer / Eligibility
───────────────────────────────────────── */
const riskFactors = [
  'Significant changes to medication regimen',
  'Recent hospital discharge or frequent readmissions',
  'High-risk medications (opioids, anticoagulants, insulin, psychotropics, NSAIDs)',
  'Medications requiring monitoring (warfarin, digoxin, lithium, antiepileptics)',
  'Complex medication regimen or polypharmacy',
  'Suspected adverse drug reaction or interaction',
  'Suspected non-adherence or difficulty managing medications',
  'Functional issues: frailty, frequent falls, swallowing difficulty, renal/hepatic impairment',
  'Cognitive difficulties, dementia, language/literacy barriers',
  'Attending multiple doctors or specialists',
  'Abnormal pathology results',
  'Prescribing cascade (one medicine treating side effects of another)',
]

function EligibilitySection() {
  return (
    <section className="bg-off-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800 mb-3">
            Which Patients Are Eligible?
          </h2>
          <p className="text-gray-custom-400 text-lg font-body max-w-2xl mx-auto">
            Any current Medicare cardholder may be eligible — particularly
            those at risk of medication misadventure.
          </p>
        </div>

        {/* Important note */}
        <div className="my-8 flex items-start gap-3 bg-pink-muted border border-pink/30 rounded-xl px-6 py-4 max-w-2xl mx-auto">
          <AlertTriangle size={20} className="text-pink shrink-0 mt-0.5" />
          <p className="text-gray-custom-800 text-sm font-body font-medium leading-relaxed">
            Patients do <strong>NOT</strong> need to be on 5 or more medications to be eligible.
          </p>
        </div>

        {/* Risk Factors — 2 col grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 mb-10">
          {riskFactors.map((factor) => (
            <div key={factor} className="flex items-start gap-3">
              <CheckCircle2 size={17} className="text-pink shrink-0 mt-0.5" />
              <span className="text-gray-custom-800 text-sm font-body leading-relaxed">
                {factor}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-gray-custom-400 text-sm font-body max-w-2xl mx-auto">
          Patients are eligible for an HMR every 12 months, or earlier if there
          is a significant change in their medical condition or medication regimen.
        </p>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S4 — How to Refer
───────────────────────────────────────── */
function HowToReferSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800 mb-3">
            Simple 4 Step Process
          </h2>
          <p className="text-gray-custom-400 text-lg font-body">
            We handle the rest — you just send the referral.
          </p>
        </div>

        {/* 4 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Step 1 */}
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-bold">1</span>
              </div>
              <FileText size={20} className="text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mt-3">
              Identify Eligible Patient
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Assess patient&apos;s eligibility and obtain consent.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-bold">2</span>
              </div>
              <Send size={20} className="text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mt-3">
              Send Referral
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Send via email or fax with relevant clinical information
              (reason for review, recent pathology if applicable).
            </p>
            <div className="flex flex-col gap-1 mt-3">
              <a
                href="mailto:referrals@hmrcareaustralia.com.au"
                className="text-pink text-xs font-medium hover:underline break-all"
              >
                referrals@hmrcareaustralia.com.au
              </a>
              <span className="text-gray-400 text-xs">Fax: TBC</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-bold">3</span>
              </div>
              <Phone size={20} className="text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mt-3">
              We Contact the Patient
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              We reach out to the patient within 48 hours to schedule
              the home visit.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-bold">4</span>
              </div>
              <ClipboardList size={20} className="text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mt-3">
              You Receive the Report
            </h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              A comprehensive HMR report with recommendations is delivered
              to you within 2 weeks. You then develop the Medication
              Management Plan (MMP) with the patient and submit the MBS
              Item 900 claim.
            </p>
          </div>

        </div>

        {/* CDM Integration note */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex gap-3 items-start mt-8">
          <Info size={20} className="text-blue-500 shrink-0 mt-0.5 w-5 h-5" />
          <p className="text-blue-800 text-sm leading-relaxed">
            <strong>CDM Integration:</strong> HMRs can be integrated into your Chronic
            Disease Management (CDM) cycle. Refer at Visit 1 (Item 703) and claim at
            Visit 2 (Item 721/723).
          </p>
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Page export
───────────────────────────────────────── */
export default function DoctorsPage() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <EligibilitySection />
      <HowToReferSection />
      <ReferralForm />
      <FAQAccordion />
    </>
  )
}
