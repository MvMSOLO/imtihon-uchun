// lightweight WebAudio engine that generates short SFX programmatically
export function createSoundEngine() {
  let ctx = null
  const ensure = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
    return ctx
  }

  function playTone(freq = 800, duration = 0.06, gain = 0.06, type = 'sine') {
    try {
      const c = ensure()
      const o = c.createOscillator()
      const g = c.createGain()
      o.type = type
      o.frequency.value = freq
      g.gain.value = gain
      o.connect(g)
      g.connect(c.destination)
      o.start()
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration)
      setTimeout(() => { o.stop(); /* keep context open for further */ }, duration * 1000 + 20)
    } catch (e) {
      // ignore
    }
  }

  function playClick() {
    // sharp click
    playTone(1200, 0.03, 0.08, 'triangle')
  }

  function playPing() {
    // pleasant ping
    playTone(1000, 0.12, 0.08, 'sine')
  }

  return { playClick, playPing, playTone }
}
