'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Do I need to be HMR-accredited to join?',
    a: 'Yes. You must be a Credentialled Pharmacist to conduct HMRs. We require proof of accreditation upon registration.',
  },
  {
    q: 'How many HMRs can I do per month?',
    a: 'The Pharmacy Programs Administrator (PPA) limits HMR services to 30 per Credentialled Pharmacist per calendar month.',
  },
  {
    q: 'How do I get paid?',
    a: 'HMR services are claimed via the PPA Portal. Claims must be submitted by the end of the month following the interview (e.g., March interviews claimed by 30 April).\n\nA small coordination fee is payable to HMR Care Australia per accepted referral.',
  },
  {
    q: 'What areas do you cover?',
    a: 'We operate across Australia. Coverage in your specific area depends on GP partner activity in your region.',
  },
  {
    q: "What if I'm not yet accredited?",
    a: 'We recommend completing the HMR credentialling process through the Pharmaceutical Society of Australia (PSA). Once accredited, come back and join us.',
  },
]

export default function PharmacistFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="bg-off-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center">
          <h2 className="font-display font-bold text-4xl text-gray-800 text-center">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto mt-12 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className="font-semibold text-gray-800 text-sm pr-4 transition-colors duration-200 group-hover:text-pink">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-gray-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-pink' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p className="text-gray-500 text-sm pt-3 pb-1 leading-relaxed font-body whitespace-pre-line">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
        
      </div>
    </section>
  )
}
