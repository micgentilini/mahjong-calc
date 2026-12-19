/**
 * Fu calculation rule that adds fu for each flower or season tile in the hand.
 *
 * @implements FuCalculation.FuRule
 * @memberof FuCalculation
 */
class BonusFuRule {
  /** @override */
  check (hand) {
    if (hand.bonuses.length > 0) {
      return { key: 'bonus', quantity: hand.bonuses.length }
    }
  }
}

export default BonusFuRule
