import { describe, expect, it } from 'vitest'
import { integrateReal } from '@/numerics/quadrature'
import {
  crossesPole,
  denominator,
  evaluate,
  evaluateDecomposition,
  J,
  partialFractions,
  primitive,
  rationalPresets,
  texDecomposition,
  texNumber,
  wallisIntegral,
  wallisProduct,
} from './model'

const preset = (id: string) => rationalPresets.find((p) => p.id === id)!

describe('partial fractions', () => {
  it('the decomposition reproduces P/Q away from the poles', () => {
    for (const { id, r } of rationalPresets) {
      const D = partialFractions(r)
      for (const x of [-2.7, -0.31, 0.43, 1.9, 2.6]) expect(evaluateDecomposition(D, x), `${id} x=${x}`).toBeCloseTo(evaluate(r, x), 12)
    }
  })
  it('known decompositions', () => {
    const simple = partialFractions(preset('simple').r)
    expect(simple.linear.map((t) => t.A)).toEqual([expect.closeTo(-0.5, 14), expect.closeTo(0.5, 14)])
    // (x + 2)/(x(x − 1)²) = 2/x − 2/(x − 1) + 3/(x − 1)²
    const dbl = partialFractions(preset('double').r)
    expect(dbl.linear.map((t) => t.A)).toEqual([expect.closeTo(2, 12), expect.closeTo(-2, 12), expect.closeTo(3, 12)])
    // x⁴/(x² + 1) = x² − 1 + 1/(x² + 1)
    const imp = partialFractions(preset('improper').r)
    expect(imp.poly).toEqual([expect.closeTo(-1, 14), expect.closeTo(0, 14), expect.closeTo(1, 14)])
    expect(imp.quadratic[0]!.C).toBeCloseTo(1, 14)
    // 1/(x³ + 1) = (1/3)/(x + 1) + (−x/3 + 2/3)/(x² − x + 1)
    const cub = partialFractions(preset('cubic').r)
    expect(cub.linear[0]!.A).toBeCloseTo(1 / 3, 14)
    expect(cub.quadratic[0]!.B).toBeCloseTo(-1 / 3, 14)
    expect(cub.quadratic[0]!.C).toBeCloseTo(2 / 3, 14)
  })
  it('cover-up rule: at a simple pole a, A = P(a)/Q′(a)', () => {
    const r = preset('cubic').r
    // Q′(−1) = 3x² at −1 = 3
    expect(partialFractions(r).linear[0]!.A).toBeCloseTo(1 / 3, 14)
    expect(denominator(r)).toEqual([expect.closeTo(1, 14), expect.closeTo(0, 14), expect.closeTo(0, 14), expect.closeTo(1, 14)])
  })
  it('renders TeX', () => {
    expect(texNumber(-0.5)).toBe('-\\tfrac{1}{2}')
    expect(texNumber(Math.SQRT2 / 4)).toBe('\\tfrac{\\sqrt2}{4}')
    expect(texDecomposition(partialFractions(preset('double').r))).toBe('\\frac{2}{x}-\\frac{2}{x-1}+\\frac{3}{(x-1)^{2}}')
    expect(texDecomposition(partialFractions(preset('improper').r))).toBe('x^{2}-1+\\frac{1}{x^2+1}')
  })
})

describe('primitives of rational functions', () => {
  it('J_k from the reduction formula matches quadrature', () => {
    for (const k of [1, 2, 3, 5]) for (const u of [-2, 0.5, 3]) expect(J(k, u)).toBeCloseTo(integrateReal((t) => 1 / (1 + t * t) ** k, 0, u, { panels: 64 }), 12)
  })
  it('F(b) − F(a) = ∫ₐᵇ f on intervals without poles', () => {
    for (const { id, r, interval } of rationalPresets) {
      if (id === 'pole') continue
      const D = partialFractions(r)
      const [a, b] = interval
      expect(crossesPole(r, a, b)).toBe(false)
      expect(primitive(D, b) - primitive(D, a), id).toBeCloseTo(integrateReal((x) => evaluate(r, x), a, b, { panels: 128 }), 10)
    }
  })
  it('the primitive differentiates back to f', () => {
    for (const { id, r } of rationalPresets) {
      const D = partialFractions(r)
      for (const x of [-2.2, 0.37, 2.4]) {
        const h = 1e-5
        expect((primitive(D, x + h) - primitive(D, x - h)) / (2 * h), `${id} x=${x}`).toBeCloseTo(evaluate(r, x), 6)
      }
    }
  })
  it('∫₀^∞ dx/(x⁴ + 1) = π/(2√2) from the primitive', () => {
    const D = partialFractions(preset('quartic').r)
    expect(primitive(D, 1e8) - primitive(D, 0)).toBeCloseTo(Math.PI / (2 * Math.SQRT2), 7)
  })
  it('across a pole the formula gives a number although the integral does not exist: ∫₋₁¹ dx/x² "= −2"', () => {
    const { r, interval } = preset('pole')
    const D = partialFractions(r)
    expect(crossesPole(r, ...interval)).toBe(true)
    expect(primitive(D, 1) - primitive(D, -1)).toBeCloseTo(-2, 14)
  })
})

describe('figure claims', () => {
  it('formula and quadrature agree to 1e−10 with an endpoint 0.01 from a pole', () => {
    for (const { r } of rationalPresets) {
      const D = partialFractions(r)
      for (const pole of r.linear.map((f) => f.a)) {
        const a = pole + 0.01
        const b = Math.min(3, pole + 1.5)
        if (crossesPole(r, a, b)) continue
        expect(Math.abs(primitive(D, b) - primitive(D, a) - integrateReal((x) => evaluate(r, x), a, b, { panels: 128 }))).toBeLessThan(1e-10)
      }
    }
  })
  it('1/(x⁴ + 1) on [−3, 3] is within 0.025 of π/√2', () => {
    const D = partialFractions(preset('quartic').r)
    const v = primitive(D, 3) - primitive(D, -3)
    expect(v).toBeCloseTo(2.197, 3)
    expect(Math.PI / Math.SQRT2 - v).toBeLessThan(0.025)
  })
  it('exercises: ∫₀¹ dx/(x³ + 1) and ∫₀^{π/2} dx/(2 + cos x)', () => {
    const D = partialFractions(preset('cubic').r)
    expect(primitive(D, 1) - primitive(D, 0)).toBeCloseTo(Math.log(2) / 3 + Math.PI / (3 * Math.sqrt(3)), 14)
    expect(Math.log(2) / 3 + Math.PI / (3 * Math.sqrt(3))).toBeCloseTo(0.8356488, 7)
    expect(integrateReal((x) => 1 / (2 + Math.cos(x)), 0, Math.PI / 2)).toBeCloseTo(Math.PI / (3 * Math.sqrt(3)), 13)
    expect(integrateReal((x) => x * Math.log(x), 0, 1, { panels: 2000 })).toBeCloseTo(-0.25, 6)
  })
})

describe('substitution', () => {
  it('∫₋₁¹ dx/(1 + x²) = π/2, but the invalid substitution x = 1/t gives −π/2', () => {
    expect(integrateReal((x) => 1 / (1 + x * x), -1, 1)).toBeCloseTo(Math.PI / 2, 14)
    expect(integrateReal((t) => -1 / (1 + t * t), -1, 1)).toBeCloseTo(-Math.PI / 2, 14)
  })
  it('the area of the unit disc: 2∫₋₁¹ √(1 − x²) dx = 2∫ cos² t dt = π', () => {
    expect(2 * integrateReal((t) => Math.cos(t) ** 2, -Math.PI / 2, Math.PI / 2)).toBeCloseTo(Math.PI, 14)
  })
})

describe('Wallis', () => {
  it('I_n matches quadrature', () => {
    for (const n of [0, 1, 2, 5, 10, 31]) expect(wallisIntegral(n)).toBeCloseTo(integrateReal((x) => Math.sin(x) ** n, 0, Math.PI / 2, { panels: 64 }), 13)
  })
  it('W_n ≤ π/2 ≤ W_n (1 + 1/(2n))', () => {
    for (const n of [1, 2, 3, 10, 100, 1000, 10000]) {
      const w = wallisProduct(n)
      expect(w).toBeLessThan(Math.PI / 2)
      expect(Math.PI / 2).toBeLessThanOrEqual(w * (1 + 1 / (2 * n)))
    }
  })
  it('the error π/2 − W_n is about π/(8n)', () => {
    for (const n of [1000, 10000]) expect(((Math.PI / 2 - wallisProduct(n)) * 8 * n) / Math.PI).toBeCloseTo(1, 2)
  })
})
