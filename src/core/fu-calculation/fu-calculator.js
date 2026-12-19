import fuValues from './fu-values.json'

/**
 * Base class for fu calculator implementations.<br/>
 * This class is intended to be used internally or to create custom fu calculator.<br><br>
 *
 * Contains the logic to process a list of rules and aggregate the exact fu total.<br><br>
 *
 * Real implementation, like WrcFuCalculator, would be better if you just want to get the fu value of a hand.
 *
 * @memberof FuCalculation
 */
class FuCalculator {
  /**
   * @param {FuCalculation.FuRule[]} rules - Set of rules to check during the fu calculation process
   */
  constructor (rules) {
    if (rules == null) throw new Error('rules parameter is required')

    this.rules = rules
  }

  /**
   * Calculate the fu value of a hand.
   *
   * @param {Hand} hand
   * @returns {FuCalculation.FuCalculationResult}
   */
  calculate (hand) {
    const context = { stop: false }
    const details = []

    for (const rule of this.rules) {
      const result = rule.check(hand, context)
      if (result) details.push(...normalizeDetails(result).map(resolveFuValue))
      if (context.stop) break
    }

    const total = details.reduce((agg, x) => agg + (x.quantity * x.fuValue), 0)

    return { details, total }
  }
}

function normalizeDetails (result) {
  return result instanceof Array ? result : [result]
}

function resolveFuValue (detail) {
  const fuValue = fuValues[detail.key] ?? detail.fuValue
  if (typeof fuValue !== 'number') {
    throw new Error(`Fu Calculator Error: "${detail.key}" has no configured fu value`)
  }

  return { ...detail, fuValue }
}

export default FuCalculator
