import { describe, expect, it } from 'vitest'
import { abs, c, type C, log, mul, sqrt, sub } from '@/numerics/complex'
import { chainFromSeries, continueAlong, elementAt, evalElement, germById, pathPoints, stepsFor } from './model'

const close = (a: C, b: C, tol: number) => expect(abs(sub(a, b))).toBeLessThan(tol)

function loop(id: Parameters<typeof germById>[0], a: C, b: C, center: C, R: number, loops: number) {
  const g = germById(id)
  return continueAlong(g, a, b, { center, R, loops, steps: stepsFor(g, a, b, center, R) })!
}

describe('continuation along circles', () => {
  it('elements agree on overlaps (direct continuations) and reproduce the branch at their centres', () => {
    const r = loop('log', c(), c(), c(), 1, 1)
    expect(r.overlapError).toBeLessThan(1e-10)
    close(evalElement(r.elements[0]!, c(1)), log(c(1)), 1e-13)
  })
  it('log gains 2πi per loop around 0', () => {
    for (const n of [1, 2]) {
      const r = loop('log', c(), c(), c(), 1, n)
      close(sub(r.endValue, r.startValue), c(0, 2 * Math.PI * n), 1e-12)
      close(evalElement(r.elements[r.elements.length - 1]!, c(1)), c(0, 2 * Math.PI * n), 1e-10)
    }
  })
  it('√z changes sign after one loop and returns after two; z^{1/3} gains e^{2πi/3}', () => {
    close(loop('sqrt', c(), c(), c(), 1, 1).endValue, c(-1), 1e-12)
    close(loop('sqrt', c(), c(), c(), 1, 2).endValue, c(1), 1e-12)
    close(loop('cbrt', c(), c(), c(), 1, 1).endValue, c(Math.cos((2 * Math.PI) / 3), Math.sin((2 * Math.PI) / 3)), 1e-12)
  })
  it('a loop that does not enclose the branch point changes nothing (monodromy)', () => {
    const r = loop('log', c(), c(), c(2, 0.5), 0.9, 1)
    close(r.endValue, r.startValue, 1e-12)
  })
  it('√((z−a)(z−b)): sign flip around one branch point, no change around both', () => {
    const a = c(-0.5, 0)
    const b = c(0.5, 0)
    const one = loop('twoPoints', a, b, c(0.5, 0), 0.5, 1)
    close(one.endValue, mul(c(-1), one.startValue), 1e-12)
    const both = loop('twoPoints', a, b, c(), 1.2, 1)
    close(both.endValue, both.startValue, 1e-12)
    close(both.startValue, mul(sqrt(c(1.7)), sqrt(c(0.7))), 1e-12)
  })
})

describe('numerical aside', () => {
  it('chaining truncated series is unstable: the error grows by orders of magnitude around one loop', () => {
    const g = germById('log')
    const centres = pathPoints({ center: c(), R: 1, loops: 1, steps: 63 })
    const first = elementAt(g, c(), c(), centres[0]!, log(c(1)))
    const chain = chainFromSeries(first, centres.slice(0, 12), [c()])
    const err = (j: number) => abs(sub(evalElement(chain[j]!, chain[j]!.center), log(chain[j]!.center)))
    expect(err(1)).toBeLessThan(1e-12)
    expect(err(11)).toBeGreaterThan(1e3 * err(1) + 1e-9)
  })
})
