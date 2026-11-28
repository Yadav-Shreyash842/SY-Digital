import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const laptopCodeLines = [
  { y: 219, segments: [{ x: 229, w: 16, fill: '#FB923C' }, { x: 248, w: 28, fill: '#5EEAD4' }] },
  { y: 226, segments: [{ x: 233, w: 14, fill: '#E2E8F0' }, { x: 250, w: 34, fill: '#4ADE80' }] },
  { y: 233, segments: [{ x: 233, w: 24, fill: '#94A3B8' }, { x: 260, w: 20, fill: '#FBBF24' }] },
  { y: 240, segments: [{ x: 237, w: 18, fill: '#5EEAD4' }, { x: 258, w: 26, fill: '#E2E8F0' }] },
  { y: 247, segments: [{ x: 233, w: 16, fill: '#FB923C' }, { x: 252, w: 28, fill: '#94A3B8' }] },
  { y: 254, segments: [{ x: 229, w: 22, fill: '#4ADE80' }, { x: 254, w: 16, fill: '#5EEAD4' }] },
]

const wireframeBars = [
  { x: 214, y: 332, w: 54, h: 6, fill: '#15423B', delay: 0.2 },
  { x: 274, y: 332, w: 36, h: 6, fill: '#CBD5E1', delay: 0.35 },
  { x: 214, y: 344, w: 72, h: 6, fill: '#94A3B8', delay: 0.5 },
  { x: 332, y: 332, w: 46, h: 6, fill: '#2C7A6B', delay: 0.3 },
  { x: 384, y: 332, w: 68, h: 6, fill: '#CBD5E1', delay: 0.45 },
]

const browserScenes = [
  {
    searchQuery: 'sy digital web agency',
    resolvedUrl: 'https://sy-digital.vercel.app/',
    badgeText: 'LIVE SITE',
    projectTitle: 'Agency Web Studio',
    card1: 'SaaS Store',
    card2: 'Booking UI',
    accent: '#15423B',
  },
  {
    searchQuery: 'https://sy-digital.vercel.app/',
    resolvedUrl: 'https://sy-digital.vercel.app/projects',
    badgeText: 'PROJECTS',
    projectTitle: 'Client Web Builds',
    card1: 'FinTech App',
    card2: 'Brand Site',
    accent: '#2C7A6B',
  },
  {
    searchQuery: 'sy-digital portfolio',
    resolvedUrl: 'https://sy-digital.vercel.app/services',
    badgeText: 'WEB APPS',
    projectTitle: 'Custom Full-Stack',
    card1: 'E-Commerce',
    card2: 'Cloud Portal',
    accent: '#EA580C',
  },
]

function GearShape({ cx, cy, outerR, innerR, teeth, fill, stroke }) {
  const step = (Math.PI * 2) / teeth
  const points = []

  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step
    const a1 = a0 + step * 0.22
    const a2 = a0 + step * 0.34
    const a3 = a0 + step * 0.66
    const a4 = a0 + step * 0.78

    points.push(`${cx + innerR * Math.cos(a0)},${cy + innerR * Math.sin(a0)}`)
    points.push(`${cx + outerR * Math.cos(a1)},${cy + outerR * Math.sin(a1)}`)
    points.push(`${cx + outerR * Math.cos(a2)},${cy + outerR * Math.sin(a2)}`)
    points.push(`${cx + outerR * Math.cos(a3)},${cy + outerR * Math.sin(a3)}`)
    points.push(`${cx + outerR * Math.cos(a4)},${cy + outerR * Math.sin(a4)}`)
  }

  return (
    <g>
      <polygon
        points={points.join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={innerR * 0.52} fill="#FFFFFF" stroke={stroke} strokeWidth="2" />
    </g>
  )
}

export default function HeroWebIllustration() {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [phase, setPhase] = useState('searching') // 'searching' | 'loading' | 'loaded'
  const [typedLength, setTypedLength] = useState(4)

  const activeScene = browserScenes[sceneIdx]

  useEffect(() => {
    let timerId

    if (phase === 'searching') {
      if (typedLength < activeScene.searchQuery.length) {
        timerId = setTimeout(() => {
          setTypedLength((prev) => prev + 1)
        }, 75)
      } else {
        timerId = setTimeout(() => {
          setPhase('loading')
        }, 450)
      }
    } else if (phase === 'loading') {
      timerId = setTimeout(() => {
        setPhase('loaded')
      }, 650)
    } else {
      timerId = setTimeout(() => {
        setSceneIdx((prev) => (prev + 1) % browserScenes.length)
        setTypedLength(1)
        setPhase('searching')
      }, 2600)
    }

    return () => clearTimeout(timerId)
  }, [phase, typedLength, activeScene.searchQuery.length])

  const displayAddress =
    phase === 'searching'
      ? activeScene.searchQuery.slice(0, typedLength)
      : activeScene.resolvedUrl

  return (
    <div className="relative mx-auto w-full max-w-[460px] pt-5 pb-4 sm:max-w-[560px] sm:pt-4 sm:pb-3 lg:max-w-[620px] select-none">
      {/* Subtle floating Web-Dev status pills */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-0 sm:top-1 sm:left-1 z-10 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#E4E8E6] bg-white/95 px-2.5 py-1 sm:px-3.5 sm:py-1.5 shadow-[0_10px_24px_rgba(21,66,59,0.10)] backdrop-blur-sm"
      >
        <span className="flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-[#E3F5EC] text-[9px] sm:text-[10px] font-bold text-[#15423B]">
          {'</>'}
        </span>
        <span className="text-[11px] sm:text-xs font-semibold text-[#111827]">Live Web Build</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 right-1 sm:bottom-1 sm:right-2 z-10 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#E4E8E6] bg-white/95 px-2.5 py-1 sm:px-3.5 sm:py-1.5 shadow-[0_10px_24px_rgba(21,66,59,0.10)] backdrop-blur-sm"
      >
        <span className="h-2 w-2 rounded-full bg-[#16A34A] animate-pulse" />
        <span className="text-[11px] sm:text-xs font-semibold text-[#15423B]">Responsive UI • 60fps</span>
      </motion.div>

      <svg
        viewBox="68 34 498 402"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_18px_42px_rgba(21,66,59,0.08)]"
        role="img"
        aria-label="Animated illustration of searching sy-digital.vercel.app and coding modern websites"
      >
        <defs>
          <linearGradient id="syBlobGrad" x1="140" y1="60" x2="520" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E3F5EC" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F1F5F3" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="syBrowserShadow" x1="200" y1="150" x2="500" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FAFDFB" />
          </linearGradient>
          <linearGradient id="syHeroCardGrad" x1="326" y1="196" x2="468" y2="262" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E3F5EC" />
            <stop offset="100%" stopColor="#D1EFE0" />
          </linearGradient>
          <clipPath id="syBrowserClip">
            <rect x="200" y="156" width="292" height="214" rx="14" />
          </clipPath>
        </defs>

        {/* Soft organic backdrop blob */}
        <motion.path
          d="M156 244C146 146 226 76 328 78C438 80 512 142 508 240C504 334 432 414 324 414C220 414 164 328 156 244Z"
          fill="url(#syBlobGrad)"
          animate={{ scale: [1, 1.025, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '330px 246px' }}
        />

        {/* Rotating gears (top center) */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '296px 90px' }}
        >
          <GearShape
            cx={296}
            cy={90}
            outerR={34}
            innerR={25}
            teeth={10}
            fill="#2C7A6B"
            stroke="#15423B"
          />
        </motion.g>

        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '368px 66px' }}
        >
          <GearShape
            cx={368}
            cy={66}
            outerR={22}
            innerR={15}
            teeth={8}
            fill="#15423B"
            stroke="#0F312C"
          />
        </motion.g>

        {/* Floating decorative shapes */}
        <motion.polygon
          points="538,142 552,136 546,152"
          fill="#EA580C"
          animate={{ y: [0, -6, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '545px 144px' }}
        />
        <motion.circle
          cx="434"
          cy="66"
          r="5"
          fill="#15423B"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M214 96 A11 11 0 1 1 203 107"
          stroke="#15423B"
          strokeWidth="5"
          strokeLinecap="round"
          animate={{ rotate: [0, 25, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '214px 107px' }}
        />
        <motion.polygon
          points="86,304 100,298 96,314"
          fill="#2C7A6B"
          animate={{ y: [0, 6, 0], rotate: [0, 14, 0] }}
          transition={{ duration: 4.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '94px 306px' }}
        />
        <motion.circle
          cx="332"
          cy="394"
          r="4.5"
          fill="#15423B"
          animate={{ scale: [1, 1.35, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '332px 394px' }}
        />

        {/* Animated Pie / UI Analytics ring positioned on top-left */}
        <g>
          <path
            d="M142 184 L142 134 A50 50 0 1 1 96 204 Z"
            fill="#15423B"
          />
          <motion.g
            animate={{ x: [0, -6, 0], y: [0, -6, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M134 176 L134 128 A48 48 0 0 0 94 150 Z"
              fill="#2C7A6B"
            />
            <path
              d="M132 180 L90 156 A48 48 0 0 0 88 200 Z"
              fill="#EA580C"
            />
          </motion.g>
        </g>

        {/* Ground baseline */}
        <line x1="94" y1="424" x2="552" y2="424" stroke="#15423B" strokeWidth="2.5" strokeLinecap="round" />

        {/* Developer character positioned cleanly on the RIGHT side facing/pointing left */}
        <g transform="translate(646, 0) scale(-1, 1)">
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Legs */}
            <path d="M120 390 L168 390 L166 424 L118 424 Z" fill="#0F172A" />
            <path d="M174 390 L240 390 L242 424 L172 424 Z" fill="#1E293B" />

            {/* Shirt / Torso */}
            <path
              d="M114 196 C116 178 134 170 158 170 L214 170 C236 170 246 184 248 206 L256 392 C210 398 156 398 106 390 Z"
              fill="#15423B"
            />
            {/* Clean sleeve fold shading along outer shoulder */}
            <path
              d="M116 206 C100 242 100 284 126 300 C142 308 164 300 184 286"
              stroke="#0F312C"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            {/* Collar neckline */}
            <path d="M164 170 L180 206 L194 170 Z" fill="#F4A58E" />
            {/* Crisp shirt seam highlight */}
            <path d="M160 228 L160 264" stroke="#E3F5EC" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.55" />

            {/* Pointing arm toward the Website UI window */}
            <motion.g
              animate={{ rotate: [0, 1.8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '132px 266px' }}
            >
              <path
                d="M126 244 C106 270 112 296 138 300 C166 304 204 274 236 248 L224 234 C194 252 162 268 142 260 Z"
                fill="#F4A58E"
              />
              <path
                d="M224 236 L258 228 C263 227 265 233 259 236 L236 248 Z"
                fill="#F4A58E"
              />
            </motion.g>

            {/* Character Head */}
            <circle cx="159" cy="144" r="5" fill="#F4A58E" />
            <circle cx="199" cy="144" r="5" fill="#F4A58E" />
            <path
              d="M160 132 C160 114 198 114 198 132 L198 156 C198 172 160 172 160 156 Z"
              fill="#F4A58E"
            />
            {/* Hair & clean beard */}
            <path
              d="M158 142 C156 122 168 110 180 106 L184 113 C196 113 204 124 200 142 C197 132 190 126 180 126 C168 126 161 132 158 142 Z"
              fill="#111827"
            />
            <path
              d="M164 157 C168 168 190 168 194 157 C190 173 168 173 164 157 Z"
              fill="#111827"
            />
            {/* Eyes & smile */}
            <circle cx="171" cy="140" r="2.2" fill="#111827" />
            <circle cx="187" cy="140" r="2.2" fill="#111827" />
            <path d="M173 150 Q179 156 185 150" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </motion.g>
        </g>

        {/* Main Browser / Live Website Builder Card (positioned left/center for right-side character) */}
        <g transform="translate(-58, 0)">
          {/* Drop shadow layer */}
          <rect x="204" y="162" width="292" height="214" rx="14" fill="#15423B" fillOpacity="0.08" />
          {/* Browser Frame */}
          <rect
            x="200"
            y="156"
            width="292"
            height="214"
            rx="14"
            fill="url(#syBrowserShadow)"
            stroke="#D6E0DC"
            strokeWidth="2"
          />

          {/* Hand gripping top-right edge of browser window */}
          <g>
            {[362, 372, 382, 392].map((fx, idx) => (
              <ellipse
                key={fx}
                cx={fx}
                cy={153}
                rx="5"
                ry="6"
                transform={`rotate(${10 - idx * 6} ${fx} 153)`}
                fill="#F4A58E"
              />
            ))}
          </g>

          <g clipPath="url(#syBrowserClip)">
            {/* Browser Top Chrome */}
            <rect x="200" y="156" width="292" height="28" fill="#F8FAF9" />
            <line x1="200" y1="184" x2="492" y2="184" stroke="#E4E8E6" strokeWidth="1.5" />
            <circle cx="215" cy="170" r="3.2" fill="#EA580C" />
            <circle cx="226" cy="170" r="3.2" fill="#D97706" />
            <circle cx="237" cy="170" r="3.2" fill="#16A34A" />

            {/* Animated Interactive Search & sy-digital.vercel.app URL Address Bar */}
            <rect
              x="245"
              y="161.5"
              width="204"
              height="17"
              rx="8.5"
              fill="#FFFFFF"
              stroke={phase === 'searching' ? '#2C7A6B' : '#DCE4E0'}
              strokeWidth="1.2"
            />
            {phase === 'searching' ? (
              <g stroke="#2C7A6B" strokeWidth="1.4" strokeLinecap="round" fill="none">
                <circle cx="255.5" cy="169.5" r="2.6" />
                <line x1="257.5" y1="171.5" x2="259.5" y2="173.5" />
              </g>
            ) : (
              <circle
                cx="256"
                cy="170"
                r="2.6"
                fill={phase === 'loading' ? '#D97706' : '#16A34A'}
              />
            )}

            <text
              x="264"
              y="172.5"
              fill={phase === 'searching' ? '#4B5563' : '#15423B'}
              fontSize="7"
              fontWeight={phase === 'searching' ? '500' : '700'}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            >
              {displayAddress}
              {phase === 'searching' ? '|' : ''}
            </text>

            {/* Right status pill inside browser chrome */}
            <rect x="454" y="164" width="30" height="12" rx="6" fill="#E3F5EC" />
            <text
              x="469"
              y="172.5"
              textAnchor="middle"
              fill="#15423B"
              fontSize="6.2"
              fontWeight="700"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {phase === 'loaded' ? 'LIVE' : 'GO'}
            </text>

            {/* Loading progress bar sweep along bottom of address chrome */}
            {phase === 'loading' && (
              <motion.rect
                x="200"
                y="182.5"
                height="2"
                fill="#16A34A"
                initial={{ width: 0 }}
                animate={{ width: 292 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
            )}

            {/* Left Column: Real Coding Laptop Scene */}
            <rect x="212" y="194" width="104" height="126" rx="10" fill="#EFF5F2" stroke="#DCE5E1" />

            {/* Laptop Lid & Dark Coding Screen */}
            <rect x="220" y="201" width="88" height="63" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
            <rect x="223" y="204" width="82" height="57" rx="4" fill="#0D2621" />
            {/* Webcam notch dot */}
            <circle cx="264" cy="202.5" r="1" fill="#64748B" />
            {/* Laptop Editor Top Strip */}
            <text
              x="228"
              y="212"
              fill="#5EEAD4"
              fontSize="5.4"
              fontWeight="600"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              {'</> Hero.jsx'}
            </text>
            <motion.circle
              cx="299"
              cy="210"
              r="2"
              fill="#16A34A"
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            {/* Animated Syntax Code Typing on Laptop Screen */}
            {laptopCodeLines.map((line, i) => (
              <g key={line.y}>
                {line.segments.map((seg, j) => (
                  <motion.rect
                    key={`${i}-${j}`}
                    x={seg.x}
                    y={line.y}
                    height="3.8"
                    rx="1.9"
                    fill={seg.fill}
                    animate={{ width: [seg.w * 0.45, seg.w, seg.w], opacity: [0.65, 1, 1] }}
                    transition={{
                      duration: 3.2,
                      delay: i * 0.16 + j * 0.08,
                      repeat: Infinity,
                      repeatDelay: 0.7,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </g>
            ))}

            {/* Blinking Cursor inside Laptop Screen */}
            <motion.rect
              x="276"
              y="252"
              width="1.8"
              height="6.5"
              rx="0.9"
              fill="#5EEAD4"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.85, repeat: Infinity }}
            />

            {/* Laptop Angled Keyboard Deck & Base */}
            <polygon points="221,265 307,265 313,281 215,281" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" strokeLinejoin="round" />
            <rect x="226" y="268" width="76" height="3" rx="1" fill="#475569" />
            <rect x="224" y="272.5" width="80" height="3" rx="1" fill="#475569" />
            <rect x="255" y="276.8" width="18" height="3" rx="1" fill="#64748B" />
            <rect x="215" y="281" width="98" height="4.5" rx="2" fill="#64748B" />
            <rect x="257" y="281" width="14" height="2" rx="1" fill="#94A3B8" />

            {/* Compact Live Build Status Strip under Laptop */}
            <rect x="219" y="291" width="90" height="22" rx="6" fill="#102A25" />
            <text
              x="225"
              y="300.5"
              fill="#CBD5E1"
              fontSize="5.6"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              dev build ✓
            </text>
            <motion.rect
              x="225"
              y="305"
              height="3.5"
              rx="1.75"
              fill="#16A34A"
              animate={{ width: [24, 76, 76] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Right Column: Project & Website Showcase Results */}
            <rect x="326" y="194" width="152" height="126" rx="10" fill="#FFFFFF" stroke="#E4E8E6" />
            {/* Mini website nav inside preview */}
            <circle cx="337" cy="204" r="3.5" fill="#15423B" />
            <text
              x="345"
              y="206.5"
              fill="#111827"
              fontSize="6.5"
              fontWeight="700"
              fontFamily="Inter, system-ui, sans-serif"
            >
              SY Digital
            </text>
            <rect x="422" y="199" width="46" height="10" rx="5" fill="#E3F5EC" />
            <text
              x="445"
              y="206"
              textAnchor="middle"
              fill={activeScene.accent}
              fontSize="5.8"
              fontWeight="700"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {activeScene.badgeText}
            </text>

            {/* Featured Website Project Result Banner */}
            <rect x="334" y="214" width="136" height="54" rx="8" fill="url(#syHeroCardGrad)" />
            <text
              x="341"
              y="226"
              fill="#15423B"
              fontSize="5.8"
              fontWeight="700"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {activeScene.projectTitle}
            </text>
            <rect x="341" y="232" width="46" height="3.2" rx="1.6" fill="#2C7A6B" fillOpacity="0.7" />
            <motion.g
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '361px 251px' }}
            >
              <rect x="341" y="244" width="40" height="13" rx="6.5" fill="#15423B" />
              <text
                x="361"
                y="252.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="5.2"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
              >
                Visit Site
              </text>
            </motion.g>

            {/* Miniature Responsive Desktop + Mobile Website Result Mockup */}
            <g>
              <rect x="408" y="220" width="48" height="38" rx="5" fill="#FFFFFF" stroke="#15423B" strokeOpacity="0.2" />
              <rect x="408" y="220" width="48" height="8" rx="4" fill="#F8FAF9" />
              <circle cx="413" cy="224" r="1.3" fill="#EA580C" />
              <circle cx="417" cy="224" r="1.3" fill="#16A34A" />
              <rect x="413" y="232" width="22" height="4" rx="2" fill="#15423B" />
              <rect x="413" y="239" width="16" height="2.5" rx="1.25" fill="#94A3B8" />
              <rect x="413" y="245" width="34" height="9" rx="3" fill="#E3F5EC" />
              <rect x="417" y="248" width="14" height="3" rx="1.5" fill="#2C7A6B" />

              {/* Overlapping Mobile Responsive Preview Frame */}
              <motion.g
                animate={{ y: [0, -2.5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect x="444" y="231" width="20" height="32" rx="4" fill="#102A25" stroke="#FFFFFF" strokeWidth="1.5" />
                <rect x="447" y="235" width="14" height="7" rx="2" fill="#5EEAD4" fillOpacity="0.85" />
                <rect x="447" y="245" width="14" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="447" y="250" width="10" height="3" rx="1.5" fill="#94A3B8" />
                <rect x="447" y="256" width="14" height="4" rx="2" fill="#16A34A" />
              </motion.g>
            </g>

            {/* Bottom 2 Website Project Result Cards inside preview */}
            <motion.g
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="334" y="276" width="64" height="36" rx="7" fill="#F8FAF9" stroke="#E4E8E6" />
              <rect x="338" y="280" width="56" height="12" rx="4" fill="#E3F5EC" />
              <circle cx="344" cy="286" r="2.2" fill="#15423B" />
              <rect x="349" y="284.5" width="24" height="3" rx="1.5" fill="#2C7A6B" />
              <text
                x="339"
                y="302"
                fill="#111827"
                fontSize="5.8"
                fontWeight="700"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {activeScene.card1}
              </text>
              <rect x="339" y="305.5" width="34" height="2.6" rx="1.3" fill="#94A3B8" />
            </motion.g>

            <motion.g
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3.5, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="406" y="276" width="64" height="36" rx="7" fill="#F8FAF9" stroke="#E4E8E6" />
              <rect x="410" y="280" width="56" height="12" rx="4" fill="#FDECE4" />
              <circle cx="416" cy="286" r="2.2" fill="#EA580C" />
              <rect x="421" y="284.5" width="24" height="3" rx="1.5" fill="#EA580C" fillOpacity="0.6" />
              <text
                x="411"
                y="302"
                fill="#111827"
                fontSize="5.8"
                fontWeight="700"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {activeScene.card2}
              </text>
              <rect x="411" y="305.5" width="36" height="2.6" rx="1.3" fill="#94A3B8" />
            </motion.g>

            {/* Animated Interactive Pointer moving from URL search bar to code and preview */}
            <motion.g
              animate={{
                x: [62, 108, 128, 34, 62],
                y: [-72, -12, 24, 8, -72],
              }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M286 248 L286 263 L290.5 259 L295 266 L297.5 264.5 L293 257.5 L298 257 Z"
                fill="#111827"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Bottom wireframe rows inside browser */}
            {wireframeBars.map((bar, idx) => (
              <motion.rect
                key={idx}
                x={bar.x}
                y={bar.y}
                height={bar.h}
                rx="3"
                fill={bar.fill}
                animate={{ width: [bar.w * 0.5, bar.w, bar.w] }}
                transition={{
                  duration: 3.2,
                  delay: bar.delay,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: 'easeOut',
                }}
              />
            ))}
          </g>
        </g>

        {/* Bottom-left floating Live Code / JSX Component Card */}
        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.8, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect
            x="104"
            y="336"
            width="136"
            height="80"
            rx="14"
            fill="#102A25"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <rect x="114" y="345" width="36" height="12" rx="6" fill="#15423B" />
          <text
            x="132"
            y="353.5"
            textAnchor="middle"
            fill="#5EEAD4"
            fontSize="7"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {'</> JSX'}
          </text>

          <motion.circle
            cx="224"
            cy="351"
            r="3"
            fill="#16A34A"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />

          {/* Syntax code snippet lines inside floating card */}
          <text
            x="115"
            y="372"
            fill="#FB923C"
            fontSize="7.5"
            fontWeight="600"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {'const '}
            <tspan fill="#E2E8F0">site = </tspan>
            <tspan fill="#5EEAD4">build()</tspan>
          </text>
          <text
            x="115"
            y="386"
            fill="#94A3B8"
            fontSize="7"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {'  speed: '}
            <tspan fill="#4ADE80">{'"99/100"'}</tspan>
          </text>
          <motion.rect
            x="115"
            y="397"
            height="5"
            rx="2.5"
            fill="#2C7A6B"
            animate={{ width: [38, 96, 96] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.rect
            x="216"
            y="394"
            width="2"
            height="9"
            rx="1"
            fill="#5EEAD4"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.85, repeat: Infinity }}
          />
        </motion.g>
      </svg>
    </div>
  )
}
