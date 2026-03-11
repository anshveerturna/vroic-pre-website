import Link from 'next/link'
import { VroicLogo } from './logo'

const footerLinks = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Platform', href: '/#platform' },
  { label: 'Integrations', href: '/#integrations' },
  { label: 'Careers', href: '/#careers' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#0B0B0B]/6 py-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <VroicLogo />
            <p className="mt-2 text-sm text-[#0B0B0B]/40">
              We make AI agents enterprise-ready.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] text-[#0B0B0B]/40 hover:text-[#0B0B0B]/70 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-[#0B0B0B]/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#0B0B0B]/35">
            &copy; {year} vroic. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-xs text-[#0B0B0B]/35 hover:text-[#0B0B0B]/60 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-[#0B0B0B]/35 hover:text-[#0B0B0B]/60 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
