'use client'

import { useState } from 'react'
import {
  Mail,
  Phone,
  Send,
  Loader2,
  CheckCircle,
  Info,
} from 'lucide-react'

const fieldClass =
  'w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 text-sm focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink transition'

export default function ReferralForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({
    doctorName: '', practiceName: '', phone: '', email: '',
    patientName: '', notes: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {

      const res = await fetch(`https://formspree.io/f/mgoppekb`, {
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
    <section id="referral-form" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-2">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-custom-800">
            Refer a Patient
          </h2>
          <p className="text-gray-custom-400 text-lg font-body mt-3">
            Fill in the form below and we&apos;ll take it from there.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mt-6 mb-8 bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <p className="text-blue-800 text-sm font-body leading-relaxed">
            Referring is simple — email <a href="mailto:referrals@hmrcareaustralia.com.au" className="text-pink hover:underline">referrals@hmrcareaustralia.com.au</a> or fax 08 6337 4012 your referral, and our team will manage the rest. Alternatively, submit the form below and we&apos;ll be in touch promptly. We also offer easy integration of our referral templates into your practice software — no hassle required.
          </p>
        </div>

        {/* Form card */}
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-card border border-gray-100 p-8 mt-10">
          {status === 'success' ? (
            <div className="flex flex-col items-center gap-4 py-10 text-center">
              <CheckCircle size={52} className="text-green-500" />
              <p className="font-display font-bold text-xl text-gray-custom-800">
                Thank you!
              </p>
              <p className="text-gray-custom-400 text-sm font-body">
                We&apos;ll be in touch within 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">Doctor Name <span className="text-pink">*</span></label>
                  <input required name="doctorName" value={form.doctorName} onChange={handleChange} placeholder="Dr. Jane Smith" className={fieldClass} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">Practice Name <span className="text-pink">*</span></label>
                  <input required name="practiceName" value={form.practiceName} onChange={handleChange} placeholder="City Medical Centre" className={fieldClass} />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">Phone Number <span className="text-pink">*</span></label>
                  <input required type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="08 XXXX XXXX" className={fieldClass} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-600">Email Address <span className="text-pink">*</span></label>
                  <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="doctor@practice.com.au" className={fieldClass} />
                </div>
              </div>

              {/* Row 3 */}
              {/* <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-gray-600">Patient Name <span className="text-gray-400">(optional)</span></label>
                <input name="patientName" value={form.patientName} onChange={handleChange} placeholder="Patient full name" className={fieldClass} />
              </div> */}

              {/* Row 4 */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-gray-600">Reason / Notes <span className="text-gray-400">(optional)</span></label>
                <textarea rows={4} name="notes" value={form.notes} onChange={handleChange} placeholder="Reason for review, relevant medications, recent pathology..." className={fieldClass} />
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
                  'Submit Referral →'
                )}
              </button>
            </form>
          )}
        </div>

        {/* Alt contact methods */}
        <div className="mt-8 text-center">
          <p className="text-gray-custom-400 text-sm font-body mb-4">Prefer another method?</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="mailto:referrals@hmrcareaustralia.com.au" className="flex items-center gap-2 text-sm font-body text-gray-custom-800 hover:text-pink transition-colors">
              <Mail size={16} className="text-pink" />
              referrals@hmrcareaustralia.com.au
            </a>
            <a href="tel:0863374000" className="flex items-center gap-2 text-sm font-body text-gray-custom-800 hover:text-pink transition-colors">
              <Phone size={16} className="text-pink" />
              08 6337 4000
            </a>

            <span className="flex items-center gap-2 text-sm font-body ">
              <Send size={16} className="text-pink" />
              Fax: 0863374012
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}
