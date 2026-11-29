/**
 * The square wave and its Fourier partial sums: the example that pushed analysis towards rigour.
 * Pure logic, no Vue.
 */
import { integrateReal } from '@/numerics/quadrature'

/** The square wave sign(sin x): 1 on (0, π), −1 on (−π, 0), 0 at multiples of π. */
export function squareWave(x: number): number {
  const s = Math.sin(x)
  return Math.abs(s) < 1e-12 ? 0 : Math.sign(s)
}

/** Fourier partial sum S_N(x) = (4/π) Σ_{k<N} sin((2k+1)x)/(2k+1) of the square wave. */
export function squareWavePartialSum(N: number, x: number): number {
  let s = 0
  for (let k = 0; k < N; k++) s += Math.sin((2 * k + 1) * x) / (2 * k + 1)
  return (4 / Math.PI) * s
}

/**
 * Position of the first maximum of S_N to the right of 0. Since S_N'(x) = (2/π) sin(2Nx)/sin x,
 * the first critical point in (0, π) is x = π/(2N).
 */
export const firstPeak = (N: number) => Math.PI / (2 * N)

/** The limit of the peak height S_N(π/(2N)) as N → ∞: (2/π) Si(π) = (2/π) ∫₀^π sin t / t dt ≈ 1.17898. */
export const wilbrahamGibbsLimit = (2 / Math.PI) * integrateReal((t) => (t === 0 ? 1 : Math.sin(t) / t), 0, Math.PI, { panels: 16, order: 10 })
