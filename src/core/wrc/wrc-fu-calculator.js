import FuCalculator from './../fu-calculation/fu-calculator'

import BonusRule from './../fu-calculation/rules/bonus-fu-rule'
import WinRule from './../fu-calculation/rules/winning-fu-rule'
import PairRule from './../fu-calculation/rules/pair-fu-rule'
import CombinationsRule from './../fu-calculation/rules/combinations-fu-rule'
import ClosedRonRule from './../fu-calculation/rules/closed-ron-fu-rule'
import ChiitoitsuRule from './../fu-calculation/rules/chiitoitsu-fu-rule'

import ChiitoitsuYaku from './../han-calculation/winner_yakus/chiitoitsu-yaku'

/**
 * Fu calculator implementation using WRC ruleset.
 *
 * @memberof Wrc
 */
class WrcFuCalculator extends FuCalculator {
  constructor () {
    super([
      new BonusRule(),
      // put the chiitoitsu rule at the top because it's a fixed amount of fu
      new ChiitoitsuRule({ chiitoitsuYakuPattern: new ChiitoitsuYaku() }),
      new WinRule(),
      new CombinationsRule(),
      new PairRule({ stackable: false }),
      new ClosedRonRule()
    ])
  }
}

export default WrcFuCalculator
