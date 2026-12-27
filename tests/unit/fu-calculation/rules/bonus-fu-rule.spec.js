import { describe, expect, test } from 'vitest'
import BonusFuRule from '@/core/fu-calculation/rules/bonus-fu-rule'
import Hand from '@/core/hand'
import { FlowerTile, SeasonTile } from '@/core/tile-classes'

describe('bonus fu rule', () => {
  test('should not return fu info when the hand has no bonus tiles', () => {
    expect(new BonusFuRule().check(new Hand())).toBeUndefined()
  })

  test('should count every flower and season tile', () => {
    const hand = new Hand({
      bonuses: [
        new FlowerTile('plum'),
        new SeasonTile('spring'),
        new FlowerTile('orchid')
      ]
    })

    expect(new BonusFuRule().check(hand)).toStrictEqual({ key: 'bonus', quantity: 3 })
  })
})
