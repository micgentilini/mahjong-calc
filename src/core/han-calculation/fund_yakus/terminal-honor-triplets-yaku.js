import { Quad, Triplet } from '../../combination-classes'
import { HonorTile, NumberedTile } from '../../tile-classes'
import fundYakus from '../fund_yaku.json'

/**
 * Terminal and honor triplets or quads<br><br>
 *
 * Three terminal or honor triplets/quads give 1 han.
 * Four terminal or honor triplets/quads give 2 han.
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class TerminalHonorTripletsYaku {
  /** @override */
  check ({ combinations }) {
    const count = combinations.reduce((count, combination) => {
      if (combination instanceof Triplet || combination instanceof Quad) {
        const tile = combination.tiles[0]
        if (tile instanceof HonorTile || (tile instanceof NumberedTile && tile.isTerminal())) {
          return count + 1
        }
      }

      return count
    }, 0)

    if (count === 4) {
      const values = fundYakus['terminal-honor-triplets'].four
      return { key: 'terminal honor triplets four', hanValue: values.han, yakumanValue: values.yakuman }
    }

    if (count === 3) {
      const values = fundYakus['terminal-honor-triplets'].three
      return { key: 'terminal honor triplets three', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default TerminalHonorTripletsYaku
