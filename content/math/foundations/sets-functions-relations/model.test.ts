import { describe, expect, it } from 'vitest'
import { allRelations, sameRelation } from '@/numerics/relation'
import {
  allMaps,
  classes,
  compose,
  equivalenceClosure,
  factorise,
  type FiniteMap,
  fractionEquivalent,
  identity,
  imageOf,
  isAntisymmetric,
  isBijective,
  isEquivalence,
  isIdentity,
  isInjective,
  isPartition,
  isReflexive,
  isSubrelation,
  isSurjective,
  isSymmetric,
  isTransitive,
  kernel,
  kindOf,
  leftInverse,
  mapPresets,
  preimageOf,
  relationLabPresets,
  relationOfPartition,
  rightInverse,
} from './model'

const subsets = (n: number): number[][] =>
  Array.from({ length: 2 ** n }, (_, mask) => Array.from({ length: n }, (_, i) => i).filter((i) => (mask >> i) & 1))
const sameSet = (a: readonly number[], b: readonly number[]) => a.length === b.length && a.every((x) => b.includes(x))
const subset = (a: readonly number[], b: readonly number[]) => a.every((x) => b.includes(x))
const intersect = (a: readonly number[], b: readonly number[]) => a.filter((x) => b.includes(x))
const union = (a: readonly number[], b: readonly number[]) => [...new Set([...a, ...b])]

/** Every map between sets of size ≤ 3 (and a few larger ones). */
const smallMaps: FiniteMap[] = [0, 1, 2, 3].flatMap((m) => [1, 2, 3].flatMap((n) => allMaps(m, n)))

describe('inverses and injectivity / surjectivity', () => {
  it('f is injective iff it has a left inverse (A nonempty)', () => {
    for (const F of smallMaps) {
      if (F.f.length === 0) continue
      const g = leftInverse(F)
      expect(g !== null, JSON.stringify(F)).toBe(isInjective(F))
      if (g) expect(isIdentity(compose(g, F))).toBe(true)
      // No map g: B → A is a left inverse of a non-injective f.
      if (!isInjective(F)) for (const G of allMaps(F.n, F.f.length)) expect(isIdentity(compose(G, F))).toBe(false)
    }
  })
  it('f is surjective iff it has a right inverse', () => {
    for (const F of smallMaps) {
      const s = rightInverse(F)
      expect(s !== null, JSON.stringify(F)).toBe(isSurjective(F))
      if (s) expect(isIdentity(compose(F, s))).toBe(true)
      if (!isSurjective(F) && F.f.length > 0) for (const S of allMaps(F.n, F.f.length)) expect(isIdentity(compose(F, S))).toBe(false)
    }
  })
  it('a bijection has one two-sided inverse', () => {
    for (const F of allMaps(3, 3).filter(isBijective)) {
      const g = leftInverse(F)!
      const s = rightInverse(F)!
      expect(g.f).toEqual(s.f)
      expect(isIdentity(compose(F, g))).toBe(true)
    }
  })
  it('composition: g∘f injective ⇒ f injective; g∘f surjective ⇒ g surjective', () => {
    for (const F of allMaps(2, 3)) for (const G of allMaps(3, 2)) {
      const GF = compose(G, F)
      if (isInjective(GF)) expect(isInjective(F)).toBe(true)
      if (isSurjective(GF)) expect(isSurjective(G)).toBe(true)
    }
  })
  it('g∘f = id with f not surjective and g not injective (the text’s example)', () => {
    const f: FiniteMap = { n: 2, f: [0] } // {1} → {a, b}
    const g: FiniteMap = { n: 1, f: [0, 0] } // {a, b} → {1}
    expect(isIdentity(compose(g, f))).toBe(true)
    expect(isSurjective(f)).toBe(false)
    expect(isInjective(g)).toBe(false)
  })
  it('the surjective preset has 2³ = 8 right inverses', () => {
    const F = mapPresets.find((p) => p.id === 'mod3')!.F
    expect(allMaps(F.n, F.f.length).filter((S) => isIdentity(compose(F, S)))).toHaveLength(8)
  })
  it('counts used in the exercises: 36 surjections 4 → 3, 24 injections 3 → 4, no injection 4 → 3', () => {
    expect(allMaps(4, 3).filter(isSurjective)).toHaveLength(36)
    expect(allMaps(3, 4).filter(isInjective)).toHaveLength(24)
    expect(allMaps(4, 3).filter(isInjective)).toHaveLength(0)
  })
})

describe('images and preimages', () => {
  it('preimage preserves ∩ and ∪; image preserves ∪ and only ⊆ for ∩, with equality for all S iff f is injective', () => {
    for (const F of allMaps(3, 3)) {
      let alwaysEqual = true
      for (const S of subsets(3)) for (const S2 of subsets(3)) {
        expect(sameSet(imageOf(F, union(S, S2)), union(imageOf(F, S), imageOf(F, S2)))).toBe(true)
        const l = imageOf(F, intersect(S, S2))
        const r = intersect(imageOf(F, S), imageOf(F, S2))
        expect(subset(l, r)).toBe(true)
        if (!sameSet(l, r)) alwaysEqual = false
      }
      expect(alwaysEqual).toBe(isInjective(F))
      for (const T of subsets(3)) for (const T2 of subsets(3)) {
        expect(sameSet(preimageOf(F, intersect(T, T2)), intersect(preimageOf(F, T), preimageOf(F, T2)))).toBe(true)
        expect(sameSet(preimageOf(F, union(T, T2)), union(preimageOf(F, T), preimageOf(F, T2)))).toBe(true)
      }
    }
  })
  it('S ⊆ f⁻¹[f[S]] and f[f⁻¹[T]] ⊆ T, with equalities for all S (resp. T) iff injective (resp. surjective)', () => {
    for (const F of allMaps(3, 3).concat(allMaps(2, 3), allMaps(3, 2))) {
      const S0 = subsets(F.f.length)
      const T0 = subsets(F.n)
      expect(S0.every((S) => subset(S, preimageOf(F, imageOf(F, S))))).toBe(true)
      expect(T0.every((T) => subset(imageOf(F, preimageOf(F, T)), T))).toBe(true)
      expect(S0.every((S) => sameSet(S, preimageOf(F, imageOf(F, S))))).toBe(isInjective(F))
      expect(T0.every((T) => sameSet(imageOf(F, preimageOf(F, T)), T))).toBe(isSurjective(F))
    }
  })
})

describe('canonical factorisation f = ι ∘ f̄ ∘ π', () => {
  it('π is surjective, f̄ bijective, ι injective, and the composite is f', () => {
    for (const F of smallMaps) {
      const { classes: cls, pi, fbar, iota } = factorise(F)
      expect(isSurjective(pi)).toBe(true)
      expect(isBijective(fbar)).toBe(true)
      expect(isInjective(iota)).toBe(true)
      expect(compose(iota, compose(fbar, pi)).f).toEqual(F.f)
      expect(isPartition(cls, F.f.length)).toBe(true)
      expect(sameRelation(relationOfPartition(cls, F.f.length), kernel(F))).toBe(true)
    }
  })
  it('presets have the properties their notes claim', () => {
    const claims: Record<string, [boolean, boolean]> = { mod3: [false, true], inject: [true, false], bij: [true, true], neither: [false, false], pigeon: [false, true] }
    for (const p of mapPresets) expect([isInjective(p.F), isSurjective(p.F)], p.id).toEqual(claims[p.id])
  })
  it('identity is the identity', () => {
    expect(isIdentity(identity(4))).toBe(true)
  })
})

describe('equivalence relations and partitions', () => {
  it('on a 4-element set, the classes of an equivalence relation form a partition that gives back the relation', () => {
    let count = 0
    for (const R of allRelations(4, 4)) {
      if (!isEquivalence(R)) continue
      count++
      const cls = classes(R)
      expect(isPartition(cls, 4)).toBe(true)
      expect(sameRelation(relationOfPartition(cls, 4), R)).toBe(true)
    }
    // The Bell number B₄: the partitions of a 4-element set.
    expect(count).toBe(15)
  })
  it('the relation of a partition is an equivalence relation whose classes are the blocks', () => {
    const blocks = [[0, 3], [1], [2, 4, 5]]
    const R = relationOfPartition(blocks, 6)
    expect(isEquivalence(R)).toBe(true)
    expect(classes(R)).toEqual([[0, 3], [1], [2, 4, 5]])
  })
  it('symmetric and transitive does not imply reflexive, but does when every x is related to something', () => {
    let counterexamples = 0
    for (const R of allRelations(3, 3)) {
      if (!isSymmetric(R) || !isTransitive(R)) continue
      if (!isReflexive(R)) counterexamples++
      const everyRowNonempty = R.every((row) => row.some(Boolean))
      if (everyRowNonempty) expect(isReflexive(R)).toBe(true)
    }
    expect(counterexamples).toBeGreaterThan(0)
  })
  it('the generated equivalence relation is the smallest one containing R', () => {
    const all = allRelations(3, 3)
    const equivalences = all.filter(isEquivalence)
    for (const R of all) {
      const E = equivalenceClosure(R)
      expect(isEquivalence(E)).toBe(true)
      expect(isSubrelation(R, E)).toBe(true)
      for (const F of equivalences) if (isSubrelation(R, F)) expect(isSubrelation(E, F)).toBe(true)
    }
  })
  it('lab presets have the kind the text claims', () => {
    for (const p of relationLabPresets) expect(kindOf(p.R), p.id).toBe(p.kind)
    const near = relationLabPresets.find((p) => p.id === 'near')!
    expect(isReflexive(near.R) && isSymmetric(near.R) && !isTransitive(near.R)).toBe(true)
    expect(classes(equivalenceClosure(near.R))).toHaveLength(1)
    const mod3 = relationLabPresets.find((p) => p.id === 'mod3')!
    expect(classes(mod3.R)).toEqual([[0, 3], [1, 4], [2, 5]])
  })
  it('divisibility is antisymmetric on positive integers', () => {
    const div = relationLabPresets.find((p) => p.id === 'divides')!
    expect(isAntisymmetric(div.R)).toBe(true)
  })
})

describe('fractions', () => {
  it('(a,b) ~ (c,d) iff ad = bc is transitive only when second entries are nonzero', () => {
    // With b = 0 allowed: (1,0) ~ (0,0) ~ (0,1) but not (1,0) ~ (0,1).
    expect(fractionEquivalent([1, 0], [0, 0])).toBe(true)
    expect(fractionEquivalent([0, 0], [0, 1])).toBe(true)
    expect(fractionEquivalent([1, 0], [0, 1])).toBe(false)
    // With nonzero second entries, transitivity holds on a grid of small pairs.
    const pairs: [number, number][] = []
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) if (b !== 0) pairs.push([a, b])
    for (const p of pairs) for (const q of pairs) if (fractionEquivalent(p, q)) for (const r of pairs) if (fractionEquivalent(q, r)) expect(fractionEquivalent(p, r)).toBe(true)
  })
})
