'use client'

import { useState } from 'react'
import { FadeIn } from './fade-in'
import { ArrowRight, Check } from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-[#FAFAF9]">
      {/* Faint grid */}
      <div className="absolute inset-0 eng-grid-subtle" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAFAF9]" />

      <div className="relative z-10 max-w-[900px] mx-auto px-6 pt-32 pb-20 text-center">
        {/* Headline — Browserbase-level clarity */}
        <FadeIn delay={0}>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(3.2rem,7.5vw,6rem)] font-normal tracking-[-0.02em] leading-[1.0] text-[#0B0B0B]">
            We make AI agents
            <br />
            <span className="italic">enterprise-ready.</span>
          </h1>
        </FadeIn>

        {/* One-line subtitle */}
        <FadeIn delay={0.08}>
          <p className="mt-7 text-[18px] sm:text-[21px] text-[#6B6B6B] max-w-[620px] mx-auto leading-[1.55] tracking-[-0.01em] font-normal">
            Describe what you need in plain English. vroic builds the workflow,
            connects your systems, and runs it — reliably, securely, every time.
          </p>
        </FadeIn>

        {/* CTAs */}
        <FadeIn delay={0.16}>
          <div id="waitlist" className="mt-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[14px] glass-card text-[#16A34A] text-[14px] font-medium"
              >
                <Check size={16} />
                You&apos;re on the list. We&apos;ll be in touch.
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-center gap-3 max-w-[460px] mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  className="w-full sm:flex-1 px-4 py-3.5 rounded-[12px] border border-[#E5E5E5] bg-white text-[14px] text-[#0B0B0B] placeholder:text-[#A3A3A3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]/40 transition-all shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-[#0B0B0B] text-white text-[14px] font-medium hover:bg-[#1a1a1a] transition-all duration-200 cursor-pointer shadow-[0_1px_3px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.08)]"
                >
                  Join the Waitlist
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </FadeIn>

        {/* Social proof / trust line */}
        <FadeIn delay={0.24}>
          <p className="mt-12 text-[13px] text-[#A3A3A3] tracking-wide">
            Backed by research. Built for production.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
