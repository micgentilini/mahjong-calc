import winnerYakus from '../winner_yaku.json'

/**
 * Chankan (Robbing the kan) yaku pattern<br><br>
 *
 * Winning on a tile used to extend a kan.<br><br>
 *
 * Must be concealed: no<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class ChankanYaku {
  /** @override */
  check ({ yakus }) {
    if (yakus.includes('chankan')) {
      const values = winnerYakus.chankan
      return { key: 'chankan', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default ChankanYaku
