'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ═══════════════════════════════════════════════════════
   ARCHITECTURE ANIMATION v6
   ═══════════════════════════════════════════════════════
   Improvements over v5:
   - Internal face detail (panel lines, server-rack lines)
   - Status LED indicators on each block
   - Database rendered as a cylinder for visual variety
   - Varied block sizes for visual interest
   - Connection endpoint dots at block edges
   - More detailed hub with concentric rings
   - Better text placement (no overlaps)
   ═══════════════════════════════════════════════════════ */

const STROKE = '#1A1A1A'
const SW = 1.6

/* ─── Isometric Block with internal detail ─── */

function IsoBlock({
  cx, cy, w, d, h,
  top, left, right,
  delay = 0,
  label, labelY,
  showLed, ledColor,
}: {
  cx: number; cy: number; w: number; d: number; h: number
  top: string; left: string; right: string
  delay?: number
  label?: string; labelY?: number
  showLed?: boolean; ledColor?: string
}) {
  const hw = w / 2, hd = d / 2
  return (
    <motion.g
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Drop shadow */}
      <ellipse cx={cx} cy={cy + hd + h + 5} rx={hw * 0.55} ry={hd * 0.38}
        fill="#000" opacity="0.06" />

      {/* Left face */}
      <polygon
        points={`${cx - hw},${cy} ${cx},${cy + hd} ${cx},${cy + hd + h} ${cx - hw},${cy + h}`}
        fill={left} stroke={STROKE} strokeWidth={SW} strokeLinejoin="round"
      />
      {/* Left face panel lines (server-rack detail) */}
      {h >= 20 && (
        <>
          <line x1={cx - hw + 3} y1={cy + h * 0.3} x2={cx - 3} y2={cy + hd + h * 0.3}
            stroke="white" strokeWidth="0.5" opacity="0.2" />
          <line x1={cx - hw + 3} y1={cy + h * 0.55} x2={cx - 3} y2={cy + hd + h * 0.55}
            stroke="white" strokeWidth="0.5" opacity="0.15" />
          <line x1={cx - hw + 3} y1={cy + h * 0.8} x2={cx - 3} y2={cy + hd + h * 0.8}
            stroke="white" strokeWidth="0.5" opacity="0.1" />
        </>
      )}

      {/* Right face */}
      <polygon
        points={`${cx + hw},${cy} ${cx},${cy + hd} ${cx},${cy + hd + h} ${cx + hw},${cy + h}`}
        fill={right} stroke={STROKE} strokeWidth={SW} strokeLinejoin="round"
      />
      {/* Right face detail line */}
      {h >= 20 && (
        <line x1={cx + 3} y1={cy + hd + h * 0.4} x2={cx + hw - 3} y2={cy + h * 0.4}
          stroke="black" strokeWidth="0.4" opacity="0.12" />
      )}

      {/* Top face */}
      <polygon
        points={`${cx},${cy - hd} ${cx + hw},${cy} ${cx},${cy + hd} ${cx - hw},${cy}`}
        fill={top} stroke={STROKE} strokeWidth={SW} strokeLinejoin="round"
      />
      {/* Top face edge highlight */}
      <line x1={cx - hw * 0.8} y1={cy - hd * 0.1}
            x2={cx + hw * 0.2} y2={cy - hd * 0.6}
            stroke="white" strokeWidth="0.7" opacity="0.3" strokeLinecap="round" />

      {/* Status LED indicator */}
      {showLed && (
        <>
          <circle cx={cx + hw - 6} cy={cy - 2} r="2.5" fill={ledColor || '#22C55E'} opacity="0.3" />
          <circle cx={cx + hw - 6} cy={cy - 2} r="1.5" fill={ledColor || '#22C55E'} />
        </>
      )}

      {/* Label below block */}
      {label && (
        <text
          x={cx} y={labelY ?? (cy + hd + h + 16)}
          textAnchor="middle" fontSize="9" fontWeight="600"
          fontFamily="'Inter', system-ui, sans-serif"
          fill="#57534E" letterSpacing="0.02em"
        >{label}</text>
      )}
    </motion.g>
  )
}

/* ─── Isometric Cylinder (for Database) ─── */

function IsoCylinder({
  cx, cy, rx, ry, h,
  bodyColor, topColor, delay = 0, label,
}: {
  cx: number; cy: number; rx: number; ry: number; h: number
  bodyColor: string; topColor: string; delay?: number; label?: string
}) {
  return (
    <motion.g
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Shadow */}
      <ellipse cx={cx} cy={cy + h + ry + 5} rx={rx * 0.6} ry={ry * 0.4}
        fill="#000" opacity="0.05" />

      {/* Body */}
      <path
        d={`M${cx - rx},${cy} L${cx - rx},${cy + h} A${rx},${ry} 0 0,0 ${cx + rx},${cy + h} L${cx + rx},${cy}`}
        fill={bodyColor} stroke={STROKE} strokeWidth={SW}
      />
      {/* Body horizontal detail lines */}
      <ellipse cx={cx} cy={cy + h * 0.4} rx={rx - 2} ry={ry * 0.8}
        fill="none" stroke="white" strokeWidth="0.4" opacity="0.15" />
      <ellipse cx={cx} cy={cy + h * 0.7} rx={rx - 2} ry={ry * 0.8}
        fill="none" stroke="white" strokeWidth="0.4" opacity="0.1" />

      {/* Bottom ellipse */}
      <ellipse cx={cx} cy={cy + h} rx={rx} ry={ry}
        fill={bodyColor} stroke={STROKE} strokeWidth={SW} />

      {/* Top ellipse */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry}
        fill={topColor} stroke={STROKE} strokeWidth={SW} />

      {/* Top highlight */}
      <ellipse cx={cx - 2} cy={cy - 1} rx={rx * 0.5} ry={ry * 0.4}
        fill="white" opacity="0.2" />

      {/* LED */}
      <circle cx={cx + rx - 4} cy={cy + 1} r="1.5" fill="#22C55E" />

      {label && (
        <text x={cx} y={cy + h + ry + 16} textAnchor="middle" fontSize="9" fontWeight="600"
          fontFamily="'Inter', system-ui, sans-serif" fill="#57534E" letterSpacing="0.02em"
        >{label}</text>
      )}
    </motion.g>
  )
}

/* ─── Connection endpoint circle ─── */

function EndDot({ cx, cy, color, delay = 0 }: {
  cx: number; cy: number; color: string; delay?: number
}) {
  return (
    <motion.circle cx={cx} cy={cy} r="3" fill={color} stroke="white" strokeWidth="1"
      initial={{ scale: 0 }} animate={{ scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 300 }} />
  )
}

/* ─── Status dot (green/red) ─── */

function StatusDot({ cx, cy, ok, delay = 0 }: {
  cx: number; cy: number; ok: boolean; delay?: number
}) {
  const color = ok ? '#22C55E' : '#EF4444'
  return (
    <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 300 }}>
      <circle cx={cx} cy={cy} r="5" fill={color} opacity="0.15" />
      <circle cx={cx} cy={cy} r="3" fill={color} stroke="white" strokeWidth="1" />
    </motion.g>
  )
}

/* ─── Flow Dot ─── */

function FlowDot({ pathId, color, dur = 3, delay = 0 }: {
  pathId: string; color: string; dur?: number; delay?: number
}) {
  return (
    <>
      <circle r="4" fill={color} stroke="white" strokeWidth="1.2">
        <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`${delay}s`}>
          <mpath href={`#${pathId}`} />
        </animateMotion>
      </circle>
      <circle r="8" fill={color} opacity="0.1">
        <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`${delay}s`}>
          <mpath href={`#${pathId}`} />
        </animateMotion>
      </circle>
    </>
  )
}

/* ─── Label Badge ─── */

function Badge({ x, y, text, color, bg, delay = 0 }: {
  x: number; y: number; text: string; color: string; bg: string; delay?: number
}) {
  const pw = text.length * 5.8 + 16
  return (
    <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4 }}>
      <rect x={x - pw / 2} y={y - 9} width={pw} height={18} rx="9"
        fill={bg} stroke={color} strokeWidth="1" />
      <text x={x} y={y + 3.5} textAnchor="middle" fontSize="8" fontWeight="600"
        fontFamily="'Inter', system-ui, sans-serif" fill={color}>{text}</text>
    </motion.g>
  )
}


/* ═══════════════════════════════════════════════════════
   Color palette
   ═══════════════════════════════════════════════════════ */

const C = {
  crm:      { top: '#93C5FD', left: '#3B82F6', right: '#2563EB' },
  erp:      { top: '#86EFAC', left: '#22C55E', right: '#16A34A' },
  email:    { top: '#FCA5A5', left: '#EF4444', right: '#DC2626' },
  db:       { body: '#8B5CF6', top: '#C4B5FD' },
  msg:      { top: '#5EEAD4', left: '#14B8A6', right: '#0D9488' },
  vroic:    { top: '#60A5FA', left: '#2563EB', right: '#1D4ED8' },
  ai:       { top: '#FDE68A', left: '#F59E0B', right: '#D97706' },
  platform: { top: '#F5F5F4', left: '#E7E5E4', right: '#D6D3D1' },
}


/* ═══════════════════════════════════════════════════════
   SCENE: WITHOUT VROIC
   ═══════════════════════════════════════════════════════ */

function WithoutVroicScene() {
  // Varied sizes for visual interest
  const crm   = { cx: 130, cy: 100, w: 60, d: 30, h: 32 }
  const erp   = { cx: 495, cy: 95,  w: 62, d: 32, h: 34 }
  const email = { cx: 105, cy: 260, w: 52, d: 26, h: 26 }
  const db    = { cx: 340, cy: 280 }  // cylinder
  const msg   = { cx: 515, cy: 255, w: 54, d: 28, h: 28 }

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.4 }}
    >
      {/* ── Messy connections (behind blocks) ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
        {/* CRM → ERP */}
        <line x1={160} y1={100} x2={464} y2={95}
          stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* CRM → Email */}
        <line x1={130} y1={146} x2={105} y2={234}
          stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* CRM → DB */}
        <path d="M160,114 Q250,200 322,275"
          fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* ERP → Msg */}
        <line x1={495} y1={143} x2={515} y2={227}
          stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* ERP → DB */}
        <path d="M464,109 Q400,195 358,275"
          fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Email → Msg (long cross — red danger) */}
        <line x1={131} y1={260} x2={488} y2={255}
          stroke="#EF4444" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.55" />
        {/* Email → DB */}
        <line x1={131} y1={274} x2={322} y2={280}
          stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Msg → DB */}
        <line x1={488} y1={269} x2={358} y2={280}
          stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Extra cross: CRM → Msg (red) */}
        <path d="M160,114 Q340,140 488,255"
          fill="none" stroke="#EF4444" strokeWidth="1.2" strokeDasharray="6 4" opacity="0.4" />

        {/* Connection endpoints */}
        <EndDot cx={160} cy={100} color="#9CA3AF" delay={0.4} />
        <EndDot cx={464} cy={95} color="#9CA3AF" delay={0.42} />
        <EndDot cx={131} cy={260} color="#EF4444" delay={0.44} />
        <EndDot cx={488} cy={255} color="#EF4444" delay={0.46} />
      </motion.g>

      {/* ── Blocks (varied sizes) ── */}
      <IsoBlock cx={crm.cx} cy={crm.cy} w={crm.w} d={crm.d} h={crm.h}
        {...C.crm} delay={0.05} label="CRM" showLed ledColor="#EF4444" />
      <IsoBlock cx={erp.cx} cy={erp.cy} w={erp.w} d={erp.d} h={erp.h}
        {...C.erp} delay={0.1} label="ERP" showLed ledColor="#EF4444" />
      <IsoBlock cx={email.cx} cy={email.cy} w={email.w} d={email.d} h={email.h}
        {...C.email} delay={0.15} label="Email" showLed ledColor="#F59E0B" />
      <IsoCylinder cx={db.cx} cy={db.cy} rx={20} ry={10} h={28}
        bodyColor={C.db.body} topColor={C.db.top} delay={0.2} label="Database" />
      <IsoBlock cx={msg.cx} cy={msg.cy} w={msg.w} d={msg.d} h={msg.h}
        {...C.msg} delay={0.25} label="Messaging" showLed ledColor="#EF4444" />

      {/* ── Error status dots ── */}
      <StatusDot cx={crm.cx + 34} cy={crm.cy - 18} ok={false} delay={0.45} />
      <StatusDot cx={erp.cx + 35} cy={erp.cy - 18} ok={false} delay={0.5} />
      <StatusDot cx={db.cx + 24} cy={db.cy - 14} ok={false} delay={0.55} />

      {/* ── Error badges ── */}
      <Badge x={310} y={165} text="FAIL" color="#EF4444" bg="#FEF2F2" delay={0.6} />
      <Badge x={425} y={190} text="TIMEOUT" color="#D97706" bg="#FFFBEB" delay={0.65} />
      <Badge x={215} y={190} text="NO RETRY" color="#9CA3AF" bg="#F9FAFB" delay={0.7} />

      {/* ── Bottom text ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
        <text x={315} y={352} textAnchor="middle" fontSize="10" fontWeight="500"
          fill="#A8A29E" fontFamily="'Inter', system-ui, sans-serif"
          letterSpacing="0.08em">Point-to-point · Fragile · Opaque</text>
      </motion.g>
    </motion.g>
  )
}


/* ═══════════════════════════════════════════════════════
   SCENE: WITH VROIC
   ═══════════════════════════════════════════════════════ */

function WithVroicScene() {
  const hub = { cx: 315, cy: 190 }

  // Service positions — clean arc
  const crm   = { cx: 105, cy: 95,  w: 56, d: 28, h: 30 }
  const erp   = { cx: 530, cy: 95,  w: 58, d: 30, h: 32 }
  const email = { cx: 85,  cy: 290, w: 50, d: 26, h: 24 }
  const db    = { cx: 315, cy: 335 }  // cylinder
  const msg   = { cx: 545, cy: 290, w: 52, d: 28, h: 26 }

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.4 }}
    >
      {/* ── Flow paths (invisible refs for animateMotion) ── */}
      <defs>
        <path id="fl-crm"   d={`M${hub.cx},${hub.cy} Q${210},${125} ${crm.cx + 28},${crm.cy}`} />
        <path id="fl-erp"   d={`M${hub.cx},${hub.cy} Q${425},${125} ${erp.cx - 29},${erp.cy}`} />
        <path id="fl-email" d={`M${hub.cx},${hub.cy + 10} Q${195},${260} ${email.cx + 25},${email.cy}`} />
        <path id="fl-db"    d={`M${hub.cx},${hub.cy + 50} L${db.cx},${db.cy - 10}`} />
        <path id="fl-msg"   d={`M${hub.cx},${hub.cy + 10} Q${435},${260} ${msg.cx - 26},${msg.cy}`} />
      </defs>

      {/* ── Connection curves ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <path d={`M${hub.cx},${hub.cy} Q${210},${125} ${crm.cx + 28},${crm.cy}`}
          fill="none" stroke="#3B82F6" strokeWidth="1.8" opacity="0.5" />
        <path d={`M${hub.cx},${hub.cy} Q${425},${125} ${erp.cx - 29},${erp.cy}`}
          fill="none" stroke="#22C55E" strokeWidth="1.8" opacity="0.5" />
        <path d={`M${hub.cx},${hub.cy + 10} Q${195},${260} ${email.cx + 25},${email.cy}`}
          fill="none" stroke="#EF4444" strokeWidth="1.8" opacity="0.5" />
        <path d={`M${hub.cx},${hub.cy + 50} L${db.cx},${db.cy - 10}`}
          fill="none" stroke="#8B5CF6" strokeWidth="1.8" opacity="0.5" />
        <path d={`M${hub.cx},${hub.cy + 10} Q${435},${260} ${msg.cx - 26},${msg.cy}`}
          fill="none" stroke="#14B8A6" strokeWidth="1.8" opacity="0.5" />

        {/* Endpoint dots at hub side */}
        <EndDot cx={hub.cx} cy={hub.cy} color="#2563EB" delay={0.35} />
        <EndDot cx={hub.cx} cy={hub.cy + 10} color="#2563EB" delay={0.37} />
        <EndDot cx={hub.cx} cy={hub.cy + 50} color="#8B5CF6" delay={0.39} />
      </motion.g>

      {/* ── Flow dots ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
        <FlowDot pathId="fl-crm" color="#3B82F6" dur={3} delay={0} />
        <FlowDot pathId="fl-erp" color="#22C55E" dur={3.2} delay={0.6} />
        <FlowDot pathId="fl-email" color="#EF4444" dur={2.8} delay={1.2} />
        <FlowDot pathId="fl-db" color="#8B5CF6" dur={2.5} delay={0.3} />
        <FlowDot pathId="fl-msg" color="#14B8A6" dur={3.1} delay={0.9} />
      </motion.g>

      {/* ── Hub platform (base) ── */}
      <IsoBlock cx={hub.cx} cy={hub.cy + 12} w={115} d={58} h={6}
        {...C.platform} delay={0.05} />

      {/* ── Vroic hub block ── */}
      <IsoBlock cx={hub.cx} cy={hub.cy - 20} w={74} d={37} h={40}
        {...C.vroic} delay={0.1} showLed ledColor="#22C55E" />

      {/* "vroic" label centered on left face */}
      <motion.text
        x={hub.cx - 18} y={hub.cy + 5}
        textAnchor="middle" fontSize="12" fontWeight="800"
        fontFamily="'Inter', system-ui, sans-serif"
        fill="white" letterSpacing="-0.02em"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >vroic</motion.text>

      {/* ── AI block stacked ON TOP ── */}
      <IsoBlock cx={hub.cx} cy={hub.cy - 53} w={44} d={22} h={22}
        {...C.ai} delay={0.18} showLed ledColor="#22C55E" />

      {/* "AI" label centered on left face */}
      <motion.text
        x={hub.cx - 11} y={hub.cy - 40}
        textAnchor="middle" fontSize="10" fontWeight="700"
        fontFamily="'Inter', system-ui, sans-serif"
        fill="white"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 0.22 }}
      >AI</motion.text>

      {/* Green pulse on AI */}
      <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }}>
        <circle cx={hub.cx + 26} cy={hub.cy - 58} r="5" fill="#22C55E" opacity="0.15">
          <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx={hub.cx + 26} cy={hub.cy - 58} r="3" fill="#22C55E" stroke="white" strokeWidth="1" />
      </motion.g>

      {/* Pulsing orbit ring */}
      <motion.ellipse cx={hub.cx} cy={hub.cy + 12} rx="72" ry="36" fill="none"
        stroke="#2563EB" strokeWidth="0.8" strokeDasharray="4 6"
        animate={{ rx: [70, 76, 70], ry: [35, 38, 35], opacity: [0.18, 0.06, 0.18] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />

      {/* ── Service blocks ── */}
      <IsoBlock cx={crm.cx} cy={crm.cy} w={crm.w} d={crm.d} h={crm.h}
        {...C.crm} delay={0.12} label="CRM" showLed ledColor="#22C55E" />
      <IsoBlock cx={erp.cx} cy={erp.cy} w={erp.w} d={erp.d} h={erp.h}
        {...C.erp} delay={0.16} label="ERP" showLed ledColor="#22C55E" />
      <IsoBlock cx={email.cx} cy={email.cy} w={email.w} d={email.d} h={email.h}
        {...C.email} delay={0.2} label="Email" showLed ledColor="#22C55E" />
      <IsoCylinder cx={db.cx} cy={db.cy} rx={20} ry={10} h={26}
        bodyColor={C.db.body} topColor={C.db.top} delay={0.24} label="Database" />
      <IsoBlock cx={msg.cx} cy={msg.cy} w={msg.w} d={msg.d} h={msg.h}
        {...C.msg} delay={0.28} label="Messaging" showLed ledColor="#22C55E" />

      {/* ── Success status dots ── */}
      <StatusDot cx={crm.cx + 32} cy={crm.cy - 16} ok delay={0.4} />
      <StatusDot cx={erp.cx + 33} cy={erp.cy - 18} ok delay={0.42} />
      <StatusDot cx={email.cx + 29} cy={email.cy - 14} ok delay={0.44} />
      <StatusDot cx={msg.cx + 30} cy={msg.cy - 16} ok delay={0.48} />

      {/* ── Governance badges (symmetrical, flanking the hub) ── */}
      <Badge x={180} y={155} text="Governed" color="#7C3AED" bg="#F5F3FF" delay={0.6} />
      <Badge x={460} y={155} text="Deterministic" color="#16A34A" bg="#F0FDF4" delay={0.65} />
      <Badge x={140} y={350} text="Observable" color="#2563EB" bg="#EFF6FF" delay={0.7} />
      <Badge x={500} y={350} text="Audited" color="#0891B2" bg="#ECFEFF" delay={0.75} />

      {/* ── Bottom text (well below Database label) ── */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <text x={315} y={400} textAnchor="middle" fontSize="10" fontWeight="500"
          fill="#16A34A" fontFamily="'Inter', system-ui, sans-serif"
          letterSpacing="0.08em">Reliable · Governed · Observable</text>
      </motion.g>
    </motion.g>
  )
}


/* ═══════════════════════════════════════════════════════
   MAIN
   ═══════════════════════════════════════════════════════ */

export function ArchitectureAnimation() {
  const [withVroic, setWithVroic] = useState(false)
  const [autoPlay, setAutoPlay] = useState(true)

  const toggle = useCallback((value: boolean) => {
    setWithVroic(value)
    setAutoPlay(false)
  }, [])

  useEffect(() => {
    if (!autoPlay) return
    const t = setInterval(() => setWithVroic(p => !p), 5500)
    return () => clearInterval(t)
  }, [autoPlay])

  return (
    <div className="relative w-full max-w-[700px] mx-auto">
      <div className="relative">
        <svg
          viewBox="10 40 620 380"
          fill="none"
          className="w-full h-auto"
        >
          {/* Dot grid bg */}
          <defs>
            <pattern id="dot-g" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="0.6" fill="#D6D3D1" opacity="0.45" />
            </pattern>
          </defs>
          <rect x="10" y="40" width="620" height="370" fill="url(#dot-g)" />

          <AnimatePresence mode="wait">
            {withVroic ? <WithVroicScene key="w" /> : <WithoutVroicScene key="wo" />}
          </AnimatePresence>
        </svg>
      </div>

      {/* Toggle */}
      <div className="flex justify-center mt-4">
        <div className="inline-flex items-center rounded-full bg-white border border-[#E5E7EB] p-1 shadow-[0_1px_6px_rgba(0,0,0,0.05)]">
          <button onClick={() => toggle(false)}
            className={`relative px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${!withVroic ? 'text-white' : 'text-[#6B7280] hover:text-[#0B0B0B]'}`}>
            {!withVroic && <motion.div layoutId="arch-t" className="absolute inset-0 rounded-full bg-[#0B0B0B]"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">Without Vroic</span>
          </button>
          <button onClick={() => toggle(true)}
            className={`relative px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-300 cursor-pointer ${withVroic ? 'text-white' : 'text-[#6B7280] hover:text-[#0B0B0B]'}`}>
            {withVroic && <motion.div layoutId="arch-t" className="absolute inset-0 rounded-full bg-[#2563EB]"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">With Vroic</span>
          </button>
        </div>
      </div>
    </div>
  )
}
