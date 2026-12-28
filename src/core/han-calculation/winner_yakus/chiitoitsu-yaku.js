import { Pair } from '../../combination-classes'
import winnerYakus from '../winner_yaku.json'

/**
 * Chiitoitsu (seven pairs) yaku pattern<br><br>
 *
 * A hand consisting of seven pairs<br><br>
 *
 * Must be concealed: yes<br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class ChiitoitsuYaku {
  /** @override */
  check ({ concealedCombinations }) {
    const nbPair = concealedCombinations.reduce((agg, combination) => {
      if (combination instanceof Pair) agg++
      return agg
    }, 0)

    if (nbPair === 7) {
      const values = winnerYakus.chiitoitsu
      return { key: 'chiitoitsu', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default ChiitoitsuYaku
