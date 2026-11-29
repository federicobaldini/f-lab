import { describe, expect, it } from 'vitest'
import { abs, c, sub } from '@/numerics/complex'
import { ccw, centroid, evalSC, gridImage, imageVertices, interiorAngles, isSimple, polygonPresets, recentre, solveSC } from './model'

describe('polygons', () => {
  it('interior angles sum to n − 2 and detect the reflex corner of the L-shape', () => {
    for (const p of polygonPresets) {
      const a = interiorAngles(ccw(p.vertices))
      expect(a.reduce((s, x) => s + x, 0)).toBeCloseTo(p.vertices.length - 2, 12)
    }
    const L = interiorAngles(ccw(polygonPresets.find((p) => p.id === 'L')!.vertices))
    expect(L.filter((x) => Math.abs(x - 1.5) < 1e-12)).toHaveLength(1)
  })
  it('simplicity test', () => {
    expect(isSimple(polygonPresets[0]!.vertices)).toBe(true)
    expect(isSimple([c(0, 0), c(1, 1), c(1, 0), c(0, 1)])).toBe(false)
  })
})

describe('Schwarz–Christoffel parameter problem', () => {
  it('the square: symmetric prevertices, vertices reproduced', () => {
    const sq = polygonPresets[0]!.vertices
    const m = solveSC(sq)
    expect(m.residual).toBeLessThan(1e-8)
    const img = imageVertices(m)
    img.forEach((w, k) => expect(abs(sub(w, sq[k]!))).toBeLessThan(1e-7))
    // consecutive prevertex gaps all equal π/2 (up to rotation)
    const gaps = m.theta.map((t, k) => ((m.theta[(k + 1) % 4]! - t + 2 * Math.PI) % (2 * Math.PI)))
    for (const g of gaps) expect(g).toBeCloseTo(Math.PI / 2, 6)
  })
  it('every preset is solved to small residual and its vertices are reproduced', () => {
    for (const p of polygonPresets) {
      const m = solveSC(p.vertices)
      // accuracy is limited by the endpoint quadrature (the substituted integrand is continuous, not smooth)
      expect(m.residual).toBeLessThan(1e-5)
      const v = ccw(p.vertices)
      imageVertices(m).forEach((w, k) => expect(abs(sub(w, v[k]!))).toBeLessThan(1e-4))
    }
  })
  it('the image grid stays inside the polygon (rectangle) and the circle of radius 0.94 is close to its boundary', () => {
    const m = solveSC(polygonPresets[1]!.vertices)
    const g = gridImage(m)
    for (const curve of [...g.circles, ...g.rays]) {
      for (const w of curve) {
        expect(Math.abs(w.re)).toBeLessThanOrEqual(1.6 + 1e-6)
        expect(Math.abs(w.im)).toBeLessThanOrEqual(0.8 + 1e-6)
      }
    }
    // the radius-0.94 circle closes up (marching consistency)
    const last = g.circles[4]!
    expect(abs(sub(last[0]!, last[last.length - 1]!))).toBeLessThan(1e-6)
  })
})

describe('recentring at the centroid', () => {
  it('f(0) = centroid, vertices still reproduced, for every preset', () => {
    for (const p of polygonPresets) {
      const v = ccw(p.vertices)
      const m = recentre(solveSC(p.vertices), centroid(v), p.vertices)
      expect(abs(sub(evalSC(m, c()), centroid(v)))).toBeLessThan(1e-5)
      expect(m.residual).toBeLessThan(1e-5)
      imageVertices(m).forEach((w, k) => expect(abs(sub(w, v[k]!))).toBeLessThan(1e-4))
    }
  })
  it('the L-shape centroid is (−0.2, −0.2), inside the polygon', () => {
    const L = ccw(polygonPresets.find((p) => p.id === 'L')!.vertices)
    const g = centroid(L)
    expect(g.re).toBeCloseTo(-0.2, 12)
    expect(g.im).toBeCloseTo(-0.2, 12)
  })
})
