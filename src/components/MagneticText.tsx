import { useEffect, useMemo, useRef, useState } from 'react'

interface MagneticTextProps {
  children: string
  className?: string
  charClassName?: string
  radius?: number
  maxShift?: number
  maxRotate?: number
  maxScale?: number
}

interface LetterState {
  x: number
  y: number
  r: number
  s: number
}

export const MagneticText = ({
  children,
  className = '',
  charClassName = '',
  radius = 150,
  maxShift = 5,
  maxRotate = 6,
  maxScale = 0.04
}: MagneticTextProps) => {
  const [enabled, setEnabled] = useState(false)
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const charRefs = useRef<(HTMLSpanElement | null)[]>([])
  const statesRef = useRef<LetterState[]>([])
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const rafRef = useRef<number | null>(null)
  const isSettledRef = useRef(true)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointerQuery = window.matchMedia('(hover: none) and (pointer: coarse)')

    const updateEnabled = () => {
      setEnabled(!reducedMotionQuery.matches && !coarsePointerQuery.matches)
    }

    updateEnabled()

    reducedMotionQuery.addEventListener('change', updateEnabled)
    coarsePointerQuery.addEventListener('change', updateEnabled)

    return () => {
      reducedMotionQuery.removeEventListener('change', updateEnabled)
      coarsePointerQuery.removeEventListener('change', updateEnabled)
    }
  }, [])

  const tokens = useMemo(() => children.split(/(\s+)/), [children])

  const totalChars = useMemo(
    () =>
      tokens.reduce((count, token) => {
        if (/^\s+$/.test(token) || token.length === 0) return count
        return count + Array.from(token).length
      }, 0),
    [tokens]
  )

  useEffect(() => {
    statesRef.current = Array.from({ length: totalChars }, () => ({
      x: 0,
      y: 0,
      r: 0,
      s: 1
    }))
    charRefs.current = charRefs.current.slice(0, totalChars)
  }, [totalChars])

  useEffect(() => {
    if (!enabled) return

    const tick = () => {
      const pointer = pointerRef.current
      const states = statesRef.current
      let anyMoving = false

      for (let i = 0; i < charRefs.current.length; i++) {
        const el = charRefs.current[i]
        const st = states[i]
        if (!el || !st) continue

        let tx = 0
        let ty = 0
        let tr = 0
        let ts = 1

        if (pointer.active) {
          const rect = el.getBoundingClientRect()
          const restX = rect.left + rect.width / 2 - st.x
          const restY = rect.top + rect.height / 2 - st.y
          const dx = pointer.x - restX
          const dy = pointer.y - restY
          const dist = Math.hypot(dx, dy)

          if (dist < radius) {
            const falloff = Math.pow(1 - dist / radius, 1.5)
            const centerDamp = Math.min(1, dist / 20)
            const nx = dist > 0.001 ? dx / dist : 0
            const ny = dist > 0.001 ? dy / dist : 0

            tx = nx * maxShift * falloff * centerDamp
            ty = ny * maxShift * falloff * centerDamp
            tr = Math.max(-maxRotate, Math.min(maxRotate, (dx / radius) * maxRotate * 1.4 * falloff))
            ts = 1 + maxScale * falloff
          }
        }

        const lerp = pointer.active && (tx !== 0 || ty !== 0) ? 0.16 : 0.1
        st.x += (tx - st.x) * lerp
        st.y += (ty - st.y) * lerp
        st.r += (tr - st.r) * lerp
        st.s += (ts - st.s) * lerp

        const settled =
          tx === 0 &&
          ty === 0 &&
          Math.abs(st.x) < 0.02 &&
          Math.abs(st.y) < 0.02 &&
          Math.abs(st.r) < 0.02 &&
          Math.abs(st.s - 1) < 0.001

        if (settled) {
          st.x = 0
          st.y = 0
          st.r = 0
          st.s = 1
          if (el.style.transform !== '') {
            el.style.transform = ''
          }
        } else {
          anyMoving = true
          el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotate(${st.r.toFixed(2)}deg) scale(${st.s.toFixed(4)})`
        }
      }

      if (anyMoving) {
        isSettledRef.current = false
        rafRef.current = requestAnimationFrame(tick)
      } else {
        isSettledRef.current = true
        rafRef.current = null
      }
    }

    const startLoop = () => {
      if (rafRef.current === null) {
        isSettledRef.current = false
        rafRef.current = requestAnimationFrame(tick)
      }
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return

      const container = containerRef.current
      if (!container) return

      const rect = container.getBoundingClientRect()
      const nearContainer =
        e.clientX >= rect.left - radius &&
        e.clientX <= rect.right + radius &&
        e.clientY >= rect.top - radius &&
        e.clientY <= rect.bottom + radius

      if (nearContainer) {
        pointerRef.current.x = e.clientX
        pointerRef.current.y = e.clientY
        pointerRef.current.active = true
        startLoop()
      } else if (pointerRef.current.active || !isSettledRef.current) {
        pointerRef.current.active = false
        startLoop()
      }
    }

    const handlePointerLeave = () => {
      if (pointerRef.current.active || !isSettledRef.current) {
        pointerRef.current.active = false
        startLoop()
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
      window.removeEventListener('blur', handlePointerLeave)
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }
  }, [enabled, radius, maxShift, maxRotate, maxScale])

  if (!enabled) {
    const combinedClass = [className, charClassName].filter(Boolean).join(' ')
    return combinedClass ? <span className={combinedClass}>{children}</span> : <>{children}</>
  }

  let charIndex = 0

  return (
    <>
      <span className="sr-only">{children}</span>
      <span ref={containerRef} aria-hidden="true" className={className || undefined}>
        {tokens.map((token, tokenIdx) => {
          if (token.length === 0) return null
          if (/^\s+$/.test(token)) {
            return <span key={`space-${tokenIdx}`}>{token}</span>
          }

          const chars = Array.from(token)
          return (
            <span key={`word-${tokenIdx}`} className="inline-block whitespace-nowrap">
              {chars.map((char) => {
                const idx = charIndex++
                return (
                  <span
                    key={`char-${idx}`}
                    ref={(el) => {
                      charRefs.current[idx] = el
                    }}
                    className={`inline-block ${charClassName}`}
                  >
                    {char}
                  </span>
                )
              })}
            </span>
          )
        })}
      </span>
    </>
  )
}
