import winnerYakus from '../winner_yaku.json'

/**
 * Rinshan Kaihou (After Kan) yaku pattern<br><br>
 *
 * Winning after drawing a replacement tile.<br><br>
 *
 * Must be concealed: no<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class RinshanKaihouYaku {
  /** @override */
  check ({ yakus, winningTile }) {
    if (yakus.includes('rinshan kaihou')) {
      const isFiveDot = winningTile?.suit === 'dot' && winningTile.number === 5
      const valueKey = isFiveDot ? 'fiveDot' : 'default'
      const values = winnerYakus['rinshan-kaihou'][valueKey]
      const key = isFiveDot ? 'rinshan kaihou five dots' : 'rinshan kaihou'
      return { key, hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default RinshanKaihouYaku
