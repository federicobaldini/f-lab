import { describe, expect, it } from 'vitest'
import { abs, add, c, type C, sub } from '@/numerics/complex'
import { arcIntegral, COT_BOUND, enclosedResidueSum, halfPlaneById, halfPlanePresets, panelsFor, piCot, segmentIntegral, seriesById, seriesPresets, square, squareBound, squareIntegral, symmetricPartialSum } from './model'

const close = (a: C, b: C, tol: number) => expect(abs(sub(a, b))).toBeLessThan(tol)

describe('half-plane contours', () => {
  it('segment + arc = 2πi Σ enclosed residues, for every preset, k and R > 1', () => {
    for (const p of halfPlanePresets) {
      for (const k of p.id === 'fourier' ? [-1.5, 0, 0.5, 2] : [0]) {
        const f = p.f(k)
        for (const R of [1.5, 4, 12]) {
          const total = add(segmentIntegral(f, R, panelsFor(R, k)), arcIntegral(f, R, panelsFor(R, k)))
          const scaleTol = Math.max(1, abs(total))
          close(total, enclosedResidueSum(p, k, R), 1e-10 * scaleTol)
        }
      }
    }
  })
  it('the arc obeys its bound, and vanishes when it should', () => {
    for (const [id, k] of [['rational', 0], ['fourier', 1], ['fourier', -1], ['slow', 0]] as const) {
      const p = halfPlaneById(id)
      for (const R of [2, 8, 30]) {
        expect(abs(arcIntegral(p.f(k), R, panelsFor(R, k)))).toBeLessThanOrEqual(p.arcBound(R, k) * (1 + 1e-9))
      }
    }
    expect(abs(arcIntegral(halfPlaneById('rational').f(0), 30))).toBeLessThan(1e-3)
    expect(abs(arcIntegral(halfPlaneById('fourier').f(1), 30, panelsFor(30, 1)))).toBeLessThan(5e-3)
    // z/(1+z²): the arc tends to iπ, not 0
    close(arcIntegral(halfPlaneById('slow').f(0), 1000, 400), c(0, Math.PI), 1e-5)
  })
  it('real-line integrals: π/√2 and π e^{−|k|}; closing upward with k < 0 gives the wrong value', () => {
    close(segmentIntegral(halfPlaneById('rational').f(0), 200, 2000), c(Math.PI / Math.SQRT2), 1e-6)
    const four = halfPlaneById('fourier')
    for (const k of [0.5, 2, -1]) {
      close(segmentIntegral(four.f(k), 300, panelsFor(300, k)), four.lineLimit(k), 2e-4)
    }
    // the residue in the upper half-plane is π e^{−k} = π e^{|k|} for k = −1 ≠ π e^{−1}
    expect(enclosedResidueSum(four, -1, 2).re).toBeCloseTo(Math.PI * Math.E, 12)
  })
})

describe('series by π cot πz', () => {
  it('|π cot πz| ≤ π coth(π/2) on the squares C_N', () => {
    for (const N of [1, 5, 20]) {
      const v = square(N)
      for (let e = 0; e < 4; e++) {
        for (let t = 0; t <= 1; t += 0.01) {
          const z = add(v[e]!, { re: (v[(e + 1) % 4]!.re - v[e]!.re) * t, im: (v[(e + 1) % 4]!.im - v[e]!.im) * t })
          expect(abs(piCot(z))).toBeLessThanOrEqual(COT_BOUND * (1 + 1e-12))
        }
      }
    }
  })
  it('(1/2πi)∮_{C_N} = partial sum + residues at the poles of f, and tends to 0', () => {
    for (const p of seriesPresets) {
      const a = 0.7
      for (const N of [3, 10, 30]) {
        const lhs = squareIntegral(p, a, N)
        close(lhs, c(symmetricPartialSum(p, a, N) + p.residueAtPolesOfF(a)), 1e-9)
      }
      expect(abs(squareIntegral(p, a, 30))).toBeLessThan(0.1)
      for (const N of [1, 4, 30]) expect(abs(squareIntegral(p, a, N))).toBeLessThanOrEqual(squareBound(p, a, N))
    }
  })
  it('Basel: Σ 1/n² = π²/6, and Σ 1/(n² + a²) = (π/a) coth(πa)', () => {
    const b = seriesById('basel')
    expect(b.exactSum(0) / 2).toBeCloseTo(Math.PI ** 2 / 6, 14)
    expect(symmetricPartialSum(b, 0, 100000) / 2).toBeCloseTo(Math.PI ** 2 / 6, 4)
    const s = seriesById('shifted')
    expect(symmetricPartialSum(s, 0.7, 100000)).toBeCloseTo(s.exactSum(0.7), 4)
  })
})
