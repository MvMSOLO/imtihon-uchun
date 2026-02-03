import React, { useEffect, useRef } from 'react'

export default function Particles({ count = 40 }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = canvas.width = canvas.clientWidth
    let h = canvas.height = canvas.clientHeight
    const particles = Array.from({ length: count }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2.5,
      vx: -0.3 + Math.random() * 0.6,
      vy: -0.2 + Math.random() * 0.4,
      hue: 160 + Math.random() * 120
    }))

    function tick() {
      ctx.clearRect(0,0,w,h)
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10

        ctx.beginPath()
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r*6)
        g.addColorStop(0, `hsla(${p.hue}, 90%, 60%, 0.9)`)
        g.addColorStop(1, `hsla(${p.hue}, 90%, 60%, 0.0)`)
        ctx.fillStyle = g
        ctx.arc(p.x, p.y, p.r*3, 0, Math.PI*2)
        ctx.fill()
      }
      requestAnimationFrame(tick)
    }
    let running = true
    function resize() { w = canvas.width = canvas.clientWidth; h = canvas.height = canvas.clientHeight }
    window.addEventListener('resize', resize)
    tick()
    return () => { window.removeEventListener('resize', resize); running = false }
  }, [count])
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 -z-10" />
}
