import React from 'react'
import { motion } from 'framer-motion'

export default function TasbihRing({ progress = 0, inRound = 0 }) {
  const dash = 88
  return (
    <div className="w-28 h-28 flex items-center justify-center">
      <svg viewBox="0 0 36 36" className="w-28 h-28">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#00F5A0" />
            <stop offset="100%" stopColor="#7C4DFF" />
          </linearGradient>
        </defs>
        <path d="M18 2a16 16 0 1 0 0 32a16 16 0 1 0 0-32" fill="none" stroke="#111827" strokeWidth="6" opacity="0.08" />
        <motion.circle
          cx="18"
          cy="18"
          r="14"
          strokeWidth="6"
          stroke="url(#g1)"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={dash}
          animate={{ strokeDashoffset: dash - Math.round(progress * dash) }}
          style={{ filter: 'drop-shadow(0 6px 10px rgba(124,77,255,0.3))' }}
        />
        <motion.circle
          cx="18"
          cy="18"
          r="1.6"
          fill="#FF3CA6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 + (inRound % 5) * 0.04 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          transform={`translate(0 -14)`}
        />
      </svg>
    </div>
  )
}
