'use client'

import { useEffect } from 'react'

export default function ReviewsSection() {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://elfsightcdn.com/platform.js'
    script.async = true
    document.body.appendChild(script)
    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display font-bold text-3xl lg:text-4xl text-gray-800">
            What Our Partners Say
          </h2>
          <p className="text-gray-400 text-base font-body mt-3">
            Real feedback from GPs and healthcare professionals across Australia.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mt-10">
          <div className="elfsight-app-3c66ad35-a66e-4245-8336-9252e5bcc854" data-elfsight-app-lazy></div>

        </div>
      </div>
    </section>
  )
}
