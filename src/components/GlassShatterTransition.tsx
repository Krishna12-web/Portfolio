import { useEffect, useRef, useState } from 'react'

export interface ShatterTrigger {
  id: number
  originX: number
  originY: number
}

interface GlassShatterTransitionProps {
  trigger: ShatterTrigger | null
  onComplete: () => void
}

interface Point {
  x: number
  y: number
}

interface Shard {
  pts: [Point, Point, Point]
  cx: number
  cy: number
  vx: number
  vy: number
  rot: number
  vRot: number
  tiltX: number
  tiltY: number
  delay: number
  tint: 'violet' | 'cyan' | 'neutral'
}

const SHATTER_DURATION_MS = 620
const FADE_FALLBACK_MS = 220

function isLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  const cores = navigator.hardwareConcurrency
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return Boolean(
    (typeof cores === 'number' && cores <= 2) ||
      (typeof memory === 'number' && memory <= 2) ||
      connection?.saveData
  )
}

function createGlassShards(width: number, height: number, originX: number, originY: number): Shard[] {
  const isCompact = width < 768
  const cols = isCompact ? 4 : 6
  const rows = isCompact ? 4 : 4
  const cellW = width / cols
  const cellH = height / rows

  // Build jittered grid with pinned perimeter vertices for a seamless initial sheet
  const grid: Point[][] = []
  let closestRow = -1
  let closestCol = -1
  let closestDist = Infinity

  for (let r = 0; r <= rows; r++) {
    const rowPts: Point[] = []
    for (let c = 0; c <= cols; c++) {
      const isEdgeX = c === 0 || c === cols
      const isEdgeY = r === 0 || r === rows
      const jitterX = isEdgeX ? 0 : (Math.random() - 0.5) * cellW * 0.62
      const jitterY = isEdgeY ? 0 : (Math.random() - 0.5) * cellH * 0.62
      const x = c * cellW + jitterX
      const y = r * cellH + jitterY
      rowPts.push({ x, y })

      if (!isEdgeX && !isEdgeY) {
        const d = Math.hypot(x - originX, y - originY)
        if (d < closestDist) {
          closestDist = d
          closestRow = r
          closestCol = c
        }
      }
    }
    grid.push(rowPts)
  }

  // Snap the nearest interior vertex toward the click/impact point for radial cracks
  if (closestRow > 0 && closestCol > 0) {
    grid[closestRow][closestCol] = {
      x: Math.max(cellW * 0.25, Math.min(width - cellW * 0.25, originX)),
      y: Math.max(cellH * 0.25, Math.min(height - cellH * 0.25, originY))
    }
  }

  const maxDist = Math.hypot(width, height)
  const shards: Shard[] = []
  const tints: Array<Shard['tint']> = ['violet', 'cyan', 'neutral', 'neutral']

  const pushTriangle = (p0: Point, p1: Point, p2: Point) => {
    const cx = (p0.x + p1.x + p2.x) / 3
    const cy = (p0.y + p1.y + p2.y) / 3
    const dx = cx - originX
    const dy = cy - originY
    const dist = Math.hypot(dx, dy) || 1
    const nx = dx / dist
    const ny = dy / dist
    const normalizedDist = Math.min(1, dist / maxDist)

    // Shards closer to impact break slightly faster and travel farther
    const burst = 140 + (1 - normalizedDist) * 240 + Math.random() * 110
    const tint = tints[Math.floor(Math.random() * tints.length)]

    shards.push({
      pts: [
        { x: p0.x - cx, y: p0.y - cy },
        { x: p1.x - cx, y: p1.y - cy },
        { x: p2.x - cx, y: p2.y - cy }
      ],
      cx,
      cy,
      vx: nx * burst + (Math.random() - 0.5) * 65,
      vy: ny * burst + (Math.random() - 0.3) * 70,
      rot: 0,
      vRot: (Math.random() - 0.5) * 0.9,
      tiltX: (Math.random() - 0.5) * 0.95,
      tiltY: (Math.random() - 0.5) * 0.95,
      delay: normalizedDist * 0.14,
      tint
    })
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tl = grid[r][c]
      const tr = grid[r][c + 1]
      const bl = grid[r + 1][c]
      const br = grid[r + 1][c + 1]

      // Alternate diagonal split for organic shards
      if ((r + c) % 2 === 0) {
        pushTriangle(tl, tr, br)
        pushTriangle(tl, br, bl)
      } else {
        pushTriangle(tl, tr, bl)
        pushTriangle(tr, br, bl)
      }
    }
  }

  return shards
}

export const GlassShatterTransition = ({ trigger, onComplete }: GlassShatterTransitionProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [fallbackFade, setFallbackFade] = useState(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (!trigger) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      onCompleteRef.current()
      return
    }

    if (isLowEndDevice()) {
      setFallbackFade(true)
      const timer = window.setTimeout(() => {
        setFallbackFade(false)
        onCompleteRef.current()
      }, FADE_FALLBACK_MS)
      return () => window.clearTimeout(timer)
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      onCompleteRef.current()
      return
    }

    const width = window.innerWidth
    const height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const shards = createGlassShards(width, height, trigger.originX, trigger.originY)
    const startTime = performance.now()
    let rafId = 0

    const drawFrame = (now: number) => {
      const elapsed = now - startTime
      const rawProgress = Math.min(1, elapsed / SHATTER_DURATION_MS)

      ctx.clearRect(0, 0, width, height)

      // Brief impact flash along fracture origin at the start
      if (rawProgress < 0.24) {
        const flashAlpha = (1 - rawProgress / 0.24) * 0.28
        const flashRadius = 60 + rawProgress * 520
        const flashGrad = ctx.createRadialGradient(
          trigger.originX,
          trigger.originY,
          0,
          trigger.originX,
          trigger.originY,
          flashRadius
        )
        flashGrad.addColorStop(0, `rgba(196, 181, 253, ${flashAlpha})`)
        flashGrad.addColorStop(0.45, `rgba(56, 189, 248, ${flashAlpha * 0.55})`)
        flashGrad.addColorStop(1, 'rgba(3, 7, 18, 0)')
        ctx.fillStyle = flashGrad
        ctx.fillRect(0, 0, width, height)
      }

      for (let i = 0; i < shards.length; i++) {
        const s = shards[i]
        const localT = Math.max(0, Math.min(1, (rawProgress - s.delay) / (1 - s.delay)))

        // Smooth cubic ease-out for displacement, fade out in the latter half
        const easeOut = 1 - Math.pow(1 - localT, 3)
        const alpha = localT < 0.35 ? 1 : Math.max(0, 1 - (localT - 0.35) / 0.65)
        if (alpha <= 0.01) continue

        const tx = s.cx + s.vx * easeOut
        const ty = s.cy + s.vy * easeOut + 115 * localT * localT
        const scaleX = Math.max(0.25, Math.cos(s.tiltX * easeOut * 1.15))
        const scaleY = Math.max(0.25, Math.cos(s.tiltY * easeOut * 1.15))
        const rot = s.vRot * easeOut

        ctx.save()
        ctx.translate(tx, ty)
        ctx.rotate(rot)
        ctx.scale(scaleX, scaleY)

        ctx.beginPath()
        ctx.moveTo(s.pts[0].x, s.pts[0].y)
        ctx.lineTo(s.pts[1].x, s.pts[1].y)
        ctx.lineTo(s.pts[2].x, s.pts[2].y)
        ctx.closePath()

        // Dark obsidian glass body matching site background (#030712)
        ctx.fillStyle = `rgba(3, 7, 18, ${(0.9 * alpha).toFixed(3)})`
        ctx.fill()

        // Subtle faceted specular sheen
        if (s.tint === 'violet') {
          ctx.fillStyle = `rgba(139, 92, 246, ${(0.14 * alpha).toFixed(3)})`
          ctx.fill()
        } else if (s.tint === 'cyan') {
          ctx.fillStyle = `rgba(56, 189, 248, ${(0.1 * alpha).toFixed(3)})`
          ctx.fill()
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.04 * alpha).toFixed(3)})`
          ctx.fill()
        }

        // Crisp glass bevel edge
        const crackBoost = rawProgress < 0.25 ? (1 - rawProgress / 0.25) * 0.35 : 0
        ctx.lineWidth = 1
        ctx.strokeStyle =
          s.tint === 'cyan'
            ? `rgba(103, 232, 249, ${((0.28 + crackBoost) * alpha).toFixed(3)})`
            : `rgba(196, 181, 253, ${((0.24 + crackBoost) * alpha).toFixed(3)})`
        ctx.stroke()

        ctx.restore()
      }

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(drawFrame)
      } else {
        ctx.clearRect(0, 0, width, height)
        onCompleteRef.current()
      }
    }

    rafId = requestAnimationFrame(drawFrame)

    return () => {
      cancelAnimationFrame(rafId)
    }
  }, [trigger])

  if (!trigger) return null

  if (fallbackFade) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[100] bg-[#030712]/80 transition-opacity duration-200 animate-pulse"
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
    />
  )
}
