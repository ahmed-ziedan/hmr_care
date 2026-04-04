'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Phone,
  Smartphone,
  Mail,
  Printer,
  Loader2,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'

/* ─────────────────────────────────────────
   S1 — Hero
───────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-32"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=891&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy/80" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-display font-extrabold text-5xl lg:text-6xl text-white">
          Get in Touch
        </h1>
        <p className="text-gray-custom-400 text-lg font-body mt-5 max-w-xl mx-auto leading-relaxed">
          We&apos;re here to help — whether you&apos;re a GP, patient, or pharmacist.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S2 — Contact Cards
───────────────────────────────────────── */
const contactCards = [
  {
    icon: Phone,
    label: 'Phone',
    value: '08 6337 4000',
    href: 'tel:0863374000',
  },
  {
    icon: Smartphone,
    label: 'Mobile',
    value: '0432 330 291',
    href: 'tel:0432330291',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@hmrpharmacist.com.au',
    href: 'mailto:contact@hmrpharmacist.com.au',
  },
  {
    icon: Printer,
    label: 'Fax',
    value: 'TBC — coming soon',
    href: null,
  },
]

function ContactCardsSection() {
  return (
    <section className="bg-off-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contactCards.map(({ icon: Icon, label, value, href }) => (
            <div
              key={label}
              className="bg-white shadow-card rounded-2xl p-6 flex items-center gap-4"
            >
              {/* Icon container */}
              <div className="w-12 h-12 bg-pink-muted rounded-xl flex items-center justify-center shrink-0">
                <Icon size={22} className="text-pink" />
              </div>
              {/* Text */}
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-xs font-body font-medium text-gray-custom-400 uppercase tracking-wide">
                  {label}
                </span>
                {href ? (
                  <a
                    href={href}
                    className="text-sm font-body font-medium text-gray-custom-800 hover:text-pink transition-colors duration-200 truncate"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="text-sm font-body text-gray-custom-400">{value}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S3 — Contact Form
───────────────────────────────────────── */
const fieldClass =
  'w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink transition bg-white'

function ContactFormSection() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_CONTACT
      const res = await fetch(`https://formspree.io/f/mykbbykb`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-2">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800">
            Send Us a Message
          </h2>
        </div>

        {/* Form card */}
        <div className="max-w-2xl mx-auto bg-white shadow-card rounded-2xl p-8 mt-10 border border-gray-100">
          {status === 'success' ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <CheckCircle size={52} className="text-green-500" />
              <p className="font-display font-bold text-xl text-gray-custom-800">Thank you!</p>
              <p className="text-gray-custom-400 text-sm font-body">
                We&apos;ll get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">
                    Full Name <span className="text-pink">*</span>
                  </label>
                  <input
                    required
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className={fieldClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">
                    Email Address <span className="text-pink">*</span>
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">
                    Phone <span className="text-gray-400">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="08 XXXX XXXX"
                    className={fieldClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">
                    I am a <span className="text-pink">*</span>
                  </label>
                  <select
                    required
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className={fieldClass}
                  >
                    <option value="" disabled>Select…</option>
                    <option value="GP">GP</option>
                    <option value="Patient">Patient</option>
                    <option value="Pharmacist">Pharmacist</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-gray-600">
                  Message <span className="text-pink">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className={fieldClass}
                />
              </div>

              {/* Error */}
              {status === 'error' && (
                <p className="text-red-500 text-sm font-body text-center">
                  Something went wrong. Please try again or contact us directly.
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-4 w-full bg-pink hover:bg-pink-light disabled:opacity-60 text-white font-body font-semibold py-4 rounded-full transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <><Loader2 size={18} className="animate-spin" /> Sending...</>
                ) : (
                  'Send Message →'
                )}
              </button>

            </form>
          )}
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   S4 — Quick Links
───────────────────────────────────────── */
const quickLinks = [
  { label: 'Refer a Patient', href: '/doctors' },
  { label: 'Patient Information', href: '/patients' },
  { label: 'Join as a Pharmacist', href: '/pharmacists' },
]

function QuickLinksSection() {
  return (
    <section className="bg-off-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <p className="text-center font-semibold text-xl text-gray-custom-800 mb-8">
          Looking for something specific?
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {quickLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="bg-white rounded-xl border border-gray-200 hover:border-pink p-6 flex items-center justify-between transition-colors duration-200 group"
            >
              <span className="text-sm font-body font-medium text-gray-custom-800 group-hover:text-pink transition-colors duration-200">
                {label}
              </span>
              <ArrowRight size={18} className="text-gray-custom-400 group-hover:text-pink transition-colors duration-200 shrink-0" />
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   Page export
───────────────────────────────────────── */
export default function ContactPageClient() {
  return (
    <>
      <HeroSection />
      <ContactCardsSection />
      <ContactFormSection />
      <QuickLinksSection />
    </>
  )
}
