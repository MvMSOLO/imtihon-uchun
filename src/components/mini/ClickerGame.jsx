import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import sound from '../../lib/sound'

export default function ClickerGame() {
  const [score, setScore] = useState(() => Number(localStorage.getItem('clicker:score') || 0))
  const [best, setBest] = useState(() => Number(localStorage.getItem('clicker:best') || 0))
  const [auto, setAuto] = useState(false)

  useEffect(() => { localStorage.setItem('clicker:score', String(score)) }, [score])
  useEffect(() => { localStorage.setItem('clicker:best', String(best)) }, [best])

  useEffect(() => {
    let id
    if (auto) id = setInterval(() => { setScore(s => s + 1); sound.playTick() }, 1000)
    return () => clearInterval(id)
  }, [auto])

  function handleClick() {
    setScore(s => {
      const n = s + 1
      if (n > best) setBest(n)
      return n
    })
    sound.playClick()
  }

  return (
    <div className="mt-6 glass-card p-4">
      <h4 className="font-semibold text-cyan-300">Clicker</h4>
      <div className="mt-3 flex items-center gap-4">
        <motion.button whileTap={{ scale: 0.9 }} onClick={handleClick} className="px-6 py-4 rounded-xl bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-bold text-xl shadow-lg">Click</motion.button>
        <div>
          <div className="text-sm text-slate-300">Score</div>
          <div className="text-2xl font-bold text-cyan-200">{score}</div>
          <div className="text-xs text-slate-400">Best: {best}</div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={() => setAuto(a => !a)} className={`px-3 py-1 rounded ${auto ? 'bg-emerald-500/70 text-black' : 'bg-white/5'}`}>{auto ? 'Auto ON' : 'Auto OFF'}</button>
        <button onClick={() => { setScore(0); sound.playRound() }} className="px-3 py-1 rounded bg-pink-600/80 text-black">Reset</button>
      </div>
    </div>
  )
}
