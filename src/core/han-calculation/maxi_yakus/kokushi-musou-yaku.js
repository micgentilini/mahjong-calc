import { Pair, Orphan } from './../../combination-classes'
import { HonorTile } from './../../tile-classes'
import maxiYakus from '../maxi_yaku.json'

/**
 * Kokushi Musou (Thirteen Orphans)<br><br>
 *
 * A hand with one of each dragon, wind and 1 and 9 of each suit, plus an other tile to make a pair<br>
 * Worth two yakuman<br><br>
 *
 * Must be concealed: yes<br>
 * Yakuman: 2
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class KokushiMusouYaku {
  /** @override */
  check ({ concealedCombinations }) {
    const nbOfPair = concealedCombinations.filter(x => x instanceof Pair).length
    if (nbOfPair === 0) return

    const nbOfOrphan = concealedCombinations.filter(x => x instanceof Orphan).length
    if (nbOfOrphan !== 12) return

    const nbOfValidDistinctTile = concealedCombinations.reduce((tiles, combination) => {
      combination.tiles.forEach(tile => tiles.push(tile))
      return tiles
    }, [])
      .filter(tile => tile instanceof HonorTile || tile.isTerminal())
      .map(tile => `${tile.suit}.${tile.value}`)
      .filter((key, index, keys) => keys.indexOf(key) === index)
      .length

    if (nbOfValidDistinctTile !== 13) return

    return { key: 'kokushi musou', hanValue: 0, yakumanValue: maxiYakus['kokushi-musou'].yakuman }
  }
}

export default KokushiMusouYaku
