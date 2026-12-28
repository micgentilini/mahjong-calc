import { Triplet, Quad, Pair } from './../../combination-classes'
import { WindTile } from './../../tile-classes'
import maxiYakus from '../maxi_yaku.json'

/**
 * Dai Suushii (Big Four Winds) and Shou Suushii (Little Four Winds)<br><br>
 *
 * Four wind triplets/quads form Dai Suushii; three and a wind pair form Shou Suushii.
 *
 * Must be concealed: no<br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class DaisuushiiShousuushiiYaku {
  constructor (options) {
    this.allowDoubleYakuman = options?.allowDoubleYakuman ?? false
  }

  /** @override */
  check ({ combinations }) {
    const nbOfWindPonOrKan = combinations.filter(x => (x instanceof Triplet || x instanceof Quad) && x.tiles[0] instanceof WindTile).length

    if (nbOfWindPonOrKan === 4) {
      const values = maxiYakus.daisuushii
      return {
        key: 'daisuushii',
        hanValue: values.han,
        yakumanValue: this.allowDoubleYakuman ? values.doubleYakuman : values.yakuman
      }
    }

    const nbOfWindPair = combinations.filter(x => x instanceof Pair && x.tiles[0] instanceof WindTile).length
    if (nbOfWindPonOrKan === 3 && nbOfWindPair === 1) {
      const values = maxiYakus.shousuushii
      return { key: 'shousuushii', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default DaisuushiiShousuushiiYaku
