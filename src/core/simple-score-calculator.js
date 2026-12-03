export default function calculateSimpleScore (fu, han, yakuman) {
  const score = yakuman > 0
    ? yakuman
    : Math.min(fu * (2 ** han), 1000)
  return Math.round(score / 10) * 10
}
