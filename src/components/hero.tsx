'use client'

import { FadeIn } from './fade-in'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

function HeroIllustration() {
  const nodes = [
    { label: 'Trigger', x: 20 },
    { label: 'Fetch', x: 185 },
    { label: 'Reason', x: 350 },
    { label: 'Execute', x: 515 },
  ]
  return (
    <motion.div
      className="w-full max-w-[800px] mx-auto mt-14"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.32, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div
        className="glass-card rounded-[20px] overflow-hidden p-4 sm:p-6"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.03)' }}
      >
        <svg viewBox="0 0 660 190" fill="none" className="w-full">
          <defs>
            <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0 L0 0 0 24" fill="none" stroke="#2563EB" strokeWidth="0.3" opacity="0.05" />
            </pattern>
          </defs>
          <rect width="660" height="190" fill="url(#hero-grid)" />

          {/* Runtime label */}
          <motion.text
            x="20" y="20" fontSize="10" fontWeight="600" fill="#2563EB" opacity="0"
            fontFamily="var(--font-mono, monospace)"
            animate={{ opacity: 0.35 }}
            transition={{ delay: 0.5 }}
          >
            vroic.execute()
          </motion.text>

          {/* Workflow nodes */}
          {nodes.map((node, i) => (
            <motion.g key={node.label}>
              {/* Connector to next */}
              {i < nodes.length - 1 && (
                <>
                  <motion.line
                    x1={node.x + 128} y1={58} x2={node.x + 163} y2={58}
                    stroke="#2563EB" strokeWidth="1" opacity="0.12"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                  />
                  <motion.circle
                    r="2.5" fill="#2563EB"
                    animate={{
                      cx: [node.x + 128, node.x + 165],
                      cy: [58, 58],
                      opacity: [0.45, 0],
                    }}
                    transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 3.5, delay: 2.5 + i * 0.5 }}
                  />
                </>
              )}

              {/* Card */}
              <motion.rect
                x={node.x} y={36} width="126" height="44" rx="12"
                fill="white" stroke="#E5E7EB" strokeWidth="0.5"
                style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.04))' }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + i * 0.06, type: 'spring', stiffness: 200 }}
              />
              <motion.rect
                x={node.x + 1} y={37} width="124" height="42" rx="11"
                fill="#2563EB"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.025 }}
                transition={{ delay: 0.5 + i * 0.28 }}
              />

              {/* Label */}
              <motion.text
                x={node.x + 63} y={63} textAnchor="middle"
                fontSize="11" fontFamily="var(--font-mono, monospace)" fontWeight="500" fill="#374151"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 0.08 + i * 0.06 }}
              >
                {node.label}
              </motion.text>

              {/* Checkmark */}
              <motion.g
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55 + i * 0.28, type: 'spring', stiffness: 300 }}
              >
                <circle cx={node.x + 110} cy={46} r="7" fill="#DCFCE7" />
                <motion.path
                  d={`M${node.x + 106} 46 l3 3.5 6-7`}
                  stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.62 + i * 0.28, duration: 0.12 }}
                />
              </motion.g>

              {/* Activation ring */}
              <motion.rect
                x={node.x - 1.5} y={34.5} width="129" height="47" rx="13.5"
                fill="none" stroke="#2563EB" strokeWidth="1.5"
                animate={{ opacity: [0, 0.1, 0] }}
                transition={{ delay: 0.55 + i * 0.28, duration: 1 }}
              />
            </motion.g>
          ))}

          {/* Retry branch (Reason → Execute) */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}>
            <motion.path
              d="M413 80 C413 106 470 106 515 80"
              fill="none" stroke="#F59E0B" strokeWidth="0.8" strokeDasharray="4 3" opacity="0.25"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.1, duration: 0.4 }}
            />
            <rect
              x="432" y="94" width="42" height="16" rx="5"
              fill="white" stroke="#F59E0B" strokeWidth="0.4" strokeOpacity="0.3"
              style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.03))' }}
            />
            <text
              x="453" y="105" textAnchor="middle" fontSize="8"
              fontFamily="var(--font-mono, monospace)" fill="#D97706" fontWeight="500"
            >
              retry
            </text>
          </motion.g>

          {/* Status bar */}
          <motion.g
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
          >
            <rect
              x="60" y="126" width="540" height="40" rx="12"
              fill="white" stroke="#E5E7EB" strokeWidth="0.5"
              style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.03))' }}
            />

            {/* Live dot */}
            <motion.circle
              cx="84" cy="142" r="5" fill="#16A34A" opacity="0.12"
              animate={{ opacity: [0.08, 0.2, 0.08], scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle
              cx="84" cy="142" r="3" fill="#16A34A"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            <text x="98" y="146" fontSize="11" fontFamily="var(--font-mono, monospace)" fill="#16A34A" fontWeight="600">
              4/4 complete
            </text>
            <text x="224" y="146" fontSize="10" fill="#9CA3AF">142ms</text>
            <text x="290" y="146" fontSize="10" fill="#9CA3AF">847 tokens</text>

            {/* Governed badge */}
            <rect
              x="374" y="134" width="72" height="16" rx="4"
              fill="#7C3AED" opacity="0.05" stroke="#7C3AED" strokeWidth="0.3" strokeOpacity="0.15"
            />
            <text
              x="410" y="146" textAnchor="middle" fontSize="8.5"
              fontFamily="var(--font-mono, monospace)" fill="#7C3AED" fontWeight="500"
            >
              governed
            </text>

            {/* Audit trail badge */}
            <rect
              x="456" y="134" width="80" height="16" rx="4"
              fill="#2563EB" opacity="0.04" stroke="#2563EB" strokeWidth="0.3" strokeOpacity="0.12"
            />
            <text
              x="496" y="146" textAnchor="middle" fontSize="8.5"
              fontFamily="var(--font-mono, monospace)" fill="#2563EB" fontWeight="500"
            >
              audit logged
            </text>

            {/* Progress bar */}
            <rect x="84" y="156" width="492" height="4" rx="2" fill="#2563EB" opacity="0.04" />
            <motion.rect
              x="84" y="156" height="4" rx="2" fill="#2563EB" opacity="0.12"
              initial={{ width: 0 }}
              animate={{ width: 492 }}
              transition={{ delay: 1.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.g>
        </svg>
      </div>
    </motion.div>
  )
}

export function Hero() {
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
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] bg-[#0B0B0B] text-white text-[14px] font-medium hover:bg-[#1a1a1a] transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.08)]"
            >
              Get in touch
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[12px] glass-card text-[#0B0B0B] text-[14px] font-medium hover:bg-[#0B0B0B]/4 transition-all duration-200"
            >
              See how it works
            </Link>
          </div>
        </FadeIn>

        {/* Hero illustration */}
        <HeroIllustration />

        {/* Trust line */}
        <FadeIn delay={0.4}>
          <p className="mt-10 text-[13px] text-[#A3A3A3] tracking-wide">
            Every step checkpointed · Every action auditable · Every token tracked
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
