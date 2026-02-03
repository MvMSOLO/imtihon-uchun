import { describe, it, expect } from 'vitest'
import sound from '../src/lib/sound'

describe('sound module', () => {
  it('has play functions that do not throw', async () => {
    await sound.init()
    await expect(sound.playClick()).resolves.toBeUndefined()
    await expect(sound.playTick()).resolves.toBeUndefined()
    await expect(sound.playRound()).resolves.toBeUndefined()
  })
})
