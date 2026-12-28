import winnerYakus from '../winner_yaku.json'

/**
 * Haitei Raoyue (Last Tile Draw) yaku pattern<br><br>
 *
 * Winning on the very last tile.<br><br>
 *
 * Must be concealed: no<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class HaiteiRaoyueYaku {
  /** @override */
  check ({ yakus }) {
    if (yakus.includes('haitei raoyue')) {
      const values = winnerYakus['haitei-raoyue']
      return { key: 'haitei raoyue', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default HaiteiRaoyueYaku
