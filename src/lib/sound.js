// Lightweight SoundEngine: uses WebAudio API with oscillator fallbacks
const sound = {
  ctx: null,
  buffers: {},
  async init() {
    if (typeof window === 'undefined') return
    if (this.ctx) return
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)()
      // Optionally try to load files (non-blocking)
      const map = { click: '/sounds/click.mp3', round: '/sounds/round.mp3', ping: '/sounds/ping.mp3' }
      for (const k of Object.keys(map)) {
        try {
          const res = await fetch(map[k])
          if (!res.ok) continue
          const arr = await res.arrayBuffer()
          this.buffers[k] = await this.ctx.decodeAudioData(arr)
        } catch (e) {
          // ignore, fallback to oscillator
        }
      }
    } catch (e) {
      this.ctx = null
    }
  },
  playBuffer(buf, volume = 0.4) {
    try {
      if (!this.ctx || !buf) return
      const s = this.ctx.createBufferSource()
      const g = this.ctx.createGain()
      s.buffer = buf
      g.gain.value = volume
      s.connect(g)
      g.connect(this.ctx.destination)
      s.start()
    } catch (e) {}
  },
  playTone(freq = 600, time = 0.05, volume = 0.06, type = 'sine') {
    try {
      if (this.ctx) {
        const o = this.ctx.createOscillator()
        const g = this.ctx.createGain()
        o.type = type
        o.frequency.value = freq
        g.gain.value = volume
        o.connect(g)
        g.connect(this.ctx.destination)
        o.start()
        g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + time)
        setTimeout(() => { o.stop() }, time * 1000 + 20)
      }
    } catch (e) {}
  },
  async playClick() {
    await this.init()
    if (this.buffers.click) this.playBuffer(this.buffers.click, 0.7)
    else this.playTone(900, 0.04, 0.05)
  },
  async playTick() {
    await this.init()
    if (this.buffers.ping) this.playBuffer(this.buffers.ping, 0.6)
    else this.playTone(700, 0.05, 0.04)
  },
  async playRound() {
    await this.init()
    if (this.buffers.round) this.playBuffer(this.buffers.round, 0.8)
    else {
      this.playTone(1200, 0.12, 0.08, 'triangle')
    }
  }
}

export default sound
