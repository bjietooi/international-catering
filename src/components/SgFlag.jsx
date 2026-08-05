import { useId, useState } from 'react'

// Singapore flag drawn entirely in SVG (crescent + five stars — no emoji),
// animated to ripple like cloth: a turbulence displacement filter breathes
// beneath the fabric while a light sheen drifts across it.
// `variant="wide"` is proportioned for pill / banner backgrounds;
// `variant="flag"` keeps the official 3:2 ratio for hero panels.

const SG_RED = '#EF3340'

const VARIANTS = {
  // Pill proportions: the seam sits low (75%) so label text lands on the red
  // band for contrast, while the waving white base keeps the flag silhouette.
  wide: {
    w: 640,
    h: 128,
    mid: 96, // red-over-white seam
    crescent: { outer: { cx: 52, cy: 46, r: 30 }, cut: { cx: 64, cy: 40, r: 26 } },
    stars: { cx: 112, cy: 48, ring: 22, size: 8 },
    freqFrom: '0.006 0.045',
    freqTo: '0.009 0.06',
    scale: [8, 16],
  },
  flag: {
    w: 360,
    h: 240,
    mid: 120,
    crescent: { outer: { cx: 78, cy: 60, r: 44 }, cut: { cx: 95, cy: 52, r: 38 } },
    stars: { cx: 165, cy: 64, ring: 31, size: 11.5 },
    freqFrom: '0.01 0.028',
    freqTo: '0.014 0.038',
    scale: [10, 22],
  },
  // Square proportions for small round medallions (e.g. the LTO pill icon).
  // The emblem is centred and drawn generously so it survives a circle crop
  // at ~28px rendered size.
  badge: {
    w: 240,
    h: 240,
    mid: 120,
    crescent: { outer: { cx: 86, cy: 62, r: 40 }, cut: { cx: 100, cy: 55, r: 34 } },
    stars: { cx: 152, cy: 66, ring: 26, size: 10 },
    freqFrom: '0.02 0.05',
    freqTo: '0.028 0.06',
    scale: [4, 9],
  },
  // Full-bleed background use. Wider viewBox with the emblem kept in the upper
  // left, so pairing it with fit="cover" (which anchors x-min) keeps the crescent
  // and stars on screen even on a tall, narrow phone viewport.
  hero: {
    w: 960,
    h: 540,
    mid: 270,
    crescent: { outer: { cx: 196, cy: 150, r: 104 }, cut: { cx: 236, cy: 131, r: 90 } },
    stars: { cx: 402, cy: 160, ring: 74, size: 27 },
    freqFrom: '0.006 0.016',
    freqTo: '0.009 0.022',
    scale: [16, 34],
  },
}

// preserveAspectRatio per fit mode. "stretch" distorts to fill the box exactly
// (right for the pill); "cover" scales proportionally and crops, anchored left so
// the emblem survives the crop.
const FIT = { stretch: 'none', cover: 'xMinYMid slice', contain: 'xMidYMid meet' }

function starPoints(cx, cy, outer) {
  const inner = outer * 0.4
  const pts = []
  for (let i = 0; i < 10; i += 1) {
    const angle = (Math.PI / 5) * i - Math.PI / 2
    const r = i % 2 === 0 ? outer : inner
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`)
  }
  return pts.join(' ')
}

export default function SgFlag({
  variant = 'flag',
  fit = 'stretch',
  className = '',
  sheen = true,
  flutter = true,
  wave = true,
}) {
  const filterId = `sgwave-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  // SMIL animations can't be paused from CSS, so gate them on the user's motion preference.
  const [motionOk] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  // With wave off we skip the displacement filter entirely — a crisp, still flag.
  const animate = wave && motionOk
  const v = VARIANTS[variant] || VARIANTS.flag
  const hasPosition = /(^|\s)(absolute|fixed|relative|sticky)(\s|$)/.test(className)

  const stars = Array.from({ length: 5 }, (_, i) => {
    const a = ((-90 + i * 72) * Math.PI) / 180
    return [v.stars.cx + v.stars.ring * Math.cos(a), v.stars.cy + v.stars.ring * Math.sin(a)]
  })

  return (
    <div
      className={`pointer-events-none overflow-hidden ${hasPosition ? '' : 'relative'} ${className}`}
      aria-hidden="true"
    >
      <svg
        className={`h-full w-full ${flutter && wave ? 'animate-flutter' : ''}`}
        viewBox={`0 0 ${v.w} ${v.h}`}
        preserveAspectRatio={FIT[fit] || FIT.stretch}
      >
        <defs>
          <filter
            id={filterId}
            x="-12%"
            y="-20%"
            width="124%"
            height="140%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={v.freqFrom}
              numOctaves="2"
              seed="7"
              result="wave"
            >
              {animate && (
                <animate
                  attributeName="baseFrequency"
                  dur="8s"
                  values={`${v.freqFrom};${v.freqTo};${v.freqFrom}`}
                  repeatCount="indefinite"
                />
              )}
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="wave"
              xChannelSelector="R"
              yChannelSelector="G"
              scale={v.scale[1]}
            >
              {animate && (
                <animate
                  attributeName="scale"
                  dur="5.5s"
                  values={`${v.scale[0]};${v.scale[1]};${v.scale[0]}`}
                  repeatCount="indefinite"
                />
              )}
            </feDisplacementMap>
          </filter>
        </defs>

        {/* Overscanned panels so the displacement never reveals gaps at the edges. */}
        <g filter={wave ? `url(#${filterId})` : undefined}>
          <rect x="-40" y="-40" width={v.w + 80} height={v.mid + 40} fill={SG_RED} />
          <rect x="-40" y={v.mid} width={v.w + 80} height={v.h - v.mid + 40} fill="#FFFFFF" />
          <circle
            cx={v.crescent.outer.cx}
            cy={v.crescent.outer.cy}
            r={v.crescent.outer.r}
            fill="#FFFFFF"
          />
          <circle cx={v.crescent.cut.cx} cy={v.crescent.cut.cy} r={v.crescent.cut.r} fill={SG_RED} />
          {stars.map(([cx, cy]) => (
            <polygon key={`${cx}-${cy}`} points={starPoints(cx, cy, v.stars.size)} fill="#FFFFFF" />
          ))}
        </g>
      </svg>

      {sheen && (
        <div className="absolute inset-0 animate-[shimmer_5.5s_linear_infinite] bg-[linear-gradient(105deg,transparent_25%,rgba(255,255,255,0.30)_45%,rgba(255,255,255,0.08)_58%,transparent_75%)] bg-[length:220%_100%]" />
      )}
    </div>
  )
}
