'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { VroicLogo } from './logo'
import Link from 'next/link'

const navLinks = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Platform', href: '/#platform' },
  { label: 'Integrations', href: '/#integrations' },
  { label: 'Careers', href: '/#careers' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-strong shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <VroicLogo />

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#737373] hover:text-[#0B0B0B] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/#waitlist"
          className="hidden md:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium text-white bg-[#0B0B0B] rounded-[10px] hover:bg-[#1a1a1a] transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
        >
          Join the Waitlist
        </Link>

        <button
          className="md:hidden p-2 -mr-2 text-[#737373]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-strong">
          <div className="px-6 py-5 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-[14px] font-medium text-[#737373] hover:text-[#0B0B0B] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#waitlist"
              className="block w-full text-center px-4 py-2.5 text-[14px] font-medium text-white bg-[#0B0B0B] rounded-[10px]"
              onClick={() => setMobileOpen(false)}
            >
              Join the Waitlist
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
