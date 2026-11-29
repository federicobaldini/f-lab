/**
 * Infinite products and growth of entire functions: Weierstrass elementary factors, the partial
 * products of sin πz, the Wallis product, Jensen's formula on circles, and numerical orders of growth.
 * Pure logic, no Vue.
 */
import { abs, add, c, type C, exp, mul, ONE, scale, sin, sub } from '@/numerics/complex'

/** Weierstrass elementary factor E_p(z) = (1 − z) exp(z + z²/2 + … + z^p/p). */
export function elementaryFactor(p: number, z: C): C {
  let s = c()
  let zk = ONE
  for (let k = 1; k <= p; k++) {
    zk = mul(zk, z)
    s = add(s, scale(zk, 1 / k))
  }
  return mul(sub(ONE, z), exp(s))
}

/** P_N(z) = πz Π_{n=1}^{N} (1 − z²/n²). */
export function sinePartialProduct(z: C, N: number): C {
  let p = scale(z, Math.PI)
  const z2 = mul(z, z)
  for (let n = 1; n <= N; n++) p = mul(p, sub(ONE, scale(z2, 1 / (n * n))))
  return p
}

/** Expression of P_N for the phase-portrait renderer. */
export function sineProductExpr(N: number): string {
  let e = 'pi*z'
  for (let n = 1; n <= N; n++) e += `*(1 - z^2/${n * n})`
  return e
}

export const sinPi = (z: C): C => sin(scale(z, Math.PI))

/** Wallis partial product Π_{n=1}^{N} 4n²/(4n² − 1) → π/2. */
export function wallis(N: number): number {
  let p = 1
  for (let n = 1; n <= N; n++) p *= (4 * n * n) / (4 * n * n - 1)
  return p
}

// ── Jensen's formula ────────────────────────────────────────────────────────

/** f(z) = e^{cz} Π (z − a_k) with c real (so that the growth factor is visible but harmless). */
export const jensenF = (zeros: readonly C[], cc: number) => (z: C): C => {
  let w = exp(scale(z, cc))
  for (const a of zeros) w = mul(w, sub(z, a))
  return w
}

/** (1/2π) ∫ log|f(re^{iθ})| dθ by the trapezoidal rule with M nodes. */
export function meanLogModulus(f: (z: C) => C, r: number, M = 2048): number {
  let s = 0
  for (let j = 0; j < M; j++) {
    const t = (2 * Math.PI * j) / M
    s += Math.log(abs(f(c(r * Math.cos(t), r * Math.sin(t)))))
  }
  return s / M
}

/** Jensen's right-hand side: log|f(0)| + Σ_{|a_k| < r} log(r/|a_k|). */
export function jensenRHS(f: (z: C) => C, zeros: readonly C[], r: number): number {
  return Math.log(abs(f(c()))) + zeros.filter((a) => abs(a) < r).reduce((s, a) => s + Math.log(r / abs(a)), 0)
}

// ── order of growth ─────────────────────────────────────────────────────────

/** log M(r) for M(r) = max_{|z|=r}|f|, computed in log space (sampling 720 points). */
export function logMaxModulus(logAbsF: (z: C) => number, r: number, samples = 720): number {
  let m = -Infinity
  for (let j = 0; j < samples; j++) {
    const t = (2 * Math.PI * j) / samples
    m = Math.max(m, logAbsF(c(r * Math.cos(t), r * Math.sin(t))))
  }
  return m
}

/** The finite-r order estimate log log M(r) / log r. */
export const orderEstimate = (logAbsF: (z: C) => number, r: number) => Math.log(logMaxModulus(logAbsF, r)) / Math.log(r)
