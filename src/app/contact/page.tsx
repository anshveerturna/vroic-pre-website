'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowLeft, Send, Check, Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (form.name && form.email && form.message) {
      setSubmitted(true)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <main>
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#0B0B0B]/40 hover:text-[#2563EB] transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0B]">
            Get in touch
          </h1>
          <p className="mt-5 text-lg text-[#0B0B0B]/50 leading-relaxed max-w-xl">
            Whether you&apos;re interested in early access, partnerships, or just
            want to learn more — we&apos;d love to hear from you.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-[1fr_300px] gap-10">
            {/* Form */}
            <div className="glass-card p-8 rounded-[18px]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-12 h-12 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/20 flex items-center justify-center mb-4">
                    <Check size={20} className="text-[#16A34A]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B0B0B]">
                    Message sent
                  </h3>
                  <p className="mt-2 text-sm text-[#0B0B0B]/45">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[13px] font-medium text-[#0B0B0B]/60 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[12px] border border-[#0B0B0B]/8 bg-white text-[14px] text-[#0B0B0B] placeholder:text-[#0B0B0B]/25 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]/30 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-medium text-[#0B0B0B]/60 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[12px] border border-[#0B0B0B]/8 bg-white text-[14px] text-[#0B0B0B] placeholder:text-[#0B0B0B]/25 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]/30 transition-all"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-[13px] font-medium text-[#0B0B0B]/60 mb-1.5"
                    >
                      Company{' '}
                      <span className="text-[#0B0B0B]/30">(optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={form.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[12px] border border-[#0B0B0B]/8 bg-white text-[14px] text-[#0B0B0B] placeholder:text-[#0B0B0B]/25 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]/30 transition-all"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[13px] font-medium text-[#0B0B0B]/60 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[12px] border border-[#0B0B0B]/8 bg-white text-[14px] text-[#0B0B0B] placeholder:text-[#0B0B0B]/25 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]/30 transition-all resize-none"
                      placeholder="Tell us about your use case or what you'd like to discuss"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] bg-[#0B0B0B] text-white text-[14px] font-medium hover:bg-[#0B0B0B]/85 transition-colors cursor-pointer"
                  >
                    <Send size={14} />
                    Send message
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="glass-card p-6 rounded-[18px]">
                <div className="w-9 h-9 rounded-[10px] bg-[#2563EB]/8 border border-[#2563EB]/12 flex items-center justify-center mb-3">
                  <Mail size={16} className="text-[#2563EB]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0B0B0B]">Email</h3>
                <a
                  href="mailto:hello@vroic.com"
                  className="mt-1 text-sm text-[#2563EB] hover:underline"
                >
                  hello@vroic.com
                </a>
              </div>
              <div className="glass-card p-6 rounded-[18px]">
                <div className="w-9 h-9 rounded-[10px] bg-[#7C3AED]/8 border border-[#7C3AED]/12 flex items-center justify-center mb-3">
                  <Phone size={16} className="text-[#7C3AED]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0B0B0B]">Phone</h3>
                <a
                  href="tel:+916398413165"
                  className="mt-1 text-sm text-[#7C3AED] hover:underline"
                >
                  +91 63984 13165
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
