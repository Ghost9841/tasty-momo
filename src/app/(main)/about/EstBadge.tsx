'use client'

import { motion } from 'framer-motion'

/* Round "Est. 2025" badge with text turning slowly around it (same idea as the landing hero badge) */
export default function EstBadge({ className = '' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Established 2025"
      className={`relative grid place-items-center rounded-full bg-[#ee7125] text-white shadow-lg shadow-[#ee7125]/30 ${className}`}
    >
      <motion.svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 26, ease: 'linear' }}
      >
        <defs>
          <path id="est-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text fontSize="9.5" fontWeight="600" fill="currentColor">
          <textPath href="#est-circle" textLength="236" lengthAdjust="spacing">
            EST. 2025 • TASTY MOMOS • HOME OF MOMO •
          </textPath>
        </text>
      </motion.svg>
      <div className="text-center leading-none" aria-hidden>
        <p className="text-xs">Est.</p>
        <p className="mt-1 text-3xl font-semibold">2025</p>
      </div>
    </div>
  )
}