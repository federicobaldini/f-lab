/** The middle-thirds Cantor set: shared by the topology and integration modules. */

/** The 2^n closed intervals of C_n, as [left, right] pairs. */
export function cantorLevel(n: number): [number, number][] {
  let intervals: [number, number][] = [[0, 1]]
  for (let k = 0; k < n; k++) {
    const next: [number, number][] = []
    for (const [a, b] of intervals) {
      const w = (b - a) / 3
      next.push([a, a + w], [b - w, b])
    }
    intervals = next
  }
  return intervals
}
