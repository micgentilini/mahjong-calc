class PointCalculator {
  constructor (options) {
    this.kazoeYakumanAsSanbaiman = options?.kazoeYakumanAsSanbaiman ?? true
    this.kiriageMangan = options?.kiriageMangan ?? false
  }

  calculate (fu, han, yakuman) {
    if (yakuman > 0) return yakuman * 1000
    return Math.min(fu * Math.pow(2, han), 1000)
  }
}

export default PointCalculator
