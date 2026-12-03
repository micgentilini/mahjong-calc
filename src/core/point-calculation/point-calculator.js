class PointCalculator {
  constructor (options) {
    this.kazoeYakumanAsSanbaiman = options?.kazoeYakumanAsSanbaiman ?? true
    this.kiriageMangan = options?.kiriageMangan ?? false
  }

  calculate (hand, fu, han, yakuman) {
    if (yakuman > 0) return getPointForYakuman(hand, yakuman)
    return getPointFromManualCalculation(hand, fu, han)
  }
}

function getPointForYakuman (hand, yakuman) {
  return multiplyBy(yakuman, multiplyBy(4, (getPointForMangan(hand))))
}

function getPointForMangan (hand) {
  if (hand.seatWind === 'east' && hand.winningType === 'tsumo') return { nonDealer: 4000 }
  if (hand.seatWind === 'east' && hand.winningType === 'ron') return { discard: 12000 }
  if (hand.seatWind !== 'east' && hand.winningType === 'tsumo') return { dealer: 4000, nonDealer: 2000 }
  if (hand.seatWind !== 'east' && hand.winningType === 'ron') return { discard: 8000 }
}

function getPointFromManualCalculation (hand, fu, han) {
  const basicPoints = Math.min(fu * Math.pow(2, han), 1000)
  
  if (hand.seatWind === 'east') {
    return { dealer: roundToTheTens(basicPoints * 2), nonDealer: roundToTheTens(basicPoints * 2) }
  }

  if (hand.seatWind !== 'east') {
    return { dealer: roundToTheTens(basicPoints * 2), nonDealer: roundToTheTens(basicPoints) }
  }
}

function roundToTheTens (value) {
  return Math.round(value / 10) * 10
}

function multiplyBy (factor, source) {
  if (source.discard != null) {
    return { discard: source.discard * factor }
  }

  if (source.nonDealer != null && source.dealer == null) {
    return { nonDealer: source.nonDealer * factor }
  }

  return { dealer: source.dealer * factor, nonDealer: source.nonDealer * factor }
}

export default PointCalculator
