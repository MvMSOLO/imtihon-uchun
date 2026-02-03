export function inRound(count, max) {
  return ((count % max) + max) % max
}
