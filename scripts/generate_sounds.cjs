const fs = require('fs')
const path = require('path')

function writeWav(filename, freq, duration = 0.12, sampleRate = 44100, volume = 0.6) {
  const samples = Math.floor(sampleRate * duration)
  const buffer = Buffer.alloc(44 + samples * 2)

  // WAV header
  buffer.write('RIFF', 0)
  buffer.writeUInt32LE(36 + samples * 2, 4)
  buffer.write('WAVE', 8)
  buffer.write('fmt ', 12)
  buffer.writeUInt32LE(16, 16) // subchunk1Size
  buffer.writeUInt16LE(1, 20) // PCM
  buffer.writeUInt16LE(1, 22) // mono
  buffer.writeUInt32LE(sampleRate, 24)
  buffer.writeUInt32LE(sampleRate * 2, 28) // byteRate
  buffer.writeUInt16LE(2, 32) // blockAlign
  buffer.writeUInt16LE(16, 34) // bitsPerSample
  buffer.write('data', 36)
  buffer.writeUInt32LE(samples * 2, 40)

  for (let i = 0; i < samples; i++) {
    const t = i / sampleRate
    // simple envelope to avoid clicks
    const env = Math.exp(-5 * t)
    const s = Math.round(32767 * volume * Math.sin(2 * Math.PI * freq * t) * env)
    buffer.writeInt16LE(s, 44 + i * 2)
  }

  fs.mkdirSync(path.dirname(filename), { recursive: true })
  fs.writeFileSync(filename, buffer)
}

const out = path.join(__dirname, '..', 'public', 'sounds')
writeWav(path.join(out, 'click.wav'), 900, 0.06, 44100, 0.5)
writeWav(path.join(out, 'ping.wav'), 700, 0.12, 44100, 0.6)
writeWav(path.join(out, 'round.wav'), 1200, 0.3, 44100, 0.8)
console.log('Generated sounds in', out)
