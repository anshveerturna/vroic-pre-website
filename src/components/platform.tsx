'use client'

import { useState, useEffect, useCallback } from 'react'
import { FadeIn } from './fade-in'
import { motion, AnimatePresence } from 'framer-motion'

const CYCLE = 5000

/* ═══════════════════════════════════════════════
   ILLUSTRATION: Deterministic Execution
   ═══════════════════════════════════════════════ */

function ExecutionIllustration() {
  const steps = ['Receive', 'Validate', 'Enrich', 'Execute', 'Complete']
  return (
    <svg viewBox="0 0 480 240" fill="none" className="w-full">
      <defs>
        <pattern id="eg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" fill="none" stroke="#2563EB" strokeWidth="0.3" opacity="0.05" />
        </pattern>
      </defs>
      <rect width="480" height="240" fill="url(#eg)" />

      <motion.text x="20" y="26" fontSize="10" fontWeight="600" fill="#2563EB" opacity="0.35"
        fontFamily="var(--font-mono, monospace)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}>workflow.execute()</motion.text>

      {steps.map((label, i) => {
        const x = 14 + i * 92
        return (
          <motion.g key={label}>
            {i < steps.length - 1 && (
              <>
                <motion.line x1={x + 78} y1={76} x2={x + 90} y2={76}
                  stroke="#2563EB" strokeWidth="1" opacity="0.12"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.15 }} />
                <motion.circle r="2.5" fill="#2563EB"
                  animate={{ cx: [x + 78, x + 92], cy: [76, 76], opacity: [0.4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 4, delay: 3 + i * 0.5 }} />
              </>
            )}
            <motion.rect x={x} y={56} width="80" height="40" rx="10"
              fill="white" stroke="#E5E7EB" strokeWidth="0.5"
              style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.04))' }}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.06, type: 'spring', stiffness: 220, damping: 20 }} />
            <motion.rect x={x + 1} y={57} width="78" height="38" rx="9"
              fill="#2563EB" initial={{ opacity: 0 }} animate={{ opacity: 0.03 }}
              transition={{ delay: 0.5 + i * 0.32 }} />
            <motion.text x={x + 40} y={81} textAnchor="middle"
              fontSize="10" fontFamily="var(--font-mono, monospace)" fontWeight="500" fill="#374151"
              initial={{ opacity: 0 }} animate={{ opacity: 0.75 }}
              transition={{ delay: 0.08 + i * 0.06 }}>{label}</motion.text>
            <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.55 + i * 0.32, type: 'spring', stiffness: 300, damping: 18 }}>
              <circle cx={x + 68} cy={67} r="6.5" fill="#DCFCE7" />
              <motion.path d={`M${x + 64.5} 67 l2.5 3.5 5.5-6.5`}
                stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" fill="none"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.62 + i * 0.32, duration: 0.12 }} />
            </motion.g>
            <motion.rect x={x - 1.5} y={54.5} width="83" height="43" rx="11.5"
              fill="none" stroke="#2563EB" strokeWidth="1.5"
              animate={{ opacity: [0, 0.1, 0] }}
              transition={{ delay: 0.55 + i * 0.32, duration: 1 }} />
          </motion.g>
        )
      })}

      {/* Retry branch */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
        <motion.path d="M238 96 C238 126 300 126 346 96"
          fill="none" stroke="#F59E0B" strokeWidth="0.8" strokeDasharray="4 3" opacity="0.25"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 1.1, duration: 0.4 }} />
        <rect x="255" y="112" width="48" height="22" rx="7"
          fill="white" stroke="#F59E0B" strokeWidth="0.4" strokeOpacity="0.3"
          style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.03))' }} />
        <text x="279" y="127" textAnchor="middle" fontSize="9"
          fontFamily="var(--font-mono, monospace)" fill="#D97706" fontWeight="500">retry</text>
      </motion.g>

      {/* Progress bar */}
      <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3 }}>
        <rect x="20" y="158" width="440" height="5" rx="2.5" fill="#2563EB" opacity="0.04" />
        <motion.rect x="20" y="158" height="5" rx="2.5" fill="#2563EB" opacity="0.12"
          initial={{ width: 0 }} animate={{ width: 440 }}
          transition={{ delay: 2.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
      </motion.g>

      {/* Summary */}
      <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6 }}>
        <rect x="20" y="176" width="200" height="34" rx="11"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.03))' }} />
        <circle cx="38" cy="193" r="4.5" fill="#16A34A" />
        <text x="50" y="197" fontSize="10.5" fontFamily="var(--font-mono, monospace)" fill="#16A34A" fontWeight="600">5/5 complete</text>
        <text x="155" y="197" fontSize="9.5" fill="#9CA3AF">42ms avg</text>
      </motion.g>
    </svg>
  )
}

/* ═══════════════════════════════════════════════
   ILLUSTRATION: Governed by Default
   ═══════════════════════════════════════════════ */

function GovernanceIllustration() {
  const actions = [
    { label: 'read.crm', allowed: true },
    { label: 'write.database', allowed: true },
    { label: 'delete.production', allowed: false },
    { label: 'send.notification', allowed: true },
  ]
  return (
    <svg viewBox="0 0 480 260" fill="none" className="w-full">
      <defs>
        <pattern id="gg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" fill="none" stroke="#7C3AED" strokeWidth="0.3" opacity="0.04" />
        </pattern>
      </defs>
      <rect width="480" height="260" fill="url(#gg)" />

      <motion.text x="20" y="26" fontSize="10" fontWeight="600" fill="#7C3AED" opacity="0.35"
        fontFamily="var(--font-mono, monospace)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}>agent.governance</motion.text>

      {/* Shield icon */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring' }}>
        <motion.path d="M416 46 L448 58 V78 Q448 94 416 100 Q384 94 384 78 V58 Z"
          fill="#7C3AED" opacity="0.04" stroke="#7C3AED" strokeWidth="0.8" strokeOpacity="0.15" />
        <motion.path d="M407 73 l6 6 12-15"
          stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ delay: 0.8, duration: 0.3 }} />
      </motion.g>

      {/* Policy check panel */}
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <rect x="20" y="42" width="350" height="138" rx="12"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.03))' }} />
        <text x="36" y="64" fontSize="9.5" fontWeight="600" fill="#9CA3AF" letterSpacing="0.5">POLICY CHECKS</text>
      </motion.g>

      {actions.map((action, i) => {
        const y = 76 + i * 26
        return (
          <motion.g key={action.label}
            initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.15 }}>
            <rect x="32" y={y} width="326" height="20" rx="5"
              fill={action.allowed ? '#FAFAFA' : '#FEF2F2'} />
            <text x="44" y={y + 14} fontSize="10"
              fontFamily="var(--font-mono, monospace)" fill="#374151" fontWeight="500">{action.label}</text>
            <motion.line x1="180" y1={y + 10} x2="215" y2={y + 10}
              stroke="#D1D5DB" strokeWidth="0.8"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.1 }} />
            <polygon points={`211,${y + 7} 217,${y + 10} 211,${y + 13}`} fill="#D1D5DB" />
            {action.allowed ? (
              <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.6 + i * 0.15, type: 'spring' }}>
                <circle cx="236" cy={y + 10} r="5" fill="#DCFCE7" />
                <path d={`M233 ${y + 10} l2 2.5 4.5-5`} stroke="#16A34A" strokeWidth="1.3" strokeLinecap="round" fill="none" />
                <text x="248" y={y + 14} fontSize="9" fill="#16A34A" fontWeight="500">allowed</text>
              </motion.g>
            ) : (
              <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.6 + i * 0.15, type: 'spring' }}>
                <circle cx="236" cy={y + 10} r="5" fill="#FEE2E2" />
                <path d={`M233 ${y + 7} l6 6 M239 ${y + 7} l-6 6`} stroke="#EF4444" strokeWidth="1.3" strokeLinecap="round" fill="none" />
                <text x="248" y={y + 14} fontSize="9" fill="#EF4444" fontWeight="600">BLOCKED</text>
                <motion.circle cx="236" cy={y + 10} r="9" fill="none" stroke="#EF4444" strokeWidth="1"
                  animate={{ opacity: [0.3, 0, 0.3], scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ transformOrigin: `236px ${y + 10}px` }} />
              </motion.g>
            )}
          </motion.g>
        )
      })}

      {/* Audit trail */}
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
        <rect x="20" y="196" width="440" height="52" rx="10"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.03))' }} />
        <text x="36" y="215" fontSize="9" fontWeight="600" fill="#9CA3AF" letterSpacing="0.5">AUDIT TRAIL</text>
        {['14:23:01 read.crm → allowed', '14:23:02 write.db → allowed', '14:23:03 delete.prod → BLOCKED'].map((line, i) => (
          <motion.text key={i} x="36" y={228 + i * 11} fontSize="8.5"
            fontFamily="var(--font-mono, monospace)"
            fill={i === 2 ? '#EF4444' : '#6B7280'}
            initial={{ opacity: 0, x: -4 }} animate={{ opacity: 0.6, x: 0 }}
            transition={{ delay: 1.5 + i * 0.12 }}>{line}</motion.text>
        ))}
      </motion.g>
    </svg>
  )
}

/* ═══════════════════════════════════════════════
   ILLUSTRATION: Full Observability
   ═══════════════════════════════════════════════ */

function ObservabilityIllustration() {
  const spans = [
    { label: 'workflow.run', w: 380, x: 60, color: '#2563EB', depth: 0 },
    { label: 'api.fetch', w: 140, x: 70, color: '#3B82F6', depth: 1 },
    { label: 'llm.reason', w: 160, x: 220, color: '#7C3AED', depth: 1 },
    { label: 'db.write', w: 70, x: 120, color: '#16A34A', depth: 2 },
    { label: 'notify', w: 80, x: 310, color: '#EA580C', depth: 2 },
  ]
  return (
    <svg viewBox="0 0 480 260" fill="none" className="w-full">
      <defs>
        <pattern id="og" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" fill="none" stroke="#2563EB" strokeWidth="0.3" opacity="0.05" />
        </pattern>
      </defs>
      <rect width="480" height="260" fill="url(#og)" />

      <motion.text x="20" y="26" fontSize="10" fontWeight="600" fill="#2563EB" opacity="0.35"
        fontFamily="var(--font-mono, monospace)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}>trace.waterfall()</motion.text>

      {/* Trace waterfall */}
      {spans.map((span, i) => {
        const y = 44 + i * 24
        return (
          <motion.g key={span.label}>
            <motion.text x={20 + span.depth * 12} y={y + 12} fontSize="8.5"
              fontFamily="var(--font-mono, monospace)" fill={span.color} fontWeight="500" opacity="0.7"
              initial={{ opacity: 0 }} animate={{ opacity: 0.7 }}
              transition={{ delay: 0.1 + i * 0.1 }}>{span.label}</motion.text>
            <motion.rect x={span.x + 60} y={y + 2} width={span.w} height="14" rx="4"
              fill={span.color} opacity="0.08"
              initial={{ width: 0 }} animate={{ width: span.w }}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.4, ease: [0.16, 1, 0.3, 1] }} />
            <motion.rect x={span.x + 60} y={y + 2} width={span.w} height="14" rx="4"
              fill="none" stroke={span.color} strokeWidth="0.5" opacity="0.2"
              initial={{ opacity: 0 }} animate={{ opacity: 0.2 }}
              transition={{ delay: 0.3 + i * 0.12 }} />
            {/* Duration label */}
            <motion.text x={span.x + 60 + span.w + 6} y={y + 12} fontSize="7.5"
              fill="#9CA3AF" fontFamily="var(--font-mono, monospace)"
              initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
              transition={{ delay: 0.4 + i * 0.12 }}>{[215, 42, 128, 18, 24][i]}ms</motion.text>
          </motion.g>
        )
      })}

      {/* Metrics cards */}
      {[
        { label: 'Tokens', value: '1,247', color: '#7C3AED' },
        { label: 'Latency', value: '215ms', color: '#2563EB' },
        { label: 'API calls', value: '8', color: '#16A34A' },
      ].map((m, i) => (
        <motion.g key={m.label}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 + i * 0.1 }}>
          <rect x={20 + i * 155} y="180" width="140" height="40" rx="10"
            fill="white" stroke="#E5E7EB" strokeWidth="0.5"
            style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.03))' }} />
          <text x={36 + i * 155} y="197" fontSize="8" fill="#9CA3AF" fontWeight="500">{m.label}</text>
          <text x={36 + i * 155} y="212" fontSize="12" fontFamily="var(--font-mono, monospace)"
            fill={m.color} fontWeight="600">{m.value}</text>
        </motion.g>
      ))}

      {/* Sparkline */}
      <motion.path d="M20 240 C40 235 60 248 80 238 C100 228 120 250 140 242 C160 234 180 248 200 236 C220 228 240 244 260 238 C280 232 300 248 320 236 C340 228 360 244 380 236 C400 232 420 244 440 238 L460 240"
        stroke="#2563EB" strokeWidth="1.2" fill="none" opacity="0.15"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 1.3, duration: 1.5, ease: 'easeOut' }} />
    </svg>
  )
}

/* ═══════════════════════════════════════════════
   ILLUSTRATION: Durable Infrastructure
   ═══════════════════════════════════════════════ */

function DurableIllustration() {
  const servers = [
    { x: 40, label: 'Running', status: 'ok' as const },
    { x: 195, label: 'Crashed', status: 'crash' as const },
    { x: 350, label: 'Resumed', status: 'ok' as const },
  ]
  return (
    <svg viewBox="0 0 480 260" fill="none" className="w-full">
      <defs>
        <pattern id="dg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" fill="none" stroke="#16A34A" strokeWidth="0.3" opacity="0.04" />
        </pattern>
      </defs>
      <rect width="480" height="260" fill="url(#dg)" />

      <motion.text x="20" y="26" fontSize="10" fontWeight="600" fill="#16A34A" opacity="0.35"
        fontFamily="var(--font-mono, monospace)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}>infra.durability()</motion.text>

      {/* Server boxes */}
      {servers.map((srv, i) => {
        const isCrash = srv.status === 'crash'
        const color = isCrash ? '#EF4444' : '#16A34A'
        return (
          <motion.g key={srv.label} initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.2, type: 'spring', stiffness: 180 }}>
            <rect x={srv.x} y={52} width="90" height="56" rx="12"
              fill="white" stroke={isCrash ? '#FCA5A5' : '#BBF7D0'} strokeWidth="0.5"
              style={{ filter: `drop-shadow(0 2px 6px ${isCrash ? 'rgba(239,68,68,0.06)' : 'rgba(22,163,74,0.06)'})` }} />
            {/* Server icon - 3 horizontal lines */}
            {[0, 1, 2].map(j => (
              <motion.rect key={j} x={srv.x + 14} y={62 + j * 10} width="62" height="6" rx="2"
                fill={color} opacity={isCrash ? 0.06 : 0.05}
                initial={{ width: 0 }} animate={{ width: 62 }}
                transition={{ delay: 0.25 + i * 0.2 + j * 0.05, duration: 0.2 }} />
            ))}
            {/* Status indicator */}
            {!isCrash ? (
              <motion.circle cx={srv.x + 72} cy={64} r="3.5" fill="#16A34A"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} />
            ) : (
              <motion.g>
                <motion.path d={`M${srv.x + 68} 60 l8 8 M${srv.x + 76} 60 l-8 8`}
                  stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ delay: 0.6, duration: 0.2 }} />
                {/* Crash pulse */}
                <motion.rect x={srv.x - 2} y={50} width="94" height="60" rx="14"
                  fill="none" stroke="#EF4444" strokeWidth="1"
                  animate={{ opacity: [0.15, 0, 0.15] }}
                  transition={{ duration: 1.5, repeat: Infinity }} />
              </motion.g>
            )}
            {/* Label */}
            <motion.text x={srv.x + 45} y={124} textAnchor="middle" fontSize="10"
              fill={color} fontWeight="500"
              initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
              transition={{ delay: 0.3 + i * 0.2 }}>{srv.label}</motion.text>
          </motion.g>
        )
      })}

      {/* State preservation arc */}
      <motion.path d="M260 52 C260 24 350 24 350 52"
        stroke="#16A34A" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.3"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }} />
      <motion.text x="305" y="20" textAnchor="middle" fontSize="8"
        fill="#16A34A" fontWeight="500" opacity="0.4"
        initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
        transition={{ delay: 1.3 }}>state preserved</motion.text>

      {/* Checkpoint blocks */}
      {[0, 1, 2, 3, 4].map(i => (
        <motion.g key={i} initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0 + i * 0.1, type: 'spring' }}>
          <rect x={110 + i * 55} y={148} width="40" height="22" rx="6"
            fill="white" stroke="#16A34A" strokeWidth="0.5" strokeOpacity="0.2"
            style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.03))' }} />
          <motion.path d={`M${122 + i * 55} 159 l3 3 5-6`}
            stroke="#16A34A" strokeWidth="1.2" strokeLinecap="round" fill="none"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ delay: 1.15 + i * 0.1, duration: 0.12 }} />
        </motion.g>
      ))}
      <motion.text x="240" y="190" textAnchor="middle" fontSize="8"
        fill="#16A34A" opacity="0.35" fontWeight="500"
        initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}
        transition={{ delay: 1.8 }}>5 checkpoints saved</motion.text>

      {/* Status transition timeline */}
      <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}>
        <rect x="60" y="206" width="360" height="36" rx="12"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.03))' }} />
        {[
          { label: 'running', color: '#16A34A', x: 80 },
          { label: '→', color: '#D1D5DB', x: 150 },
          { label: 'crash detected', color: '#EF4444', x: 180 },
          { label: '→', color: '#D1D5DB', x: 290 },
          { label: 'recovered ✓', color: '#16A34A', x: 320 },
        ].map((s, i) => (
          <motion.text key={i} x={s.x} y="229" fontSize="9.5"
            fontFamily="var(--font-mono, monospace)" fill={s.color} fontWeight="500"
            initial={{ opacity: 0 }} animate={{ opacity: 0.7 }}
            transition={{ delay: 1.8 + i * 0.15 }}>{s.label}</motion.text>
        ))}
      </motion.g>
    </svg>
  )
}

/* ═══════════════════════════════════════════════
   ILLUSTRATION: AI-native Reasoning
   ═══════════════════════════════════════════════ */

function ReasoningIllustration() {
  const chain = [
    { label: 'Observe', detail: 'Reading APIs...', color: '#EA580C' },
    { label: 'Analyze', detail: 'Mapping schemas...', color: '#F97316' },
    { label: 'Plan', detail: 'Building DAG...', color: '#EA580C' },
    { label: 'Execute', detail: 'Wiring logic...', color: '#C2410C' },
  ]
  return (
    <svg viewBox="0 0 480 260" fill="none" className="w-full">
      <defs>
        <pattern id="rg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" fill="none" stroke="#EA580C" strokeWidth="0.3" opacity="0.04" />
        </pattern>
      </defs>
      <rect width="480" height="260" fill="url(#rg)" />

      <motion.text x="20" y="26" fontSize="10" fontWeight="600" fill="#EA580C" opacity="0.35"
        fontFamily="var(--font-mono, monospace)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}>ai.reason()</motion.text>

      {/* Chain of thought steps */}
      {chain.map((step, i) => {
        const x = 18 + i * 116
        return (
          <motion.g key={step.label}>
            {/* Card */}
            <motion.rect x={x} y={50} width="100" height="60" rx="12"
              fill="white" stroke="#E5E7EB" strokeWidth="0.5"
              style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.04))' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.2, type: 'spring', stiffness: 200 }} />
            {/* Active fill */}
            <motion.rect x={x + 1} y={51} width="98" height="58" rx="11"
              fill="#EA580C" initial={{ opacity: 0 }} animate={{ opacity: 0.02 }}
              transition={{ delay: 0.4 + i * 0.2 }} />
            {/* Step label */}
            <motion.text x={x + 50} y={73} textAnchor="middle"
              fontSize="11" fontWeight="600" fill="#EA580C"
              initial={{ opacity: 0 }} animate={{ opacity: 0.8 }}
              transition={{ delay: 0.2 + i * 0.2 }}>{step.label}</motion.text>
            {/* Detail text */}
            <motion.text x={x + 50} y={93} textAnchor="middle"
              fontSize="8" fontFamily="var(--font-mono, monospace)" fill="#9CA3AF"
              initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
              transition={{ delay: 0.5 + i * 0.2 }}>{step.detail}</motion.text>
            {/* Thinking dots inside active step */}
            <motion.g>
              {[0, 1, 2].map(j => (
                <motion.circle key={j} cx={x + 42 + j * 8} cy={100} r="1.5"
                  fill="#EA580C"
                  animate={{ opacity: [0.1, 0.4, 0.1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.8 + j * 0.2 }} />
              ))}
            </motion.g>
            {/* Arrow to next */}
            {i < chain.length - 1 && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.25 }}
                transition={{ delay: 0.4 + i * 0.2 }}>
                <line x1={x + 102} y1={80} x2={x + 114} y2={80}
                  stroke="#EA580C" strokeWidth="1" />
                <polygon points={`${x + 112},77 ${x + 116},80 ${x + 112},83`} fill="#EA580C" />
              </motion.g>
            )}
            {/* Completion check */}
            <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.25, type: 'spring', stiffness: 300 }}>
              <circle cx={x + 88} cy={58} r="6" fill="#FED7AA" />
              <motion.path d={`M${x + 84.5} 58 l2.5 3 5-6`}
                stroke="#EA580C" strokeWidth="1.3" strokeLinecap="round" fill="none"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.9 + i * 0.25, duration: 0.12 }} />
            </motion.g>
          </motion.g>
        )
      })}

      {/* Tool calls indicator */}
      <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}>
        <rect x="20" y="132" width="440" height="34" rx="10"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.03))' }} />
        <text x="36" y="153" fontSize="9" fontWeight="600" fill="#9CA3AF" letterSpacing="0.5">TOOL CALLS</text>
        {['salesforce.api', 'clearbit.enrich', 'hubspot.create', 'slack.notify'].map((tool, i) => (
          <motion.g key={tool} initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
            transition={{ delay: 1.8 + i * 0.1 }}>
            <rect x={130 + i * 82} y={140} width="74" height="18" rx="5"
              fill="#EA580C" opacity="0.04" stroke="#EA580C" strokeWidth="0.3" strokeOpacity="0.15" />
            <text x={167 + i * 82} y={153} textAnchor="middle" fontSize="7.5"
              fontFamily="var(--font-mono, monospace)" fill="#EA580C" fontWeight="500">{tool}</text>
          </motion.g>
        ))}
      </motion.g>

      {/* Result: workflow graph output */}
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2 }}>
        <rect x="90" y="184" width="300" height="54" rx="12"
          fill="white" stroke="#EA580C" strokeWidth="0.5" strokeOpacity="0.15"
          style={{ filter: 'drop-shadow(0 2px 6px rgba(234,88,12,0.04))' }} />
        <text x="240" y="206" textAnchor="middle" fontSize="9" fill="#9CA3AF" fontWeight="500">OUTPUT</text>
        {/* Mini workflow nodes */}
        {['trigger', 'enrich', 'score', 'notify'].map((n, i) => (
          <motion.g key={n}>
            <rect x={108 + i * 66} y={214} width="52" height="16" rx="4"
              fill="#EA580C" opacity="0.05" stroke="#EA580C" strokeWidth="0.3" strokeOpacity="0.2" />
            <text x={134 + i * 66} y={225} textAnchor="middle" fontSize="7"
              fontFamily="var(--font-mono, monospace)" fill="#EA580C" fontWeight="500">{n}</text>
            {i < 3 && (
              <motion.line x1={162 + i * 66} y1={222} x2={172 + i * 66} y2={222}
                stroke="#EA580C" strokeWidth="0.6" opacity="0.2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 2.4 + i * 0.08 }} />
            )}
          </motion.g>
        ))}
      </motion.g>
    </svg>
  )
}

/* ═══════════════════════════════════════════════
   ILLUSTRATION: Enterprise Security
   ═══════════════════════════════════════════════ */

function SecurityIllustration() {
  return (
    <svg viewBox="0 0 480 260" fill="none" className="w-full">
      <defs>
        <pattern id="sg" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0 L0 0 0 24" fill="none" stroke="#7C3AED" strokeWidth="0.3" opacity="0.04" />
        </pattern>
      </defs>
      <rect width="480" height="260" fill="url(#sg)" />

      <motion.text x="20" y="26" fontSize="10" fontWeight="600" fill="#7C3AED" opacity="0.35"
        fontFamily="var(--font-mono, monospace)"
        initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}>security.vault()</motion.text>

      {/* Central vault */}
      <motion.g initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 180 }}>
        <rect x="178" y="44" width="124" height="90" rx="16"
          fill="white" stroke="#7C3AED" strokeWidth="0.8" strokeOpacity="0.15"
          style={{ filter: 'drop-shadow(0 4px 12px rgba(124,58,237,0.06))' }} />
        {/* Lock icon */}
        <path d="M224 70 V60 a16 16 0 0 1 32 0 V70" fill="none" stroke="#7C3AED" strokeWidth="1.5" opacity="0.25" />
        <rect x="218" y="70" width="44" height="32" rx="8" fill="#7C3AED" opacity="0.06" stroke="#7C3AED" strokeWidth="0.5" strokeOpacity="0.2" />
        <motion.circle cx="240" cy="86" r="4" fill="#7C3AED" opacity="0.2"
          animate={{ opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 2, repeat: Infinity }} />
        <rect x="238" y="90" width="4" height="6" rx="1" fill="#7C3AED" opacity="0.15" />
        <text x="240" y="120" textAnchor="middle" fontSize="9" fill="#7C3AED" fontWeight="600" opacity="0.6">ENCRYPTED</text>
      </motion.g>

      {/* Credential entries - left side */}
      <motion.g initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
        <rect x="20" y="50" width="140" height="78" rx="10"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.03))' }} />
        <text x="32" y="68" fontSize="8" fontWeight="600" fill="#9CA3AF" letterSpacing="0.5">CREDENTIALS</text>
        {[
          { name: 'salesforce', val: '••••••••' },
          { name: 'stripe_key', val: '••••••••' },
          { name: 'slack_token', val: '••••••••' },
        ].map((cred, i) => (
          <motion.g key={cred.name} initial={{ opacity: 0 }} animate={{ opacity: 0.7 }}
            transition={{ delay: 0.55 + i * 0.1 }}>
            <text x="32" y={86 + i * 16} fontSize="8.5"
              fontFamily="var(--font-mono, monospace)" fill="#374151">{cred.name}</text>
            <text x="110" y={86 + i * 16} fontSize="8.5"
              fontFamily="var(--font-mono, monospace)" fill="#D1D5DB">{cred.val}</text>
          </motion.g>
        ))}
      </motion.g>

      {/* OAuth flow - right side */}
      <motion.g initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
        <rect x="320" y="50" width="140" height="78" rx="10"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.03))' }} />
        <text x="332" y="68" fontSize="8" fontWeight="600" fill="#9CA3AF" letterSpacing="0.5">OAUTH FLOW</text>
        {['authorize', 'exchange', 'refresh'].map((step, i) => (
          <motion.g key={step}>
            <motion.rect x={332} y={76 + i * 16} width="116" height="12" rx="3"
              fill="#7C3AED" opacity={0.03 + i * 0.01}
              initial={{ width: 0 }} animate={{ width: 116 }}
              transition={{ delay: 0.7 + i * 0.12, duration: 0.3 }} />
            <motion.text x={340} y={86 + i * 16} fontSize="8.5"
              fontFamily="var(--font-mono, monospace)" fill="#7C3AED" fontWeight="500"
              initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
              transition={{ delay: 0.8 + i * 0.12 }}>{step}</motion.text>
            {step !== 'refresh' && (
              <motion.circle cx={440} cy={82 + i * 16} r="3" fill="#DCFCE7"
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.9 + i * 0.12, type: 'spring' }}>
              </motion.circle>
            )}
          </motion.g>
        ))}
      </motion.g>

      {/* Rate limiter bar */}
      <motion.g initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}>
        <rect x="20" y="148" width="440" height="36" rx="10"
          fill="white" stroke="#E5E7EB" strokeWidth="0.5"
          style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.03))' }} />
        <text x="36" y="170" fontSize="9" fill="#9CA3AF" fontWeight="500">Rate Limit</text>
        <rect x="120" y="160" width="260" height="8" rx="4" fill="#7C3AED" opacity="0.04" />
        <motion.rect x="120" y="160" height="8" rx="4" fill="#7C3AED" opacity="0.12"
          initial={{ width: 0 }} animate={{ width: 180 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
        <motion.text x="310" y="170" fontSize="8.5" fontFamily="var(--font-mono, monospace)"
          fill="#7C3AED" fontWeight="500"
          initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
          transition={{ delay: 1.8 }}>692 / 1000 req/min</motion.text>
      </motion.g>

      {/* SOC-2 badge */}
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, type: 'spring' }}>
        <rect x="160" y="200" width="160" height="40" rx="12"
          fill="white" stroke="#7C3AED" strokeWidth="0.5" strokeOpacity="0.2"
          style={{ filter: 'drop-shadow(0 2px 6px rgba(124,58,237,0.04))' }} />
        <motion.path d="M192 215 V210 a6 6 0 0 1 12 0 V215" fill="none" stroke="#7C3AED" strokeWidth="1" opacity="0.3" />
        <rect x="189" y="215" width="18" height="12" rx="3" fill="#7C3AED" opacity="0.06" />
        <text x="218" y="225" fontSize="11" fill="#7C3AED" fontWeight="600">SOC-2 Ready</text>
      </motion.g>
    </svg>
  )
}

/* ═══════════════════════════════════════════════
   FEATURE DATA
   ═══════════════════════════════════════════════ */

const features = [
  {
    key: 'execution',
    title: 'Deterministic execution',
    description: 'Every workflow step runs to completion. Retry logic, checkpointing, and human escalation built into every execution path.',
    accent: '#2563EB',
    Illustration: ExecutionIllustration,
  },
  {
    key: 'governance',
    title: 'Governed by default',
    description: 'Define what agents can and cannot do. Permission scoping, mutation guardrails, and immutable audit logs for every action.',
    accent: '#7C3AED',
    Illustration: GovernanceIllustration,
  },
  {
    key: 'observability',
    title: 'Full observability',
    description: 'See every decision, every tool call, every token spent. Time-travel debugging lets you replay any agent run step-by-step.',
    accent: '#2563EB',
    Illustration: ObservabilityIllustration,
  },
  {
    key: 'durability',
    title: 'Durable infrastructure',
    description: 'Agents survive crashes, restarts, and deployments. State persists at every step — zero data loss, guaranteed resumption.',
    accent: '#16A34A',
    Illustration: DurableIllustration,
  },
  {
    key: 'reasoning',
    title: 'AI-native reasoning',
    description: 'Workflows built by AI from natural language — not static triggers or hardcoded rules. The AI reasons through your systems.',
    accent: '#EA580C',
    Illustration: ReasoningIllustration,
  },
  {
    key: 'security',
    title: 'Enterprise security',
    description: 'Encrypted credential storage, OAuth management, rate limiting, and SOC-2 ready architecture for regulated industries.',
    accent: '#7C3AED',
    Illustration: SecurityIllustration,
  },
]

/* ═══════════════════════════════════════════════
   SIDEBAR PLATFORM SECTION
   ═══════════════════════════════════════════════ */

export function Platform() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  /* Auto-cycle through features */
  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => {
      setActive(prev => (prev + 1) % features.length)
    }, CYCLE)
    return () => clearTimeout(timer)
  }, [active, paused])

  const select = useCallback((i: number) => {
    setActive(i)
    setPaused(true)
    /* Resume auto-cycle after 2 full cycles of inactivity */
    setTimeout(() => setPaused(false), CYCLE * 2)
  }, [])

  const current = features[active]!

  return (
    <section id="platform" className="relative py-24 sm:py-32 section-divider">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Header */}
        <FadeIn>
          <div className="text-center max-w-[600px] mx-auto mb-16">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.5rem)] font-normal tracking-[-0.02em] leading-[1.1] text-[#0B0B0B]">
              Built for production.
              <br />
              <span className="italic text-[#6B6B6B]">Not demos.</span>
            </h2>
            <p className="mt-5 text-[16px] sm:text-[17px] text-[#6B6B6B] leading-[1.7]">
              Everything enterprises need to trust AI automation in their critical workflows.
            </p>
          </div>
        </FadeIn>

        {/* Sidebar + Illustration */}
        <FadeIn delay={0.1}>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

            {/* ── Sidebar ── */}
            <div className="w-full lg:w-[340px] shrink-0 flex flex-col gap-1">
              {features.map((f, i) => {
                const isActive = i === active
                return (
                  <button
                    key={f.key}
                    onClick={() => select(i)}
                    className={`
                      relative text-left w-full rounded-xl px-5 py-4
                      transition-all duration-300 cursor-pointer
                      ${isActive
                        ? 'bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)]'
                        : 'hover:bg-white/60'
                      }
                    `}
                  >
                    {/* Active accent bar */}
                    <motion.div
                      className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full"
                      style={{ backgroundColor: f.accent }}
                      animate={{ opacity: isActive ? 1 : 0, scaleY: isActive ? 1 : 0.4 }}
                      transition={{ duration: 0.25 }}
                    />

                    <div className="flex items-center gap-2.5">
                      <span
                        className="w-[6px] h-[6px] rounded-full shrink-0 transition-opacity duration-300"
                        style={{ backgroundColor: f.accent, opacity: isActive ? 0.7 : 0.2 }}
                      />
                      <span className={`text-[15px] font-semibold transition-colors duration-300 ${
                        isActive ? 'text-[#0B0B0B]' : 'text-[#9CA3AF]'
                      }`}>
                        {f.title}
                      </span>
                    </div>

                    {/* Expanded description + progress bar */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2 text-[13.5px] text-[#737373] leading-[1.65] pl-[18px]">
                            {f.description}
                          </p>
                          {/* Progress bar */}
                          <div className="mt-3 ml-[18px] h-[2px] rounded-full bg-[#F3F3F3] overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ backgroundColor: f.accent }}
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{
                                duration: CYCLE / 1000,
                                ease: 'linear',
                              }}
                              key={`progress-${active}`}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}
            </div>

            {/* ── Illustration Area ── */}
            <div className="flex-1 min-w-0">
              <div className="glass-card rounded-[20px] overflow-hidden p-6 sm:p-8 h-full flex items-center justify-center min-h-[320px] lg:min-h-[420px]"
                style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.03)' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.key}
                    initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                    className="w-full"
                  >
                    <current.Illustration />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  )
}
