import { useState, useEffect, useRef } from 'react'
import { ResponsiveContainer } from 'recharts'

/**
 * Wraps Recharts ResponsiveContainer and only mounts it once its host element
 * has positive non-zero dimensions, preventing 0x0 resize warnings inside hidden
 * responsive sidebars or animating containers.
 */
export default function ChartContainer({ children, className = 'h-full w-full', height = '100%' }) {
  const hostRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = hostRef.current
    if (!el) return

    const update = () => {
      const rect = el.getBoundingClientRect()
      setReady(rect.width > 0 && rect.height > 0)
    }

    update()

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(update)
      observer.observe(el)
      return () => observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={hostRef}
      className={className}
      style={{
        minWidth: 0,
        minHeight: typeof height === 'number' ? height : 1,
      }}
    >
      {ready && (
        <ResponsiveContainer width="100%" height={height} minWidth={0}>
          {children}
        </ResponsiveContainer>
      )}
    </div>
  )
}
