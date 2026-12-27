import fundYakus from '../fund_yaku.json'

const flowersBySeat = {
  east: 'plum',
  south: 'orchid',
  west: 'chrysanthemum',
  north: 'bamboo'
}

const seasonsBySeat = {
  east: 'spring',
  south: 'summer',
  west: 'autumn',
  north: 'winter'
}

const flowers = Object.values(flowersBySeat)
const seasons = Object.values(seasonsBySeat)

/**
 * Proprio Fiore e Bouquet<br><br>
 * 
 * Il proprio Fiore o la propria Stagione danno diritto ad 1 Han<br>
 * L’insieme dei 4 Fiori o delle 4 Stagioni dà diritto ad 1 Han<br>
 * Questa combinazione include lo yaku del proprio Fiore o Stagione<br>
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class FlowerSeasonYaku {
  /** @override */
  check ({ bonuses, seatWind }) {
    const values = fundYakus['flower-season']
    const yaku = []
    const hasFlowerBouquet = hasAllBonusTiles(bonuses, 'flower', flowers)
    const hasSeasonBouquet = hasAllBonusTiles(bonuses, 'season', seasons)

    if (!hasFlowerBouquet && bonuses.some(tile => tile.suit === 'flower' && tile.value === flowersBySeat[seatWind])) {
      yaku.push(createHanInfo('own flower', values.ownFlower))
    }

    if (!hasSeasonBouquet && bonuses.some(tile => tile.suit === 'season' && tile.value === seasonsBySeat[seatWind])) {
      yaku.push(createHanInfo('own season', values.ownSeason))
    }

    if (hasFlowerBouquet) {
      yaku.push(createHanInfo('flower bouquet', values.flowerBouquet))
    }

    if (hasSeasonBouquet) {
      yaku.push(createHanInfo('season bouquet', values.seasonBouquet))
    }

    if (yaku.length > 0) return yaku
  }
}

function hasAllBonusTiles (bonuses, suit, values) {
  const ownedValues = new Set(bonuses.filter(tile => tile.suit === suit).map(tile => tile.value))
  return values.every(value => ownedValues.has(value))
}

function createHanInfo (key, values) {
  return { key, hanValue: values.han, yakumanValue: values.yakuman }
}

export default FlowerSeasonYaku
