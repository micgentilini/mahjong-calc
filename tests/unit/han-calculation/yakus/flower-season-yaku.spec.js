import { describe, expect, test } from 'vitest'
import FlowerSeasonYaku from '@/core/han-calculation/fund_yakus/flower-season-yaku'
import Hand from '@/core/hand'
import { FlowerTile, SeasonTile } from '@/core/tile-classes'

const sut = new FlowerSeasonYaku()

test.each([
  ['east', 'plum', 'spring'],
  ['south', 'orchid', 'summer'],
  ['west', 'chrysanthemum', 'autumn'],
  ['north', 'bamboo', 'winter']
])('seat %s has flower %s and season %s', (seatWind, flower, season) => {
  const hand = new Hand({
    seatWind,
    bonuses: [new FlowerTile(flower), new SeasonTile(season)]
  })

  expect(sut.check(hand)).toStrictEqual([
    { key: 'own flower', hanValue: 1, yakumanValue: 0 },
    { key: 'own season', hanValue: 1, yakumanValue: 0 }
  ])
})

describe('bouquets', () => {
  test('all four flowers grant the configured bouquet han without own flower', () => {
    const hand = new Hand({
      seatWind: 'east',
      bonuses: [
        new FlowerTile('plum'),
        new FlowerTile('orchid'),
        new FlowerTile('chrysanthemum'),
        new FlowerTile('bamboo')
      ]
    })

    expect(sut.check(hand)).toStrictEqual([
      { key: 'flower bouquet', hanValue: 2, yakumanValue: 0 }
    ])
  })

  test('all four seasons grant the configured bouquet han without own season', () => {
    const hand = new Hand({
      seatWind: 'south',
      bonuses: [
        new SeasonTile('spring'),
        new SeasonTile('summer'),
        new SeasonTile('autumn'),
        new SeasonTile('winter')
      ]
    })

    expect(sut.check(hand)).toStrictEqual([
      { key: 'season bouquet', hanValue: 2, yakumanValue: 0 }
    ])
  })

  test('a repeated bonus tile does not complete a bouquet', () => {
    const hand = new Hand({
      seatWind: 'east',
      bonuses: [
        new FlowerTile('plum'),
        new FlowerTile('plum'),
        new FlowerTile('orchid'),
        new FlowerTile('chrysanthemum')
      ]
    })

    expect(sut.check(hand)).toStrictEqual([
      { key: 'own flower', hanValue: 1, yakumanValue: 0 }
    ])
  })

  test('both complete bouquets each grant an additional han', () => {
    const hand = new Hand({
      seatWind: 'north',
      bonuses: [
        new FlowerTile('plum'),
        new FlowerTile('orchid'),
        new FlowerTile('chrysanthemum'),
        new FlowerTile('bamboo'),
        new SeasonTile('spring'),
        new SeasonTile('summer'),
        new SeasonTile('autumn'),
        new SeasonTile('winter')
      ]
    })

    expect(sut.check(hand)).toStrictEqual([
      { key: 'flower bouquet', hanValue: 2, yakumanValue: 0 },
      { key: 'season bouquet', hanValue: 2, yakumanValue: 0 }
    ])
  })
})
