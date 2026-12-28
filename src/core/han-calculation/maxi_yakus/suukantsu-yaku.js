import { Quad } from './../../combination-classes'
import maxiYakus from '../maxi_yaku.json'

/**
 * Suu Kantsu (Four kans)<br><br>
 *
 * A hand with four kans, which can be open or concealed<br><br>
 *
 * Must be concealed: no<br>
 * Yakuman: 3
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class SuukantsuYaku {
  /** @override */
  check ({ combinations }) {
    const nbOfKan = combinations.filter(x => x instanceof Quad).length
    if (nbOfKan === 4) return { key: 'suukantsu', hanValue: 0, yakumanValue: maxiYakus.suukantsu.yakuman }
  }
}

export default SuukantsuYaku
