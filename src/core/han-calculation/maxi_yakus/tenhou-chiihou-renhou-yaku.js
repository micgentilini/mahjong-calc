import maxiYakus from '../maxi_yaku.json'

/**
 * Tenhou, Chiihou and Renhou<br><br>
 *
 * Each of these winning conditions is worth three yakuman.
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class TenhouChiihouRenhouYaku {
  /** @override */
  check ({ yakus }) {
    const details = ['tenhou', 'chiihou', 'renhou']
      .filter(key => yakus.includes(key))
      .map(key => ({
        key,
        hanValue: maxiYakus[key].han,
        yakumanValue: maxiYakus[key].yakuman
      }))

    if (details.length > 0) return details
  }
}

export default TenhouChiihouRenhouYaku
