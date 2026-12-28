class PointCalculator {
  constructor (options) {
    this.kazoeYakumanAsSanbaiman = options?.kazoeYakumanAsSanbaiman ?? true
    this.kiriageMangan = options?.kiriageMangan ?? false
  }

  calculate (hand, fu, han, yakuman) {
    if (yakuman > 0) return getPointForYakuman(yakuman)
    return getPointFromManualCalculation(fu, han)
  }
}

function getPointForYakuman (yakuman) {
  return { dealer: yakuman * 1000, nonDealer: yakuman * 1000 }
}

function getPointFromManualCalculation (fu, han) {
  const basicPoints = Math.min(fu * Math.pow(2, han), 1000)
  
  return { dealer: (basicPoints), nonDealer: (basicPoints) }
}

export default PointCalculator
