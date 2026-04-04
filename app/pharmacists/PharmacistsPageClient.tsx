'use client'

import {
  CheckCircle2,
  Mailbox,
  CalendarDays,
  Banknote,
  Send,
  UserCheck,
  BellRing,
  BriefcaseMedical,
  Info,
} from 'lucide-react'
import PharmacistFAQ from './components/PharmacistFAQ'
import PharmacistForm from './components/PharmacistForm'

/* ─────────────────────────────────────────
   S1 — Hero
───────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-20 min-h-[70vh] flex items-center"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1400&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-navy/85" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full flex flex-col items-center">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-pink text-pink text-xs font-body font-medium tracking-wide mb-6">
          For Credentialled Pharmacists
        </span>

        <h1 className="font-display font-extrabold text-5xl lg:text-6xl text-white leading-tight mb-5">
          Do More HMRs.<br />With Less Hassle.
        </h1>

        <p className="text-gray-custom-400 text-lg font-body max-w-2xl text-center leading-relaxed mb-8">
          HMR Care Australia connects credentialled pharmacists with a consistent stream of GP referrals — so you can focus on patient care, not chasing doctors.
        </p>

        <a
          href="#pharmacist-form"
          className="inline-flex items-center justify-center bg-pink hover:bg-pink-light text-white font-body font-medium text-lg px-8 py-4 rounded-full transition-colors duration-200"
        >
          Express Your Interest →
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-6">
          {['Consistent Referrals', 'Flexible Schedule', 'Additional Revenue'].map((item) => (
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
   S2 — Why Join Us?
───────────────────────────────────────── */
function WhyJoinSection() {
  return (
    <section className="bg-off-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            What We Offer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-card flex flex-col gap-3">
            <Mailbox className="text-pink w-8 h-8" />
            <h3 className="font-semibold text-gray-800 text-lg mt-2">Consistent Referral Stream</h3>
            <p className="text-gray-500 font-body text-sm leading-relaxed">
              We maintain relationships with GP clinics across Australia and feed you a regular supply of referrals — no more cold-calling.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-card flex flex-col gap-3">
            <CalendarDays className="text-pink w-8 h-8" />
            <h3 className="font-semibold text-gray-800 text-lg mt-2">Flexible Scheduling</h3>
            <p className="text-gray-500 font-body text-sm leading-relaxed">
              Choose when and where you work. Accept only the referrals that fit your schedule.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-card flex flex-col gap-3">
            <Banknote className="text-pink w-8 h-8" />
            <h3 className="font-semibold text-gray-800 text-lg mt-2">Additional Revenue</h3>
            <p className="text-gray-500 font-body text-sm leading-relaxed">
              Up to 30 HMRs per calendar month (PPA limit). Build your income on your terms.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S3 — How It Works
───────────────────────────────────────── */
const steps = [
  {
    num: '1',
    title: 'Express Your Interest',
    body: 'Fill out the form below with your details and credentials.',
    icon: <Send className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />,
  },
  {
    num: '2',
    title: 'We Onboard You',
    body: 'We verify your accreditation and add you to our network.',
    icon: <UserCheck className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />,
  },
  {
    num: '3',
    title: 'Receive Referral Alerts',
    body: "When a GP in your area posts a referral, you're notified via SMS or email.",
    icon: <BellRing className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />,
  },
  {
    num: '4',
    title: 'Conduct & Claim',
    body: 'Conduct the HMR, upload your report, and claim via the PPA Portal. We take a small coordination fee per referral.',
    icon: <BriefcaseMedical className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />,
  },
]

function HowItWorksSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-2xl border border-gray-100 p-6 flex flex-col hover:border-pink/30 transition-colors duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center text-white font-bold font-body text-sm pb-px shadow-sm">
                  {step.num}
                </div>
                {step.icon}
              </div>
              <h3 className="font-semibold text-gray-800 mt-4 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm font-body leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S4 — Requirements
───────────────────────────────────────── */
const requirements = [
  'Credentialled Pharmacist (HMR accreditation required)',
  'Valid AHPRA registration',
  'Ability to conduct home visits in your area',
  'Access to reliable transport',
]

function RequirementsSection() {
  return (
    <section className="bg-off-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            What You&apos;ll Need
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-8">
            {requirements.map((req, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-pink shrink-0 mt-0.5" />
                <span className="text-gray-800 font-medium font-body leading-snug">
                  {req}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-purple-card border border-pink/50 rounded-xl p-5 flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="shrink-0 flex items-center justify-center w-12 h-12 bg-pink/20 rounded-full ">
              <Info className="w-6 h-6 text-pink " />
            </div>
            <div>
              <p className="text-white font-body font-medium leading-relaxed">
                Not yet accredited?
              </p>
              <p className="text-gray-400 font-body text-sm mt-1 mb-2">
                Visit the Pharmaceutical Society of Australia (PSA) website to learn about the HMR credentialling process.
              </p>
              <a
                href="https://www.psa.org.au"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink hover:text-pink-light font-medium text-sm transition-colors"
              >
                Visit psa.org.au →
              </a>
            </div>
          </div>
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
          Ready to Grow Your Practice?
        </h2>
        <p className="text-white/90 text-lg font-body mb-8 max-w-2xl">
          Join our network of accredited pharmacists today.
        </p>
        <a
          href="#pharmacist-form"
          className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-pink font-body font-medium text-lg px-8 py-4 rounded-full transition-colors duration-200 shadow-sm"
        >
          Express Your Interest →
        </a>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Page Export
───────────────────────────────────────── */
export default function PharmacistsPageClient() {
  return (
    <>
      <HeroSection />
      <WhyJoinSection />
      <HowItWorksSection />
      <RequirementsSection />
      <PharmacistForm />
      <PharmacistFAQ />
      <CTABannerSection />
    </>
  )
}
