import { Sequence } from '../../combination-classes'

/**
 * San Shoku Doujun (Tre Scale uguali)<br><br>
 *
 * Tre scale uguali di qualsiasi seme danno diritto ad 1 han.<br><br>
 *
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class SanshokuDoujunYaku {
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

        if (count.dot && count.bamboo && count.character) {
          return { key: 'sanshoku doujun', hanValue: 1, yakumanValue: 0 }
        }
      }
    }
  }
}

export default SanshokuDoujunYaku
