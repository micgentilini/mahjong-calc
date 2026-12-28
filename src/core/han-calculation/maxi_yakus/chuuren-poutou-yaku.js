import { NumberedTile } from './../../tile-classes'
import maxiYakus from '../maxi_yaku.json'

/**
 * Chuuren Poutou (Nine Gates)<br><br>
 *
 * A hand with (1-1-1-2-3-4-5-6-7-8-9-9-9) of the same suit and an other tile of the same suit<br>
 * Worth three yakuman<br><br>
 *
 * Must be concealed: yes<br>
 * Yakuman: 3
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class ChuurenPoutouYaku {
  constructor (options) {
    this.allowDoubleYakuman = options?.allowDoubleYakuman ?? false
  }

  /** @override */
  check ({ concealedCombinations, winningCombinationIndex, winningTileIndex }) {
    let suit = null

    const numbers = concealedCombinations.reduce((numbers, combination) => {
      combination.tiles.forEach(tile => {
        if (suit == null) suit = tile.suit

        if (tile.suit === suit && tile instanceof NumberedTile) {
          numbers[tile.number]++
        }
      })
      return numbers
    }, { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 })

    if (!containsAllChuurenPoutouNumbers(numbers)) return

    numbers[concealedCombinations[winningCombinationIndex].tiles[winningTileIndex].number]--

    return { key: 'chuuren poutou', hanValue: 0, yakumanValue: maxiYakus['chuuren-poutou'].yakuman }
  }
}

function containsAllChuurenPoutouNumbers (numbers) {
  return numbers[1] > 2 && numbers[9] > 2 && numbers[2] && numbers[3] && numbers[4] && numbers[5] && numbers[6] && numbers[7] && numbers[8]
}

export default ChuurenPoutouYaku
