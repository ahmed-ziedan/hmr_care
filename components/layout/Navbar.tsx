'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-navy">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center hover:opacity-90 transition-opacity duration-200"
          >
            <Image
              src="/images/HMR Care logo white.png"
              alt="HMR Care Australia"
              width={100}
              height={90}
              className="h-12 w-auto object-contain"

              priority
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-body text-white/80 hover:text-pink transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1 bg-pink hover:bg-pink-light text-white text-sm font-body font-medium px-5 py-2 rounded-full transition-colors duration-200"
            >
              Refer a Patient →
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-1 rounded focus:outline-none"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="bg-navy border-t border-white/10 px-4 pb-5 pt-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-body text-white/80 hover:text-pink transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/doctors"
            onClick={() => setMobileOpen(false)}
            className="mt-3 inline-flex justify-center items-center gap-1 bg-pink hover:bg-pink-light text-white text-sm font-body font-medium px-5 py-2.5 rounded-full transition-colors duration-200"
          >
            Refer a Patient →
          </Link>
        </div>
      </div>
    </header>
  )
}
