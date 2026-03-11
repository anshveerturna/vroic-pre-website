'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ArrowLeft, Send, Check, Mail, Clock, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

type FormFields = {
  name: string
  email: string
  company: string
  phone: string
  message: string
}

type FormErrors = Partial<Record<keyof FormFields, string>>

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function validatePhone(phone: string) {
  return /^\d{10}$/.test(phone.replace(/[\s\-().+]/g, ''))
}

function validateField(name: keyof FormFields, value: string): string | undefined {
  switch (name) {
    case 'name':
      return value.trim() ? undefined : 'Name is required.'
    case 'email':
      if (!value.trim()) return 'Email is required.'
      return validateEmail(value) ? undefined : 'Enter a valid email address.'
    case 'company':
      return value.trim() ? undefined : 'Company is required.'
    case 'phone':
      if (!value.trim()) return 'Phone number is required.'
      return validatePhone(value) ? undefined : 'Enter a valid 10-digit phone number.'
    case 'message':
      return value.trim() ? undefined : 'Message is required.'
  }
}

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [form, setForm] = useState<FormFields>({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormFields, boolean>>>({})

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    const field = name as keyof FormFields
    setForm((prev) => ({ ...prev, [field]: value }))
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    const field = name as keyof FormFields
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Mark all fields as touched and validate all at once
    const allTouched = Object.fromEntries(
      (Object.keys(form) as (keyof FormFields)[]).map((k) => [k, true])
    ) as Record<keyof FormFields, boolean>
    setTouched(allTouched)
    const allErrors: FormErrors = {}
    ;(Object.keys(form) as (keyof FormFields)[]).forEach((k) => {
      const err = validateField(k, form[k])
      if (err) allErrors[k] = err
    })
    setErrors(allErrors)
    if (Object.keys(allErrors).length > 0) return
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const inputBase =
    'w-full px-4 py-3 rounded-[12px] border bg-white text-[14px] text-[#0B0B0B] placeholder:text-[#0B0B0B]/25 focus:outline-none focus:ring-2 transition-all'
  const inputClass = (field: keyof FormFields) =>
    `${inputBase} ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:ring-red-200 focus:border-red-400'
        : 'border-[#0B0B0B]/8 focus:ring-[#2563EB]/20 focus:border-[#2563EB]/30'
    }`

  return (
    <main className="min-h-screen bg-[#FAFAF9]">
      <Navbar />

      <section className="pt-32 pb-24">
        <div className="max-w-[1000px] mx-auto px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#0B0B0B]/40 hover:text-[#2563EB] transition-colors mb-10"
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>

          <div className="max-w-xl mb-12">
            <span className="accent-tag inline-block px-3 py-1 rounded-full text-[12px] font-medium mb-4">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0B] leading-[1.1]">
              Get in touch
            </h1>
            <p className="mt-4 text-[17px] text-[#0B0B0B]/50 leading-relaxed">
              Interested in early access, a partnership, or just want to learn
              more? Send us a message and we&apos;ll get back to you quickly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 items-start">
            {/* Form */}
            <div className="glass-card p-8 sm:p-10 rounded-[20px]">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-14"
                >
                  <div className="w-14 h-14 rounded-full bg-[#16A34A]/8 border border-[#16A34A]/15 flex items-center justify-center mb-5">
                    <Check size={22} className="text-[#16A34A]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#0B0B0B] tracking-tight">
                    Message sent
                  </h3>
                  <p className="mt-2 text-sm text-[#0B0B0B]/45 max-w-[280px]">
                    We&apos;ll get back to you within 24 hours at{' '}
                    <span className="text-[#0B0B0B]/70">{form.email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setStatus('idle')
                      setForm({ name: '', email: '', company: '', phone: '', message: '' })
                      setErrors({})
                      setTouched({})
                    }}
                    className="mt-7 text-sm text-[#2563EB] hover:underline underline-offset-4 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Row 1: Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-[13px] font-medium text-[#0B0B0B]/55 mb-1.5">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass('name')}
                        placeholder="Your name"
                      />
                      {touched.name && errors.name && <p className="mt-1.5 text-[12px] text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-[13px] font-medium text-[#0B0B0B]/55 mb-1.5">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass('email')}
                        placeholder="you@company.com"
                      />
                      {touched.email && errors.email && <p className="mt-1.5 text-[12px] text-red-500">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Row 2: Company + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="company" className="block text-[13px] font-medium text-[#0B0B0B]/55 mb-1.5">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass('company')}
                        placeholder="Your company"
                      />
                      {touched.company && errors.company && <p className="mt-1.5 text-[12px] text-red-500">{errors.company}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-[13px] font-medium text-[#0B0B0B]/55 mb-1.5">
                        Phone number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={inputClass('phone')}
                        placeholder="10-digit number"
                      />
                      {touched.phone && errors.phone && <p className="mt-1.5 text-[12px] text-red-500">{errors.phone}</p>}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-[13px] font-medium text-[#0B0B0B]/55 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`${inputClass('message')} resize-none`}
                      placeholder="Tell us about your use case, questions, or what you'd like to discuss"
                    />
                    {touched.message && errors.message && <p className="mt-1.5 text-[12px] text-red-500">{errors.message}</p>}
                  </div>

                  {status === 'error' && (
                    <p className="text-sm text-red-500">
                      Something went wrong. Please try again or email us directly at{' '}
                      <a href="mailto:contact@vroic.com" className="underline underline-offset-4">
                        contact@vroic.com
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[12px] bg-[#0B0B0B] text-white text-[14px] font-medium hover:bg-[#1a1a1a] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                  >
                    {status === 'loading' ? (
                      <>
                        <svg className="animate-spin w-[14px] h-[14px]" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                          <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        Send message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-3">
              <div className="glass-card p-6 rounded-[18px]">
                <div className="w-9 h-9 rounded-[10px] bg-[#2563EB]/6 border border-[#2563EB]/10 flex items-center justify-center mb-4">
                  <Mail size={15} className="text-[#2563EB]" />
                </div>
                <h3 className="text-[13px] font-semibold text-[#0B0B0B]">Email us directly</h3>
                <a
                  href="mailto:contact@vroic.com"
                  className="mt-1 block text-sm text-[#2563EB] hover:underline underline-offset-4 transition-colors"
                >
                  contact@vroic.com
                </a>
              </div>

              <div className="glass-card p-6 rounded-[18px]">
                <div className="w-9 h-9 rounded-[10px] bg-[#16A34A]/6 border border-[#16A34A]/10 flex items-center justify-center mb-4">
                  <Clock size={15} className="text-[#16A34A]" />
                </div>
                <h3 className="text-[13px] font-semibold text-[#0B0B0B]">Response time</h3>
                <p className="mt-1 text-sm text-[#0B0B0B]/45 leading-relaxed">
                  We reply within 24 hours on business days.
                </p>
              </div>

              <div className="glass-card p-6 rounded-[18px]">
                <div className="w-9 h-9 rounded-[10px] bg-[#7C3AED]/6 border border-[#7C3AED]/10 flex items-center justify-center mb-4">
                  <MessageSquare size={15} className="text-[#7C3AED]" />
                </div>
                <h3 className="text-[13px] font-semibold text-[#0B0B0B]">What to include</h3>
                <p className="mt-1 text-sm text-[#0B0B0B]/45 leading-relaxed">
                  Your use case, company size, and any specific questions help us respond faster.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
