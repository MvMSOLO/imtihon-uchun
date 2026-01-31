import React from 'react'
import { motion } from 'framer-motion'

export default function Dashboard({ zikr, count, inRound, setCount, setZikr }) {
  return (
    <div className="bg-gradient-to-br from-black/40 to-white/5 rounded-2xl p-6 border border-white/8 shadow-2xl text-center">
      <div className="text-sm text-slate-300">Selected zikr</div>
      <div className="text-xl font-bold text-amber-300 my-3">{zikr || '—'}</div>

      <div className="my-4">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-extrabold text-cyan-300">{inRound}</motion.div>
        <div className="mt-2 text-xs text-slate-400">in current round</div>
      </div>

      <div className="space-y-3">
        <button onClick={() => { navigator.clipboard?.writeText(`${zikr || 'Zikr'}: ${count}`) }} className="w-full py-2 rounded-lg bg-white/5 hover:bg-white/10">Copy summary</button>

        <button onClick={() => { setCount(0); setZikr('') }} className="w-full py-2 rounded-lg bg-pink-600/80 text-black font-semibold">Reset everything</button>
      </div>

      <div className="mt-6 text-xs text-slate-400">Shortcuts: <span className="text-slate-200">Space (add) • - (sub) • r (reset)</span></div>
    </div>
  )
}
