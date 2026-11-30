/** Sample grids for plots. Pure logic, no Vue. */

/** n ≥ 2 points from a to b (both > 0), evenly spaced in log x; the first is a and the last is b. */
export const logSpaced = (a: number, b: number, n: number): number[] => Array.from({ length: n }, (_, j) => a * (b / a) ** (j / (n - 1)))
