import { describe, expect, test } from 'vitest'
import calculateSimpleScore from '@/core/simple-score-calculator'

describe('simple score calculator', () => {
  test('calculates fu multiplied by two to the power of han', () => {
    expect(calculateSimpleScore(30, 2, 0)).toBe(120)
  })

  test('calculates fu when han is zero', () => {
    expect(calculateSimpleScore(30, 0, 0)).toBe(30)
  })

  test('caps the score at 1000', () => {
    expect(calculateSimpleScore(30, 6, 0)).toBe(1000)
  })

  test('rounds the final score to the nearest ten', () => {
    expect(calculateSimpleScore(31, 2, 0)).toBe(120)
    expect(calculateSimpleScore(32, 2, 0)).toBe(130)
  })

  test('uses the yakuman value instead of calculating fu and han', () => {
    expect(calculateSimpleScore(30, 2, 2000)).toBe(2000)
  })
})
