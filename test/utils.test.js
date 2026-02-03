import { describe, it, expect } from 'vitest'
import { inRound } from '../src/lib/utils'

describe('inRound', () => {
  it('wraps negatives and positives correctly', () => {
    expect(inRound(0, 33)).toBe(0)
    expect(inRound(33, 33)).toBe(0)
    expect(inRound(34, 33)).toBe(1)
    expect(inRound(-1, 33)).toBe(32)
  })
})
