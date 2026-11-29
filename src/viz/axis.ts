/** Axis logic shared by Plane, Plot and NumberLine: scales, "nice" tick steps, tick values, labels. */

export type ScaleKind = 'linear' | 'log'

export interface AxisSpec {
  min: number
  max: number
  scale?: ScaleKind
  /** Axis title, e.g. "n" or "S_N". */
  label?: string
  /** Approximate number of ticks (linear axes). */
  ticks?: number
  /** Only integer ticks (e.g. sequence indices). */
  integer?: boolean
}

/** Largest 1·10^k, 2·10^k or 5·10^k step that gives about `count` intervals over `span`. */
export function niceStep(span: number, count = 5): number {
  const raw = Math.abs(span) / Math.max(1, count)
  if (!Number.isFinite(raw) || raw === 0) return 1
  const p = 10 ** Math.floor(Math.log10(raw))
  const m = raw / p
  return (m < 2 ? 1 : m < 5 ? 2 : 5) * p
}

/** Multiples of `step` in [min, max], with values that should be zero snapped to exactly 0. */
export function multiplesIn(min: number, max: number, step: number): number[] {
  const out: number[] = []
  for (let k = Math.ceil(min / step - 1e-9); k * step <= max + 1e-9 * step; k++) {
    const v = k * step
    out.push(Math.abs(v) < step * 1e-9 ? 0 : v)
  }
  return out
}

/** Tick values for an axis. Log axes get powers of ten (plus 2 and 5 when the range is short). */
export function axisTicks(spec: AxisSpec): number[] {
  const { min, max } = spec
  if (spec.scale === 'log') {
    const lo = Math.floor(Math.log10(min))
    const hi = Math.ceil(Math.log10(max))
    const mantissas = hi - lo <= 2 ? [1, 2, 5] : [1]
    // Over many decades, label every k-th decade so that there are about `ticks` (default 8) labels.
    const every = Math.max(1, Math.ceil((hi - lo) / (spec.ticks ?? 8)))
    const out: number[] = []
    for (let e = lo; e <= hi; e++) for (const m of mantissas) {
      if ((e - lo) % every !== 0) continue
      const v = m * 10 ** e
      if (v >= min * (1 - 1e-12) && v <= max * (1 + 1e-12)) out.push(v)
    }
    return out
  }
  let step = niceStep(max - min, spec.ticks ?? 5)
  if (spec.integer) step = Math.max(1, Math.round(step))
  return multiplesIn(min, max, step)
}

/** Map data values in [spec.min, spec.max] to pixels in [r0, r1]. Non-positive values on a log axis map to NaN. */
export function makeScale(spec: AxisSpec, r0: number, r1: number): (v: number) => number {
  if (spec.scale === 'log') {
    const a = Math.log(spec.min)
    const b = Math.log(spec.max)
    return (v) => (v > 0 ? r0 + ((Math.log(v) - a) / (b - a)) * (r1 - r0) : NaN)
  }
  return (v) => r0 + ((v - spec.min) / (spec.max - spec.min)) * (r1 - r0)
}

/** Compact tick label with a typographic minus: 0.5, 2, −3, 1e-4 → "10⁻⁴" style kept simple as 1e−4. */
export function formatTick(v: number): string {
  if (v === 0) return '0'
  const a = Math.abs(v)
  let s: string
  if (a >= 1e5 || a < 1e-3) s = v.toExponential(0).replace('e+', 'e')
  else s = String(Number(v.toPrecision(6)))
  return s.replace(/-/g, '−')
}
