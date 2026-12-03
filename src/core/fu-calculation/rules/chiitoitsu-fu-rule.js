/**
 * Fu calculation rule that will attribute a fixed amount of fu (25) for hands with chiitoitsu (seven pairs).<br><br>
 * The rule stops further fu calculation because it assigns a fixed amount to the hand.<br><br>
 *
 *
 * @implements FuCalculation.FuRule
 * @memberof FuCalculation
 */
class ChiitoitsuFuRule {
  /**
   * @param {Object} options - Configuration options for the rule
   * @param {YakuPattern} options.chiitoitsuYakuPattern - Yaku pattern to validate the hand shape
   * @param {number} [options.fuValue=25] - Amount of fu to add if the rule is valid
   */
  constructor (options) {
    if (options?.chiitoitsuYakuPattern == null) throw new Error('chiitoitsuYakuPattern is required')

    this.chiitoitsuYakuPattern = options.chiitoitsuYakuPattern
    this.fuValue = options?.fuValue ?? 25
  }

  /** @override */
  check (hand, context) {
    if (this.chiitoitsuYakuPattern.check(hand)) {
      // tell the calculator to stop processing the other rules
      context.stop = true
      return { key: 'chiitoitsu', fuValue: this.fuValue, quantity: 1 }
    }
  }
}

export default ChiitoitsuFuRule
