'use client'

import { useState } from 'react'
import { FadeIn } from './fade-in'
import { ArrowRight, Check } from 'lucide-react'
import { motion } from 'framer-motion'

export function CTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section id="waitlist" className="py-24 sm:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[24px] bg-[#0B0B0B] text-center">
            {/* Accent gradient orbs */}
            <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#2563EB]/10 blur-[100px]" />
            <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] rounded-full bg-[#7C3AED]/8 blur-[80px]" />

            <div className="relative z-10 px-8 py-20 sm:px-16 sm:py-24">
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[12px] font-semibold uppercase tracking-wider text-white/60 mb-6">
                Waitlist Open
              </span>

              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.5rem)] font-normal tracking-[-0.02em] leading-[1.1] text-white">
                Make your AI agents
                <br />
                <span className="italic">production-ready.</span>
              </h2>
              <p className="mt-5 text-[17px] text-white/50 max-w-[520px] mx-auto leading-[1.7]">
                Join the enterprises building reliable AI automation with vroic.
              </p>

              <div className="mt-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[14px] bg-[#16A34A]/15 border border-[#16A34A]/25 text-[#4ADE80] text-[14px] font-medium"
                  >
                    <Check size={16} />
                    You&apos;re on the list. We&apos;ll be in touch soon.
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
                      className="w-full sm:flex-1 px-4 py-3.5 rounded-[12px] border border-white/10 bg-white/5 text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB]/40 transition-all backdrop-blur-sm"
                    />
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-white text-[#0B0B0B] text-[14px] font-medium hover:bg-white/90 transition-all duration-200 cursor-pointer"
                    >
                      Join the Waitlist
                      <ArrowRight size={14} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
