'use client'

import { FadeIn } from './fade-in'
import { motion } from 'framer-motion'

/* ═══════════════════════════════════════════════
   Step 1: Describe it — immersive chat-to-workflow
   ═══════════════════════════════════════════════ */

function DescribeItIllustration() {
  return (
    <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden p-6">
      <svg viewBox="0 0 400 280" fill="none" className="w-full">
        {/* Subtle radial glow */}
        <defs>
          <radialGradient id="s1glow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#s1glow)" />

        {/* Chat window */}
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}>
          <rect x="32" y="14" width="336" height="100" rx="14"
            fill="white" stroke="#E5E7EB" strokeWidth="0.7"
            style={{ filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.04))' }} />
          {/* Window chrome */}
          <rect x="32" y="14" width="336" height="26" rx="14" fill="#FAFAFA" />
          <rect x="32" y="30" width="336" height="10" fill="#FAFAFA" />
          {[0, 1, 2].map(i => (
            <circle key={i} cx={50 + i * 12} cy="27" r="3" fill={i === 0 ? '#FECACA' : i === 1 ? '#FEF3C7' : '#DCFCE7'} />
          ))}

          {/* User message bubble */}
          <motion.g initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}>
            <rect x="48" y="48" width="280" height="24" rx="12" fill="#2563EB" opacity="0.05" />
            <motion.rect x="56" y="56" height="3.5" rx="2" fill="#2563EB" opacity="0.2"
              initial={{ width: 0 }} animate={{ width: 240 }}
              transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }} />
            <motion.rect x="56" y="63" height="3" rx="1.5" fill="#2563EB" opacity="0.12"
              initial={{ width: 0 }} animate={{ width: 160 }}
              transition={{ delay: 0.8, duration: 0.5, ease: [0.16, 1, 0.3, 1] }} />
            {/* Blinking cursor */}
            <motion.rect y="55" width="2" height="8" rx="1" fill="#2563EB"
              animate={{ x: [218, 218], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 0.8, repeat: Infinity }} />
          </motion.g>

          {/* AI response */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
            <rect x="48" y="80" width="200" height="24" rx="12" fill="#F8FAFC" stroke="#E5E7EB" strokeWidth="0.4" />
            <motion.g animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity }}>
              {[0, 1, 2].map(j => (
                <circle key={j} cx={62 + j * 8} cy="92" r="2" fill="#2563EB" opacity="0.4" />
              ))}
            </motion.g>
            <text x="90" y="95" fontSize="8.5" fontFamily="var(--font-mono, monospace)"
              fill="#2563EB" fontWeight="500" opacity="0.5">Generating workflow…</text>
          </motion.g>
        </motion.g>

        {/* Cascading arrow */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
          <motion.line x1="200" y1="120" x2="200" y2="148" stroke="#2563EB" strokeWidth="1.2" opacity="0.15"
            strokeDasharray="3 3" animate={{ strokeDashoffset: [0, -6] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }} />
          <polygon points="196,146 200,153 204,146" fill="#2563EB" opacity="0.2" />
        </motion.g>

        {/* Generated workflow nodes — larger, more polished */}
        {[
          { x: 16, label: 'trigger', icon: '⚡', delay: 1.8 },
          { x: 112, label: 'enrich', icon: '◈', delay: 1.95 },
          { x: 208, label: 'score', icon: '◆', delay: 2.1 },
          { x: 304, label: 'notify', icon: '→', delay: 2.25 },
        ].map((n, i) => (
          <motion.g key={n.label} initial={{ opacity: 0, y: 10, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: n.delay, type: 'spring', stiffness: 180, damping: 18 }}>
            <rect x={n.x} y="158" width="80" height="36" rx="10"
              fill="white" stroke="#2563EB" strokeWidth="0.6" strokeOpacity="0.18"
              style={{ filter: 'drop-shadow(0 2px 8px rgba(37,99,235,0.06))' }} />
            <text x={n.x + 40} y="180" textAnchor="middle" fontSize="10.5"
              fontFamily="var(--font-mono, monospace)" fill="#2563EB" fontWeight="500">{n.label}</text>

            {/* Connector line */}
            {i < 3 && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: n.delay + 0.12 }}>
                <line x1={n.x + 82} y1="176" x2={n.x + 110} y2="176"
                  stroke="#2563EB" strokeWidth="1" opacity="0.08" />
                {/* Pulse along connector */}
                <motion.circle r="2" fill="#2563EB"
                  animate={{ cx: [n.x + 82, n.x + 110], opacity: [0.4, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 3, delay: n.delay + 0.5 }} />
              </motion.g>
            )}

            {/* Success checkmark */}
            <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: n.delay + 0.25, type: 'spring', stiffness: 300 }}>
              <circle cx={n.x + 68} cy="163" r="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="0.5" />
              <motion.path d={`M${n.x + 64.5} 163 l2.5 2.5 4.5 -5`}
                stroke="#16A34A" strokeWidth="1.4" strokeLinecap="round" fill="none"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: n.delay + 0.3, duration: 0.12 }} />
            </motion.g>
          </motion.g>
        ))}

        {/* Bottom label — refined */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }}>
          <text x="200" y="218" textAnchor="middle" fontSize="9" fill="#2563EB"
            fontFamily="var(--font-mono, monospace)" fontWeight="400" opacity="0.3">
            4 steps generated from natural language
          </text>
        </motion.g>
      </svg>
    </div>
  )
}

/* ═══════════════════════════════════════════════
   Step 2: We build it — graph wiring with live construction
   ═══════════════════════════════════════════════ */

function BuildItIllustration() {
  const nodes = [
    { x: 50, y: 30, label: 'API', w: 58 },
    { x: 170, y: 16, label: 'Auth', w: 58 },
    { x: 290, y: 30, label: 'Logic', w: 60 },
    { x: 90, y: 100, label: 'Retry', w: 58 },
    { x: 230, y: 108, label: 'Alert', w: 58 },
  ]
  const edges: [number, number][] = [[0, 1], [1, 2], [0, 3], [2, 4], [3, 4]]

  return (
    <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden p-6">
      <svg viewBox="0 0 400 280" fill="none" className="w-full">
        <defs>
          <radialGradient id="s2glow" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#s2glow)" />

        {/* Header code label */}
        <motion.text x="28" y="22" fontSize="10" fontWeight="600" fill="#7C3AED" opacity="0"
          fontFamily="var(--font-mono, monospace)"
          animate={{ opacity: 0.3 }} transition={{ delay: 0.1 }}>graph.construct()</motion.text>

        {/* Edges — beautiful curved connections */}
        {edges.map(([from, to], i) => {
          const a = nodes[from]!
          const b = nodes[to]!
          const ax = a.x + a.w / 2, ay = a.y + 48
          const bx = b.x + b.w / 2, by = b.y + 48
          const mx = (ax + bx) / 2, my = (ay + by) / 2 - 12
          return (
            <motion.g key={`e${i}`}>
              <motion.path
                d={`M${ax} ${ay} Q${mx} ${my} ${bx} ${by}`}
                stroke="#7C3AED" strokeWidth="1" fill="none" opacity="0.1"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.5 + i * 0.14, duration: 0.5, ease: [0.16, 1, 0.3, 1] }} />
              {/* Traveling pulse */}
              <motion.circle r="3" fill="#7C3AED"
                animate={{
                  cx: [ax, mx, bx],
                  cy: [ay, my, by],
                  opacity: [0.5, 0.3, 0],
                }}
                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 3.5, delay: 1.4 + i * 0.5 }} />
            </motion.g>
          )
        })}

        {/* Nodes — elevated cards */}
        {nodes.map((n, i) => (
          <motion.g key={n.label} initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12 + i * 0.1, type: 'spring', stiffness: 180, damping: 16 }}>
            <rect x={n.x} y={n.y + 26} width={n.w} height="34" rx="10"
              fill="white" stroke="#7C3AED" strokeWidth="0.6" strokeOpacity="0.18"
              style={{ filter: 'drop-shadow(0 2px 8px rgba(124,58,237,0.06))' }} />
            <text x={n.x + n.w / 2} y={n.y + 48} textAnchor="middle" fontSize="10.5"
              fontFamily="var(--font-mono, monospace)" fill="#7C3AED" fontWeight="500">{n.label}</text>
            {/* Active glow ring */}
            <motion.rect x={n.x - 2} y={n.y + 24} width={n.w + 4} height="38" rx="12"
              fill="none" stroke="#7C3AED" strokeWidth="0.5" opacity="0"
              animate={{ opacity: [0, 0.08, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }} />
          </motion.g>
        ))}

        {/* Status bar */}
        <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}>
          <rect x="60" y="178" width="280" height="44" rx="14"
            fill="white" stroke="#E5E7EB" strokeWidth="0.5"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.03))' }} />
          {/* Animated dots */}
          {[0, 1, 2].map(j => (
            <motion.circle key={j} cx={82 + j * 10} cy="198" r="3" fill="#7C3AED"
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: j * 0.2 }} />
          ))}
          <text x="118" y="202" fontSize="10" fill="#7C3AED" fontWeight="500">Wiring 5 nodes, 5 edges</text>
          {/* Progress bar */}
          <rect x="78" y="210" width="244" height="4" rx="2" fill="#7C3AED" opacity="0.06" />
          <motion.rect x="78" y="210" height="4" rx="2" fill="#7C3AED" opacity="0.2"
            initial={{ width: 0 }} animate={{ width: 244 }}
            transition={{ delay: 1.3, duration: 2.5, ease: [0.16, 1, 0.3, 1] }} />
        </motion.g>

        {/* Bottom label */}
        <motion.text x="200" y="248" textAnchor="middle" fontSize="9" fill="#7C3AED"
          fontFamily="var(--font-mono, monospace)" fontWeight="400" opacity="0"
          animate={{ opacity: 0.25 }} transition={{ delay: 2.2 }}>
          retry logic + error handling auto-wired
        </motion.text>
      </svg>
    </div>
  )
}

/* ═══════════════════════════════════════════════
   Step 3: It runs — reliably — pipeline execution
   ═══════════════════════════════════════════════ */

function RunsReliablyIllustration() {
  const pipeline = ['init', 'fetch', 'reason', 'exec', 'done']
  return (
    <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden p-6">
      <svg viewBox="0 0 400 280" fill="none" className="w-full">
        <defs>
          <radialGradient id="s3glow" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#16A34A" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#s3glow)" />

        {/* Header */}
        <motion.text x="28" y="22" fontSize="10" fontWeight="600" fill="#16A34A" opacity="0"
          fontFamily="var(--font-mono, monospace)"
          animate={{ opacity: 0.3 }} transition={{ delay: 0.1 }}>pipeline.run()</motion.text>

        {/* Pipeline step cards */}
        {pipeline.map((label, i) => {
          const x = 12 + i * 76
          return (
            <motion.g key={label}>
              <motion.g initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.12, type: 'spring', stiffness: 180 }}>
                <rect x={x} y="42" width="68" height="36" rx="10"
                  fill="white" stroke="#16A34A" strokeWidth="0.6" strokeOpacity="0.18"
                  style={{ filter: 'drop-shadow(0 2px 8px rgba(22,163,74,0.05))' }} />
                <text x={x + 34} y="64" textAnchor="middle" fontSize="10.5"
                  fontFamily="var(--font-mono, monospace)" fill="#16A34A" fontWeight="500">{label}</text>
              </motion.g>

              {/* Connector */}
              {i < 4 && (
                <motion.line x1={x + 70} y1="60" x2={x + 74} y2="60"
                  stroke="#16A34A" strokeWidth="1" opacity="0.12"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ delay: 0.3 + i * 0.12 }} />
              )}

              {/* Checkpoint with animated check */}
              <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.55 + i * 0.16, type: 'spring', stiffness: 250 }}>
                <circle cx={x + 34} cy="96" r="8" fill="white" stroke="#16A34A" strokeWidth="0.8"
                  style={{ filter: 'drop-shadow(0 1px 3px rgba(22,163,74,0.08))' }} />
                <motion.path d={`M${x + 30} 96 l3 3.5 6 -7`}
                  stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" fill="none"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ delay: 0.7 + i * 0.16, duration: 0.15 }} />
              </motion.g>
            </motion.g>
          )
        })}

        {/* Checkpoint label */}
        <motion.text x="200" y="124" textAnchor="middle" fontSize="8.5" fill="#16A34A"
          fontWeight="400" opacity="0" fontFamily="var(--font-mono, monospace)"
          animate={{ opacity: 0.25 }} transition={{ delay: 1.6 }}>
          state checkpointed at every step
        </motion.text>

        {/* Status panel — larger, more premium */}
        <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7 }}>
          <rect x="50" y="142" width="300" height="68" rx="14"
            fill="white" stroke="#E5E7EB" strokeWidth="0.5"
            style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.03))' }} />
          {/* Live dot */}
          <motion.circle cx="72" cy="166" r="5" fill="#16A34A" opacity="0.12"
            animate={{ opacity: [0.08, 0.2, 0.08], scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }} />
          <motion.circle cx="72" cy="166" r="3" fill="#16A34A"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }} />
          <text x="86" y="170" fontSize="12" fontFamily="var(--font-mono, monospace)"
            fill="#16A34A" fontWeight="600">5/5 complete</text>
          <text x="196" y="170" fontSize="10" fill="#9CA3AF" fontWeight="400">215ms</text>
          {/* Progress bar */}
          <rect x="68" y="186" width="264" height="6" rx="3" fill="#16A34A" opacity="0.05" />
          <motion.rect x="68" y="186" height="6" rx="3" fill="#16A34A" opacity="0.15"
            initial={{ width: 0 }} animate={{ width: 264 }}
            transition={{ delay: 1.9, duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
        </motion.g>

        {/* Bottom label */}
        <motion.text x="200" y="236" textAnchor="middle" fontSize="9" fill="#16A34A"
          fontFamily="var(--font-mono, monospace)" fontWeight="400" opacity="0"
          animate={{ opacity: 0.25 }} transition={{ delay: 2.6 }}>
          zero data loss · guaranteed resumption
        </motion.text>
      </svg>
    </div>
  )
}

/* ═══════════════════════════════════════════════
   STEP DATA + COMPONENT
   ═══════════════════════════════════════════════ */

const steps = [
  {
    number: '01',
    title: 'Describe it',
    description:
      'Tell vroic what you need in plain English. "When a new lead comes in from Salesforce, enrich it with Clearbit, score it, and if qualified, create a HubSpot deal and notify the sales team on Slack."',
    color: '#2563EB',
    accentBg: 'rgba(37, 99, 235, 0.03)',
    Illustration: DescribeItIllustration,
  },
  {
    number: '02',
    title: 'We build it',
    description:
      'vroic\u0027s AI reasons through your systems \u2014 APIs, auth, data schemas, edge cases \u2014 and constructs a complete, multi-step workflow. Retry logic, error handling, and human escalation are wired in automatically.',
    color: '#7C3AED',
    accentBg: 'rgba(124, 58, 237, 0.03)',
    Illustration: BuildItIllustration,
  },
  {
    number: '03',
    title: 'It runs \u2014 reliably',
    description:
      'Every execution is deterministic. State is checkpointed at every step. If something fails, it retries. If it can\u0027t recover, it escalates to a human. Full audit trail, every time.',
    color: '#16A34A',
    accentBg: 'rgba(22, 163, 74, 0.03)',
    Illustration: RunsReliablyIllustration,
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 sm:py-36 section-divider overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <FadeIn>
          <div className="text-center max-w-[640px] mx-auto mb-20">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] mb-5 text-[#2563EB] bg-[rgba(37,99,235,0.06)] border border-[rgba(37,99,235,0.1)]">
              How it works
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3.75rem)] font-normal tracking-[-0.025em] leading-[1.08] text-[#0B0B0B]">
              Describe it. Build it.
              <br />
              <span className="italic">Run it — reliably.</span>
            </h2>
            <p className="mt-5 text-[16px] sm:text-[17px] text-[#6B6B6B] leading-[1.7] max-w-[480px] mx-auto">
              From natural language to production-grade automation in minutes, not months.
            </p>
          </div>
        </FadeIn>

        {/* Steps — vertical stack with alternating layout on desktop */}
        <div className="space-y-6">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1}>
              <div
                className="relative rounded-[24px] overflow-hidden border border-[rgba(0,0,0,0.06)] transition-all duration-500 hover:shadow-[0_8px_40px_rgba(0,0,0,0.06)] hover:border-[rgba(0,0,0,0.1)]"
                style={{ background: `linear-gradient(135deg, ${step.accentBg}, white 60%)` }}
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 items-center ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}>
                  {/* Illustration side */}
                  <div className={`relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                    style={{ direction: 'ltr' }}>
                    <step.Illustration />
                  </div>

                  {/* Content side */}
                  <div className={`px-8 py-10 lg:px-14 lg:py-16 ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                    style={{ direction: 'ltr' }}>
                    {/* Step number */}
                    <div className="flex items-center gap-3 mb-6">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold border"
                        style={{
                          color: step.color,
                          borderColor: `${step.color}20`,
                          background: `${step.color}08`,
                        }}
                      >
                        {step.number}
                      </div>
                      <div className="h-px flex-1 max-w-[60px]" style={{ background: `${step.color}15` }} />
                    </div>

                    <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-[#0B0B0B] tracking-[-0.02em] leading-[1.15]">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-[15px] sm:text-[16px] text-[#6B6B6B] leading-[1.7] max-w-[440px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
