import { useReducedMotion } from 'motion/react'
import { Database, Globe2, HardDrive, Radio, ShieldCheck, type LucideIcon } from 'lucide-react'
import { useMediaQuery } from '../../lib/useMediaQuery'

type NodeKey = 'db' | 'auth' | 'storage' | 'realtime' | 'edge'

interface Layout {
  w: number
  h: number
  bowl: { x: number; y: number }
  nodes: Record<NodeKey, { x: number; y: number }>
}

const DESKTOP: Layout = {
  w: 1000,
  h: 460,
  bowl: { x: 500, y: 215 },
  nodes: {
    db: { x: 150, y: 110 },
    auth: { x: 150, y: 330 },
    storage: { x: 850, y: 110 },
    realtime: { x: 850, y: 330 },
    edge: { x: 500, y: 418 },
  },
}

const MOBILE: Layout = {
  w: 600,
  h: 700,
  bowl: { x: 300, y: 330 },
  nodes: {
    db: { x: 130, y: 70 },
    storage: { x: 470, y: 70 },
    auth: { x: 130, y: 560 },
    realtime: { x: 470, y: 560 },
    edge: { x: 300, y: 655 },
  },
}

const NODES: { key: NodeKey; label: string; short: string; stat: string; icon: LucideIcon; color: string }[] = [
  { key: 'db', label: 'PostgreSwissQL', short: 'Database', stat: '1,204 rows', icon: Database, color: '#3ECF8E' },
  { key: 'auth', label: 'Auth', short: 'Auth', stat: 'RLS: rind-level', icon: ShieldCheck, color: '#82E8B6' },
  { key: 'storage', label: 'Storage', short: 'Storage', stat: '4.2 GB of brie', icon: HardDrive, color: '#F5C451' },
  { key: 'realtime', label: 'Realtime', short: 'Realtime', stat: '60 melts/s', icon: Radio, color: '#3ECF8E' },
  { key: 'edge', label: 'Edge Fonductions', short: 'Fonductions', stat: '14 regions', icon: Globe2, color: '#F5C451' },
]

function connection(layout: Layout, key: NodeKey): string {
  const { bowl } = layout
  const n = layout.nodes[key]
  if (key === 'edge') return `M ${bowl.x} ${bowl.y + 128} L ${n.x} ${n.y - 18}`
  const side = n.x < bowl.x ? -1 : 1
  const ax = bowl.x + side * 128
  const ay = bowl.y + 30
  const mid = (ax + n.x) / 2
  return `M ${ax} ${ay} C ${mid} ${ay}, ${mid} ${n.y}, ${n.x - side * 70} ${n.y}`
}

export function HeroIllustration() {
  const wide = useMediaQuery('(min-width: 640px)')
  const reduceMotion = useReducedMotion()
  const layout = wide ? DESKTOP : MOBILE
  const { bowl } = layout

  return (
    <figure className="panel relative overflow-hidden" aria-label="Soupabase architecture: one bowl of fondue serving five backend services">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 font-mono text-xs text-muted sm:px-5">
        <span>
          <span className="text-cream">fromaggio-prime</span> / production
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-soup opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-soup" />
          </span>
          healthy · simmering at 72°C
        </span>
      </div>

      <div className="relative w-full" style={{ aspectRatio: `${layout.w} / ${layout.h}` }}>
        <svg viewBox={`0 0 ${layout.w} ${layout.h}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="bowlBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3ECF8E" />
              <stop offset="1" stopColor="#1C8558" />
            </linearGradient>
            <radialGradient id="fondueTop" cx="0.4" cy="0.35" r="0.8">
              <stop offset="0" stopColor="#FFE08A" />
              <stop offset="0.6" stopColor="#F5C451" />
              <stop offset="1" stopColor="#D19B2C" />
            </radialGradient>
            <radialGradient id="bowlGlow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#F5C451" stopOpacity="0.16" />
              <stop offset="1" stopColor="#F5C451" stopOpacity="0" />
            </radialGradient>
            <g id="heroCube">
              <path d="M0 -12 13 -5 0 2 -13 -5Z" fill="#FFD978" />
              <path d="M-13 -5 0 2v13l-13-7Z" fill="#F5C451" />
              <path d="M13 -5 0 2v13l13-7Z" fill="#D19B2C" />
              <ellipse cx="-6" cy="3" rx="1.8" ry="2.2" fill="#B9821F" />
              <ellipse cx="7" cy="5" rx="1.6" ry="2" fill="#A8741A" />
            </g>
          </defs>

          {/* connection lines + data pulses */}
          {NODES.map((node, i) => {
            const d = connection(layout, node.key)
            return (
              <g key={node.key}>
                <path d={d} fill="none" stroke="#294438" strokeWidth="2" />
                <path d={d} fill="none" stroke={node.color} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
                {!reduceMotion && (
                  <>
                    <circle r="4" fill={node.color}>
                      <animateMotion dur={`${2.6 + i * 0.35}s`} repeatCount="indefinite" path={d} begin={`${i * 0.4}s`} />
                    </circle>
                    <circle r="3" fill="#F0FAF4" opacity="0.8">
                      <animateMotion
                        dur={`${3.4 + i * 0.3}s`}
                        repeatCount="indefinite"
                        path={d}
                        keyPoints="1;0"
                        keyTimes="0;1"
                        calcMode="linear"
                        begin={`${1 + i * 0.5}s`}
                      />
                    </circle>
                  </>
                )}
              </g>
            )
          })}

          {/* the bowl hub */}
          <g transform={`translate(${bowl.x} ${bowl.y})`}>
            <circle r="230" fill="url(#bowlGlow)" />
            <ellipse cx="0" cy="40" rx="190" ry="64" fill="none" stroke="#294438" strokeDasharray="4 8" />
            <ellipse cx="0" cy="138" rx="110" ry="12" fill="#000" opacity="0.4" />

            <g stroke="#F0FAF4" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5">
              <path className="animate-steam" d="M-46 -24c-12-16 12-26 0-44s10-26 0-40" />
              <path className="animate-steam [animation-delay:1.2s]" d="M0 -30c-12-16 12-26 0-44s10-26 0-40" />
              <path className="animate-steam [animation-delay:2.4s]" d="M46 -24c-12-16 12-26 0-44s10-26 0-40" />
            </g>

            <rect x="-48" y="112" width="96" height="16" rx="5" fill="#1C8558" />
            <path d="M-128 0 H128 A128 118 0 0 1 -128 0Z" fill="url(#bowlBody)" />
            <path d="M-108 36a112 100 0 0 0 52 66" stroke="#82E8B6" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.55" />
            {/* bolt emblem on the bowl */}
            <path d="M10 22-14 62h16l-6 30 26-42H6z" fill="#0D1512" opacity="0.85" />
            <ellipse cx="0" cy="0" rx="128" ry="24" fill="#2BB57A" />
            <ellipse cx="0" cy="1" rx="116" ry="19" fill="url(#fondueTop)" />
            <g fill="#FFE9A8" opacity="0.85">
              <circle cx="-52" cy="-1" r="4" />
              <circle cx="38" cy="4" r="3" />
              <circle cx="70" cy="-4" r="2.2" />
            </g>
            <use href="#heroCube" transform="translate(-20 -6) scale(0.8)" />
            <use href="#heroCube" transform="translate(22 0) scale(0.65) rotate(14)" />

            {/* floating cubes */}
            <g className="animate-float">
              <use href="#heroCube" transform="translate(-178 -92) scale(1.1)" />
            </g>
            <g className="animate-float [animation-delay:1.5s]">
              <use href="#heroCube" transform="translate(176 -70) scale(0.9) rotate(-12)" />
            </g>
            <g className="animate-float [animation-delay:3s]">
              <use href="#heroCube" transform="translate(-110 -160) scale(0.7)" />
            </g>
            <g className="animate-float [animation-delay:2.2s]">
              <use href="#heroCube" transform="translate(126 -150) scale(0.6) rotate(10)" />
            </g>
          </g>
        </svg>

        {NODES.map((node) => {
          const pos = layout.nodes[node.key]
          const Icon = node.icon
          return (
            <div
              key={node.key}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(pos.x / layout.w) * 100}%`, top: `${(pos.y / layout.h) * 100}%` }}
            >
              <div className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface-2 px-2.5 py-2 shadow-lg shadow-black/30 sm:px-3">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-forest" style={{ color: node.color }}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[13px] font-medium text-cream">
                    <span className="hidden lg:inline">{node.label}</span>
                    <span className="lg:hidden">{node.short}</span>
                  </span>
                  <span className="hidden font-mono text-[11px] text-muted sm:block">{node.stat}</span>
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </figure>
  )
}
