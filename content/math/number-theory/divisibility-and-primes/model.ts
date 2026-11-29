/**
 * Divisibility and primes: the division theorem, the (extended) Euclidean algorithm, its square tiling,
 * linear Diophantine equations, the sieve of Eratosthenes and factorisation.
 * All inputs are safe integers (|n| < 2^53); the figures stay far below that.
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

/** One line a = q·b + r of the Euclidean algorithm. */
export interface EuclidStep {
  a: number
  b: number
  q: number
  r: number
}

/** The division steps of the Euclidean algorithm on a, b ≥ 1 (the last one has r = 0). */
export function euclidSteps(a: number, b: number): EuclidStep[] {
  if (a < 1 || b < 1) throw new RangeError('euclidSteps expects a, b ≥ 1')
  const steps: EuclidStep[] = []
  while (b !== 0) {
    const { q, r } = divMod(a, b)
    steps.push({ a, b, q, r })
    ;[a, b] = [b, r]
  }
  return steps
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

/** An axis-parallel square [x, x+size] × [y, y+size], tagged with the Euclid step that cut it off. */
export interface TileSquare {
  x: number
  y: number
  size: number
  step: number
}

/**
 * Greedy tiling of the rectangle [0, a] × [0, b] by squares: repeatedly cut off as many squares
 * of the shorter side as fit. Step k cuts off q_k squares of side r_{k-1}, exactly as in euclidSteps.
 */
export function squareTiling(a: number, b: number): TileSquare[] {
  const tiles: TileSquare[] = []
  // Remaining rectangle [x, x+w] × [y, y+h].
  let [x, y, w, h] = [0, 0, a, b]
  let step = 0
  while (w > 0 && h > 0) {
    if (w >= h) {
      const q = Math.floor(w / h)
      for (let k = 0; k < q; k++) tiles.push({ x: x + k * h, y, size: h, step })
      x += q * h
      w -= q * h
    } else {
      const q = Math.floor(h / w)
      for (let k = 0; k < q; k++) tiles.push({ x, y: y + k * w, size: w, step })
      y += q * w
      h -= q * w
    }
    step++
  }
  return tiles
}

/**
 * All integer solutions of a·x + b·y = n (a, b not both 0) with |x|, |y| ≤ L, sorted by x.
 * Empty when gcd(a, b) ∤ n.
 */
export function latticeSolutions(a: number, b: number, n: number, L: number): { x: number; y: number }[] {
  const { d, x: u, y: v } = extendedGcd(a, b)
  if (d === 0 || n % d !== 0) return []
  const out: { x: number; y: number }[] = []
  if (b === 0) {
    // a·x = n: x is fixed, y is free.
    const x = n / a + 0
    if (Math.abs(x) <= L) for (let y = -L; y <= L; y++) out.push({ x, y })
    return out
  }
  // General solution (x0 + t·b/d, y0 − t·a/d).
  const [x0, y0, sx, sy] = [(u * n) / d, (v * n) / d, b / d, -a / d]
  // Range of t with |x| ≤ L, then filter by |y| ≤ L.
  const t1 = (-L - x0) / sx
  const t2 = (L - x0) / sx
  for (let t = Math.ceil(Math.min(t1, t2)); t <= Math.floor(Math.max(t1, t2)); t++) {
    const x = x0 + t * sx + 0
    const y = y0 + t * sy + 0
    if (Math.abs(x) <= L && Math.abs(y) <= L) out.push({ x, y })
  }
  return out.sort((p, q) => p.x - q.x)
}

/**
 * Sieve of Eratosthenes on 0..N. Returns `crossedBy[n]` = the prime whose pass first crosses n out
 * (its smallest prime factor) for composite n ≥ 4, and 0 for primes, 0 and 1.
 * Only primes p with p² ≤ N make a pass; this is enough (Proposition: a composite n has a prime factor ≤ √n).
 */
export function sieve(N: number): Int32Array {
  const crossedBy = new Int32Array(N + 1)
  for (let p = 2; p * p <= N; p++) {
    if (crossedBy[p] !== 0) continue
    for (let m = p * p; m <= N; m += p) if (crossedBy[m] === 0) crossedBy[m] = p
  }
  return crossedBy
}

export function primesUpTo(N: number): number[] {
  const s = sieve(N)
  const out: number[] = []
  for (let n = 2; n <= N; n++) if (s[n] === 0) out.push(n)
  return out
}

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false
  for (let p = 2; p * p <= n; p++) if (n % p === 0) return false
  return true
}

/** Prime factorisation of n ≥ 1 by trial division, as [prime, exponent] pairs in increasing order. */
export function factorize(n: number): [number, number][] {
  if (!Number.isInteger(n) || n < 1) throw new RangeError('factorize expects an integer n ≥ 1')
  const out: [number, number][] = []
  for (let p = 2; p * p <= n; p++) {
    let e = 0
    while (n % p === 0) {
      n /= p
      e++
    }
    if (e > 0) out.push([p, e])
  }
  if (n > 1) out.push([n, 1])
  return out
}

/** Fibonacci numbers F_0 = 0, F_1 = 1, F_{k+1} = F_k + F_{k−1}. */
export function fibonacci(k: number): number {
  let [f0, f1] = [0, 1]
  for (let j = 0; j < k; j++) [f0, f1] = [f1, f0 + f1]
  return f0
}

/** Elements of the monoid H = {1, 5, 9, 13, …} = 1 + 4ℕ that are irreducible in H (not a product of two elements of H other than 1). */
export function hIrreducible(n: number): boolean {
  if (n % 4 !== 1 || n === 1) return false
  for (let d = 5; d * d <= n; d += 4) if (n % d === 0 && (n / d) % 4 === 1) return false
  return true
}

export type SieveCell = { n: number; status: 'unit' | 'prime' | 'open' | 'crossed'; by: number }

/**
 * The sieve of Eratosthenes on 1..N after its first `passes` passes (the passes for the primes
 * p_1 < … < p_passes). A number still open is certified prime once it is below p_{passes+1}²:
 * any composite below that square has a prime factor among p_1, …, p_passes and is already crossed out.
 */
export function sieveState(N: number, passes: number) {
  const primes = primesUpTo(Math.max(2, Math.floor(Math.sqrt(N)) + 1))
  // The passes that the sieve makes on 1..N: primes with p² ≤ N.
  const passPrimes = primes.filter((p) => p * p <= N)
  const k = Math.min(Math.max(0, passes), passPrimes.length)
  const done = passPrimes.slice(0, k)
  // Next prime to sieve with (exists even after the last pass, since primes go one beyond √N).
  const next = primesUpTo(Math.max(3, 2 * (done.at(-1) ?? 1) + 2)).find((p) => p > (done.at(-1) ?? 1))!
  const cells: SieveCell[] = []
  for (let n = 1; n <= N; n++) {
    if (n === 1) {
      cells.push({ n, status: 'unit', by: 0 })
      continue
    }
    const by = done.find((p) => n % p === 0 && n !== p) ?? 0
    cells.push({ n, by, status: by ? 'crossed' : n < next * next ? 'prime' : 'open' })
  }
  return { cells, done, next, finished: k === passPrimes.length, totalPasses: passPrimes.length }
}
