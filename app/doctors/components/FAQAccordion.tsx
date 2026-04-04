'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Is there any cost to my practice?',
    a: 'No. The HMR service is 100% bulk-billed under MBS Item 900. There is no cost to GPs or patients.',
  },
  {
    q: 'How many patients can I refer?',
    a: 'There is no limit on the number of patients you can refer. Each eligible patient may receive an HMR once every 12 months, or earlier if there is a significant change in their condition.',
  },
  {
    q: 'What information do I need to include in the referral?',
    a: "Include the reason for the review and any relevant clinical information such as recent pathology results. We'll provide a referral template if needed.",
  },
  {
    q: 'How long does the process take?',
    a: 'We contact the patient within 48 hours of receiving the referral. The pharmacist conducts the home visit and you receive the full report within 2 weeks.',
  },
  {
    q: 'What format is the HMR report?',
    a: 'You receive a comprehensive written report with findings and medication management recommendations, which you can use to develop the Medication Management Plan (MMP) with your patient.',
  },
  {
    q: 'Can I refer patients as part of a Chronic Disease Management plan?',
    a: 'Yes. HMRs can be integrated with CDM Medicare items. Refer at Visit 1 and claim Item 900 after completing the MMP at Visit 2.',
  },
  {
    q: 'Do patients need to be on 5 or more medications?',
    a: 'No. Number of medications alone is not a valid indicator for eligibility. Any patient at risk of medication-related harm may be referred.',
  },
]

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 bg-[#F8F7FC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center">
          <h2 className="font-display font-bold text-4xl text-gray-800 text-center">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-center mt-3 font-body">
            Everything you need to know about referring patients for an HMR.
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto mt-12 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center text-left group"
                >
                  <span className="font-semibold text-gray-800 text-sm pr-4 transition-colors duration-200">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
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
                      className="overflow-hidden"
                    >
                      <p className="text-gray-500 text-sm pt-3 pb-1 leading-relaxed font-body">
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
