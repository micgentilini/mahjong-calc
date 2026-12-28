import winnerYakus from '../winner_yaku.json'

/**
 * Menzen Tsumo (Fully Concealed Hand) yaku pattern<br><br>
 *
 * Going out on self-draw with a concealed hand.<br><br>
 *
 * Must be concealed: yes<br><br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class MenzenTsumoYaku {
  /** @override */
  check ({ winningType, isOpen }) {
    if (winningType === 'tsumo' && !isOpen) {
      const values = winnerYakus['menzen-tsumo']
      return { key: 'menzen tsumo', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default MenzenTsumoYaku
