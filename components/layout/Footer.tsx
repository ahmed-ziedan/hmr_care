import Link from 'next/link'
import { CONTACT } from '@/lib/constants'
import { Phone, Mail, Globe, Printer } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Logo + Tagline */}
        <div className="mb-12">
          <Link
            href="/"
            className="font-display font-bold text-xl text-white hover:text-pink transition-colors duration-200"
          >
            HMR Care Australia
          </Link>
          <p className="mt-2 text-sm font-body text-gray-custom-400">
            Safer Medicines. Better Outcomes.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-14">

          {/* Col 1 — Services */}
          <div>
            <h3 className="text-xs font-body font-medium text-white/40 uppercase tracking-widest mb-4">
              Services
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/doctors"
                  className="text-sm font-body text-white/70 hover:text-pink transition-colors duration-200"
                >
                  For GPs
                </Link>
              </li>
              <li>
                <Link
                  href="/patients"
                  className="text-sm font-body text-white/70 hover:text-pink transition-colors duration-200"
                >
                  For Patients
                </Link>
              </li>
              <li>
                <Link
                  href="/pharmacists"
                  className="text-sm font-body text-white/70 hover:text-pink transition-colors duration-200"
                >
                  For Pharmacists
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2 — Company */}
          <div>
            <h3 className="text-xs font-body font-medium text-white/40 uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  href="/"
                  className="text-sm font-body text-white/70 hover:text-pink transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm font-body text-white/70 hover:text-pink transition-colors duration-200"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm font-body text-white/70 hover:text-pink transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h3 className="text-xs font-body font-medium text-white/40 uppercase tracking-widest mb-4">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2.5 text-sm font-body text-white/70">
                <Phone size={16} className="text-pink/70 shrink-0" />
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                  className="hover:text-pink transition-colors duration-200"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm font-body text-white/70">
                <Printer size={16} className="text-pink/70 shrink-0" />
                <span className="text-white/70">
                  {CONTACT.fax}
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-sm font-body text-white/70">
                <Mail size={16} className="text-pink/70 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-pink transition-colors duration-200 break-all"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm font-body text-white/70">
                <Globe size={16} className="text-pink/70 shrink-0" />
                <a
                  href={`https://${CONTACT.web}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pink transition-colors duration-200"
                >
                  {CONTACT.web}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-body text-white/40">
            © {new Date().getFullYear()} HMR Care Australia. All rights reserved.
          </p>
          <Link
            href="https://ahmedziedan.vercel.app/"
            target='_blank'
            className="text-xs font-body text-white/40 hover:text-white transition-colors duration-200"
          >
            Developed by <span className='text-pink '>Ahmed Ziedan</span>
          </Link>
        </div>

      </div>
    </footer>
  )
}
