'use client'

import { FadeIn } from './fade-in'
import { motion } from 'framer-motion'

/* ─── Illustrations — each one is distinct, not just cubes ─── */

function SolopreneurIllustration() {
  // A single person's workspace: laptop screen with a running agent, coffee, phone notification
  return (
    <svg viewBox="0 0 280 180" fill="none" className="w-full h-auto">
      {/* Desk surface */}
      <rect x="20" y="130" width="240" height="4" rx="2" fill="#E5E7EB" />

      {/* Laptop */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {/* Screen */}
        <rect x="60" y="42" width="130" height="85" rx="6" fill="#1E293B" />
        <rect x="65" y="47" width="120" height="75" rx="3" fill="#0F172A" />
        {/* Terminal lines on screen */}
        <motion.rect x="72" y="55" width="55" height="4" rx="1" fill="#4ADE80" opacity="0.8"
          initial={{ width: 0 }} animate={{ width: 55 }} transition={{ delay: 0.5, duration: 0.3 }} />
        <rect x="72" y="63" width="80" height="3" rx="1" fill="#94A3B8" opacity="0.3" />
        <rect x="72" y="70" width="65" height="3" rx="1" fill="#94A3B8" opacity="0.3" />
        <motion.rect x="72" y="78" width="45" height="4" rx="1" fill="#60A5FA" opacity="0.7"
          initial={{ width: 0 }} animate={{ width: 45 }} transition={{ delay: 0.7, duration: 0.3 }} />
        <rect x="72" y="86" width="70" height="3" rx="1" fill="#94A3B8" opacity="0.3" />
        {/* Agent running indicator */}
        <motion.circle cx="170" cy="57" r="3" fill="#4ADE80"
          animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }} />
        <rect x="150" y="65" width="28" height="16" rx="4" fill="#16A34A" opacity="0.15" />
        <text x="164" y="76" textAnchor="middle" fontSize="6" fill="#16A34A" fontWeight="600">RUN</text>
        {/* Mini graph */}
        <motion.polyline points="150,95 156,90 162,92 168,84 174,86 180,78"
          stroke="#60A5FA" strokeWidth="1" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.6 }} />

        {/* Laptop base */}
        <path d="M55 127 L60 130 L190 130 L195 127 Z" fill="#CBD5E1" />
        <rect x="60" y="124" width="130" height="6" rx="1" fill="#D1D5DB" />
      </motion.g>

      {/* Coffee cup */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <rect x="210" y="108" width="22" height="22" rx="4" fill="#F5F0E6" stroke="#D4C5A9" strokeWidth="0.75" />
        <path d="M232 114 Q240 116 238 122 Q236 128 232 126" stroke="#D4C5A9" strokeWidth="0.75" fill="none" />
        <motion.path d="M218 105 Q219 99 221 105" stroke="#D4C5A9" strokeWidth="0.5" fill="none" opacity="0.5"
          animate={{ y: [0, -3, 0], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2.5, repeat: Infinity }} />
      </motion.g>

      {/* Phone with notification */}
      <motion.g initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
        <rect x="28" y="92" width="24" height="40" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="0.75" />
        <rect x="30" y="96" width="20" height="28" rx="2" fill="#F1F5F9" />
        {/* Notification badge */}
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.0, type: "spring" }}>
          <circle cx="48" cy="94" r="5" fill="#2563EB" />
          <text x="48" y="96.5" textAnchor="middle" fontSize="5" fill="white" fontWeight="700">1</text>
        </motion.g>
        <rect x="32" y="100" width="16" height="3" rx="1" fill="#16A34A" opacity="0.4" />
        <rect x="32" y="105" width="12" height="2" rx="1" fill="#94A3B8" opacity="0.3" />
      </motion.g>

      {/* "1 agent, 0 ops" label */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        <text x="140" y="160" textAnchor="middle" fontSize="8" fill="#9CA3AF" fontWeight="500">
          ship it solo — your agent handles the rest
        </text>
      </motion.g>
    </svg>
  )
}

function TeamsIllustration() {
  // Connected workspaces: multiple terminal windows arranged in a grid with shared pipeline
  return (
    <svg viewBox="0 0 280 180" fill="none" className="w-full h-auto">
      {/* Shared pipeline backbone */}
      <motion.line x1="40" y1="90" x2="240" y2="90" stroke="#E5E7EB" strokeWidth="2"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />

      {/* Node 1 — upper left workspace */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <rect x="18" y="18" width="80" height="56" rx="6" fill="white" stroke="#E5E7EB" strokeWidth="0.75"
          style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.04))' }} />
        {/* Window chrome */}
        <circle cx="28" cy="28" r="2.5" fill="#EF4444" opacity="0.6" />
        <circle cx="36" cy="28" r="2.5" fill="#F59E0B" opacity="0.6" />
        <circle cx="44" cy="28" r="2.5" fill="#16A34A" opacity="0.6" />
        {/* Code lines */}
        <rect x="26" y="36" width="40" height="3" rx="1" fill="#2563EB" opacity="0.2" />
        <rect x="26" y="42" width="55" height="3" rx="1" fill="#94A3B8" opacity="0.15" />
        <rect x="26" y="48" width="35" height="3" rx="1" fill="#16A34A" opacity="0.2" />
        <rect x="26" y="54" width="60" height="3" rx="1" fill="#94A3B8" opacity="0.15" />
        <rect x="26" y="60" width="28" height="3" rx="1" fill="#7C3AED" opacity="0.2" />
        {/* Member avatar */}
        <circle cx="82" cy="28" r="7" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="0.5" />
        <text x="82" y="31" textAnchor="middle" fontSize="7" fill="#2563EB" fontWeight="600">A</text>
      </motion.g>

      {/* Node 2 — upper right workspace */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <rect x="182" y="18" width="80" height="56" rx="6" fill="white" stroke="#E5E7EB" strokeWidth="0.75"
          style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.04))' }} />
        <circle cx="192" cy="28" r="2.5" fill="#EF4444" opacity="0.6" />
        <circle cx="200" cy="28" r="2.5" fill="#F59E0B" opacity="0.6" />
        <circle cx="208" cy="28" r="2.5" fill="#16A34A" opacity="0.6" />
        <rect x="190" y="36" width="50" height="3" rx="1" fill="#7C3AED" opacity="0.2" />
        <rect x="190" y="42" width="45" height="3" rx="1" fill="#94A3B8" opacity="0.15" />
        <rect x="190" y="48" width="55" height="3" rx="1" fill="#EA580C" opacity="0.2" />
        <rect x="190" y="54" width="38" height="3" rx="1" fill="#94A3B8" opacity="0.15" />
        <rect x="190" y="60" width="48" height="3" rx="1" fill="#2563EB" opacity="0.2" />
        <circle cx="246" cy="28" r="7" fill="#EDE9FE" stroke="#C4B5FD" strokeWidth="0.5" />
        <text x="246" y="31" textAnchor="middle" fontSize="7" fill="#7C3AED" fontWeight="600">B</text>
      </motion.g>

      {/* Connecting lines from workspaces to pipeline */}
      <motion.line x1="58" y1="74" x2="58" y2="90" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 2" opacity="0.3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4 }} />
      <motion.line x1="222" y1="74" x2="222" y2="90" stroke="#7C3AED" strokeWidth="1" strokeDasharray="3 2" opacity="0.3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5 }} />

      {/* Pipeline nodes */}
      {[
        { x: 58, color: '#2563EB' },
        { x: 110, color: '#16A34A' },
        { x: 170, color: '#EA580C' },
        { x: 222, color: '#7C3AED' },
      ].map((node, i) => (
        <motion.g key={node.x} initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 200 }}>
          <circle cx={node.x} cy={90} r="6" fill={node.color} opacity="0.12" />
          <circle cx={node.x} cy={90} r="3" fill={node.color} />
        </motion.g>
      ))}

      {/* Data flowing along pipeline */}
      <motion.circle r="2.5" fill="#2563EB"
        animate={{ cx: [58, 110, 170, 222], opacity: [1, 1, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }} />

      {/* Bottom row: shared output cards */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        {/* Shared dashboard */}
        <rect x="56" y="106" width="168" height="44" rx="6" fill="white" stroke="#E5E7EB" strokeWidth="0.75"
          style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.04))' }} />
        {/* Mini metrics */}
        <rect x="64" y="113" width="30" height="6" rx="1.5" fill="#16A34A" opacity="0.15" />
        <text x="79" y="118" textAnchor="middle" fontSize="5" fill="#16A34A" fontWeight="600">12 runs</text>
        <rect x="100" y="113" width="34" height="6" rx="1.5" fill="#2563EB" opacity="0.15" />
        <text x="117" y="118" textAnchor="middle" fontSize="5" fill="#2563EB" fontWeight="600">3 agents</text>
        <rect x="140" y="113" width="30" height="6" rx="1.5" fill="#7C3AED" opacity="0.15" />
        <text x="155" y="118" textAnchor="middle" fontSize="5" fill="#7C3AED" fontWeight="600">0 errors</text>

        {/* Mini bar chart */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const h = [10, 16, 12, 22, 18, 14, 24, 20, 15][i]!
          return (
            <motion.rect key={i} x={66 + i * 16} y={140 - h} width="10" height={h} rx="1.5"
              fill={i === 6 ? '#2563EB' : '#F1F5F9'}
              initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
              transition={{ delay: 0.7 + i * 0.04, duration: 0.3 }}
              style={{ transformOrigin: `${66 + i * 16 + 5}px 140px` }} />
          )
        })}
      </motion.g>

      {/* Shared pipeline connector lines */}
      <motion.line x1="110" y1="96" x2="110" y2="106" stroke="#16A34A" strokeWidth="1" strokeDasharray="3 2" opacity="0.3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55 }} />
      <motion.line x1="170" y1="96" x2="170" y2="106" stroke="#EA580C" strokeWidth="1" strokeDasharray="3 2" opacity="0.3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6 }} />

      <motion.text x="140" y="168" textAnchor="middle" fontSize="8" fill="#9CA3AF" fontWeight="500"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
        shared agents, shared visibility, separate contexts
      </motion.text>
    </svg>
  )
}

function EnterpriseIllustration() {
  // Architecture diagram: layered system with compliance markers, multi-region
  return (
    <svg viewBox="0 0 280 180" fill="none" className="w-full h-auto">
      {/* Region boxes */}
      {[
        { x: 14, label: 'US-EAST', color: '#2563EB' },
        { x: 148, label: 'EU-WEST', color: '#7C3AED' },
      ].map((region, ri) => (
        <motion.g key={region.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + ri * 0.15 }}>
          <rect x={region.x} y="14" width="118" height="108" rx="8" fill="white" stroke={region.color} strokeWidth="0.5" strokeOpacity="0.25"
            style={{ filter: 'drop-shadow(0 1px 6px rgba(0,0,0,0.03))' }} />
          {/* Region header */}
          <rect x={region.x} y="14" width="118" height="22" rx="8" fill={region.color} opacity="0.04" />
          <rect x={region.x} y="28" width="118" height="8" fill={region.color} opacity="0.04" />
          <circle cx={region.x + 12} cy={25} r="3" fill={region.color} opacity="0.3" />
          <text x={region.x + 20} y="28" fontSize="7" fontWeight="600" fill={region.color} fontFamily="monospace">{region.label}</text>

          {/* Service blocks inside */}
          {[
            { dy: 42, w: 48, label: 'Agent', c: '#16A34A' },
            { dy: 42, w: 48, label: 'Worker', c: '#EA580C', dx: 58 },
            { dy: 68, w: 104, label: 'Encrypted Store', c: '#0B0B0B' },
            { dy: 90, w: 104, label: 'Audit Stream', c: '#0B0B0B' },
          ].map((svc, si) => (
            <motion.g key={`${region.label}-${svc.label}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.35 + ri * 0.1 + si * 0.06 }}>
              <rect x={region.x + 7 + (svc.dx || 0)} y={svc.dy} width={svc.w} height="18" rx="4"
                fill={svc.c} opacity="0.04" stroke={svc.c} strokeWidth="0.5" strokeOpacity="0.15" />
              <text x={region.x + 7 + (svc.dx || 0) + svc.w / 2} y={svc.dy + 12} textAnchor="middle"
                fontSize="6" fill={svc.c} fontWeight="500" opacity="0.7">{svc.label}</text>
            </motion.g>
          ))}
        </motion.g>
      ))}

      {/* Cross-region sync arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <motion.line x1="132" y1="68" x2="148" y2="68" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="3 2"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.3 }} />
        <motion.circle r="2" fill="#9CA3AF"
          animate={{ cx: [136, 148], opacity: [1, 0] }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 1.5 }} cy={68} />
      </motion.g>

      {/* Bottom: compliance badges */}
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
        <rect x="14" y="134" width="252" height="32" rx="8" fill="#FAFAF9" stroke="#E5E7EB" strokeWidth="0.5" />

        {[
          { x: 44, label: 'SOC-2', icon: '🛡' },
          { x: 102, label: 'GDPR', icon: '🇪🇺' },
          { x: 160, label: 'HIPAA', icon: '🏥' },
          { x: 224, label: 'SSO', icon: '🔐' },
        ].map((badge, i) => (
          <motion.g key={badge.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + i * 0.08, type: "spring" }}>
            <text x={badge.x - 12} y="154" fontSize="9">{badge.icon}</text>
            <text x={badge.x + 2} y="154" fontSize="7" fontWeight="600" fill="#6B6B6B" fontFamily="monospace">{badge.label}</text>
          </motion.g>
        ))}
      </motion.g>

      <motion.text x="140" y="178" textAnchor="middle" fontSize="8" fill="#9CA3AF" fontWeight="500"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
        multi-region, compliance-first, audit everything
      </motion.text>
    </svg>
  )
}

const audiences = [
  {
    title: 'Solopreneurs',
    description:
      'Deploy an agent, connect your tools, and let it run. No infrastructure to manage, no team needed. One person, full automation.',
    tags: ['Quick Setup', 'Zero Ops', 'Pay-as-you-go', 'Personal Agents'],
    accent: '#2563EB',
    Illustration: SolopreneurIllustration,
  },
  {
    title: 'Teams',
    description:
      'Shared agents, shared pipelines, separate contexts. Your team builds and iterates on agents together with full visibility into every run.',
    tags: ['Shared Pipelines', 'Team Dashboards', 'Role-based Access', 'Collaborative'],
    accent: '#7C3AED',
    Illustration: TeamsIllustration,
  },
  {
    title: 'Enterprises',
    description:
      'Multi-region deployment, compliance guardrails, SSO, and audit-grade logging. Infrastructure that meets your security and governance requirements.',
    tags: ['SOC-2', 'Multi-Region', 'SSO & RBAC', 'Audit Trails'],
    accent: '#16A34A',
    Illustration: EnterpriseIllustration,
  },
]

export function Audience() {
  return (
    <section className="relative py-28 sm:py-36 section-divider">

      <div className="relative max-w-[1200px] mx-auto px-6">
        <FadeIn>
          <div className="text-center max-w-[560px] mx-auto">
            <span className="inline-block px-3 py-1 rounded-full accent-tag text-[11px] font-semibold uppercase tracking-[0.08em] mb-5">
              Built for
            </span>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-[#0B0B0B]">
              Scales with you
            </h2>
            <p className="mt-5 text-[16px] text-[#6B6B6B] leading-[1.7] font-normal">
              Whether you&apos;re a solo builder or a 10,000-person org,
              vroic provides the execution layer that grows with your ambition.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {audiences.map((audience, i) => (
            <FadeIn key={audience.title} delay={i * 0.08}>
              <div className="group relative h-full rounded-[18px] bg-white border border-[rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:-translate-y-[1px] transition-all duration-300 overflow-hidden">
                {/* Illustration area */}
                <div className="px-4 pt-6 pb-2 bg-[#FAFAF9]">
                  <audience.Illustration />
                </div>

                {/* Content */}
                <div className="p-7 pt-5">
                  <h3 className="text-[17px] font-semibold text-[#0B0B0B] tracking-[-0.01em]">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-[14px] text-[#6B6B6B] leading-[1.65]">
                    {audience.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {audience.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-[8px] bg-[#F5F5F5] border border-[#E5E5E5] text-[12px] text-[#6B6B6B] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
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
