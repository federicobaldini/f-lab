import type { ComputedRef, InjectionKey } from 'vue'
import type { AxisSpec } from './axis'

/** A data point (x, y) for Plot children. */
export type Datum = readonly [number, number]

export interface PlotContext {
  /** Data x → SVG units (NaN outside a log axis' domain). */
  X: (x: number) => number
  /** Data y → SVG units. */
  Y: (y: number) => number
  /** Plotting area in SVG units. */
  inner: ComputedRef<{ left: number; top: number; width: number; height: number }>
  x: ComputedRef<AxisSpec>
  y: ComputedRef<AxisSpec>
}

export const PLOT: InjectionKey<PlotContext> = Symbol('plot')
