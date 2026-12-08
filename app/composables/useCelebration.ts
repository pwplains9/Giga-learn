export type Cheer = 'correct' | 'win' | 'toast'

export interface Spark {
  id: string
  x: number
  y: number
  dx: number
  dy: number
  color: string
  delay: number
  dur: number
  size: number
  rot: number
  shape: 'dot' | 'star' | 'dash'
}

export interface Ring {
  id: string
  x: number
  y: number
  delay: number
}

export interface Burst {
  id: number
  sparks: Spark[]
  rings: Ring[]
}

const COLORS = ['#1B6B3A', '#F4F1EC', '#241F1C']

let sequence = 0

function allowMotion() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function explode(burstId: number, x: number, y: number, count: number, delay: number): { sparks: Spark[], ring: Ring } {
  const sparks = Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.35
    const distance = 78 + Math.random() * 120
    const shape: Spark['shape'] = index % 3 === 0 ? 'star' : index % 3 === 1 ? 'dash' : 'dot'
    return {
      id: `${burstId}-${x}-${index}`,
      x,
      y,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance + 28,
      color: COLORS[index % COLORS.length]!,
      delay: delay + Math.random() * 0.06,
      dur: 0.75 + Math.random() * 0.4,
      size: shape === 'star' ? 12 + Math.random() * 8 : 7 + Math.random() * 7,
      rot: Math.round(Math.random() * 200 - 100),
      shape,
    }
  })
  return {
    sparks,
    ring: { id: `ring-${burstId}-${x}`, x, y, delay },
  }
}

export function useCelebration() {
  const bursts = useState<Burst[]>('celebration', () => [])

  function celebrate(kind: Cheer) {
    if (!import.meta.client) return
    try {
    if (!allowMotion()) return
    const id = ++sequence
    const pieces = kind === 'win'
      ? [
          explode(id, 22, 34, 16, 0),
          explode(id + 0.1, 50, 24, 18, 0.16),
          explode(id + 0.2, 78, 36, 16, 0.32),
        ]
      : [explode(id, 50, kind === 'toast' ? 16 : 28, kind === 'toast' ? 12 : 24, 0)]

    const burst: Burst = {
      id,
      sparks: pieces.flatMap(piece => piece.sparks),
      rings: pieces.map(piece => piece.ring),
    }
    bursts.value = [...bursts.value.slice(-3), burst]
    window.setTimeout(() => {
      bursts.value = bursts.value.filter(item => item.id !== id)
    }, kind === 'win' ? 1700 : 1200)
    }
    catch {
      // The salute must not stop the next screen.
    }
  }

  return { bursts, celebrate }
}
