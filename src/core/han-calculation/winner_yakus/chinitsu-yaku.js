import { HonorTile } from '../../tile-classes'
import winnerYakus from '../winner_yaku.json'

/**
 * Chinitsu (full flush) yaku pattern<br><br>
 *
 * A hand with tiles from only one suit.<br><br>
 *
 * Must be concealed: no<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class ChinitsuYaku {
  /** @override */
  check ({ combinations }) {
    let suit = null

    for (const combination of combinations) {
      for (const tile of combination.tiles) {
        if (tile instanceof HonorTile) return

        if (suit == null) {
          suit = tile.suit
        } else if (suit !== tile.suit) {
          return
        }
      }
    }

    const values = winnerYakus.chinitsu
    return { key: 'chinitsu', hanValue: values.han, yakumanValue: values.yakuman }
  }
}

export default ChinitsuYaku
