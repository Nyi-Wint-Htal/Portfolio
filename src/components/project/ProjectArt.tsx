import type { ReactNode } from 'react'
import type { ArtMotif } from '../../content/types'

/**
 * Abstract, generative artwork for projects without screenshots.
 * Each motif hints at the project's domain without pretending to be its UI.
 * The wrapper adds a visible "Illustration" label so it is never read as a screenshot.
 */

const FG = 'var(--fg)'
const RED = 'var(--accent)'
const dim = (o: number) => ({ stroke: FG, strokeOpacity: o })

function Lattice() {
  // Question bank: a grid of cells, some answered, one timer arc.
  const cells: ReactNode[] = []
  const filled = new Set([3, 9, 14, 22, 27, 31, 40, 45])
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 9; c++) {
      const i = r * 9 + c
      cells.push(
        <rect
          key={i}
          x={34 + c * 26}
          y={52 + r * 26}
          width={18}
          height={18}
          fill={i === 22 ? RED : filled.has(i) ? FG : 'none'}
          fillOpacity={i === 22 ? 1 : 0.85}
          {...dim(0.28)}
        />,
      )
    }
  return (
    <>
      {cells}
      <circle cx={330} cy={120} r={52} fill="none" {...dim(0.15)} strokeWidth={10} />
      <circle cx={330} cy={120} r={52} fill="none" stroke={RED} strokeWidth={10} strokeDasharray="230 400" transform="rotate(-90 330 120)" className="art-spin" />
      <path d="M330 120V86M330 120l18 10" stroke={FG} strokeWidth={2} />
      <path d="M34 228h330" {...dim(0.25)} />
      <path d="M34 228h140" stroke={RED} strokeWidth={2} />
    </>
  )
}

function Ledger() {
  // Relational rows: a table with one row in focus and join lines.
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <path d={`M30 ${48 + i * 25}h340`} {...dim(i === 0 ? 0.6 : 0.16)} />
          <rect x={30} y={53 + i * 25} width={22} height={12} fill={i === 3 ? RED : FG} fillOpacity={i === 3 ? 1 : 0.18} />
          <rect x={66} y={56 + i * 25} width={60 + ((i * 37) % 70)} height={6} fill={FG} fillOpacity={i === 3 ? 0.9 : 0.25} />
          <rect x={250} y={56 + i * 25} width={30 + ((i * 23) % 40)} height={6} fill={FG} fillOpacity={0.2} />
        </g>
      ))}
      <rect x={24} y={122} width={352} height={24} fill="none" stroke={RED} />
      <path d="M376 134c18 0 18 60 0 60h-6" fill="none" stroke={RED} strokeDasharray="3 3" />
      <path d="M368 190l6 4-6 4" fill="none" stroke={RED} />
    </>
  )
}

function Orbit() {
  // Spending distribution: donut segments.
  const C = 2 * Math.PI * 70
  const parts = [0.34, 0.22, 0.18, 0.15, 0.11]
  let acc = 0
  return (
    <>
      <circle cx={200} cy={140} r={100} fill="none" {...dim(0.1)} />
      <circle cx={200} cy={140} r={118} fill="none" {...dim(0.06)} strokeDasharray="2 6" />
      {parts.map((p, i) => {
        const el = (
          <circle
            key={i}
            cx={200}
            cy={140}
            r={70}
            fill="none"
            stroke={i === 0 ? RED : FG}
            strokeOpacity={i === 0 ? 1 : 0.18 + i * 0.12}
            strokeWidth={26}
            strokeDasharray={`${p * C - 4} ${C}`}
            strokeDashoffset={-acc * C}
            transform="rotate(-90 200 140)"
          />
        )
        acc += p
        return el
      })}
      <text x={200} y={146} textAnchor="middle" fill={FG} fontFamily="var(--font-mono)" fontSize={14} letterSpacing={1}>
        Σ
      </text>
    </>
  )
}

function Columns() {
  // Editorial grid: headline block + text columns.
  return (
    <>
      <rect x={30} y={40} width={210} height={90} fill={FG} fillOpacity={0.08} {...dim(0.2)} />
      <rect x={30} y={40} width={6} height={90} fill={RED} />
      {[0, 1, 2].map((c) =>
        Array.from({ length: 6 }, (_, r) => (
          <rect key={`${c}-${r}`} x={30 + c * 72} y={148 + r * 14} width={c === 2 && r === 5 ? 30 : 62} height={5} fill={FG} fillOpacity={0.22} />
        )),
      )}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={260} y={40 + r * 66} width={110} height={52} fill="none" {...dim(0.25)} />
          <rect x={270} y={78 + r * 66} width={38} height={6} fill={r === 1 ? RED : FG} fillOpacity={r === 1 ? 1 : 0.3} />
        </g>
      ))}
    </>
  )
}

function Signal() {
  // Weather: isobar contours around a point.
  return (
    <>
      {[30, 55, 82, 112, 146, 184].map((r, i) => (
        <ellipse key={r} cx={150} cy={150} rx={r * 1.25} ry={r} fill="none" {...dim(0.32 - i * 0.04)} transform={`rotate(${i * 6} 150 150)`} />
      ))}
      <circle cx={150} cy={150} r={7} fill={RED} />
      <circle cx={150} cy={150} r={18} fill="none" stroke={RED} className="art-pulse" />
      <path d="M300 60l40 0M300 76l60 0M300 92l28 0" {...dim(0.35)} strokeWidth={4} />
    </>
  )
}

function Checklist() {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={60} y={50 + i * 40} width={20} height={20} fill={i < 2 ? FG : 'none'} fillOpacity={0.85} {...dim(0.4)} />
          {i < 2 && <path d={`M64 ${60 + i * 40}l5 5 8-10`} stroke="var(--bg)" strokeWidth={2.5} fill="none" />}
          <rect x={96} y={57 + i * 40} width={110 + ((i * 53) % 120)} height={6} fill={FG} fillOpacity={i < 2 ? 0.2 : 0.45} />
          {i === 2 && <rect x={310} y={52 + i * 40} width={36} height={16} fill={RED} />}
        </g>
      ))}
      <path d="M60 262h280" {...dim(0.2)} strokeWidth={4} />
      <path d="M60 262h112" stroke={RED} strokeWidth={4} />
    </>
  )
}

function Keys() {
  return (
    <>
      <rect x={110} y={30} width={180} height={40} fill="none" {...dim(0.3)} />
      <rect x={262} y={42} width={2} height={16} fill={RED} className="art-blink" />
      {Array.from({ length: 16 }, (_, i) => {
        const c = i % 4
        const r = Math.floor(i / 4)
        const isEq = i === 15
        return <rect key={i} x={110 + c * 46} y={84 + r * 46} width={38} height={38} fill={isEq ? RED : FG} fillOpacity={isEq ? 1 : c === 3 ? 0.3 : 0.1} {...dim(0.2)} />
      })}
    </>
  )
}

function Stack() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M200 ${70 + i * 40}l120 40-120 40-120-40z`} fill={i === 0 ? RED : 'none'} fillOpacity={i === 0 ? 0.9 : 0} {...dim(0.35)} />
      ))}
    </>
  )
}

const motifs: Record<ArtMotif, () => ReactNode> = {
  lattice: Lattice,
  ledger: Ledger,
  orbit: Orbit,
  columns: Columns,
  signal: Signal,
  checklist: Checklist,
  keys: Keys,
  stack: Stack,
}

export function ProjectArt({ motif, label = true, className = '' }: { motif: ArtMotif; label?: boolean; className?: string }) {
  const Motif = motifs[motif]
  return (
    <div className={`relative h-full w-full overflow-hidden bg-bg-2 ${className}`}>
      <div className="bg-grid absolute inset-0 opacity-70" aria-hidden />
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[120%] w-[90%] rounded-full opacity-80 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      />
      <svg viewBox="0 0 400 290" preserveAspectRatio="xMidYMid meet" className="relative h-full w-full" role="img" aria-label="Abstract illustration (not a screenshot)">
        <Motif />
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 font-mono text-[0.62rem] uppercase tracking-wider text-fg-3">
          Illustration
        </span>
      )}
    </div>
  )
}
