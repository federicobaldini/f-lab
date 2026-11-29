import { describe, expect, it } from 'vitest'
import { activeSection, type TocHeading } from './toc'

const at = (tops: number[]): TocHeading[] =>
  [
    { id: 'a', level: 2 },
    { id: 'a1', level: 3 },
    { id: 'b', level: 2 },
    { id: 'c', level: 2 },
  ].map((h, k) => ({ ...h, top: tops[k]! }))

describe('table-of-contents scroll spy', () => {
  it('nothing is active above the first heading', () => {
    expect(activeSection(at([300, 900, 1500, 2000]), 120, false)).toEqual({ active: null, section: null })
  })
  it('the last heading above the offset is active', () => {
    expect(activeSection(at([-400, 80, 700, 1400]), 120, false)).toEqual({ active: 'a1', section: 'a' })
    expect(activeSection(at([-900, -500, 100, 900]), 120, false)).toEqual({ active: 'b', section: 'b' })
  })
  it('at the bottom of the page the last heading is active', () => {
    expect(activeSection(at([-1900, -1500, -600, 400]), 120, true)).toEqual({ active: 'c', section: 'c' })
  })
})
