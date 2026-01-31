export const MAX_PER_ROUND = 33

export function computeInRound(count, max = MAX_PER_ROUND) {
  return ((count % max) + max) % max
}

export function computeProgress(count, max = MAX_PER_ROUND) {
  return computeInRound(count, max) / max
}
