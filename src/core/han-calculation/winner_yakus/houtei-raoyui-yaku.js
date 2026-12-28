import winnerYakus from '../winner_yaku.json'

/**
 * Houtei Raoyui (Last Tile Discard) yaku pattern<br><br>
 *
 * Winning on the very last discard.<br><br>
 *
 * Must be concealed: no<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class HouteiRaoyuiYaku {
  /** @override */
  check ({ yakus }) {
    if (yakus.includes('houtei raoyui')) {
      const values = winnerYakus['houtei-raoyui']
      return { key: 'houtei raoyui', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default HouteiRaoyuiYaku
