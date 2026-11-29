import { describe, expect, it } from 'vitest'
import { abs, c, mul, sub } from '@/numerics/complex'
import { angleBetween, applyDifferential, linearize, presets } from './model'

const z0 = c(0.7, 0.4)

describe('holomorphy lab model', () => {
  it('∂̄f vanishes exactly for the holomorphic presets', () => {
    for (const p of presets) {
      const L = linearize(p.f, z0)
      if (p.holomorphic) expect(abs(L.dzbar), p.id).toBeLessThan(1e-7)
      else expect(abs(L.dzbar), p.id).toBeGreaterThan(1e-3)
    }
  })
  it('det Df = |∂f|² − |∂̄f|²', () => {
    for (const p of presets) {
      const L = linearize(p.f, z0)
      expect(L.det).toBeCloseTo(abs(L.dz) ** 2 - abs(L.dzbar) ** 2, 6)
    }
  })
  it('holomorphic differentials preserve oriented angles; z̄ reverses them', () => {
    const u = c(1, 0.3)
    const v = c(-0.2, 1)
    const sq = linearize((z) => mul(z, z), z0)
    expect(angleBetween(applyDifferential(sq, u), applyDifferential(sq, v))).toBeCloseTo(angleBetween(u, v), 6)
    const cj = linearize(presets.find((p) => p.id === 'conj')!.f, z0)
    expect(angleBetween(applyDifferential(cj, u), applyDifferential(cj, v))).toBeCloseTo(-angleBetween(u, v), 6)
  })
  it('the differential approximates f to first order', () => {
    const p = presets.find((q) => q.id === 'mixed')!
    const L = linearize(p.f, z0)
    const h = c(1e-4, -2e-4)
    const err = abs(sub(sub(p.f(c(z0.re + h.re, z0.im + h.im)), L.w0), applyDifferential(L, h)))
    expect(err / abs(h)).toBeLessThan(1e-6)
  })
})
