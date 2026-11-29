import { useId } from 'react'

export default function Logo({ className = '', light = false }) {
  const uid = useId()
  const bgId = `${uid}-bg`
  const glowLeftId = `${uid}-glow-l`
  const glowRightId = `${uid}-glow-r`
  const purpleId = `${uid}-purple`
  const orangeId = `${uid}-orange`

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="SY Digital logo"
        className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 drop-shadow-[0_2px_6px_rgba(17,24,39,0.16)]"
      >
        <defs>
          <linearGradient id={bgId} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#11162B" />
            <stop offset="100%" stopColor="#070912" />
          </linearGradient>
          <radialGradient id={glowLeftId} cx="0.28" cy="0.5" r="0.55">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={glowRightId} cx="0.72" cy="0.5" r="0.55">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={purpleId} x1="14" y1="10" x2="34" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
          <linearGradient id={orangeId} x1="32" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="45%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="15"
          fill={`url(#${bgId})`}
          stroke="#FFFFFF"
          strokeOpacity={light ? 0.24 : 0.14}
          strokeWidth="1.5"
        />
        <rect x="1" y="1" width="62" height="62" rx="15" fill={`url(#${glowLeftId})`} />
        <rect x="1" y="1" width="62" height="62" rx="15" fill={`url(#${glowRightId})`} />

        <g strokeLinejoin="round" strokeWidth="0.6">
          <path
            d="M32 10 L14.5 20.2 L14.5 29.8 L29.8 38.7 L35 35.1 L20.7 26.8 L20.7 22.8 L32 16.2 Z"
            fill={`url(#${purpleId})`}
            stroke={`url(#${purpleId})`}
          />
          <path
            d="M32 54 L14.5 43.8 L14.5 32.9 L20.7 36.5 L20.7 41.2 L32 47.8 Z"
            fill={`url(#${purpleId})`}
            stroke={`url(#${purpleId})`}
          />
          <path
            d="M32 10 L49.5 20.2 L49.5 31.1 L43.3 27.5 L43.3 22.8 L32 16.2 Z"
            fill={`url(#${orangeId})`}
            stroke={`url(#${orangeId})`}
          />
          <path
            d="M32 54 L49.5 43.8 L49.5 34.2 L34.2 25.3 L29 28.9 L43.3 37.2 L43.3 41.2 L32 47.8 Z"
            fill={`url(#${orangeId})`}
            stroke={`url(#${orangeId})`}
          />
        </g>
      </svg>

      <span className="whitespace-nowrap text-base sm:text-lg font-extrabold tracking-tight">
        <span className={light ? 'text-white' : 'text-[#111827]'}>SY</span>{' '}
        <span className={light ? 'text-[#86EFAC]' : 'text-[#15423B]'}>Digital</span>
      </span>
    </div>
  )
}
