import { Sequence } from '../../combination-classes'
import fundYakus from '../fund_yaku.json'

/**
 * Scale Uguali<br><br>
 *
 * Tre scale uguali di qualsiasi seme danno diritto ad 1 han.<br><br>
 * Quattro scale uguali di qualsiasi seme danno diritto a 2 han.<br><br>
 * Tre scale uguali dello stesso seme danno diritto a 2 han.<br><br>
 * Quattro scale uguali dello stesso seme danno diritto a 4 han.<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class EqualStairsYaku {
  /** @override */
  check ({ combinations }) {
    const chiiCount = {}

    for (const combination of combinations) {
      if (combination instanceof Sequence) {
        const tile = combination.tiles[0]

        if (chiiCount[tile.number] == null) {
          chiiCount[tile.number] = { dot: 0, bamboo: 0, character: 0 }
        }

        const count = chiiCount[tile.number]
        count[tile.suit]++
      }
    }

    const counts = Object.values(chiiCount)
    const hasFourSameSuit = counts.some(count =>
      count.dot === 4 || count.bamboo === 4 || count.character === 4
    )
    const hasFour = counts.some(count =>
      count.dot + count.bamboo + count.character === 4
    )
    const hasThreeSameSuit = counts.some(count =>
      count.dot === 3 || count.bamboo === 3 || count.character === 3
    )
    const hasThree = counts.some(count =>
      count.dot + count.bamboo + count.character === 3
    )

    let valueKey
    if (hasFourSameSuit) valueKey = '4StairSameSuit'
    else if (hasFour) valueKey = '4StairMixedSuits'
    else if (hasThreeSameSuit) valueKey = '3StairSameSuit'
    else if (hasThree) valueKey = '3StairMixedSuits'

    if (valueKey) {
      const values = fundYakus['equal-stairs'][valueKey]
      return {
        key: `equal stairs ${valueKey}`,
        hanValue: values.han,
        yakumanValue: values.yakuman
      }
    }
  }
}

export default EqualStairsYaku
