/**
 * Minimal, allocation-light complex arithmetic for UI-side numerics.
 * Heavy per-pixel work belongs in Rust (crates/complex-field); this module is for
 * the hundreds-to-thousands of evaluations an interactive figure needs per frame.
 *
 * Branch conventions match the Rust crate: Log has Im ∈ (−π, π].
 */
export interface C {
  readonly re: number
  readonly im: number
}

export const c = (re = 0, im = 0): C => ({ re, im })
export const ZERO = c(0, 0)
export const ONE = c(1, 0)
export const I = c(0, 1)

export const add = (a: C, b: C): C => c(a.re + b.re, a.im + b.im)
export const sub = (a: C, b: C): C => c(a.re - b.re, a.im - b.im)
export const mul = (a: C, b: C): C => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re)
export const scale = (a: C, s: number): C => c(a.re * s, a.im * s)
export const neg = (a: C): C => c(-a.re, -a.im)
export const conj = (a: C): C => c(a.re, -a.im)
export const abs2 = (a: C): number => a.re * a.re + a.im * a.im
export const abs = (a: C): number => Math.hypot(a.re, a.im)
/** Principal argument in (−π, π]. */
export const arg = (a: C): number => Math.atan2(a.im === 0 ? 0 : a.im, a.re)

export function div(a: C, b: C): C {
  // Smith's algorithm: avoids overflow/underflow of |b|² for extreme magnitudes.
  if (Math.abs(b.re) >= Math.abs(b.im)) {
    if (b.re === 0) return c(a.re === 0 && a.im === 0 ? NaN : Infinity, Infinity)
    const r = b.im / b.re
    const d = b.re + b.im * r
    return c((a.re + a.im * r) / d, (a.im - a.re * r) / d)
  }
  const r = b.re / b.im
  const d = b.re * r + b.im
  return c((a.re * r + a.im) / d, (a.im * r - a.re) / d)
}

export const inv = (a: C): C => div(ONE, a)
export const fromPolar = (r: number, theta: number): C => c(r * Math.cos(theta), r * Math.sin(theta))

export const exp = (a: C): C => fromPolar(Math.exp(a.re), a.im)
/** Principal logarithm. */
export const log = (a: C): C => c(Math.log(abs(a)), arg(a))
/** Principal power a^b = exp(b Log a); exact repeated multiplication for integer b. */
export function pow(a: C, b: C | number): C {
  const bb = typeof b === 'number' ? c(b, 0) : b
  if (bb.im === 0 && Number.isInteger(bb.re) && Math.abs(bb.re) <= 64) return powi(a, bb.re)
  if (a.re === 0 && a.im === 0) return bb.re > 0 ? ZERO : c(Infinity, Infinity)
  return exp(mul(bb, log(a)))
}
export function powi(a: C, n: number): C {
  if (n < 0) return inv(powi(a, -n))
  let result = ONE
  let base = a
  while (n > 0) {
    if (n & 1) result = mul(result, base)
    base = mul(base, base)
    n >>= 1
  }
  return result
}
export const sqrt = (a: C): C => (a.re === 0 && a.im === 0 ? ZERO : fromPolar(Math.sqrt(abs(a)), arg(a) / 2))
export const sin = (a: C): C => c(Math.sin(a.re) * Math.cosh(a.im), Math.cos(a.re) * Math.sinh(a.im))
export const cos = (a: C): C => c(Math.cos(a.re) * Math.cosh(a.im), -Math.sin(a.re) * Math.sinh(a.im))

export const isFiniteC = (a: C): boolean => Number.isFinite(a.re) && Number.isFinite(a.im)
export const dist = (a: C, b: C): number => Math.hypot(a.re - b.re, a.im - b.im)

/** Human-readable `a ± bi` with a fixed number of significant decimals. */
export function format(a: C, digits = 3): string {
  if (!isFiniteC(a)) return Number.isNaN(a.re) || Number.isNaN(a.im) ? 'undefined' : '∞'
  const fix = (x: number) => {
    const s = x.toFixed(digits)
    return /^-0\.?0*$/.test(s) ? s.slice(1) : s
  }
  const re = fix(a.re)
  const imAbs = fix(Math.abs(a.im))
  const sign = a.im < 0 && Number(imAbs) !== 0 ? '−' : '+'
  return `${re.replace('-', '−')} ${sign} ${imAbs}i`
}

/** Real Jacobian and Wirtinger derivatives of f at z, by central differences. */
export interface LocalDerivative {
  /** [[u_x, u_y], [v_x, v_y]] */
  jacobian: [[number, number], [number, number]]
  /** ∂f/∂z = ½(f_x − i f_y) */
  dz: C
  /** ∂f/∂z̄ = ½(f_x + i f_y) */
  dzbar: C
}

export function localDerivative(f: (z: C) => C, z: C, h = 1e-6 * (1 + abs(z))): LocalDerivative {
  const fx = scale(sub(f(c(z.re + h, z.im)), f(c(z.re - h, z.im))), 1 / (2 * h))
  const fy = scale(sub(f(c(z.re, z.im + h)), f(c(z.re, z.im - h))), 1 / (2 * h))
  const ifY = mul(I, fy)
  return {
    jacobian: [
      [fx.re, fy.re],
      [fx.im, fy.im],
    ],
    dz: scale(sub(fx, ifY), 0.5),
    dzbar: scale(add(fx, ifY), 0.5),
  }
}
