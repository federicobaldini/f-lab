//! Special functions of a complex variable not provided by `num-complex`: Γ and ζ.

use num_complex::Complex64 as C;
use std::f64::consts::PI;

const LANCZOS_G: f64 = 7.0;
const LANCZOS_P: [f64; 9] = [
    0.999_999_999_999_809_9,
    676.520_368_121_885_1,
    -1_259.139_216_722_402_8,
    771.323_428_777_653_1,
    -176.615_029_162_140_6,
    12.507_343_278_686_905,
    -0.138_571_095_265_720_12,
    9.984_369_578_019_572e-6,
    1.505_632_735_149_311_6e-7,
];

/// Euler's Gamma function on ℂ via the Lanczos approximation (g = 7, n = 9),
/// extended to `Re z < 1/2` by the reflection formula Γ(z)Γ(1−z) = π / sin(πz).
/// Relative accuracy ≈ 1e-13 away from the poles at 0, −1, −2, …
pub fn gamma(z: C) -> C {
    if z.re < 0.5 {
        let s = (C::new(PI, 0.0) * z).sin();
        return C::new(PI, 0.0) / (s * gamma(C::new(1.0, 0.0) - z));
    }
    let z = z - 1.0;
    let mut x = C::new(LANCZOS_P[0], 0.0);
    for (i, &p) in LANCZOS_P.iter().enumerate().skip(1) {
        x += p / (z + i as f64);
    }
    let t = z + LANCZOS_G + 0.5;
    (2.0 * PI).sqrt() * ((z + 0.5) * t.ln()).exp() * (-t).exp() * x
}

/// Bernoulli numbers B_2, B_4, …, B_24.
const BERNOULLI: [f64; 12] = [
    1.0 / 6.0,
    -1.0 / 30.0,
    1.0 / 42.0,
    -1.0 / 30.0,
    5.0 / 66.0,
    -691.0 / 2730.0,
    7.0 / 6.0,
    -3617.0 / 510.0,
    43867.0 / 798.0,
    -174611.0 / 330.0,
    854513.0 / 138.0,
    -236364091.0 / 2730.0,
];

/// Riemann's ζ(s) for s ≠ 1.
///
/// For Re s ≥ −10, Euler–Maclaurin summation with N = 30 terms and 12 correction terms:
/// ζ(s) = Σ_{k<N} k^{−s} + N^{1−s}/(s−1) + N^{−s}/2 + Σ_j B_{2j}/(2j)! · s(s+1)⋯(s+2j−2) · N^{−s−2j+1}.
/// The remainder is small while |s| is well below 2πN ≈ 190 (relative error ≲ 1e-12 for |s| ≤ 60).
/// For Re s < −10, the functional equation ζ(s) = 2^s π^{s−1} sin(πs/2) Γ(1−s) ζ(1−s).
pub fn zeta(s: C) -> C {
    if s.re < -10.0 {
        let one = C::new(1.0, 0.0);
        return C::new(2.0, 0.0).powc(s) * C::new(PI, 0.0).powc(s - one) * (C::new(PI / 2.0, 0.0) * s).sin() * gamma(one - s) * zeta(one - s);
    }
    const N: usize = 30;
    let n = N as f64;
    let mut sum = C::new(0.0, 0.0);
    for k in 1..N {
        sum += (-s * (k as f64).ln()).exp();
    }
    let n_pow = (-s * n.ln()).exp(); // N^{−s}
    sum += n_pow * n / (s - 1.0) + n_pow * 0.5;
    // Σ_j B_{2j}/(2j)! · (s)_{2j−1} · N^{−s−2j+1}
    let mut rising = s; // s(s+1)⋯(s+2j−2), starts at j = 1 with s
    let mut fact = 2.0; // (2j)!
    let mut npow = n_pow / n; // N^{−s−1}
    for (j, b) in BERNOULLI.iter().enumerate() {
        let j = j + 1;
        sum += rising * (*b / fact) * npow;
        // advance to j + 1
        let m = 2 * j as u32;
        rising = rising * (s + (m - 1) as f64) * (s + m as f64);
        fact *= ((m + 1) * (m + 2)) as f64;
        npow /= n * n;
    }
    sum
}

#[cfg(test)]
mod tests {
    use super::*;

    fn close(a: C, b: C, tol: f64) -> bool {
        (a - b).norm() <= tol * (1.0 + b.norm())
    }

    #[test]
    fn factorials() {
        let mut f = 1.0;
        for n in 1..15 {
            assert!(close(gamma(C::new(n as f64, 0.0)), C::new(f, 0.0), 1e-12), "Γ({n})");
            f *= n as f64;
        }
    }

    #[test]
    fn half_and_reflection() {
        assert!(close(gamma(C::new(0.5, 0.0)), C::new(PI.sqrt(), 0.0), 1e-13));
        // Γ(−1/2) = −2√π
        assert!(close(gamma(C::new(-0.5, 0.0)), C::new(-2.0 * PI.sqrt(), 0.0), 1e-12));
    }

    #[test]
    fn imaginary_axis_modulus() {
        // |Γ(iy)|² = π / (y sinh(πy))
        let y = 1.3;
        let g = gamma(C::new(0.0, y));
        assert!((g.norm_sqr() - PI / (y * (PI * y).sinh())).abs() < 1e-12);
    }

    #[test]
    fn zeta_special_values() {
        assert!(close(zeta(C::new(2.0, 0.0)), C::new(PI * PI / 6.0, 0.0), 1e-13));
        assert!(close(zeta(C::new(4.0, 0.0)), C::new(PI.powi(4) / 90.0, 0.0), 1e-13));
        assert!(close(zeta(C::new(3.0, 0.0)), C::new(1.202_056_903_159_594_2, 0.0), 1e-13));
        assert!(close(zeta(C::new(0.0, 0.0)), C::new(-0.5, 0.0), 1e-13));
        assert!(close(zeta(C::new(-1.0, 0.0)), C::new(-1.0 / 12.0, 0.0), 1e-12));
        // trivial zeros, also through the functional-equation branch
        for k in [2.0, 4.0, 12.0, 20.0] {
            assert!(zeta(C::new(-k, 0.0)).norm() < 1e-9, "ζ(−{k})");
        }
    }

    #[test]
    fn zeta_first_zeros_on_the_critical_line() {
        // imaginary parts of the first six nontrivial zeros
        for t in [14.134_725_141_734_693, 21.022_039_638_771_555, 25.010_857_580_145_688, 30.424_876_125_859_513, 32.935_061_587_739_19, 37.586_178_158_825_67] {
            assert!(zeta(C::new(0.5, t)).norm() < 1e-9, "t = {t}");
        }
        assert!(zeta(C::new(0.5, 18.0)).norm() > 0.1);
    }

    #[test]
    fn zeta_functional_equation_is_consistent() {
        let s = C::new(-3.3, 7.1);
        let one = C::new(1.0, 0.0);
        let rhs = C::new(2.0, 0.0).powc(s) * C::new(PI, 0.0).powc(s - one) * (C::new(PI / 2.0, 0.0) * s).sin() * gamma(one - s) * zeta(one - s);
        // agreement is limited by the Lanczos Γ at complex arguments (about 1e-10 here)
        assert!(close(zeta(s), rhs, 1e-9));
    }
}
