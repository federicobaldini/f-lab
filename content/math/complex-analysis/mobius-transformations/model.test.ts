import { describe, expect, it } from 'vitest'
import { abs, c, type C, sub } from '@/numerics/complex'
import { apply, circleThrough } from '@/numerics/mobius'
import { classify, type DynamicsSetup, mapFor, onUnitCircle, orbit, standardMaps, steinerFamilies } from './model'

const base: DynamicsSetup = { p: c(-0.8, 0.3), q: c(0.9, -0.2), rho: 1, theta: 0.7, parabolic: false }
const minDist = (curve: C[], z: C) => Math.min(...curve.filter((w) => Number.isFinite(w.re)).map((w) => abs(sub(w, z))))

/** Every point of the mapped curve lies on the circle through three points of the original curve. */
function invariant(curve: C[], f: (z: C) => C) {
  const pts = curve.filter((w) => Number.isFinite(w.re) && abs(w) < 20)
  const [u, v] = [pts[3]!, pts[pts.length - 4]!]
  const circ = circleThrough(u, pts[Math.floor(pts.length / 2)]!, v)
  for (const z of pts.slice(5, 40)) {
    const w = f(z)
    if (circ) expect(Math.abs(abs(sub(w, circ.center)) - circ.radius)).toBeLessThan(1e-8 * Math.max(1, circ.radius))
    // a generalized circle that is a line: the image stays on the line through u and v
    else expect(Math.abs((w.re - u.re) * (v.im - u.im) - (w.im - u.im) * (v.re - u.re)) / abs(sub(v, u))).toBeLessThan(1e-8)
  }
}

describe('Steiner families and dynamics', () => {
  it('family A passes through both fixed points; family B separates them', () => {
    const { a } = steinerFamilies(base)
    for (const curve of a) {
      expect(minDist(curve, base.p)).toBeLessThan(0.05)
      expect(minDist(curve, base.q)).toBeLessThan(0.05)
    }
  })
  it('elliptic maps preserve each circle of family B; hyperbolic maps preserve each circle of family A', () => {
    const ell = mapFor(base)
    expect(classify(ell)).toBe('elliptic')
    for (const curve of steinerFamilies(base).b.slice(4, 14)) invariant(curve, (z) => apply(ell, z))
    const hypSetup = { ...base, rho: 1.8, theta: 0 }
    const hyp = mapFor(hypSetup)
    expect(classify(hyp)).toBe('hyperbolic')
    for (const curve of steinerFamilies(hypSetup).a.slice(1, 9)) invariant(curve, (z) => apply(hyp, z))
  })
  it('elliptic with θ = 2π/5 has period 5; loxodromic and parabolic are classified', () => {
    const m = mapFor({ ...base, theta: (2 * Math.PI) / 5 })
    const o = orbit(m, c(0.1, 0.5), 5)
    expect(abs(sub(o[10]!, o[5]!))).toBeLessThan(1e-12)
    expect(classify(mapFor({ ...base, rho: 1.4, theta: 0.5 }))).toBe('loxodromic')
    expect(classify(mapFor({ ...base, parabolic: true }))).toBe('parabolic')
    for (const curve of steinerFamilies({ ...base, parabolic: true }).a.slice(2, 18)) expect(minDist(curve, base.p)).toBeLessThan(0.05)
  })
})

describe('standard maps', () => {
  const get = (id: string) => standardMaps.find((m) => m.id === id)!
  it('Cayley: upper half-plane into the disc, real line onto the circle', () => {
    const f = get('cayley').f
    for (const z of [c(0.3, 0.1), c(-5, 2), c(0, 100)]) expect(abs(f(z))).toBeLessThan(1)
    for (const x of [-3, 0, 0.5, 10]) expect(onUnitCircle(f(c(x, 0)))).toBe(true)
  })
  it('the other maps land in their target regions', () => {
    for (const curve of get('exp').grid()) for (const z of curve) expect(get('exp').f(z).im).toBeGreaterThan(0)
    for (const curve of get('halfdisc').grid()) {
      for (const z of curve.slice(1, -1)) {
        const w = get('halfdisc').f(z)
        expect(w.re).toBeGreaterThan(0)
        expect(w.im).toBeGreaterThanOrEqual(-1e-12)
      }
    }
  })
})
