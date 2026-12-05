import { Triplet, Quad } from '../../combination-classes'

/**
 * San Ankou (Tre tris nascosti)<br><br>
 *
 * Tre tris interamente pescati danno diritto ad 1 han.
 * Il poker eventualmente pescato ed esposto fa perdere il diritto a questo yaku).<br><br>
 *
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class SanankouYaku {
  /** @override */
  check ({ concealedCombinations, winningCombinationIndex, winningType }) {
    const nbAnkouOrAnkan = concealedCombinations.reduce((agg, combination, combinationIndex) => {
      if (
        (combination instanceof Triplet || combination instanceof Quad) &&
        (combinationIndex !== winningCombinationIndex || winningType === 'tsumo')
      ) {
        agg++
      }

      return agg
    }, 0)

    if (nbAnkouOrAnkan === 3) return { key: 'sanankou', hanValue: 1, yakumanValue: 0 }
  }
}

export default SanankouYaku
