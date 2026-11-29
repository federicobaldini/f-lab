import { describe, expect, it } from 'vitest'
import { abs, c, type C, sub } from '@/numerics/complex'
import { automorphism, circleStats, discMaps, hyperbolic, maxOnCircle, modulusPresets, phi, polarGrid, pseudo } from './model'

const pts: C[] = [c(0.1, 0.2), c(-0.5, 0.3), c(0.7, -0.6), c(0, -0.9), c(-0.3, -0.1)]

describe('maximum modulus', () => {
  it('holomorphic presets: |f(center)| = |mean of f| ≤ mean |f| ≤ max |f| on every circle', () => {
    for (const p of modulusPresets.filter((q) => q.holomorphic)) {
      for (const [z0, r] of [[c(0.2, 0.1), 0.5], [c(-1, 0.4), 1.2]] as [C, number][]) {
        const s = circleStats(p.f, z0, r)
        expect(s.meanOfF).toBeCloseTo(s.center, 10)
        expect(s.center).toBeLessThanOrEqual(s.mean + 1e-12)
        expect(s.mean).toBeLessThanOrEqual(s.max + 1e-12)
      }
    }
  })
  it('the non-holomorphic bump has an interior maximum', () => {
    const bump = modulusPresets.find((p) => p.id === 'bump')!
    const s = circleStats(bump.f, c(), 0.5)
    expect(s.center).toBeGreaterThan(s.max)
  })
  it('Hadamard three circles: log M(r) is convex in log r for z³ − z', () => {
    const f = modulusPresets[0]!.f
    const [r1, r2, r3] = [0.5, 1, 2]
    const t = (Math.log(r3) - Math.log(r2)) / (Math.log(r3) - Math.log(r1))
    const lhs = Math.log(maxOnCircle(f, r2))
    expect(lhs).toBeLessThanOrEqual(t * Math.log(maxOnCircle(f, r1)) + (1 - t) * Math.log(maxOnCircle(f, r3)) + 1e-9)
  })
})

describe('disc automorphisms and Schwarz–Pick', () => {
  it('φ_a has inverse φ_{−a}, sends a to 0, and maps the circle to itself', () => {
    const a = c(0.4, -0.3)
    for (const z of pts) expect(abs(sub(phi(c(-a.re, -a.im))(phi(a)(z)), z))).toBeLessThan(1e-14)
    expect(abs(phi(a)(a))).toBe(0)
    expect(abs(phi(a)(c(Math.cos(1), Math.sin(1))))).toBeCloseTo(1, 14)
  })
  it('automorphisms preserve ρ; the other maps contract it strictly', () => {
    for (const m of discMaps) {
      const f = m.map(c(0.3, 0.5), 1.1)
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const before = hyperbolic(pts[i]!, pts[j]!)
          const after = hyperbolic(f(pts[i]!), f(pts[j]!))
          if (m.isometry) expect(after).toBeCloseTo(before, 10)
          else expect(after).toBeLessThan(before)
        }
      }
    }
  })
  it('ρ(0, r) = log((1 + r)/(1 − r)); the polar grid has hyperbolic radii k·s', () => {
    expect(hyperbolic(c(), c(0.5))).toBeCloseTo(Math.log(3), 14)
    const g = polarGrid(3, 0.8)
    expect(hyperbolic(c(), g[2]![0]!)).toBeCloseTo(2.4, 12)
    expect(pseudo(c(0.2), c(0.2))).toBe(0)
    expect(abs(automorphism(c(), 0)(c(0.3, 0.1)))).toBeCloseTo(abs(c(0.3, 0.1)), 15)
  })
})
