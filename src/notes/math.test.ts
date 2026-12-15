import { describe, expect, it } from 'vitest'
import { hasMath, splitMath } from './math'

describe('splitMath', () => {
  it('finds formulas in a line and on their own', () => {
    expect(splitMath('so $x^2$ and\n$$\na\n+ b\n$$')).toEqual([
      { text: 'so ' },
      { tex: 'x^2', display: false, source: '$x^2$' },
      { text: ' and\n' },
      { tex: 'a\n+ b', display: true, source: '$$\na\n+ b\n$$' },
    ])
  })
  it('leaves prices, lone and escaped dollars alone', () => {
    for (const s of ['from $5 to $6', 'one $ only', '$$', '$ x $', '$5 and 6$7']) expect(splitMath(s)).toEqual([{ text: s }])
    expect(splitMath('\\$x\\$')).toEqual([{ text: '$x$' }])
    expect(splitMath('$a\\$b$')).toMatchObject([{ tex: 'a\\$b' }])
    expect(hasMath('$5')).toBe(false)
  })
})
