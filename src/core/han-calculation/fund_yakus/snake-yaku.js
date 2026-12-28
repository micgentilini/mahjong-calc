import { Sequence } from '../../combination-classes'
import fundYakus from '../fund_yaku.json'

/**
 * Snake (scala completa 1-9)<br><br>
 *
 * Le scale 1-2-3, 4-5-6 e 7-8-9 in semi diversi danno 1 han.
 * Le tre scale dello stesso seme danno 2 han.
 * Le scale 1-2-3, 3-4-5, 5-6-7 e 7-8-9 formano un serpente incatenato:
 * 2 han in semi diversi e 3 han dello stesso seme.
 *
 * @implements HanCalculation.Yaku
 * @memberof HanCalculation
 */
class SnakeYaku {
  /** @override */
  check ({ combinations }) {
    const chiiCount = {
      dot: {},
      bamboo: {},
      character: {}
    }

    for (const combination of combinations) {
      if (combination instanceof Sequence) {
        const tile = combination.tiles[0]
        if ([1, 3, 4, 5, 7].includes(tile.number)) chiiCount[tile.suit][tile.number] = true
      }
    }

    const countsBySuit = Object.values(chiiCount)
    const chainedStarts = [1, 3, 5, 7]
    const isPureChainedSnake = countsBySuit.some(count =>
      chainedStarts.every(number => count[number])
    )
    const isChainedSnake = chainedStarts.every(number =>
      countsBySuit.some(count => count[number])
    )

    if (isPureChainedSnake) {
      const values = fundYakus.snake.chainedPure
      return { key: 'pure chained snake', hanValue: values.han, yakumanValue: values.yakuman }
    }

    if (isChainedSnake) {
      const values = fundYakus.snake.chainedMixed
      return { key: 'chained snake', hanValue: values.han, yakumanValue: values.yakuman }
    }

    const isPureSnake = countsBySuit.some(count => count[1] && count[4] && count[7])
    const isSnake = [1, 4, 7].every(number => countsBySuit.some(count => count[number]))

    if (isPureSnake) {
      const values = fundYakus.snake.pure
      return { key: 'pure snake', hanValue: values.han, yakumanValue: values.yakuman }
    }

    if (isSnake) {
      const values = fundYakus.snake.mixed
      return { key: 'snake', hanValue: values.han, yakumanValue: values.yakuman }
    }
  }
}

export default SnakeYaku
