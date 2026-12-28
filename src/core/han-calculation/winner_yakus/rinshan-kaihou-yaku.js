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
  check ({ yakus }) {
    if (yakus.includes('rinshan kaihou')) {
      const values = winnerYakus['rinshan-kaihou']
      return { key: 'rinshan kaihou', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default RinshanKaihouYaku
