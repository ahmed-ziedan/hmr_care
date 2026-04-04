import Link from 'next/link'
import Image from 'next/image'
import {
  UserRound,
  Stethoscope,
  Pill,
  FileText,
  Home,
  ClipboardList,
  AlertTriangle,
  TrendingDown,
  Users,
  Activity,
  CheckCircle2,
} from 'lucide-react'
import { BentoGrid, BentoGridItem } from '@/components/ui/BentoGrid'

/* ─────────────────────────────────────────
   S1 — Hero
───────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="bg-navy min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Content */}
          <div className="flex flex-col gap-7">
            {/* Badge */}
            <span className="inline-flex self-start items-center px-4 py-1.5 rounded-full border border-pink text-pink text-xs font-body font-medium tracking-wide">
              MBS Item 900 · Fully Bulk-Billed · 100% Free
            </span>

            {/* H1 */}
            <h1 className="font-display font-extrabold text-5xl lg:text-6xl text-white leading-tight">
              Safer Medicines.<br />
              Better Outcomes.
            </h1>

            {/* Subtext */}
            <p className="text-gray-custom-400 text-lg font-body max-w-lg leading-relaxed">
              We help GPs improve patient care and reduce hospital admissions
              through free, pharmacist-led Home Medicines Reviews — fully
              covered under Medicare.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 items-center">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-1 bg-pink hover:bg-pink-light text-white font-body font-medium text-base px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Refer a Patient →
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1 border border-white/30 hover:border-white text-white font-body font-medium text-base px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Learn More
              </a>
            </div>

            {/* Trust Bar */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
              {['100% Bulk-Billed', 'No cost to GPs', 'Report in 2 weeks'].map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm font-body text-white/70">
                  <CheckCircle2 className="text-green-400 inline w-4 h-4 mr-1 shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Hero Image */}
          <div className="flex items-center justify-center">
            <Image
              src="https://images.unsplash.com/photo-1758691463384-771db2f192b3?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="HMR Care Consultation"
              width={1032}
              height={700}
              className="w-full h-auto object-cover rounded-2xl border border-white/10 shadow-card"
            />
          </div>


        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S2 — Stats (Bento Grid)
───────────────────────────────────────── */
function StatsSection() {
  return (
    <section id="why-hmr" className="bg-navy py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-white mb-3">
            Why HMR Matters
          </h2>
          <p className="text-gray-custom-400 text-lg font-body">
            The medication safety crisis in Australia
          </p>
        </div>

        {/* Bento Grid */}
        <BentoGrid>
          {/* Row 1 */}
          <BentoGridItem
            className="md:col-span-1"
            icon={<AlertTriangle className="w-6 h-6 text-pink shrink-0" />}
            title="250,000"
            description="hospital admissions per year due to medication-related problems"
            header={
              <span className="inline-block bg-pink/10 text-pink text-xs px-3 py-1 rounded-full font-medium">
                Medication Crisis
              </span>
            }
          />
          <BentoGridItem
            className="md:col-span-1"
            icon={<TrendingDown className="w-6 h-6 text-pink shrink-0" />}
            title="Up to 50%"
            description="of medication-related hospital admissions are preventable"
            header={
              <span className="inline-block bg-pink/10 text-pink text-xs px-3 py-1 rounded-full font-medium">
                Preventable
              </span>
            }
          />
          <BentoGridItem
            className="md:col-span-1"
            icon={<Users className="w-6 h-6 text-pink shrink-0" />}
            title="1.2 Million"
            description="Australians experienced an adverse medication event in the last 6 months"
            header={
              <span className="inline-block bg-pink/10 text-pink text-xs px-3 py-1 rounded-full font-medium">
                Affected Australians
              </span>
            }
          />

          {/* Row 2 */}
          <BentoGridItem
            className="md:col-span-2 relative overflow-hidden"
            icon={<Activity className="relative z-10 w-6 h-6 text-pink shrink-0" />}
            title={<span className="relative z-10">400,000</span>}
            description={<span className="relative z-10">emergency visits per year due to medicines — a preventable crisis across Australia</span>}
            header={
              <span className="relative z-10 inline-block bg-pink/10 text-pink text-xs px-3 py-1 rounded-full font-medium">
                Emergency Visits
              </span>
            }
          />
          {/* We use relative + overflow-hidden on the card above, with a subtle background if needed, but per specs we just leave standard purple-card and let BentoGridItem apply the layout. A subtle bg gradient can be applied directly in css or custom styles if needed. Let's just make sure z-indexer is correct just in case. */}

          <BentoGridItem
            className="md:col-span-1"
            icon={<Pill className="w-6 h-6 text-pink shrink-0" />}
            title="70%"
            description="of medication-related admissions linked to polypharmacy"
            header={
              <span className="inline-block bg-pink/10 text-pink text-xs px-3 py-1 rounded-full font-medium">
                Polypharmacy
              </span>
            }
          />
        </BentoGrid>

        {/* Source note */}
        <p className="text-center text-gray-custom-400 text-xs font-body mt-4">
          Source: Pharmaceutical Society of Australia, 2019
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S3 — Audience Cards
───────────────────────────────────────── */
function AudienceSection() {
  return (
    <section id="how-can-we-help" className="bg-off-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800">
            How can we help you?
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Patient Card — light */}
          <div className="bg-white rounded-xl border border-gray-custom-200 p-8 flex flex-col gap-5 shadow-card hover:shadow-hover transition-shadow duration-300 group">
            <div className="w-12 h-12 rounded-lg bg-pink-muted flex items-center justify-center">
              <UserRound className="text-pink" size={24} />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-xl text-gray-custom-800">
                Get Your Medicines Reviewed at Home
              </h3>
              <p className="text-gray-custom-400 text-sm font-body leading-relaxed">
                Free, Medicare-covered review by an accredited pharmacist.
              </p>
            </div>
            <Link
              href="/patients"
              className="inline-flex items-center gap-1 text-pink font-body font-medium text-sm group-hover:gap-2 transition-all duration-200 mt-auto"
            >
              Learn More →
            </Link>
          </div>

          {/* GP Card — dark, featured */}
          <div className="bg-navy rounded-xl border-2 border-pink p-8 flex flex-col gap-5 shadow-hover group scale-[1.02]">
            <div className="w-12 h-12 rounded-lg bg-pink/10 flex items-center justify-center">
              <Stethoscope className="text-pink" size={24} />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-xl text-white">
                Refer Patients. Improve Outcomes.
              </h3>
              <p className="text-gray-custom-400 text-sm font-body leading-relaxed">
                Fully bulk-billed. Comprehensive report in 2 weeks. Zero admin.
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1 bg-pink hover:bg-pink-light text-white font-body font-medium text-sm px-5 py-2.5 rounded-full transition-colors duration-200 mt-auto self-start"
            >
              Start Referring →
            </Link>
          </div>

          {/* Pharmacist Card — light */}
          <div className="bg-white rounded-xl border border-gray-custom-200 p-8 flex flex-col gap-5 shadow-card hover:shadow-hover transition-shadow duration-300 group">
            <div className="w-12 h-12 rounded-lg bg-pink-muted flex items-center justify-center">
              <Pill className="text-pink" size={24} />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-xl text-gray-custom-800">
                Join Our Network
              </h3>
              <p className="text-gray-custom-400 text-sm font-body leading-relaxed">
                Receive consistent HMR referrals and grow your practice.
              </p>
            </div>
            <Link
              href="/pharmacists"
              className="inline-flex items-center gap-1 text-pink font-body font-medium text-sm group-hover:gap-2 transition-all duration-200 mt-auto"
            >
              Find Out More →
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S4 — How It Works
───────────────────────────────────────── */
const steps = [
  {
    number: '1',
    icon: FileText,
    title: 'GP Refers Patient',
    body: 'Your GP identifies a suitable patient and sends a referral via email or fax.',
  },
  {
    number: '2',
    icon: Home,
    title: 'Pharmacist Home Visit',
    body: 'An accredited pharmacist contacts the patient within 48 hours and conducts the review at home.',
  },
  {
    number: '3',
    icon: ClipboardList,
    title: 'GP Receives Full Report',
    body: 'A comprehensive medication report with recommendations is delivered to the GP within 2 weeks.',
  },
]

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800 mb-3">
            How an HMR Works
          </h2>
          <p className="text-gray-custom-400 text-lg font-body">
            Simple, fast, and completely managed for you.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-8 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-px bg-gray-custom-200 z-0" />

          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="relative z-10 flex flex-col items-center text-center gap-5">

                {/* Numbered circle */}
                <div className="w-16 h-16 rounded-full bg-pink flex items-center justify-center shadow-hover shrink-0">
                  <Icon className="text-white" size={24} />
                </div>

                {/* Step number label */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-body font-medium text-pink uppercase tracking-widest">
                    Step {step.number}
                  </span>
                  <h3 className="font-display font-bold text-xl text-gray-custom-800">
                    {step.title}
                  </h3>
                  <p className="text-gray-custom-400 text-sm font-body leading-relaxed max-w-xs mx-auto">
                    {step.body}
                  </p>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S5 — Are you a GP?
───────────────────────────────────────── */
const gpBenefits = [
  '100% Bulk-Billed — MBS Item 900 ($180.65)',
  'No cost to your practice',
  'Comprehensive report within 2 weeks',
  'Reduces patient readmission risk',
  'Detects an average of 4 medication-related problems per patient',
]

function GPCTASection() {
  return (
    <section className="bg-gradient-to-br from-navy to-purple-mid py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Content */}
          <div className="flex flex-col gap-7">
            <span className="inline-flex self-start items-center px-4 py-1.5 rounded-full border border-pink text-pink text-xs font-body font-medium tracking-wide">
              For GPs &amp; Medical Practices
            </span>

            <h2 className="font-display font-bold text-3xl lg:text-4xl text-white leading-tight">
              Refer Patients in Minutes.
            </h2>

            <ul className="flex flex-col gap-3">
              {gpBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm font-body text-white/80">
                  <CheckCircle2 size={18} className="text-pink shrink-0 mt-0.5" />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-1 bg-pink hover:bg-pink-light text-white font-body font-medium text-base px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Start Referring →
              </Link>
            </div>
          </div>

          {/* Right — How to Refer mini card */}
          <div className="bg-purple-card border border-pink/30 rounded-2xl p-8 flex flex-col gap-6">
            <h3 className="font-display font-bold text-lg text-white">
              How to Refer
            </h3>
            <div className="flex flex-col gap-5">
              {[
                { n: '1', text: 'Send referral by email or fax with patient details' },
                { n: '2', text: 'We contact the patient within 48 hours to schedule a visit' },
                { n: '3', text: 'You receive the full HMR report within 2 weeks' },
              ].map(({ n, text }) => (
                <div key={n} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-pink flex items-center justify-center shrink-0">
                    <span className="text-white text-sm font-display font-bold">{n}</span>
                  </div>
                  <p className="text-white/70 text-sm font-body leading-relaxed pt-1">{text}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-5 flex flex-col gap-1">
              <p className="text-xs font-body text-white/40 uppercase tracking-widest">Send referrals to</p>
              <p className="text-sm font-body text-pink">referrals@hmrcareaustralia.com.au</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S6 — Are you a Pharmacist?
───────────────────────────────────────── */
function PharmacistCTASection() {
  return (
    <section className="bg-off-white py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800 mb-5">
          Join Our Growing Network
        </h2>
        <p className="text-gray-custom-400 text-lg font-body leading-relaxed mb-8">
          We connect credentialled HMR pharmacists with a consistent stream of GP
          referrals across Australia — so you can focus on what matters most: patient care.
        </p>
        <Link
          href="/pharmacists"
          className="inline-flex items-center gap-1 bg-pink hover:bg-pink-light text-white font-body font-medium text-base px-7 py-3.5 rounded-full transition-colors duration-200"
        >
          Express Your Interest →
        </Link>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S7 — Reviews
───────────────────────────────────────── */
const testimonials = [
  {
    quote: 'The HMR service has been invaluable for my patients on complex medication regimens.',
    author: 'Dr. Sarah M.',
    role: 'GP',
  },
  {
    quote: 'The process is seamless and the reports are thorough and actionable.',
    author: 'Dr. James T.',
    role: 'General Practice',
  },
]

function ReviewsSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800">
            What Our Partners Say
          </h2>
        </div>

        {/* Elfsight widget placeholder */}
        <div className="mb-10">
          {/* Elfsight widget loads here — needs Google Business Profile link from client */}
        </div>

        {/* Static fallback testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map(({ quote, author, role }) => (
            <div
              key={author}
              className="bg-purple-card rounded-xl p-8 flex flex-col gap-5 border border-white/5"
            >
              <span className="font-display font-extrabold text-5xl text-pink leading-none select-none">
                &ldquo;
              </span>
              <p className="text-white/80 text-base font-body leading-relaxed -mt-4">
                {quote}
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="text-white font-body font-medium text-sm">{author}</p>
                <p className="text-gray-custom-400 text-xs font-body">{role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S8 — Fully Covered Banner
───────────────────────────────────────── */
function FullyCoveredBanner() {
  return (
    <section className="bg-pink py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-5">
        <h2 className="font-display font-bold text-3xl lg:text-4xl text-white leading-tight">
          100% FREE · Fully Covered Under MBS Item 900
        </h2>
        <p className="text-white/90 text-lg font-body">
          No cost to patients. No cost to GPs.
        </p>
        <Link
          href="/patients"
          className="inline-flex items-center gap-1 border-2 border-white text-white font-body font-medium text-base px-7 py-3.5 rounded-full transition-all duration-200 hover:bg-white hover:text-pink"
        >
          Learn More About Eligibility →
        </Link>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Page export
───────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AudienceSection />
      <HowItWorksSection />
      <GPCTASection />
      <PharmacistCTASection />
      <ReviewsSection />
      <FullyCoveredBanner />
    </>
  )
}
