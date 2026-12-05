import { Triplet, Quad } from '../../combination-classes'

/**
 * Suu Ankou (Quattro tris nascosti)<br><br>
 *
 * Quattro tris interamente pescati danno diritto a 2 han.
 * Il poker eventualmente pescato ed esposto fa perdere il diritto a questo yaku.
 * Questa combinazione include lo han per Tre Tris Nascosti.<br><br>
 *
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class SuuankouYaku {
  /** @override */
  check (hand) {
    const nbOfConcealedPonOrKan = hand.concealedCombinations.filter((x, i) =>
      (x instanceof Triplet || x instanceof Quad) &&
      (i !== hand.winningCombinationIndex || hand.winningType === 'tsumo')
    ).length

    if (nbOfConcealedPonOrKan === 4) {
      return { key: 'suuankou', hanValue: 2, yakumanValue: 0}
    }
  }
}

export default SuuankouYaku
