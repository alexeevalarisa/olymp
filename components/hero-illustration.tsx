"use client"

import { useEffect, useState } from "react"

export function HeroIllustration() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square">
      {/* Main composition */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Background circles */}
        <circle
          cx="200"
          cy="200"
          r="180"
          className="fill-primary/5"
        />
        <circle
          cx="200"
          cy="200"
          r="140"
          className="fill-primary/5"
        />

        {/* Floating elements with animation */}
        <g className={`${mounted ? "animate-float-slow" : ""}`}>
          {/* Trophy */}
          <g transform="translate(80, 60)">
            <rect
              x="0"
              y="0"
              width="70"
              height="70"
              rx="16"
              className="fill-amber-500/20"
            />
            <path
              d="M35 20v8m0 0c-8 0-14 6-14 14v4h28v-4c0-8-6-14-14-14zm-10 30h20v4c0 2-2 4-4 4h-12c-2 0-4-2-4-4v-4z"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </g>

        <g className={`${mounted ? "animate-float-medium" : ""}`}>
          {/* Book / Learning */}
          <g transform="translate(260, 80)">
            <rect
              x="0"
              y="0"
              width="65"
              height="65"
              rx="14"
              className="fill-blue-500/20"
            />
            <path
              d="M32.5 18v28m0 0c-6-4-14-4-14-4v-24s8 0 14 4m0 24c6-4 14-4 14-4v-24s-8 0-14 4"
              stroke="#3B82F6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </g>

        <g className={`${mounted ? "animate-float-fast" : ""}`}>
          {/* Lightbulb / Ideas */}
          <g transform="translate(50, 180)">
            <rect
              x="0"
              y="0"
              width="60"
              height="60"
              rx="14"
              className="fill-violet-500/20"
            />
            <path
              d="M30 12c-8 0-14 6-14 14 0 5 2 9 6 12v4c0 2 2 4 4 4h8c2 0 4-2 4-4v-4c4-3 6-7 6-12 0-8-6-14-14-14zm-4 38h8"
              stroke="#8B5CF6"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </g>

        <g className={`${mounted ? "animate-float-slow" : ""}`}>
          {/* Rocket / Progress */}
          <g transform="translate(290, 200)">
            <rect
              x="0"
              y="0"
              width="65"
              height="65"
              rx="14"
              className="fill-emerald-500/20"
            />
            <path
              d="M32.5 45l-8-8 4-14c2-6 6-10 12-12 0 0 2 6 2 14l-2 12-8 8zm0 0v-12m-12-2l4 4m16-4l-4 4"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </g>

        <g className={`${mounted ? "animate-float-medium" : ""}`}>
          {/* Star / Achievement */}
          <g transform="translate(100, 280)">
            <rect
              x="0"
              y="0"
              width="60"
              height="60"
              rx="14"
              className="fill-pink-500/20"
            />
            <path
              d="M30 12l4 12h12l-10 8 4 12-10-8-10 8 4-12-10-8h12z"
              stroke="#EC4899"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        </g>

        <g className={`${mounted ? "animate-float-fast" : ""}`}>
          {/* Flask / Science */}
          <g transform="translate(220, 290)">
            <rect
              x="0"
              y="0"
              width="65"
              height="65"
              rx="14"
              className="fill-cyan-500/20"
            />
            <path
              d="M26 12h13m-10 0v14l-8 16c-1 2 0 4 2 4h20c2 0 3-2 2-4l-8-16V12"
              stroke="#06B6D4"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="28" cy="40" r="2" className="fill-cyan-500" />
            <circle cx="36" cy="36" r="2" className="fill-cyan-500" />
          </g>
        </g>

        {/* Center element - Graduation cap */}
        <g transform="translate(145, 145)">
          <rect
            x="0"
            y="0"
            width="110"
            height="110"
            rx="24"
            className="fill-primary/10 stroke-primary/30"
            strokeWidth="2"
          />
          <g transform="translate(15, 20)">
            <path
              d="M40 20L10 35l30 15 30-15-30-15z"
              className="fill-primary/20 stroke-primary"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 42v18c0 0 10 8 20 8s20-8 20-8V42"
              className="stroke-primary"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M65 35v25"
              className="stroke-primary"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="65" cy="62" r="3" className="fill-primary" />
          </g>
        </g>

        {/* Decorative dots */}
        <circle cx="180" cy="80" r="4" className="fill-primary/30" />
        <circle cx="320" cy="160" r="3" className="fill-accent/40" />
        <circle cx="80" cy="320" r="5" className="fill-primary/20" />
        <circle cx="340" cy="340" r="4" className="fill-accent/30" />
        <circle cx="60" cy="140" r="3" className="fill-primary/25" />
      </svg>

      {/* CSS animations via style tag */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-medium {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        :global(.animate-float-slow) {
          animation: float-slow 4s ease-in-out infinite;
        }
        :global(.animate-float-medium) {
          animation: float-medium 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        :global(.animate-float-fast) {
          animation: float-fast 2.5s ease-in-out infinite;
          animation-delay: 1s;
        }
      `}</style>
    </div>
  )
}
