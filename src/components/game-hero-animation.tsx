'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'

/* ═══════════════════════════════════════════════════════
   GAME-LEVEL HERO ANIMATION  v2
   Two worlds: chaos (without vroic) vs orchestrated (with vroic)
   — Taller viewBox, labels with clear spacing
   — With Vroic: agent departs from vroic+AI hub, shows
     state checkpoints, retry logic, data flow
   ═══════════════════════════════════════════════════════ */

const P = {
  agent: '#2563EB',
  agentLight: '#60A5FA',
  crm: '#3B82F6',
  erp: '#22C55E',
  email: '#EF4444',
  db: '#8B5CF6',
  msg: '#14B8A6',
  fail: '#EF4444',
  warn: '#F59E0B',
  ok: '#22C55E',
  groundDark: '#D6D3D1',
}

/* ─── Icons ─── */
function CRMIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 10},${y - 10})`}>
      <circle cx="10" cy="7" r="3.5" fill="none" stroke="white" strokeWidth="1.3" />
      <path d="M3 18 Q10 12 17 18" fill="none" stroke="white" strokeWidth="1.3" />
    </g>
  )
}
function ERPIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 10},${y - 10})`}>
      <rect x="2" y="3" width="7" height="6" rx="1.5" fill="none" stroke="white" strokeWidth="1.2" />
      <rect x="11" y="3" width="7" height="6" rx="1.5" fill="none" stroke="white" strokeWidth="1.2" />
      <rect x="2" y="11" width="7" height="6" rx="1.5" fill="none" stroke="white" strokeWidth="1.2" />
      <rect x="11" y="11" width="7" height="6" rx="1.5" fill="none" stroke="white" strokeWidth="1.2" />
    </g>
  )
}
function EmailIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 10},${y - 10})`}>
      <rect x="0" y="3" width="20" height="14" rx="3" fill="none" stroke="white" strokeWidth="1.3" />
      <path d="M1 5 L10 11 L19 5" fill="none" stroke="white" strokeWidth="1.2" />
    </g>
  )
}
function DBIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 10},${y - 10})`}>
      <ellipse cx="10" cy="5" rx="8" ry="4" fill="none" stroke="white" strokeWidth="1.3" />
      <path d="M2 5 V15 A8,4 0 0,0 18,15 V5" fill="none" stroke="white" strokeWidth="1.3" />
      <ellipse cx="10" cy="10" rx="8" ry="3.5" fill="none" stroke="white" strokeWidth="0.7" opacity="0.45" />
    </g>
  )
}
function MsgIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 10},${y - 10})`}>
      <path d="M2 3 H18 Q20 3 20 5 V13 Q20 15 18 15 H6 L2 19 V5 Q2 3 4 3 Z"
        fill="none" stroke="white" strokeWidth="1.3" />
      <line x1="6" y1="8" x2="14" y2="8" stroke="white" strokeWidth="1" opacity="0.7" />
      <line x1="6" y1="11" x2="11" y2="11" stroke="white" strokeWidth="1" opacity="0.7" />
    </g>
  )
}

/* ─── Agent character ─── */
function Agent({ x, y, color = P.agent, alert = false }: {
  x: number; y: number; color?: string; alert?: boolean
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <circle cx="0" cy="-4" r="18" fill={color} opacity="0.06" />
      <rect x="-9" y="-15" width="18" height="22" rx="7" fill={color} />
      <rect x="-6" y="-12" width="12" height="5" rx="2.5" fill="white" opacity="0.9" />
      <circle cx={alert ? -1 : 2} cy="-9.5" r="1.8" fill={color} />
      <line x1="0" y1="-15" x2="0" y2="-21" stroke={color} strokeWidth="1.5" />
      <circle cx="0" cy="-22" r="2.2" fill={alert ? P.fail : P.ok} />
      <rect x="-7" y="7" width="5" height="7" rx="2.5" fill={color} opacity="0.75" />
      <rect x="2" y="7" width="5" height="7" rx="2.5" fill={color} opacity="0.75" />
    </g>
  )
}

/* ─── Service block ─── */
function ServiceBlock({ x, y, color, label, icon: Icon, failed = false, active = false, delay = 0 }: {
  x: number; y: number; color: string; label: string
  icon: React.ComponentType<{ x: number; y: number }>
  failed?: boolean; active?: boolean; delay?: number
}) {
  return (
    <motion.g
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <ellipse cx={x} cy={y + 26} rx="26" ry="5" fill="#000" opacity="0.05" />
      <rect x={x - 28} y={y - 18} width="56" height="40" rx="12"
        fill={color}
        stroke={failed ? P.fail : (active ? P.agent : 'transparent')}
        strokeWidth={failed || active ? 2 : 0}
        opacity={active ? 1 : 0.85}
      />
      <Icon x={x} y={y} />
      {/* Label — well below with extra gap */}
      <text x={x} y={y + 42} textAnchor="middle" fontSize="10" fontWeight="600"
        fontFamily="'Inter', system-ui, sans-serif" fill="#57534E" letterSpacing="0.02em">{label}</text>
      {/* Status dot */}
      {failed && (
        <g>
          <circle cx={x + 22} cy={y - 13} r="5.5" fill={P.fail} opacity="0.15" />
          <text x={x + 22} y={y - 9.5} textAnchor="middle" fontSize="8" fontWeight="800" fill={P.fail}>✕</text>
        </g>
      )}
      {!failed && (
        <g>
          <circle cx={x + 22} cy={y - 13} r="5.5" fill={P.ok} opacity="0.15" />
          <text x={x + 22} y={y - 9.5} textAnchor="middle" fontSize="8" fontWeight="800" fill={P.ok}>✓</text>
        </g>
      )}
    </motion.g>
  )
}

/* ─── Badge ─── */
function Badge({ x, y, text, color, delay = 0 }: {
  x: number; y: number; text: string; color: string; delay?: number
}) {
  const pw = text.length * 5.8 + 20
  return (
    <motion.g
      initial={{ opacity: 0, y: 5, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
    >
      <rect x={x - pw / 2} y={y - 9} width={pw} height={18} rx="9"
        fill="white" stroke={color} strokeWidth="1.2" />
      <text x={x} y={y + 3.5} textAnchor="middle" fontSize="8.5" fontWeight="700"
        fontFamily="'Inter', system-ui, sans-serif" fill={color}>{text}</text>
    </motion.g>
  )
}


/* ═══════════════════════════════════════════════════════
   CHAOS SCENE (Without Vroic)
   ═══════════════════════════════════════════════════════ */

function ChaosScene() {
  const agentPath = {
    x: [40, 130, 130, 260, 260, 420, 420, 540, 540, 340, 130, 40],
    y: [200, 130, 130, 100, 230, 130, 130, 190, 190, 240, 240, 200],
  }

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3 }}
    >
      <defs>
        <pattern id="chaos-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.7" fill="#D6D3D1" opacity="0.4" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="680" height="420" fill="url(#chaos-dots)" />

      {/* Danger zones */}
      <rect x="90" y="60" width="140" height="100" rx="18" fill={P.fail} opacity="0.025" />
      <rect x="370" y="60" width="140" height="100" rx="18" fill={P.warn} opacity="0.025" />

      {/* Spaghetti connections */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <path d="M160,130 Q230,60 320,140 Q390,80 450,130" fill="none" stroke="#9CA3AF" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.45" />
        <path d="M160,155 Q200,230 310,250" fill="none" stroke="#9CA3AF" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.4" />
        <path d="M470,130 Q510,200 560,190" fill="none" stroke="#9CA3AF" strokeWidth="1.3" strokeDasharray="5 4" opacity="0.4" />
        <path d="M80,250 L310,230" fill="none" stroke={P.fail} strokeWidth="1.2" strokeDasharray="5 4" opacity="0.3" />
        <path d="M160,130 Q340,50 560,190" fill="none" stroke={P.fail} strokeWidth="1.2" strokeDasharray="5 4" opacity="0.25" />
        <path d="M80,230 Q250,110 450,130" fill="none" stroke={P.fail} strokeWidth="1" strokeDasharray="4 4" opacity="0.2" />
      </motion.g>

      {/* Service blocks — scattered, some failed */}
      <ServiceBlock x={140} y={130} color={P.crm} label="CRM" icon={CRMIcon} failed delay={0.05} />
      <ServiceBlock x={450} y={130} color={P.erp} label="ERP" icon={ERPIcon} failed delay={0.1} />
      <ServiceBlock x={80} y={240} color={P.email} label="Email" icon={EmailIcon} failed delay={0.15} />
      <ServiceBlock x={310} y={240} color={P.db} label="Database" icon={DBIcon} delay={0.2} />
      <ServiceBlock x={560} y={190} color={P.msg} label="Messaging" icon={MsgIcon} failed delay={0.25} />

      {/* Error badges */}
      <Badge x={280} y={75} text="FAIL" color={P.fail} delay={0.5} />
      <Badge x={510} y={85} text="TIMEOUT" color={P.warn} delay={0.6} />
      <Badge x={120} y={200} text="NO RETRY" color="#9CA3AF" delay={0.7} />
      <Badge x={480} y={230} text="DROPPED" color={P.fail} delay={0.8} />

      {/* Retry loop arrow */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.55, 0] }}
        transition={{ delay: 1, duration: 2.5, repeat: Infinity }}
      >
        <path d="M170,100 A28,28 0 1,1 198,100" fill="none" stroke={P.fail} strokeWidth="1.4" />
        <polygon points="198,96 198,105 206,100" fill={P.fail} />
      </motion.g>

      {/* Agent bouncing chaotically */}
      <motion.g
        animate={{ x: agentPath.x, y: agentPath.y }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear', times: [0, 0.08, 0.12, 0.2, 0.3, 0.4, 0.45, 0.55, 0.6, 0.75, 0.88, 1] }}
      >
        <Agent x={0} y={0} color="#6B7280" alert />
        <motion.text x="14" y="-30" fontSize="12"
          animate={{ opacity: [0, 1, 0], rotate: [0, 15, -15, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >⚡</motion.text>
      </motion.g>

      {/* Bottom label */}
      <motion.text x={340} y={340} textAnchor="middle" fontSize="11" fontWeight="500"
        fill="#A8A29E" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.06em"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
      >Point-to-point · Fragile · Opaque</motion.text>
    </motion.g>
  )
}


/* ═══════════════════════════════════════════════════════
   ORCHESTRATED SCENE (With Vroic)
   Agent departs vroic hub, daisy-chains through services
   L→R, then returns. State, retry & self-heal between hops.
   ═══════════════════════════════════════════════════════ */

/* Small inline badge between two services */
function HopBadge({ x, y, text, color, visible }: {
  x: number; y: number; text: string; color: string; visible: boolean
}) {
  const pw = text.length * 5.2 + 16
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: visible ? 1 : 0.35, scale: visible ? 1 : 0.9 }}
      transition={{ duration: 0.3 }}
    >
      <rect x={x - pw / 2} y={y - 7} width={pw} height={14} rx="7"
        fill="white" stroke={color} strokeWidth="1" />
      <text x={x} y={y + 3} textAnchor="middle" fontSize="7" fontWeight="700"
        fontFamily="'Inter', system-ui, sans-serif" fill={color}>{text}</text>
    </motion.g>
  )
}

function OrchestratedScene() {
  // Steps: 0=at hub, 1=CRM, 2=ERP, 3=DB, 4=Email, 5=Msg, 6=returning to hub
  const [step, setStep] = useState(0)

  useEffect(() => {
    const iv = setInterval(() => setStep(s => (s + 1) % 7), 1300)
    return () => clearInterval(iv)
  }, [])

  // Hub position (left side — agent departs & returns here)
  const hub = { x: 56, y: 80 }

  // Services laid out L→R in a horizontal daisy chain
  const services = [
    { x: 150, y: 195, color: P.crm,   label: 'CRM',       icon: CRMIcon },
    { x: 270, y: 195, color: P.erp,   label: 'ERP',       icon: ERPIcon },
    { x: 390, y: 195, color: P.db,    label: 'Database',   icon: DBIcon },
    { x: 510, y: 195, color: P.email, label: 'Email',      icon: EmailIcon },
    { x: 630, y: 195, color: P.msg,   label: 'Messaging',  icon: MsgIcon },
  ]

  // Labels between each hop: state mgmt, retry, self-heal
  const hopLabels = [
    { text: 'State saved',  color: P.agent },
    { text: 'Retry ×3',     color: '#7C3AED' },
    { text: 'Self-heal',    color: '#0891B2' },
    { text: 'Checkpoint',   color: P.ok },
  ]

  // Agent keyframes: hub → CRM → ERP → DB → Email → Msg → hub
  const agentPositions = [
    { x: hub.x, y: hub.y + 28 },             // 0: at hub
    { x: services[0].x, y: services[0].y - 42 }, // 1: CRM
    { x: services[1].x, y: services[1].y - 42 }, // 2: ERP
    { x: services[2].x, y: services[2].y - 42 }, // 3: DB
    { x: services[3].x, y: services[3].y - 42 }, // 4: Email
    { x: services[4].x, y: services[4].y - 42 }, // 5: Msg
    { x: hub.x, y: hub.y + 28 },             // 6: back to hub
  ]

  const pos = agentPositions[step]
  const visiting = step >= 1 && step <= 5 ? step - 1 : -1

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3 }}
    >
      <defs>
        <pattern id="order-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.6" fill="#D6D3D1" opacity="0.35" />
        </pattern>
        <linearGradient id="hub-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.agent} stopOpacity="0.08" />
          <stop offset="100%" stopColor={P.agent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="680" height="420" fill="url(#order-dots)" />

      {/* ── Hub: vroic + AI layer (left side) ── */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
        <ellipse cx={hub.x} cy={hub.y + 8} rx="48" ry="28" fill="url(#hub-glow)" />

        {/* Main vroic block */}
        <rect x={hub.x - 38} y={hub.y - 12} width="76" height="30" rx="9"
          fill={P.agent} stroke="#1D4ED8" strokeWidth="1" />
        <text x={hub.x} y={hub.y + 7} textAnchor="middle" fontSize="13" fontWeight="800"
          fill="white" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="-0.02em">vroic</text>

        {/* AI chip on top */}
        <rect x={hub.x - 20} y={hub.y - 30} width="40" height="16" rx="5"
          fill="#F59E0B" stroke="#D97706" strokeWidth="0.8" />
        <text x={hub.x} y={hub.y - 19} textAnchor="middle" fontSize="8" fontWeight="700"
          fill="white" fontFamily="'Inter', system-ui, sans-serif">AI Layer</text>

        {/* Pulse ring */}
        <motion.ellipse cx={hub.x} cy={hub.y} rx="44" ry="24" fill="none"
          stroke={P.agent} strokeWidth="0.8"
          animate={{ rx: [42, 54, 42], ry: [22, 30, 22], opacity: [0.12, 0, 0.12] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>

      {/* ── Departure line from hub down to chain start ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        {/* Hub → first service */}
        <path d={`M${hub.x},${hub.y + 18} Q${hub.x + 20},${140} ${services[0].x},${services[0].y - 20}`}
          fill="none" stroke={step >= 1 ? P.agent : '#E5E5E5'} strokeWidth="1.6"
          strokeDasharray={step >= 1 ? 'none' : '6 4'} opacity={step >= 1 ? 0.45 : 0.25} />
        {/* Return line from last service back to hub */}
        <path d={`M${services[4].x},${services[4].y - 20} Q${services[4].x + 30},${120} ${hub.x + 40},${hub.y + 16}`}
          fill="none" stroke={step === 0 ? P.ok : '#E5E5E5'} strokeWidth="1.6"
          strokeDasharray={step === 0 ? 'none' : '6 4'} opacity={step === 0 ? 0.45 : 0.15} />
        {step === 0 && (
          <motion.text x={services[4].x + 10} y={118} fontSize="7" fontWeight="700" fill={P.ok}
            fontFamily="'Inter', system-ui, sans-serif"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>DONE ✓</motion.text>
        )}
      </motion.g>

      {/* ── Daisy-chain connector lines between services ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
        {services.map((s, i) => {
          if (i === services.length - 1) return null
          const next = services[i + 1]
          // This link is "done" if the agent has passed through both endpoints
          const linkDone = step > i + 2 || step === 0
          const linkActive = visiting === i || visiting === i + 1
          return (
            <g key={i}>
              {/* Arrow line */}
              <line x1={s.x + 30} y1={s.y} x2={next.x - 30} y2={next.y}
                stroke={linkDone ? P.ok : (linkActive ? P.agent : '#E5E5E5')}
                strokeWidth={linkActive ? 2 : 1.4}
                strokeDasharray={linkDone ? 'none' : '5 4'}
                opacity={linkDone ? 0.55 : (linkActive ? 0.65 : 0.3)}
              />
              {/* Arrow head */}
              <polygon
                points={`${next.x - 32},${next.y - 3} ${next.x - 32},${next.y + 3} ${next.x - 27},${next.y}`}
                fill={linkDone ? P.ok : (linkActive ? P.agent : '#D6D3D1')}
                opacity={linkDone ? 0.6 : 0.4}
              />
            </g>
          )
        })}
      </motion.g>

      {/* ── Badges between hops: state mgmt, retry, self-heal, checkpoint ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
        {hopLabels.map((h, i) => {
          const s1 = services[i]
          const s2 = services[i + 1]
          const mx = (s1.x + s2.x) / 2
          const isActive = visiting === i || visiting === i + 1
          return (
            <HopBadge key={i} x={mx} y={s1.y - 36} text={h.text} color={h.color} visible={isActive} />
          )
        })}
      </motion.g>

      {/* ── Service blocks ── */}
      {services.map((s, i) => {
        const done = step > i + 1 || step === 0
        const active = visiting === i
        return (
          <motion.g key={i}
            animate={{ filter: active ? 'drop-shadow(0 0 10px rgba(37,99,235,0.25))' : 'none' }}
          >
            <ServiceBlock
              x={s.x} y={s.y} color={s.color} label={s.label} icon={s.icon}
              active={active}
              delay={0.12 + i * 0.05}
            />
            {done && step !== 0 && (
              <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300 }}>
                <circle cx={s.x} cy={s.y + 26} r="8" fill={P.ok} />
                <text x={s.x} y={s.y + 29.5} textAnchor="middle" fontSize="9" fontWeight="800" fill="white">✓</text>
              </motion.g>
            )}
          </motion.g>
        )
      })}

      {/* ── Animated agent ── */}
      <motion.g
        animate={{ x: pos.x, y: pos.y }}
        transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
      >
        <Agent x={0} y={0} color={P.agent} />
        {visiting >= 0 && (
          <motion.g
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <rect x="-14" y="18" width="28" height="12" rx="6" fill={P.agent} opacity="0.15" />
            <text x="0" y="27" textAnchor="middle" fontSize="7" fontWeight="700" fill={P.agent}
              fontFamily="'Inter', system-ui, sans-serif">DATA</text>
          </motion.g>
        )}
      </motion.g>

      {/* ── Bottom progress bar ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <rect x="80" y="298" width="520" height="24" rx="12" fill="#F5F5F4" stroke="#E5E5E5" strokeWidth="1" />
        {/* Hub dot */}
        <circle cx={100} cy={310} r="4" fill={step === 0 || step === 6 ? P.agent : '#D6D3D1'} stroke="white" strokeWidth="1.5" />
        <text x={100} y={322} textAnchor="middle" fontSize="6" fontWeight="600" fill="#A8A29E"
          fontFamily="'Inter', system-ui, sans-serif">vroic</text>
        {services.map((s, i) => {
          const done = step > i + 1 || step === 0
          const active = visiting === i
          const bx = 160 + i * 80
          return (
            <g key={i}>
              {/* connector line */}
              <line x1={i === 0 ? 106 : (bx - 74)} y1={310} x2={bx - 6} y2={310}
                stroke={done ? P.ok : '#E5E5E5'} strokeWidth="1.5"
                strokeDasharray={done ? 'none' : '3 3'} />
              <circle cx={bx} cy={310} r="4"
                fill={done ? P.ok : (active ? P.agent : '#D6D3D1')}
                stroke="white" strokeWidth="1.5" />
            </g>
          )
        })}
        {/* Return arrow */}
        <line x1={560} y1={310} x2={580} y2={310}
          stroke={step === 0 ? P.ok : '#E5E5E5'} strokeWidth="1.5"
          strokeDasharray={step === 0 ? 'none' : '3 3'} />
        <text x={585} y={313} fontSize="8" fill={step === 0 ? P.ok : '#D6D3D1'}>↩</text>
      </motion.g>

      {/* Bottom label */}
      <motion.text x={340} y={355} textAnchor="middle" fontSize="11" fontWeight="500"
        fill={P.ok} fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.06em"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
      >Orchestrated · Stateful · Self-healing</motion.text>
    </motion.g>
  )
}


/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
   ═══════════════════════════════════════════════════════ */

export function GameHeroAnimation() {
  const [withVroic, setWithVroic] = useState(false)
  const [autoPlay, setAutoPlay] = useState(true)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: '-100px' })

  const toggle = useCallback((value: boolean) => {
    setWithVroic(value)
    setAutoPlay(false)
  }, [])

  useEffect(() => {
    if (!autoPlay || !isInView) return
    const t = setInterval(() => setWithVroic(p => !p), 6500)
    return () => clearInterval(t)
  }, [autoPlay, isInView])

  return (
    <div ref={ref} className="relative w-full max-w-[760px] mx-auto">
      <div className="relative rounded-2xl overflow-hidden border border-[#E5E5E5] bg-[#FAFAF9] shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
        <svg viewBox="0 0 680 380" fill="none" className="w-full h-auto">
          <AnimatePresence mode="wait">
            {withVroic
              ? <OrchestratedScene key="orchestrated" />
              : <ChaosScene key="chaos" />
            }
          </AnimatePresence>
        </svg>
      </div>

      {/* Toggle */}
      <div className="flex justify-center mt-5">
        <div className="inline-flex items-center rounded-full bg-white border border-[#E5E7EB] p-1 shadow-[0_1px_8px_rgba(0,0,0,0.05)]">
          <button
            onClick={() => toggle(false)}
            className={`relative px-5 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${!withVroic ? 'text-white' : 'text-[#6B7280] hover:text-[#0B0B0B]'}`}
          >
            {!withVroic && (
              <motion.div layoutId="hero-toggle" className="absolute inset-0 rounded-full bg-[#0B0B0B]"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
            )}
            <span className="relative z-10">Without Vroic</span>
          </button>
          <button
            onClick={() => toggle(true)}
            className={`relative px-5 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${withVroic ? 'text-white' : 'text-[#6B7280] hover:text-[#0B0B0B]'}`}
          >
            {withVroic && (
              <motion.div layoutId="hero-toggle" className="absolute inset-0 rounded-full bg-[#2563EB]"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
            )}
            <span className="relative z-10">With Vroic</span>
          </button>
        </div>
      </div>
    </div>
  )
}
