import { Triplet, Quad } from '../../combination-classes'
import winnerYakus from '../winner_yaku.json'

/**
 * Toitoi (all pons) yaku pattern<br><br>
 *
 * A hand with four pons/kans and one pair.<br><br>
 *
 * Must be concealed: no<br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class ToitoiYaku {
  /** @override */
  check ({ combinations }) {
    const nbPonOrKan = combinations.reduce((agg, combination) => {
      if (combination instanceof Triplet || combination instanceof Quad) agg++
      return agg
    }, 0)

    if (nbPonOrKan === 4) {
      const values = winnerYakus.toitoi
      return { key: 'toitoi', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default ToitoiYaku
