import { describe, it, expect } from 'vitest'
import { computeInRound, computeProgress, MAX_PER_ROUND } from '../src/lib/tasbih'

describe('tasbih logic', () => {
  it('wraps correctly for positive numbers', () => {
    expect(computeInRound(0)).toBe(0)
    expect(computeInRound(1)).toBe(1)
    expect(computeInRound(MAX_PER_ROUND)).toBe(0)
    expect(computeInRound(MAX_PER_ROUND + 5)).toBe(5)
  })

  it('works for negative counts', () => {
    expect(computeInRound(-1)).toBe(MAX_PER_ROUND - 1)
  })

  it('progress returns a fraction between 0 and 1', () => {
    const p = computeProgress(5)
    expect(p).toBeCloseTo(5 / MAX_PER_ROUND)
  })
})
