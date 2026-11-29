import type { ComputedRef, InjectionKey } from 'vue'
import type { C } from '@/numerics/complex'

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
  toWorld: (clientX: number, clientY: number) => C
  /** SVG user units per world unit. */
  scale: ComputedRef<number>
  view: ComputedRef<View>
}

export const PLANE: InjectionKey<PlaneContext> = Symbol('plane')

/** Symmetric view centred at (cx, cy) with half-width r. */
export const square = (r: number, cx = 0, cy = 0): View => ({ xMin: cx - r, xMax: cx + r, yMin: cy - r, yMax: cy + r })

/** SVG path data through world points. */
export function pathData(ctx: Pick<PlaneContext, 'X' | 'Y'>, pts: readonly C[], closed = false): string {
  let d = ''
  let pen = false
  for (const p of pts) {
    if (!Number.isFinite(p.re) || !Number.isFinite(p.im)) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'}${ctx.X(p.re).toFixed(2)},${ctx.Y(p.im).toFixed(2)}`
    pen = true
  }
  return closed && d ? d + 'Z' : d
}

/** Points on a circular arc, angles in radians (counter-clockwise from θ0 to θ1). */
export function arcPoints(center: C, r: number, theta0: number, theta1: number, n = 48): C[] {
  return Array.from({ length: n + 1 }, (_, k) => {
    const t = theta0 + ((theta1 - theta0) * k) / n
    return { re: center.re + r * Math.cos(t), im: center.im + r * Math.sin(t) }
  })
}
