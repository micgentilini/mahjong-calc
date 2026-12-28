import { HonorTile } from '../../tile-classes'
import winnerYakus from '../winner_yaku.json'

/**
 * Honitsu (half flush) yaku pattern<br><br>
 *
 * A hand with tiles from only one suit plus honor tiles.<br><br>
 *
 * Must be concealed: no<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class HonitsuYaku {
  /** @override */
  check ({ combinations }) {
    let nbHonorTile = 0
    let suit = null

    for (const combination of combinations) {
      for (const tile of combination.tiles) {
        if (tile instanceof HonorTile) {
          nbHonorTile++
        } else if (suit == null) {
          suit = tile.suit
        } else if (suit !== tile.suit) {
          return
        }
      }
    }

    if (nbHonorTile === 0) return

    const values = winnerYakus.honitsu
    return { key: 'honitsu', hanValue: values.han, yakumanValue: values.yakuman }
  }
}

export default HonitsuYaku
