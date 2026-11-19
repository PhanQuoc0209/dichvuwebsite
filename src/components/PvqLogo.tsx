'use client';

import React from 'react';

interface PvqLogoProps {
  className?: string;
  showText?: boolean;
  textSize?: string;
}

export default function PvqLogo({
  className = 'w-9 h-9',
  showText = true,
  textSize = 'text-2xl',
}: PvqLogoProps) {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3 group select-none">
      {/* Monogram Icon Container */}
      <div
        className={`${className} relative rounded-xl bg-gradient-to-br from-[#84cc16] via-[#6366f1] to-[#a855f7] p-[1.5px] shadow-lg shadow-indigo-500/25 group-hover:scale-105 group-hover:shadow-lime-500/20 transition-all duration-300`}
      >
        <div className="w-full h-full bg-[#0d0728] rounded-[10px] flex items-center justify-center overflow-hidden p-1">
          {/* Custom PVQ Fused Monogram SVG */}
          <svg
            className="w-full h-full text-white"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="pvqStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#84cc16" />
                <stop offset="50%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
              <filter id="pvqGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Subtle background glow circle */}
            <circle cx="50" cy="50" r="38" fill="rgba(132, 204, 22, 0.04)" />

            {/* Letter 'p': Left vertical stem + rounded top-right bowl */}
            <path
              d="M 28 74 L 28 26 C 28 26 44 26 44 38 C 44 49 28 49 28 49"
              stroke="url(#pvqStrokeGrad)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Letter 'v': Center sharp vertex dipping downward */}
            <path
              d="M 39 49 L 50 72 L 61 49"
              stroke="#ffffff"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Letter 'q': Right vertical stem + rounded top-left bowl */}
            <path
              d="M 72 74 L 72 26 C 72 26 56 26 56 38 C 56 49 72 49 72 49"
              stroke="url(#pvqStrokeGrad)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Central accent jewel dot */}
            <circle
              cx="50"
              cy="36"
              r="3.5"
              fill="#84cc16"
              filter="url(#pvqGlow)"
            />
          </svg>
        </div>
      </div>

      {/* Brand Text: pvq.web */}
      {showText && (
        <div className="flex items-baseline tracking-tight">
          <span className={`${textSize} font-black text-white font-sans tracking-tight`}>
            pvq
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16] mx-0.5 inline-block animate-pulse" />
          <span className={`${textSize} font-extrabold text-white tracking-tight font-sans`}>
            web
          </span>
        </div>
      )}
    </div>
  );
}
