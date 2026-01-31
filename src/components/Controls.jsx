import React from 'react'
import { motion } from 'framer-motion'
import { Volume, VolumeX, RefreshCw } from 'lucide-react'

export default function Controls({ zikr, setZikr, handleAdd, handleSub, handleReset, autoMode, setAutoMode, speed, setSpeed, muted, setMuted }) {
  return (
    <div>
      <div className="mb-4">
        <label htmlFor="zikrSelect" className="block text-sm text-slate-300 mb-2">Zikrni tanlang</label>
        <select
          id="zikrSelect"
          value={zikr}
          onChange={(e) => setZikr(e.target.value)}
          className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-slate-100"
        >
          <option value="">-- Tanlang --</option>
          <option value="Subhanallah">Subhanallah</option>
          <option value="Alhamdulillah">Alhamdulillah</option>
          <option value="Allahu Akbar">Allahu Akbar</option>
        </select>
      </div>

      <div className="flex items-center gap-4">
        <motion.button whileTap={{ scale: 0.92 }} onClick={handleSub} className="px-5 py-3 rounded-lg bg-red-700/80 hover:bg-red-700 text-white font-semibold shadow-lg">-</motion.button>

        <motion.button whileTap={{ scale: 0.96, rotate: -4 }} onClick={handleAdd} className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-600 text-black font-extrabold text-2xl shadow-2xl">+</motion.button>

        <motion.button whileTap={{ scale: 0.92 }} onClick={() => setAutoMode((v) => !v)} className={`px-4 py-3 rounded-lg font-semibold shadow-lg ${autoMode ? 'bg-emerald-500/80 text-black' : 'bg-white/5 text-slate-100'}`} title="Auto mode">{autoMode ? 'Auto ON' : 'Auto OFF'}</motion.button>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <label className="text-sm text-slate-300">Speed</label>
        <input type="range" min="200" max="1400" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="w-full" />
        <div className="text-sm text-slate-300 w-24 text-right">{speed}ms</div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex-1">
          <div className="text-slate-300 text-sm">Total count</div>
          <div className="text-3xl font-bold text-cyan-200">{/* placeholder in parent */}</div>
        </div>
        <div className="flex items-center gap-3">
          <button aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((v) => !v)} className="p-2 rounded-md bg-white/5 hover:bg-white/10">{muted ? <VolumeX className="text-pink-400" /> : <Volume className="text-emerald-300" />}</button>
          <button aria-label="Reset" onClick={handleReset} className="p-2 rounded-md bg-white/5 hover:bg-white/10" title="Reset (r)"><RefreshCw className="text-sky-400" /></button>
        </div>
      </div>
    </div>
  )
}
