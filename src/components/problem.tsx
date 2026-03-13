'use client'

import { FadeIn } from './fade-in'
import { motion } from 'framer-motion'

/* ═══════════════════════════════════════════════
   PROBLEMS — Editorial "Evidence" layout
   Large serif numbers · horizontal rows · clean
   ═══════════════════════════════════════════════ */

const problems = [
  {
    num: '01',
    title: 'They hallucinate',
    description:
      'AI agents make confident decisions based on wrong data, corrupting downstream systems without warning.',
    accent: '#EF4444',
    stat: '98%',
    statLabel: 'confidence on wrong data',
    details: [
      { label: 'revenue', value: '$4.2M', ok: true },
      { label: 'churn', value: '2.1%', ok: true },
      { label: 'forecast', value: '$8.7M', ok: false },
      { label: 'margin', value: '34.2%', ok: false },
    ],
  },
  {
    num: '02',
    title: 'They break silently',
    description:
      'No retry logic, no checkpointing. One API timeout and the entire workflow dies mid-execution.',
    accent: '#F59E0B',
    stat: '0',
    statLabel: 'alerts raised after failure',
    steps: ['init', 'fetch', 'process', 'write', 'done'],
    failAt: 2,
  },
  {
    num: '03',
    title: "They can't be governed",
    description:
      'No permission boundaries, no audit trails. Agents access whatever they want with no accountability.',
    accent: '#7C3AED',
    stat: '6',
    statLabel: 'systems accessed · zero logged',
    services: ['CRM', 'Payments', 'Database', 'Email', 'Storage', 'Slack'],
  },
  {
    num: '04',
    title: 'Integrations are fragile',
    description:
      'Connecting enterprise systems is manual, brittle, and breaks at scale. Auth tokens expire, schemas drift.',
    accent: '#EA580C',
    stat: '21%',
    statLabel: 'uptime after 30 days',
    errors: ['token expired — Salesforce', 'schema v3→v4 — HubSpot'],
  },
]

/* ─── Inline micro-visualizations ─── */

function HallucinateInline({ details }: { details: { label: string; value: string; ok: boolean }[] }) {
  return (
    <div className="space-y-2">
      {details.map((d, i) => (
        <motion.div
          key={d.label}
          className="flex items-center justify-between gap-6 font-mono text-[12px]"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.1 }}
        >
          <span className="text-[#0B0B0B]/30">{d.label}</span>
          <div className="flex items-center gap-2">
            <span className={d.ok ? 'text-[#0B0B0B]/60' : 'text-[#EF4444]'}>{d.value}</span>
            {d.ok ? (
              <span className="text-emerald-600 text-[10px]">✓</span>
            ) : (
              <motion.span
                className="text-[#EF4444] text-[10px]"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✕
              </motion.span>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function BreakInline({ steps, failAt }: { steps: string[]; failAt: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {steps.map((step, i) => (
        <motion.div key={step} className="flex items-center gap-1.5"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.15 }}>
          <div className="flex flex-col items-center gap-1">
            <motion.div
              className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-mono font-semibold border"
              style={{
                backgroundColor: i < failAt ? '#DCFCE7' : i === failAt ? '#FEF3C7' : '#F5F5F5',
                borderColor: i < failAt ? '#16A34A30' : i === failAt ? '#F59E0B30' : '#E5E7EB',
                color: i < failAt ? '#16A34A' : i === failAt ? '#D97706' : '#D1D5DB',
              }}
              animate={i === failAt ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {i + 1}
            </motion.div>
            <span className="text-[9px] font-mono text-[#0B0B0B]/25">{step}</span>
          </div>
          {i < steps.length - 1 && (
            <div
              className="w-4 h-[1.5px] rounded-full mb-4"
              style={{
                backgroundColor: i < failAt ? '#16A34A' : '#E5E7EB',
                opacity: i < failAt ? 0.4 : 0.5,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  )
}

function GovernInline({ services }: { services: string[] }) {
  const colors = ['#3B82F6', '#EF4444', '#16A34A', '#F59E0B', '#8B5CF6', '#EA580C']
  return (
    <div className="flex flex-wrap gap-2">
      {services.map((svc, i) => (
        <motion.div
          key={svc}
          className="px-3 py-1.5 rounded-full border text-[11px] font-mono font-medium flex items-center gap-2"
          style={{ borderColor: colors[i] + '20', color: colors[i] }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 + i * 0.06 }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: colors[i] }}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
          {svc}
        </motion.div>
      ))}
    </div>
  )
}

function FragileInline({ errors }: { errors: string[] }) {
  return (
    <div className="space-y-2">
      {/* Degrading bar */}
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-mono text-[#0B0B0B]/25 uppercase tracking-wider w-12 shrink-0">Uptime</span>
        <div className="flex-1 h-1.5 bg-[#0B0B0B]/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #16A34A, #F59E0B, #EF4444)' }}
            initial={{ width: '100%' }}
            animate={{ width: '21%' }}
            transition={{ delay: 0.5, duration: 3, ease: 'easeInOut' }}
          />
        </div>
      </div>
      {/* Error lines */}
      {errors.map((err, i) => (
        <motion.div
          key={err}
          className="text-[11px] font-mono flex items-center gap-2"
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 + i * 0.2 }}
        >
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${i === 0 ? 'bg-[#EF4444]' : 'bg-[#F59E0B]'}`} />
          <span className={i === 0 ? 'text-[#EF4444]/70' : 'text-[#D97706]/70'}>{err}</span>
        </motion.div>
      ))}
    </div>
  )
}

/* ═══════════════════════════════════════════════
   MAIN COMPONENT — Editorial rows
   ═══════════════════════════════════════════════ */

export function Problem() {
  return (
    <section className="relative py-28 sm:py-36 section-divider">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Section header */}
        <FadeIn>
          <div className="text-center max-w-[720px] mx-auto mb-20">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] mb-5 text-[#EF4444] bg-[rgba(239,68,68,0.05)] border border-[rgba(239,68,68,0.1)]">
              The problem
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3.75rem)] font-normal tracking-[-0.025em] leading-[1.08] text-[#0B0B0B]">
              AI adoption is high.
              <br />
              <span className="italic text-[#6B6B6B]">
                Measured impact is still low.
              </span>
            </h2>
            <p className="mt-6 text-[16px] sm:text-[17px] text-[#6B6B6B] leading-[1.7] max-w-[560px] mx-auto">
              A{' '}
              <a
                href="https://www.nber.org/papers/w34836"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-[#2563EB]/30 text-[#2563EB] hover:decoration-[#2563EB] transition-colors"
              >
                February 2026 NBER working paper
              </a>{' '}
              found that while roughly 70% of firms actively use AI, more than
              80% report no impact on productivity or employment over the past
              three years. Adoption is broad. Measurable gains are still rare.
            </p>
          </div>
        </FadeIn>

        {/* Problem rows */}
        <div className="space-y-0">
          {problems.map((problem, i) => (
            <FadeIn key={problem.num} delay={i * 0.06}>
              <div className={`group grid grid-cols-1 lg:grid-cols-[80px_1fr_1fr] gap-6 lg:gap-12 items-start py-12 sm:py-16 ${i > 0 ? 'border-t border-[#0B0B0B]/6' : ''}`}>

                {/* Large number */}
                <div className="hidden lg:block">
                  <span
                    className="font-[family-name:var(--font-display)] text-[56px] leading-none tracking-[-0.03em] transition-colors duration-500"
                    style={{ color: '#E5E7EB' }}
                  >
                    <span className="group-hover:hidden">{problem.num}</span>
                    <span className="hidden group-hover:inline" style={{ color: problem.accent }}>
                      {problem.num}
                    </span>
                  </span>
                </div>

                {/* Title + description */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 lg:hidden">
                    <span
                      className="font-[family-name:var(--font-display)] text-[28px] leading-none tracking-[-0.02em] italic"
                      style={{ color: problem.accent + '40' }}
                    >
                      {problem.num}
                    </span>
                  </div>
                  <h3 className="text-[22px] sm:text-[26px] font-semibold text-[#0B0B0B] tracking-[-0.02em] leading-[1.2]">
                    {problem.title}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] text-[#6B6B6B] leading-[1.7] max-w-[440px]">
                    {problem.description}
                  </p>
                  {/* Stat callout */}
                  <div className="flex items-baseline gap-3 pt-2">
                    <span
                      className="font-[family-name:var(--font-display)] text-[36px] sm:text-[42px] leading-none tracking-[-0.03em] italic"
                      style={{ color: problem.accent }}
                    >
                      {problem.stat}
                    </span>
                    <span className="text-[13px] text-[#0B0B0B]/35 font-medium max-w-[200px] leading-[1.4]">
                      {problem.statLabel}
                    </span>
                  </div>
                </div>

                {/* Inline visualization */}
                <div className="rounded-[16px] border border-[#0B0B0B]/6 bg-white p-6 sm:p-7">
                  {problem.details && <HallucinateInline details={problem.details} />}
                  {problem.steps && <BreakInline steps={problem.steps} failAt={problem.failAt!} />}
                  {problem.services && <GovernInline services={problem.services} />}
                  {problem.errors && <FragileInline errors={problem.errors} />}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
