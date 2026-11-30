import { describe, expect, it } from 'vitest'
import { isPrime } from '@/numerics/integers'
import { entails, parseFormula } from '@/numerics/logic'
import { argumentPresets, primePolynomial } from './model'

describe('overview figure presets', () => {
  it('each argument has the validity the text claims', () => {
    for (const a of argumentPresets) {
      const valid = entails(a.premises.map(parseFormula), parseFormula(a.conclusion))
      expect(valid, a.id).toBe(a.valid)
    }
  })
})

describe('n² + n + 41', () => {
  it('is prime for n = 0, …, 39 and equals 41² at n = 40', () => {
    for (let n = 0; n < 40; n++) expect(isPrime(primePolynomial(n)), `n = ${n}`).toBe(true)
    expect(primePolynomial(40)).toBe(41 * 41)
    expect(isPrime(primePolynomial(40))).toBe(false)
  })
})
