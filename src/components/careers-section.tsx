'use client'

import { FadeIn } from './fade-in'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

const roles = [
  {
    title: 'AI Agent Reliability & Governance Engineer',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Own the reliability, security, and governance backbone of the agent execution runtime — token optimisation, circuit breakers, rate limiting, audit trails, and the security guardrails that keep agents safe at scale.',
  },
  {
    title: 'Semantic Search, Knowledge Graph & GraphRAG Engineer',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Build the retrieval and knowledge layer — vector search, graph-based reasoning, and GraphRAG architectures that give agents accurate, grounded context.',
  },
  {
    title: 'Frontend Engineer',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Own the visual workflow builder and developer experience. React 19, Next.js 15, and the craft of making complex things feel simple.',
  },
  {
    title: 'Enterprise Integration Engineer — SAP, Oracle & Beyond',
    type: 'Full-time',
    location: 'Remote',
    description:
      'Build deep integrations and adapters for Oracle, SAP, and the broader enterprise landscape — API connectors, data mapping, and reliable pipelines that agents operate on.',
  },
]

export function CareersSection() {
  return (
    <section id="careers" className="relative py-24 sm:py-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeIn>
          <div className="max-w-2xl">
            <span className="accent-tag">Careers</span>
            <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold tracking-[-0.035em] leading-[1.12] text-[#0B0B0B]">
              Build the future of
              <br />
              AI execution
            </h2>
            <p className="mt-5 text-[16px] text-[#6B6B6B] leading-[1.7] max-w-[540px] font-normal">
              AI agents are entering enterprise production — and the
              infrastructure to run them reliably, securely, and at scale
              doesn&apos;t exist yet. That gap is what vroic is built to close.
              If you believe this is the most consequential infrastructure
              problem in software right now, and you want to be one of the
              people who solves it — we want to hear from you.
            </p>
          </div>
        </FadeIn>

        <div className="mt-12 space-y-3">
          {roles.map((role, i) => (
            <FadeIn key={role.title} delay={i * 0.08}>
              <Link href="/careers" className="group block">
                <div className="glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-[18px] hover:shadow-[0_4px_20px_rgba(37,99,235,0.06)] transition-all duration-300">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[15px] font-semibold text-[#0B0B0B] group-hover:text-[#2563EB] transition-colors">
                        {role.title}
                      </h3>
                      <ArrowUpRight
                        size={14}
                        className="text-[#0B0B0B]/30 group-hover:text-[#2563EB] transition-colors shrink-0"
                      />
                    </div>
                    <p className="mt-1.5 text-sm text-[#0B0B0B]/45 leading-relaxed">
                      {role.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-[8px] bg-[#2563EB]/5 border border-[#2563EB]/10 text-xs text-[#2563EB] font-medium">
                      {role.type}
                    </span>
                    <span className="px-2.5 py-1 rounded-[8px] bg-[#0B0B0B]/4 border border-[#0B0B0B]/6 text-xs text-[#0B0B0B]/50 font-medium">
                      {role.location}
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-8 text-center">
            <p className="text-sm text-[#0B0B0B]/40">
              Don&apos;t see your role?{' '}
              <a
                href="mailto:careers@vroic.com"
                className="text-[#2563EB] underline underline-offset-4 hover:text-[#2563EB]/80 transition-colors"
              >
                Reach out anyway
              </a>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
