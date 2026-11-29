import { describe, expect, it } from 'vitest'
import { abs, c, cos, exp, sin, sub } from '@/numerics/complex'
import { evalPartialSum, partialSumExpr, partialSums, presetById, radiusEstimate, referenceSum, szegoCurve, szegoModulus } from './model'

const geo = presetById('geometric')
const lg = presetById('log')
const lor = presetById('lorentz')
const ex = presetById('exp')
const lac = presetById('lacunary')

describe('partial sums', () => {
  it('Horner and running sums agree', () => {
    const z = c(0.3, -0.7)
    const run = partialSums(ex.coeff, z, 25)
    expect(abs(sub(run[25]!, evalPartialSum(ex.coeff, z, 25)))).toBeLessThan(1e-14)
  })
  it('geometric series: S_N − 1/(1−z) = −z^{N+1}/(1−z) exactly', () => {
    const z = c(0.55, 0.45)
    for (const N of [5, 20, 60]) {
      const err = abs(sub(evalPartialSum(geo.coeff, z, N), geo.sum!(z)))
      expect(err).toBeCloseTo(abs(z) ** (N + 1) / abs(sub(c(1), z)), 12)
    }
  })
  it('log series converges to Log(1+z) inside the disc with error ≤ |z|^{N+1}/((N+1)(1−|z|))', () => {
    const z = c(-0.4, 0.6)
    const r = abs(z)
    for (const N of [10, 40]) {
      const err = abs(sub(evalPartialSum(lg.coeff, z, N), lg.sum!(z)))
      expect(err).toBeLessThanOrEqual(r ** (N + 1) / ((N + 1) * (1 - r)))
    }
  })
  it('Abel: at z = 1 the log series converges to log 2 with error ≤ 1/(N+1)', () => {
    for (const N of [10, 100, 1000]) {
      expect(Math.abs(evalPartialSum(lg.coeff, c(1), N).re - Math.LN2)).toBeLessThanOrEqual(1 / (N + 1))
    }
  })
  it('Σ zⁿ/n! equals e^x(cos y + i sin y), and its even/odd parts at iθ are cos θ, sin θ', () => {
    for (const z of [c(1, 2), c(-3, 0.5), c(0, 4)]) {
      expect(abs(sub(evalPartialSum(ex.coeff, z, 60), exp(z)))).toBeLessThan(1e-12 * Math.max(1, abs(exp(z))))
    }
    const t = 2.3
    const E = evalPartialSum(ex.coeff, c(0, t), 60)
    expect(E.re).toBeCloseTo(Math.cos(t), 13)
    expect(E.im).toBeCloseTo(Math.sin(t), 13)
    expect(abs(sub(cos(c(t)), c(Math.cos(t))))).toBe(0)
    expect(abs(sub(sin(c(t)), c(Math.sin(t))))).toBe(0)
  })
  it('1/(1+x²): converges at x = 0.9, terms blow up at x = 1.1 while the function stays bounded', () => {
    expect(abs(sub(evalPartialSum(lor.coeff, c(0.9), 400), lor.sum!(c(0.9))))).toBeLessThan(1e-15)
    const terms = partialSums(lor.coeff, c(1.1), 200)
    expect(abs(sub(terms[200]!, terms[199]!))).toBeGreaterThan(1e7)
    expect(abs(lor.sum!(c(1.1)))).toBeLessThan(1)
  })
})

describe('radius of convergence', () => {
  it('finite-section root test approaches the Cauchy–Hadamard radius', () => {
    expect(radiusEstimate(geo.coeff, 200)).toBeCloseTo(1, 12)
    expect(radiusEstimate(lg.coeff, 4000)).toBeCloseTo(1, 2)
    expect(radiusEstimate(lor.coeff, 200)).toBeCloseTo(1, 12)
    expect(radiusEstimate(lac.coeff, 200)).toBeCloseTo(1, 12)
    expect(radiusEstimate(ex.coeff, 150)).toBeGreaterThan(25)
    expect(radiusEstimate(presetById('factorial').coeff, 150)).toBeLessThan(0.05)
  })
})

describe('natural boundary of Σ z^{2^k}', () => {
  it('|f(rζ)| → ∞ as r → 1 along radii to 2^m-th roots of unity', () => {
    const zeta = c(Math.cos((2 * Math.PI * 3) / 8), Math.sin((2 * Math.PI * 3) / 8))
    const f = (r: number) => evalPartialSum(lac.coeff, c(r * zeta.re, r * zeta.im), 1 << 20)
    // f(rζ) = (ζ + ζ² + ζ⁴) + Σ_{k≥3} r^{2^k}: the tail grows without bound.
    const a = abs(f(0.99))
    const b = abs(f(0.9999))
    expect(b).toBeGreaterThan(a + 4)
  })
})

describe('expressions for the phase portrait', () => {
  it('Horner expression has the right shape and literals', () => {
    expect(partialSumExpr(geo.coeff, 2)).toBe('1 + z*(1 + z*(1))')
    expect(partialSumExpr(ex.coeff, 3, 3)).toBe('1 + (3*z)*(1 + (3*z)*(0.5 + (3*z)*(0.16666666666666666)))')
    expect(partialSumExpr((n) => (n === 0 ? 2.4329020081766400e18 : 1e-30), 1)).toBe('2432902008176640000 + z*(1e-30)')
  })
})

describe('Szegő curve', () => {
  it('lies in the closed unit disc and satisfies |z e^{1−z}| = 1', () => {
    for (const z of szegoCurve(60)) {
      expect(abs(z)).toBeLessThanOrEqual(1 + 1e-12)
      expect(szegoModulus(z)).toBeCloseTo(1, 10)
    }
  })
  it('passes through 1 and crosses the negative axis at −W(1/e) ≈ −0.2785', () => {
    const pts = szegoCurve(240)
    expect(abs(sub(pts[0]!, c(1)))).toBeLessThan(1e-7)
    // At θ = π: log r + 1 + r = 0, i.e. r e^{r} = 1/e, so r = W(1/e) = 0.278464542761…
    expect(pts[120]!.re).toBeCloseTo(-0.278464542761, 9)
  })
})

describe('reference sum', () => {
  it('closed form inside, long partial sum when there is none, null outside', () => {
    expect(referenceSum(geo, c(0.5))!.re).toBeCloseTo(2, 14)
    expect(referenceSum(geo, c(1.5))).toBeNull()
    expect(referenceSum(geo, c(1))).toBeNull()
    // Σ (1/2)^{2^k} = 0.5 + 0.25 + 0.0625 + 0.00390625 + …
    expect(referenceSum(lac, c(0.5))!.re).toBeCloseTo(0.8164215090218931, 14)
  })
})
