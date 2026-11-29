import { describe, expect, it } from 'vitest'
import { abs, c, type C, div, sub } from './complex'
import { apply, circleThrough, classify, compose, crossRatio, discAutomorphism, fixedPoints, INF, inverse, isInf, mobius, parabolicAt, toOneZeroInf, trace2, withFixedPoints } from './mobius'

const close = (a: C, b: C, tol = 1e-12) => expect(abs(sub(a, b))).toBeLessThan(tol)
const m = mobius(c(1, 2), c(-1, 0.5), c(0.3, -1), c(2, 1))

describe('Möbius transformations', () => {
  it('composition is the action of the matrix product; inverse inverts', () => {
    const n = mobius(c(0, 1), c(2, 0), c(1, 1), c(-1, 0))
    for (const z of [c(0.3, 0.4), c(-2, 1), c(5, -3)]) {
      close(apply(compose(m, n), z), apply(m, apply(n, z)))
      close(apply(inverse(m), apply(m, z)), z)
    }
  })
  it('∞ is handled: m(∞) = a/c and m(−d/c) = ∞', () => {
    close(apply(m, INF), div(m.a, m.c))
    expect(isInf(apply(m, div(m.d, c(-m.c.re, -m.c.im))))).toBe(true)
  })
  it('cross-ratio is invariant and toOneZeroInf sends (z2, z3, z4) to (1, 0, ∞)', () => {
    const zs = [c(0.2, 1), c(-1, 0.3), c(2, -0.5), c(0.7, 0.7)] as const
    const cr = crossRatio(...zs)
    const w = zs.map((z) => apply(m, z)) as [C, C, C, C]
    close(crossRatio(...w), cr, 1e-12)
    const t = toOneZeroInf(zs[1], zs[2], zs[3])
    close(apply(t, zs[1]), c(1))
    close(apply(t, zs[2]), c())
    expect(isInf(apply(t, zs[3]))).toBe(true)
    close(apply(t, zs[0]), cr)
  })
  it('fixed points, multiplier and trace classification', () => {
    const p = c(0.5, 0.2)
    const q = c(-1, 0.4)
    for (const [lambda, cls] of [[c(Math.cos(1), Math.sin(1)), 'elliptic'], [c(2.5, 0), 'hyperbolic'], [c(1.5, 1), 'loxodromic']] as const) {
      const f = withFixedPoints(p, q, lambda)
      close(apply(f, p), p, 1e-12)
      close(apply(f, q), q, 1e-12)
      expect(classify(f)).toBe(cls)
      const fps = fixedPoints(f)
      expect(fps).toHaveLength(2)
      expect(Math.min(abs(sub(fps[0]!, p)), abs(sub(fps[1]!, p)))).toBeLessThan(1e-9)
    }
    const par = parabolicAt(p, c(0.3, 0.1))
    expect(classify(par)).toBe('parabolic')
    close(trace2(par), c(4), 1e-12)
    expect(fixedPoints(par)).toHaveLength(1)
  })
  it('disc automorphisms preserve the unit circle and send a to 0', () => {
    const a = c(0.3, -0.5)
    const f = discAutomorphism(a, 0.7)
    expect(abs(apply(f, a))).toBe(0)
    for (let t = 0; t < 6; t += 0.7) expect(abs(apply(f, c(Math.cos(t), Math.sin(t))))).toBeCloseTo(1, 14)
  })
  it('images of circles are circles', () => {
    const pts = [0, 1, 2, 3, 4].map((k) => c(0.5 + 0.8 * Math.cos(k), -0.2 + 0.8 * Math.sin(k)))
    const img = pts.map((z) => apply(m, z))
    const circ = circleThrough(img[0]!, img[1]!, img[2]!)!
    for (const w of img) expect(abs(sub(w, circ.center))).toBeCloseTo(circ.radius, 10)
    expect(circleThrough(c(0), c(1), c(2))).toBeNull()
  })
})
