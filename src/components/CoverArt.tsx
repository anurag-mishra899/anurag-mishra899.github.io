import { hash } from '../lib/utils'

/**
 * Generated cover for posts without a `coverImage`. Deterministic per post id,
 * theme-aware (uses CSS variables) and weightless — no image requests.
 */
export function CoverArt({ seed, label }: { seed: string; label?: string }) {
  const h = hash(seed)
  const variant = h % 4
  const rand = mulberry32(h)

  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="img"
      aria-label={label ? `Cover illustration for ${label}` : 'Cover illustration'}
    >
      <rect width="320" height="180" fill="var(--fog)" />
      {variant === 0 && <Blocks rand={rand} />}
      {variant === 1 && <Bars rand={rand} />}
      {variant === 2 && <Rings rand={rand} />}
      {variant === 3 && <Waves rand={rand} />}
    </svg>
  )
}

type Rand = () => number

/** Paged memory blocks — a grid with a few highlighted cells. */
function Blocks({ rand }: { rand: Rand }) {
  const cells = []
  const cols = 14
  const rows = 6
  const size = 14
  const gap = 6
  const ox = (320 - (cols * size + (cols - 1) * gap)) / 2
  const oy = (180 - (rows * size + (rows - 1) * gap)) / 2
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = rand()
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={ox + c * (size + gap)}
          y={oy + r * (size + gap)}
          width={size}
          height={size}
          rx={2.5}
          fill={v > 0.88 ? 'var(--accent)' : v > 0.5 ? 'var(--line-strong)' : 'none'}
          stroke="var(--line-strong)"
          strokeWidth={1}
        />,
      )
    }
  }
  return <g>{cells}</g>
}

/** Token stream — horizontal bars of varying length. */
function Bars({ rand }: { rand: Rand }) {
  const rows = 9
  const accentRow = Math.floor(rand() * rows)
  return (
    <g>
      {Array.from({ length: rows }, (_, i) => {
        const w = 60 + rand() * 180
        return (
          <rect
            key={i}
            x={40}
            y={28 + i * 14}
            width={w}
            height={5}
            rx={2.5}
            fill={i === accentRow ? 'var(--accent)' : 'var(--line-strong)'}
          />
        )
      })}
    </g>
  )
}

/** Retrieval — concentric rings with an offset focal point. */
function Rings({ rand }: { rand: Rand }) {
  const cx = 110 + rand() * 100
  const cy = 70 + rand() * 40
  return (
    <g fill="none">
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={cx} cy={cy} r={10 + i * 16} stroke="var(--line-strong)" strokeWidth={1} />
      ))}
      <circle cx={cx + 48} cy={cy - 30} r={5} fill="var(--accent)" />
      <circle cx={cx} cy={cy} r={2.5} fill="var(--ink)" />
    </g>
  )
}

/** Signal — stacked sine waves, one highlighted. */
function Waves({ rand }: { rand: Rand }) {
  const lines = 7
  const accent = Math.floor(rand() * lines)
  const freq = 0.025 + rand() * 0.02
  return (
    <g fill="none" strokeWidth={1.25}>
      {Array.from({ length: lines }, (_, i) => {
        const amp = 6 + i * 2.2
        const phase = i * 0.6
        let d = ''
        for (let x = 0; x <= 320; x += 8) {
          const y = 40 + i * 16 + Math.sin(x * freq + phase) * amp
          d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)} `
        }
        return <path key={i} d={d} stroke={i === accent ? 'var(--accent)' : 'var(--line-strong)'} />
      })}
    </g>
  )
}

function mulberry32(seed: number): Rand {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
