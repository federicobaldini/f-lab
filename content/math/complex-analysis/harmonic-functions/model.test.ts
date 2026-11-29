import { describe, expect, it } from 'vitest'
import { c, type C } from '@/numerics/complex'
import { boundaryPresets, exitHistogram, piecewiseLinear, poissonIntegral, poissonKernel, range, sampleBoundary } from './model'

const pts: C[] = [c(0, 0), c(0.3, 0.4), c(-0.6, 0.1), c(0.1, -0.85)]

describe('Poisson integral', () => {
  it('reproduces the harmonic extensions of the presets', () => {
    for (const p of boundaryPresets.filter((q) => q.h && q.u)) {
      const s = sampleBoundary(p.h!, 4096)
      for (const z of pts) expect(poissonIntegral(s, z)).toBeCloseTo(p.u!(z), p.id === 'step' ? 2 : 12)
    }
  })
  it('mean value at 0 and the kernel integrates to 1', () => {
    const h = piecewiseLinear([0.2, 1, -0.5, 0.3, 0.9, -1, 0, 0.4])
    const s = sampleBoundary(h, 1024)
    const mean = s.reduce((a, b) => a + b, 0) / s.length
    expect(poissonIntegral(s, c())).toBeCloseTo(mean, 14)
    expect(poissonIntegral(sampleBoundary(() => 1, 1024), c(0.5, 0.3))).toBeCloseTo(1, 12)
  })
  it('maximum principle: no overshoot, even for the step', () => {
    const step = boundaryPresets.find((p) => p.id === 'step')!
    const s = sampleBoundary(step.h!, 2048)
    const [lo, hi] = range(s)
    for (let r = 0.1; r < 0.99; r += 0.1) {
      for (let t = 0; t < 2 * Math.PI; t += 0.05) {
        const u = poissonIntegral(s, c(r * Math.cos(t), r * Math.sin(t)))
        expect(u).toBeLessThanOrEqual(hi + 1e-12)
        expect(u).toBeGreaterThanOrEqual(lo - 1e-12)
      }
    }
  })
  it('Harnack: for h ≥ 0, (1 − r)/(1 + r) u(0) ≤ u(z) ≤ (1 + r)/(1 − r) u(0)', () => {
    const s = sampleBoundary(piecewiseLinear([0, 2, 0.1, 0, 3, 0, 0.5, 0]), 2048)
    const u0 = poissonIntegral(s, c())
    for (const z of pts) {
      const r = Math.hypot(z.re, z.im)
      const u = poissonIntegral(s, z)
      expect(u).toBeGreaterThanOrEqual(((1 - r) / (1 + r)) * u0 - 1e-12)
      expect(u).toBeLessThanOrEqual(((1 + r) / (1 - r)) * u0 + 1e-12)
    }
  })
})

describe('Brownian exit positions (walk on spheres)', () => {
  it('the mean exit point is z, and the histogram follows P(z, ·)/2π', () => {
    const z = c(0.4, 0.3)
    const bins = 24
    const { density, meanExit } = exitHistogram(z, 40000, bins, 7)
    expect(Math.hypot(meanExit.re - z.re, meanExit.im - z.im)).toBeLessThan(0.02)
    const w = (2 * Math.PI) / bins
    density.forEach((d, k) => {
      const exact = poissonKernel(z, (k + 0.5) * w) / (2 * Math.PI)
      expect(Math.abs(d - exact)).toBeLessThan(0.15 * exact + 0.01)
    })
  })
})
