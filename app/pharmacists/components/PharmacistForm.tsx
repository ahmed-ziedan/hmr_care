'use client'

import { useState } from 'react'

export default function PharmacistForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('loading')

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_PHARMACIST || ''
      const res = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })

      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="bg-white py-20" id="pharmacist-form">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            Express Your Interest
          </h2>
          <p className="text-gray-400 text-lg font-body mt-3">
            Fill in the form and we&apos;ll be in touch within 2 business days.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-card border border-gray-100 p-8">
          {status === 'success' ? (
            <div className="text-center py-10 flex flex-col items-center">
              <h3 className="text-2xl font-bold text-green-600 mb-2">Thank you!</h3>
              <p className="text-gray-600 max-w-sm font-body leading-relaxed">
                We&apos;ll review your application and be in touch shortly.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-6 text-pink hover:text-pink-light font-medium font-body transition-colors"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    name="name"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
                  <input
                    required
                    type="email"
                    name="email"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone *</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">AHPRA Number <span className="text-gray-400 text-xs font-normal">(optional)</span></label>
                  <input

                    type="text"
                    name="ahpra_number"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink"
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Location / Suburbs You Can Cover <span className="text-gray-400 text-xs font-normal">(optional)</span></label>
                  <input

                    type="text"
                    name="location"
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1">State *</label>
                  <select
                    required
                    name="state"
                    defaultValue=""
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink bg-white"
                  >
                    <option value="" disabled>Select state</option>
                    <option value="NSW">NSW</option>
                    <option value="VIC">VIC</option>
                    <option value="QLD">QLD</option>
                    <option value="WA">WA</option>
                    <option value="SA">SA</option>
                    <option value="TAS">TAS</option>
                    <option value="ACT">ACT</option>
                    <option value="NT">NT</option>
                  </select>
                </div>
              </div>

              {/* Row 4 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Do you hold a Credentialling certificate? <span className="text-gray-400 text-xs font-normal">(optional)</span></label>
                <select

                  name="accreditation_status"
                  defaultValue=""
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink bg-white"
                >
                  <option value="" disabled>Status</option>
                  <option value="Yes">Yes</option>
                  <option value="In Progress">In Progress</option>
                  <option value="No">No</option>
                </select>
              </div>

              {/* Row 5 */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Message / Additional Info <span className="text-gray-400 text-xs font-normal">(optional)</span></label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:border-pink focus:ring-1 focus:ring-pink"
                />
              </div>

              {/* Error Message */}
              {status === 'error' && (
                <div className="text-red-500 text-sm font-medium font-body bg-red-50 p-3 rounded-lg border border-red-100">
                  Something went wrong. Please try again.
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-pink hover:bg-pink-light text-white font-semibold font-body rounded-full py-4 mt-2 transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Submitting...' : 'Submit Application'}
              </button>

            </form>
          )}

          {/* Contact Fallback */}
          <div className="mt-8 text-center bg-gray-50 rounded-xl p-4 border border-gray-100">
            <p className="text-sm text-gray-500 font-body mb-2">Or contact us directly:</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm font-semibold text-gray-800">
              <a href="mailto:referrals@hmrcareaustralia.com.au" className="hover:text-pink transition-colors">referrals@hmrcareaustralia.com.au</a>
              <span className="hidden sm:inline text-gray-300">|</span>
              <a href="tel:0863374000" className="hover:text-pink transition-colors">08 6337 4000</a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
