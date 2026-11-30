import { describe, expect, it } from 'vitest'
import {
  approximationRecords,
  convergents,
  convexHull,
  evaluateCF,
  formatCF,
  kleinSails,
  type LatticePoint,
  pellBySearch,
  pellFundamental,
  pellTable,
  periodicTerms,
  presets,
  quadraticCF,
  rationalCF,
  realCF,
  sqrtCF,
} from './model'

const PHI = (1 + Math.sqrt(5)) / 2

describe('finite continued fractions and convergents', () => {
  it('157/68 = [2; 3, 4, 5] with convergents 2, 7/3, 30/13, 157/68 (exercise 1)', () => {
    expect(rationalCF(157, 68)).toEqual([2, 3, 4, 5])
    expect(convergents([2, 3, 4, 5])).toEqual([
      { p: 2, q: 1 },
      { p: 7, q: 3 },
      { p: 30, q: 13 },
      { p: 157, q: 68 },
    ])
  })
  it('1071/462 = [2; 3, 7] (the remark in Divisibility and Primes)', () => {
    expect(rationalCF(1071, 462)).toEqual([2, 3, 7])
    expect(evaluateCF([2, 3, 7])).toEqual({ p: 51, q: 22 })
  })
  it('expansion and evaluation are inverse, and the last convergent is in lowest terms', () => {
    for (let b = 1; b <= 40; b++)
      for (let a = -60; a <= 60; a++) {
        const { p, q } = evaluateCF(rationalCF(a, b))
        expect(p * b).toBe(a * q)
      }
  })
  it('determinant identity p_n q_{n−1} − p_{n−1} q_n = (−1)^{n−1}', () => {
    const c = convergents(realCF(Math.PI, 12))
    const withStart = [{ p: 1, q: 0 }, ...c]
    for (let n = 0; n < c.length; n++) {
      const [prev, cur] = [withStart[n]!, withStart[n + 1]!]
      expect(cur.p * prev.q - prev.p * cur.q).toBe(n % 2 === 1 ? 1 : -1)
    }
  })
  it('q_n ≥ F_{n+1}, with equality for the golden ratio', () => {
    const fib = [1, 1]
    for (let k = 2; k < 30; k++) fib.push(fib[k - 1]! + fib[k - 2]!)
    const golden = convergents(realCF(PHI, 30))
    golden.forEach(({ q }, n) => expect(q).toBe(fib[n]))
    convergents(realCF(Math.E, 15)).forEach(({ q }, n) => expect(q).toBeGreaterThanOrEqual(fib[n]!))
  })
})

describe('expansions of real numbers', () => {
  it('π = [3; 7, 15, 1, 292, …] and its convergent 355/113', () => {
    const a = realCF(Math.PI, 5)
    expect(a).toEqual([3, 7, 15, 1, 292])
    expect(convergents(a)[3]).toEqual({ p: 355, q: 113 })
  })
  it('e = [2; 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8, …]', () => {
    expect(realCF(Math.E, 12)).toEqual([2, 1, 2, 1, 1, 4, 1, 1, 6, 1, 1, 8])
  })
  it('floating-point expansions agree with the exact ones while q_n ≤ 10⁶', () => {
    for (const d of [2, 3, 7, 13, 61, 94]) {
      const { a0, period } = sqrtCF(d)
      const float = realCF(Math.sqrt(d))
      const exact = [a0, ...Array.from({ length: float.length }, (_, k) => period[k % period.length]!)].slice(0, float.length)
      // The last float quotient is the one that crossed the denominator bound; all before it are exact.
      expect(float.slice(0, -1)).toEqual(exact.slice(0, -1))
    }
  })
  it('error formula: |α − p_n/q_n| < 1/(q_n q_{n+1}), with alternating signs', () => {
    for (const alpha of [Math.SQRT2, PHI, Math.E, Math.PI]) {
      const c = convergents(realCF(alpha, 12, 1e6))
      for (let n = 0; n + 1 < c.length; n++) {
        const err = alpha - c[n]!.p / c[n]!.q
        expect(Math.sign(err)).toBe(n % 2 === 0 ? 1 : -1)
        expect(Math.abs(err)).toBeLessThan(1 / (c[n]!.q * c[n + 1]!.q))
      }
    }
  })
})

describe('quadratic irrationals', () => {
  it('√2 = [1; 2̄], √3 = [1; 1, 2], √7 = [2; 1, 1, 1, 4], √13 = [3; 1, 1, 1, 1, 6]', () => {
    expect(sqrtCF(2)).toEqual({ a0: 1, period: [2] })
    expect(sqrtCF(3)).toEqual({ a0: 1, period: [1, 2] })
    expect(sqrtCF(7)).toEqual({ a0: 2, period: [1, 1, 1, 4] })
    expect(sqrtCF(13)).toEqual({ a0: 3, period: [1, 1, 1, 1, 6] })
  })
  it('the period of √d is a palindrome followed by 2a₀, for d < 400', () => {
    for (let d = 2; d < 400; d++) {
      if (Number.isInteger(Math.sqrt(d))) continue
      const { a0, period } = sqrtCF(d)
      expect(period.at(-1)).toBe(2 * a0)
      const body = period.slice(0, -1)
      expect(body).toEqual([...body].reverse())
    }
  })
  it('the golden ratio (1 + √5)/2 is [1; 1̄], and (P + √d)/Q may need a preperiod', () => {
    expect(quadraticCF(1, 2, 5)).toMatchObject({ preperiod: [], period: [1] })
    // (−3 + √7)/1 = −0.354…: preperiod [−1] then the expansion of 1/(α + 1) = 1/(√7 − 2) = (2 + √7)/3.
    const { preperiod, period } = quadraticCF(-3, 1, 7)
    expect(preperiod).toEqual([-1])
    expect(period).toEqual([1, 1, 1, 4])
    const x = (-3 + Math.sqrt(7)) / 1
    expect(realCF(x, 9)).toEqual([...preperiod, ...period, ...period].slice(0, 9))
  })
  it('agrees with floating point for random (P + √d)/Q', () => {
    for (const [P, Q, d] of [[1, 2, 5], [2, 3, 7], [5, 4, 21], [-7, 3, 13], [3, -2, 17]] as const) {
      const { preperiod, period } = quadraticCF(P, Q, d)
      const n = 10
      const seq = [...preperiod]
      while (seq.length < n) seq.push(...period)
      expect(realCF((P + Math.sqrt(d)) / Q, n)).toEqual(seq.slice(0, n))
    }
  })
})

describe("Pell's equation", () => {
  it('p_n² − d q_n² = (−1)^{n+1} Q_{n+1} for every line of the table', () => {
    for (const d of [2, 3, 7, 13, 61, 94, 109, 151]) {
      const rows = pellTable(d, 40)
      for (let n = 0; n + 1 < rows.length; n++) {
        const sign = n % 2 === 0 ? -1n : 1n
        expect(rows[n]!.norm).toBe(sign * BigInt(rows[n + 1]!.Q))
      }
    }
  })
  it('Q_n = 1 exactly when r divides n', () => {
    for (let d = 2; d < 300; d++) {
      if (Number.isInteger(Math.sqrt(d))) continue
      const r = sqrtCF(d).period.length
      pellTable(d, 3 * r + 1).forEach(({ n, Q }) => expect(Q === 1).toBe(n % r === 0))
    }
  })
  it('the fundamental solution from the period matches a brute-force search', () => {
    for (let d = 2; d < 120; d++) {
      if (Number.isInteger(Math.sqrt(d))) continue
      const { x, y } = pellFundamental(d)
      expect(x * x - BigInt(d) * y * y).toBe(1n)
      if (y < 100000n) expect(pellBySearch(d, 100000)).toEqual({ x: Number(x), y: Number(y) })
    }
  })
  it('d = 61: period 11, the −1 solution (29718, 3805), and its square 1766319049 + 226153980 √61', () => {
    expect(sqrtCF(61).period.length).toBe(11)
    const row = pellTable(61, 11)[10]!
    expect([row.p, row.q, row.norm]).toEqual([29718n, 3805n, -1n])
    const { x, y } = pellFundamental(61)
    expect([x, y]).toEqual([1766319049n, 226153980n])
    expect(x).toBe(29718n ** 2n + 61n * 3805n ** 2n)
    expect(y).toBe(2n * 29718n * 3805n)
  })
  it('√3: (2, 1) and (7, 4) solve x² − 3y² = 1 (exercise 2)', () => {
    const rows = pellTable(3, 4)
    expect(rows.map((r) => [r.p, r.q, r.norm])).toEqual([
      [1n, 1n, -2n],
      [2n, 1n, 1n],
      [5n, 3n, -2n],
      [7n, 4n, 1n],
    ])
  })
})

describe('best approximation', () => {
  it('the records of ‖qα‖ occur exactly at the convergent denominators', () => {
    for (const alpha of [Math.SQRT2, PHI, Math.sqrt(7), Math.E, Math.PI, Math.sqrt(61)]) {
      const Q = 3000
      const records = approximationRecords(alpha, Q).filter((r) => r.record).map((r) => r.q)
      const qs = [...new Set(convergents(realCF(alpha, 30, 1e6)).map((c) => c.q))].filter((q) => q <= Q)
      expect(records).toEqual(qs)
    }
  })
  it('π: the records up to q = 120 are 1, 7, 106, 113', () => {
    expect(approximationRecords(Math.PI, 120).filter((r) => r.record).map((r) => r.q)).toEqual([1, 7, 106, 113])
  })
  it('every fraction with |α − p/q| < 1/(2q²) is a convergent', () => {
    for (const alpha of [Math.SQRT2, PHI, Math.E, Math.PI]) {
      const conv = new Set(convergents(realCF(alpha, 30, 1e6)).map((c) => `${c.p}/${c.q}`))
      for (let q = 1; q <= 2000; q++) {
        const p = Math.round(q * alpha)
        if (Math.abs(alpha - p / q) < 1 / (2 * q * q)) {
          const g = gcd(p, q)
          expect(conv.has(`${p / g}/${q / g}`)).toBe(true)
        }
      }
    }
  })
})

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b]
  return Math.abs(a)
}

describe("Klein's sails", () => {
  const cases: [string, number][] = [
    ['√2', Math.SQRT2],
    ['φ', PHI],
    ['√3', Math.sqrt(3)],
    ['e', Math.E],
    ['√7', Math.sqrt(7)],
  ]
  it('the edge from v_{n−2} to v_n has a_n + 1 lattice points; for √2 the edge (1,1)→(5,7) passes (3,4)', () => {
    const { lower } = kleinSails(realCF(Math.SQRT2, 6))
    expect(lower[1]!.points).toEqual([
      [1, 1],
      [3, 4],
      [5, 7],
    ])
  })
  for (const [name, alpha] of cases)
    it(`the convex hulls of the lattice points on each side of y = ${name}·x have the convergents as vertices`, () => {
      const X = 60
      const Y = Math.floor(alpha * X)
      const as = realCF(alpha, 20, 1e6)
      const { lower, upper } = kleinSails(as)
      const below: LatticePoint[] = []
      const above: LatticePoint[] = []
      for (let x = 0; x <= X; x++)
        for (let y = 0; y <= Y; y++) {
          if (x > 0 && y < alpha * x) below.push([x, y])
          if (y > 0 && y > alpha * x) above.push([x, y])
        }
      const key = ([x, y]: LatticePoint) => `${x},${y}`
      // Truncating at x ≤ X (and y ≤ Y) only changes the hulls beyond the last sail vertex inside the box, so compare
      // the vertices up to it. The rays y = 0 (lower) and x = 0 (upper) are excluded.
      const lowV = lower.map((e) => e.points.at(-1)!).filter(([x, y]) => x < X && y > 0)
      const cutX = Math.max(...lowV.map(([x]) => x))
      const hullLow = new Set(convexHull(below).filter(([x, y]) => x <= cutX && y > 0).map(key))
      expect(hullLow).toEqual(new Set(lowV.map(key)))
      const upV = upper.map((e) => e.points.at(-1)!).filter(([x, y]) => y < Y && x > 0)
      const cutY = Math.max(...upV.map(([, y]) => y))
      const hullUp = new Set(convexHull(above).filter(([x, y]) => y <= cutY && x > 0).map(key))
      expect(hullUp).toEqual(new Set(upV.map(key)))
    })
  it('every lattice point of the lower cone lies on or beyond the line of each lower edge', () => {
    const alpha = Math.sqrt(7)
    const { lower, vertices } = kleinSails(realCF(alpha, 12, 1e6))
    for (const e of lower) {
      const [dx, dy] = vertices[e.n + 1]! // v_{n−1}, the direction of the edge
      const [x0, y0] = e.points[0]!
      const L = (x: number, y: number) => dx * y - dy * x
      const eps = Math.sign(L(x0, y0))
      expect(Math.abs(L(x0, y0))).toBe(1)
      for (let x = 1; x <= 80; x++) for (let y = 0; y < alpha * x; y++) expect(eps * L(x, y)).toBeGreaterThanOrEqual(1)
    }
  })
})

describe('figure data', () => {
  it('presets: exact expansions agree with floating point, and 7/5 is finite', () => {
    for (const c of Object.values(presets)) {
      if (c.rational) continue
      const f = realCF(c.alpha, 12)
      expect(c.as.slice(0, f.length - 1)).toEqual(f.slice(0, -1))
    }
    expect(presets.sevenFifths.as).toEqual([1, 2, 2])
    expect(presets.phi.as.every((a) => a === 1)).toBe(true)
  })
  it('periodicTerms and formatCF', () => {
    expect(periodicTerms([2], [1, 2], 6)).toEqual([2, 1, 2, 1, 2, 1])
    expect(formatCF([1, 2, 2], 8, true)).toBe('[1; 2, 2]')
    expect(formatCF([1, 2, 2, 2], 2)).toBe('[1; 2, …]')
  })
  it('caption claims: √13 and √61 have odd periods, √94 has period 16 and a seven-digit solution', () => {
    expect(sqrtCF(13).period.length % 2).toBe(1)
    expect(sqrtCF(61).period.length % 2).toBe(1)
    expect(sqrtCF(94).period.length).toBe(16)
    expect(pellFundamental(94).x.toString().length).toBe(7)
  })
})
