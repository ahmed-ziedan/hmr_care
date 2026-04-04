'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  HeartPulse,
  BookOpen,
  PiggyBank,
  Smile,
  Pill,
  Search,
  ClipboardList,
  GraduationCap,
  AlertTriangle,
} from 'lucide-react'
import { BentoGrid, BentoGridItem } from '@/components/ui/BentoGrid'

/* ─────────────────────────────────────────
   S1 — Hero
───────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-20 min-h-[70vh] flex items-center"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy/85" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full flex flex-col items-center">
        {/* Badge */}
        <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-pink text-pink text-xs font-body font-medium tracking-wide mb-6">
          For Patients · Medicare Covered
        </span>

        {/* H1 */}
        <h1 className="font-display font-extrabold text-5xl lg:text-6xl text-white leading-tight mb-5">
          Your Medicines Reviewed.<br />
          At Home. For Free.
        </h1>

        {/* Subtext */}
        <p className="text-gray-custom-400 text-lg font-body max-w-2xl text-center leading-relaxed mb-8">
          An accredited pharmacist visits your home and reviews all your
          medications — referred by your GP, fully covered by Medicare.
        </p>

        {/* CTA */}
        <a
          href="#how-to-get"
          className="inline-flex items-center justify-center bg-pink hover:bg-pink-light text-white font-body font-medium text-lg px-8 py-4 rounded-full transition-colors duration-200"
        >
          Ask Your Doctor Today
        </a>

        {/* Trust Bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-6">
          {['100% Free', 'At your home', 'Medicare-covered'].map((item) => (
            <span key={item} className="flex items-center gap-2 text-sm font-body text-white/80">
              <CheckCircle2 className="text-green-400 w-4 h-4 shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S2 — What is an HMR?
───────────────────────────────────────── */
function WhatIsHMRSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div className="flex flex-col gap-4">
            <h2 className="font-display font-bold text-4xl text-gray-800 leading-tight">
              What Happens During an HMR?
            </h2>
            <p className="text-gray-500 font-body text-lg leading-relaxed">
              We ensure you understand your medicines better and feel more in control of your health.
            </p>
          </div>

          {/* Right Info Card */}
          <div className="bg-purple-card rounded-2xl p-8 shadow-card flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <Pill className="text-pink w-6 h-6 shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-white mb-1">Reviews all your medicines</h3>
                <p className="text-gray-400 text-sm font-body">Prescription, over-the-counter, vitamins, and supplements.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Search className="text-pink w-6 h-6 shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-white mb-1">Identifies problems</h3>
                <p className="text-gray-400 text-sm font-body">Checks for interactions, side effects, or incorrect use.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <ClipboardList className="text-pink w-6 h-6 shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-white mb-1">Sends a report to your GP</h3>
                <p className="text-gray-400 text-sm font-body">Your GP receives a full report with recommendations.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <GraduationCap className="text-pink w-6 h-6 shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-white mb-1">Educates you</h3>
                <p className="text-gray-400 text-sm font-body">You&apos;ll understand your medicines better and feel more in control.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S3 — Benefits for Patients
───────────────────────────────────────── */
function BenefitsSection() {
  return (
    <section className="bg-off-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            Benefits for Patients
          </h2>
        </div>

        <BentoGrid>
          <BentoGridItem
            className="md:col-span-2"
            icon={<ShieldCheck className="w-6 h-6 text-pink shrink-0" />}
            title={<span className="text-3xl text-pink font-bold">Medication Safety</span>}
            description="On average, 4 medication-related problems are detected per HMR — the majority can be resolved."
          />
          <BentoGridItem
            className="md:col-span-1"
            icon={<HeartPulse className="w-6 h-6 text-pink shrink-0" />}
            title={<span className="text-3xl text-pink font-bold">Reduced Hospitalisation</span>}
            description="HMRs are associated with reduced hospitalisation rates for patients with heart failure and those on high-risk medications like warfarin."
          />
          <BentoGridItem
            className="md:col-span-1"
            icon={<BookOpen className="w-6 h-6 text-pink shrink-0" />}
            title={<span className="text-3xl text-pink font-bold">Adherence & Education</span>}
            description="Patients receive clear guidance on correct use, storage, and understanding of their medicines."
          />
          <BentoGridItem
            className="md:col-span-1"
            icon={<PiggyBank className="w-6 h-6 text-pink shrink-0" />}
            title={<span className="text-3xl text-pink font-bold">Reduced Medication Costs</span>}
            description="Identifying unnecessary or duplicate medications can reduce overall medication costs."
          />
          <BentoGridItem
            className="md:col-span-1"
            icon={<Smile className="w-6 h-6 text-pink shrink-0" />}
            title={<span className="text-3xl text-pink font-bold">Improved Quality of Life</span>}
            description="A comprehensive medication review helps patients feel more confident and in control of their health."
          />
        </BentoGrid>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S4 — Are You Eligible?
───────────────────────────────────────── */
const riskFactors = [
  'Take multiple medications',
  'Have a chronic condition (diabetes, heart disease, COPD, etc.)',
  'Recently left hospital',
  'Have questions about side effects or interactions',
  'Have difficulty managing your medications',
  'See multiple doctors or specialists',
  'Have had recent changes to your medications',
]

function EligibilitySection() {
  return (
    <section className="bg-white py-20" id="eligibility">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            You May Benefit If You...
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {riskFactors.map((factor, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-pink shrink-0 mt-0.5" />
                <span className="text-gray-800 font-body text-sm leading-snug">
                  {factor}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-pink-muted border border-pink/30 rounded-xl p-5 flex gap-3 items-start">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-gray-800 font-body font-medium text-sm">
              Patients do NOT need to be on 5 or more medications to be eligible.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S5 — What to Expect
───────────────────────────────────────── */
const steps = [
  {
    num: '1',
    title: 'Talk to Your GP',
    body: 'Ask your GP if an HMR is right for you.',
  },
  {
    num: '2',
    title: 'GP Sends Referral',
    body: 'Your GP refers you to HMR Care Australia.',
  },
  {
    num: '3',
    title: 'We Contact You',
    body: "We'll call you within 48 hours to schedule a visit.",
  },
  {
    num: '4',
    title: 'Pharmacist Visits Your Home',
    body: 'An accredited pharmacist conducts the review at your home. Your GP receives a full report.',
  },
]

function HowToGetSection() {
  return (
    <section className="bg-off-white py-20" id="how-to-get">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            How to Get an HMR
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-3 shadow-sm hover:border-pink/30 transition-colors duration-200"
            >
              <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center text-white font-bold font-body text-sm pb-px shadow-sm">
                {step.num}
              </div>
              <h3 className="font-semibold text-gray-800 mt-2">{step.title}</h3>
              <p className="text-gray-500 text-sm font-body leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}


/* ─────────────────────────────────────────
   S7 — CTA Banner
───────────────────────────────────────── */
function CTABannerSection() {
  return (
    <section className="bg-pink py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <h2 className="font-display font-bold text-3xl lg:text-4xl text-white mb-4">
          No Cost. No Paperwork. Just Better Health.
        </h2>
        <p className="text-white/90 text-lg font-body mb-8 max-w-2xl">
          HMR is fully covered under Medicare — you pay nothing.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-pink font-body font-medium text-lg px-8 py-4 rounded-full transition-colors duration-200 shadow-sm"
        >
          Talk to Your GP Today
        </Link>
      </div>
    </section>
  )
}


/* ─────────────────────────────────────────
   Page Export
───────────────────────────────────────── */
export default function PatientsPageClient() {
  return (
    <>
      <HeroSection />
      <WhatIsHMRSection />
      <BenefitsSection />
      <EligibilitySection />
      <HowToGetSection />

      <CTABannerSection />
    </>
  )
}
