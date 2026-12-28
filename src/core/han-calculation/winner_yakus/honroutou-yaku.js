import { HonorTile } from '../../tile-classes'
import winnerYakus from '../winner_yaku.json'

/**
 * Honroutou (all terminals & honors) yaku pattern<br><br>
 *
 * A hand consisting of only terminals and honors.<br><br>
 *
 * Must be concealed: no<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class HonroutouYaku {
  /** @override */
  check ({ combinations }) {
    for (const combination of combinations) {
      for (const tile of combination.tiles) {
        if (!(tile instanceof HonorTile || tile.isTerminal())) return
      }
    }

    const values = winnerYakus.honroutou
    return { key: 'honroutou', hanValue: values.han, yakumanValue: values.yakuman }
  }
}

export default HonroutouYaku
