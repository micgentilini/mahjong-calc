import { Triplet, Quad } from './../../combination-classes'

/**
 *Yakuhai (Tris di Draghi, del Proprio Vento o del Vento di Giro)<br><br>
 *
 * Il tris o il poker del proprio vento dà diritto ad 1 Han.<br>
 * Il tris o poker del vento di giro (o di round) dà diritto ad 1 Han.<br>
 * Nel caso in cui il vento di giro corrisponda al proprio vento si ottengono in totale 2 han.<br>
 * Ogni tris o poker di un Drago dà diritto ad 1 han.<br>
 *
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class YakuhaiYaku {
  /** @override */
  check ({ combinations, roundWind, seatWind }) {
    const yaku = combinations.reduce((agg, combination) => {
      if (combination instanceof Triplet || combination instanceof Quad) {
        const tile = combination.tiles[0]

        if (tile.value === 'red') agg.push({ key: 'chun', hanValue: 1, yakumanValue: 0 })
        else if (tile.value === 'green') agg.push({ key: 'hatsu', hanValue: 1, yakumanValue: 0 })
        else if (tile.value === 'white') agg.push({ key: 'haku', hanValue: 1, yakumanValue: 0 })
        else if (tile.value === roundWind || tile.value === seatWind) {
          agg.push({ key: mapWindKey(tile.value), hanValue: roundWind === seatWind ? 2 : 1, yakumanValue: 0 })
        }
      }

      return agg
    }, [])

    if (yaku.length > 0) return yaku
  }
}

function mapWindKey (wind) {
  if (wind === 'east') return 'ton'
  else if (wind === 'south') return 'nan'
  else if (wind === 'west') return 'xia'
  else if (wind === 'north') return 'pei'
}

export default YakuhaiYaku
