import React from 'react'

export default function Sidebar({ visible, onClose, active, setActive }) {
  if (!visible) return null
  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute left-0 top-0 bottom-0 w-72 bg-gradient-to-b from-black/80 to-black/60 p-4 border-r border-white/6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-cyan-300">Menu</h3>
          <button onClick={onClose} className="px-2 py-1 bg-white/5 rounded">Close</button>
        </div>

        <nav className="space-y-2">
          <button onClick={() => { setActive('main'); onClose() }} className={`w-full text-left px-3 py-2 rounded ${active === 'main' ? 'bg-white/5' : ''}`}>Main</button>
          <button onClick={() => { setActive('clicker'); onClose() }} className={`w-full text-left px-3 py-2 rounded ${active === 'clicker' ? 'bg-white/5' : ''}`}>Mini Games » Clicker</button>
          <button onClick={() => { setActive('settings'); onClose() }} className={`w-full text-left px-3 py-2 rounded ${active === 'settings' ? 'bg-white/5' : ''}`}>Settings</button>
        </nav>

        <div className="mt-6 text-xs text-slate-400">Tip: press <kbd className="px-2 py-0.5 bg-black/40 rounded">Space</kbd> to add</div>
      </aside>
    </div>
  )
}
