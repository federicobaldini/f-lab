/**
 * Integer arithmetic for number-theory models: the division theorem, gcd and Bézout coefficients.
 * All inputs are safe integers (|n| < 2^53). Pure logic, no Vue.
 */

/** Quotient and remainder with 0 ≤ r < |b| (the division theorem), for any integer a and b ≠ 0. */
export function divMod(a: number, b: number): { q: number; r: number } {
  if (b === 0) throw new RangeError('division by zero')
  const m = Math.abs(b)
  const r = ((a % m) + m) % m
  return { q: (a - r) / b, r }
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b !== 0) [a, b] = [b, a % b]
  return a
}

/** d = gcd(a, b) ≥ 0 together with Bézout coefficients: a·x + b·y = d. */
export function extendedGcd(a: number, b: number): { d: number; x: number; y: number } {
  // Invariants: a·x0 + b·y0 = r0 and a·x1 + b·y1 = r1.
  let [r0, r1] = [a, b]
  let [x0, x1] = [1, 0]
  let [y0, y1] = [0, 1]
  while (r1 !== 0) {
    const { q, r } = divMod(r0, r1)
    ;[r0, r1] = [r1, r]
    ;[x0, x1] = [x1, x0 - q * x1]
    ;[y0, y1] = [y1, y0 - q * y1]
  }
  // `+ 0` turns −0 into 0.
  return r0 < 0 ? { d: -r0, x: -x0 + 0, y: -y0 + 0 } : { d: r0, x: x0 + 0, y: y0 + 0 }
}
