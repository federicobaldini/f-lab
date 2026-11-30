/** Turns a layered layout into SVG coordinates and smooth edge paths. Pure, no Vue. */
import { edgeKey, isVirtual, type LayeredLayout } from '@/registry/layout'

export interface Box {
  x: number
  y: number
  w: number
  h: number
}

export interface Sizes {
  nodeW: number
  nodeH: number
  /** Vertical slot taken by a virtual node (an edge passing through a column). */
  laneH: number
  colGap: number
  rowGap: number
  pad: number
}

/** Box of every node, virtual ones included (zero width), plus the drawing's size. */
export function placeBoxes(layout: LayeredLayout, s: Sizes): { boxes: Map<string, Box>; width: number; height: number } {
  const boxes = new Map<string, Box>()
  let height = 0
  layout.layers.forEach((col, c) => {
    const x = s.pad + c * (s.nodeW + s.colGap)
    let y = s.pad
    for (const id of col) {
      if (isVirtual(id)) {
        boxes.set(id, { x, y, w: s.nodeW, h: s.laneH })
        y += s.laneH
      } else {
        boxes.set(id, { x, y, w: s.nodeW, h: s.nodeH })
        y += s.nodeH + s.rowGap
      }
    }
    height = Math.max(height, y)
  })
  const width = s.pad * 2 + Math.max(1, layout.layers.length) * (s.nodeW + s.colGap) - s.colGap
  return { boxes, width, height: height + s.pad }
}

/**
 * SVG path of the edge `from → to`: leaves the right side of `from`, runs straight through the
 * column of each virtual node it passes, and enters the left side of `to`, with cubic joins.
 */
export function edgePath(layout: LayeredLayout, boxes: Map<string, Box>, from: string, to: string): string {
  const a = boxes.get(from)!
  const b = boxes.get(to)!
  const points: [number, number][] = [[a.x + a.w, a.y + a.h / 2]]
  for (const v of layout.routes.get(edgeKey(from, to)) ?? []) {
    const box = boxes.get(v)!
    const y = box.y + box.h / 2
    points.push([box.x, y], [box.x + box.w, y])
  }
  points.push([b.x, b.y + b.h / 2])
  let d = `M${points[0]![0]},${points[0]![1]}`
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]!
    const [x1, y1] = points[i]!
    if (i % 2 === 0) d += ` L${x1},${y1}` // straight run through a column
    else {
      const mx = (x0 + x1) / 2
      d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`
    }
  }
  return d
}
