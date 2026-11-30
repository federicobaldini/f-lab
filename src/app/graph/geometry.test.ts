import { describe, expect, it } from 'vitest'
import { layeredLayout } from '@/registry/layout'
import { edgePath, placeBoxes } from './geometry'

const sizes = { nodeW: 100, nodeH: 40, laneH: 10, colGap: 50, rowGap: 10, pad: 20 }
const nodes = [
  { id: 'a', prerequisites: [] },
  { id: 'b', prerequisites: ['a'] },
  { id: 'c', prerequisites: ['b'] },
  { id: 'd', prerequisites: ['a', 'c'] },
]

describe('graph geometry', () => {
  const layout = layeredLayout(nodes)
  const { boxes, width, height } = placeBoxes(layout, sizes)
  it('places columns left to right and fits the drawing', () => {
    expect(boxes.get('a')!.x).toBe(20)
    expect(boxes.get('d')!.x).toBe(20 + 3 * 150)
    expect(width).toBe(20 * 2 + 4 * 150 - 50)
    for (const b of boxes.values()) expect(b.y + b.h).toBeLessThanOrEqual(height)
  })
  it('routes a long edge through one straight run per intermediate column', () => {
    const d = edgePath(layout, boxes, 'a', 'd')
    expect(d.startsWith(`M${20 + 100},`)).toBe(true)
    expect(d.match(/ L/g)).toHaveLength(2) // columns 1 and 2
    expect(d.match(/ C/g)).toHaveLength(3)
  })
  it('draws a short edge as a single curve', () => {
    expect(edgePath(layout, boxes, 'a', 'b').match(/ [CL]/g)).toEqual([' C'])
  })
})
