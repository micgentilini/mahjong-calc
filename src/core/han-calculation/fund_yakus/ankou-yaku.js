import { Quad, Triplet } from '../../combination-classes'
import fundYakus from '../fund_yaku.json'

/**
 * Ankou (tris e poker nascosti)<br><br>
 *
 * Tre tris o poker nascosti danno diritto ad 1 han.
 * Quattro tris o poker nascosti danno diritto a 2 han.
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class AnkouYaku {
  /** @override */
  check ({ concealedCombinations, winningCombinationIndex, winningType }) {
    const concealedSetCount = concealedCombinations.reduce((count, combination, index) => {
      if (
        (combination instanceof Triplet || combination instanceof Quad) &&
        (index !== winningCombinationIndex || winningType === 'tsumo')
      ) {
        return count + 1
      }

      return count
    }, 0)

    if (concealedSetCount === 4) {
      const values = fundYakus.ankou.four
      return { key: 'suuankou', hanValue: values.han, yakumanValue: values.yakuman }
    }

    if (concealedSetCount === 3) {
      const values = fundYakus.ankou.three
      return { key: 'sanankou', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default AnkouYaku
