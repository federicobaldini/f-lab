//! Special functions not provided by `num-complex`.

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
}
