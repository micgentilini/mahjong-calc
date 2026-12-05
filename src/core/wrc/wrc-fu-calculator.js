import FuCalculator from './../fu-calculation/fu-calculator'

import WinRule from './../fu-calculation/rules/winning-fu-rule'
import PairRule from './../fu-calculation/rules/pair-fu-rule'
import OpenPinfuRule from './../fu-calculation/rules/open-pinfu-fu-rule'
import CombinationsRule from './../fu-calculation/rules/combinations-fu-rule'
import ClosedRonRule from './../fu-calculation/rules/closed-ron-fu-rule'
import ChiitoitsuRule from './../fu-calculation/rules/chiitoitsu-fu-rule'

import ChiitoitsuYaku from './../han-calculation/yakus/chiitoitsu-yaku'

/**
 * Fu calculator implementation using WRC ruleset.
 *
 * @memberof Wrc
 */
class WrcFuCalculator extends FuCalculator {
  constructor () {
    super([
      // put the chiitoitsu rule at the top because it's a fixed amount of fu
      new ChiitoitsuRule({ chiitoitsuYakuPattern: new ChiitoitsuYaku(), fuValue: 25 }),
      new WinRule(),
      new CombinationsRule(),
      new PairRule({ stackable: false }),
      new OpenPinfuRule(),
      new ClosedRonRule()
    ])
  }
}

export default WrcFuCalculator
