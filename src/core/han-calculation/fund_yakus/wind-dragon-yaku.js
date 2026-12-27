import { Triplet, Quad } from '../../combination-classes'
import fundYakus from '../fund_yaku.json'

/**
 *Tris di Draghi, del Proprio Vento o del Vento di Giro<br><br>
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
class WindDragonYaku {
  /** @override */
  check ({ combinations, roundWind, seatWind }) {
    const values = fundYakus['wind-dragon']
    const yaku = combinations.reduce((agg, combination) => {
      if (combination instanceof Triplet || combination instanceof Quad) {
        const tile = combination.tiles[0]

        if (tile.value === 'red') agg.push(createHanInfo('chun', values.dragon))
        else if (tile.value === 'green') agg.push(createHanInfo('hatsu', values.dragon))
        else if (tile.value === 'white') agg.push(createHanInfo('haku', values.dragon))
        else if (tile.value === roundWind || tile.value === seatWind) {
          const windValue = roundWind === seatWind ? values.doubleWind : values.wind
          agg.push(createHanInfo(mapWindKey(tile.value), windValue))
        }
      }

      return agg
    }, [])

    if (yaku.length > 0) return yaku
  }
}

function createHanInfo (key, values) {
  return { key, hanValue: values.han, yakumanValue: values.yakuman }
}

function mapWindKey (wind) {
  if (wind === 'east') return 'ton'
  else if (wind === 'south') return 'nan'
  else if (wind === 'west') return 'xia'
  else if (wind === 'north') return 'pei'
}

export default WindDragonYaku
