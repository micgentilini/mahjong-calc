import { Triplet, Quad } from '../../combination-classes'
import { NumberedTile } from '../../tile-classes'
import fundYakus from '../fund_yaku.json'

/**
 * San Shoku Doukou (Tre Tris Uguali)<br><br>
 *
 * Tre tris o poker uguali danno diritto ad 1 han.<br><br>
 *
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class SanshokuDokouYaku {
  /** @override */
  check (hand) {
    const storedPons = {}
    const values = fundYakus['sanshoku-doukou']

    for (const combination of hand.combinations) {
      if (combination instanceof Triplet || combination instanceof Quad) {
        const tile = combination.tiles[0]

        if (tile instanceof NumberedTile) {
          if (storedPons[tile.number] == null) storedPons[tile.number] = 0

          storedPons[tile.number]++

          if (storedPons[tile.number] === 3) {
            return { key: 'sanshoku doukou', hanValue: values.han, yakumanValue: values.yakuman }
          }
        }
      }
    }
  }
}

export default SanshokuDokouYaku
