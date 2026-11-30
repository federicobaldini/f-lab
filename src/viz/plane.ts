import type { ComputedRef, InjectionKey } from 'vue'
import type { C } from '@/numerics/complex'

/** A point or vector of the real plane. */
export interface Vec2 {
  x: number
  y: number
}

/**
 * What the plane kit accepts as a point: a real vector `{ x, y }` or a complex number `{ re, im }`.
 * Components read coordinates through `px`/`py` and write back in the caller's own shape (`like`).
 */
export type Point = Vec2 | C

export const vec2 = (x = 0, y = 0): Vec2 => ({ x, y })
export const isVec2 = (p: Point): p is Vec2 => 'x' in p
export const px = (p: Point) => (isVec2(p) ? p.x : p.re)
export const py = (p: Point) => (isVec2(p) ? p.y : p.im)
/** A point with coordinates (x, y) in the same shape as `template`. */
export function like<T extends Point>(template: T, x: number, y: number): T {
  return (isVec2(template) ? { x, y } : { re: x, im: y }) as T
}

/** World-coordinate rectangle shown by a <Plane>. */
export interface View {
  xMin: number
  xMax: number
  yMin: number
  yMax: number
}

export interface PlaneContext {
  /** World x → SVG user units. */
  X: (x: number) => number
  /** World y → SVG user units (y grows upward in the world, downward on screen). */
  Y: (y: number) => number
  /** Pointer client coordinates → world point. */
  toWorld: (clientX: number, clientY: number) => Vec2
  /** SVG user units per world unit. */
  scale: ComputedRef<number>
  view: ComputedRef<View>
  /** `url(#…)` of a clip path equal to the plane's rectangle: curves use it, points and labels do not. */
  clipUrl: string
}

export const PLANE: InjectionKey<PlaneContext> = Symbol('plane')

/** Symmetric view centred at (cx, cy) with half-width r. */
export const square = (r: number, cx = 0, cy = 0): View => ({ xMin: cx - r, xMax: cx + r, yMin: cy - r, yMax: cy + r })

/** SVG path data through world points; non-finite points lift the pen. */
export function pathData(ctx: Pick<PlaneContext, 'X' | 'Y'>, pts: readonly Point[], closed = false): string {
  let d = ''
  let pen = false
  for (const p of pts) {
    const x = px(p)
    const y = py(p)
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'}${ctx.X(x).toFixed(2)},${ctx.Y(y).toFixed(2)}`
    pen = true
  }
  return closed && d ? d + 'Z' : d
}

/** Points on a circular arc, angles in radians (counter-clockwise from θ0 to θ1), in the shape of `center`. */
export function arcPoints<T extends Point>(center: T, r: number, theta0: number, theta1: number, n = 48): T[] {
  return Array.from({ length: n + 1 }, (_, k) => {
    const t = theta0 + ((theta1 - theta0) * k) / n
    return like(center, px(center) + r * Math.cos(t), py(center) + r * Math.sin(t))
  })
}
