//! Domain colouring ("enhanced phase portraits", Wegert 2012).
//!
//! Hue encodes `arg f(z)` (red at arg 0, then yellow, green, cyan, blue, magenta
//! counter-clockwise). Optional overlays:
//! * modulus bands — a sawtooth in `log₂|f|`, so each band is a doubling of |f|;
//! * phase lines — iso-chromatic lines at arg f ∈ (2π/12)ℤ;
//! * conformal grid — level lines `Re f, Im f ∈ step·ℤ`, drawn with a constant
//!   on-screen width using the discrete gradient of the sampled field.

use crate::expr::Program;
use num_complex::Complex64 as C;
use std::f64::consts::TAU;

#[derive(Debug, Clone, Copy, Default)]
pub struct RenderFlags {
    pub modulus: bool,
    pub phase_lines: bool,
    pub grid: bool,
}

impl RenderFlags {
    pub const MODULUS: u32 = 1;
    pub const PHASE_LINES: u32 = 2;
    pub const GRID: u32 = 4;

    pub fn from_bits(b: u32) -> Self {
        Self {
            modulus: b & Self::MODULUS != 0,
            phase_lines: b & Self::PHASE_LINES != 0,
            grid: b & Self::GRID != 0,
        }
    }
}

#[inline]
fn hsv_to_rgb(h: f64, s: f64, v: f64) -> [u8; 3] {
    let h6 = (h - h.floor()) * 6.0;
    let i = h6.floor();
    let f = h6 - i;
    let (p, q, t) = (v * (1.0 - s), v * (1.0 - s * f), v * (1.0 - s * (1.0 - f)));
    let (r, g, b) = match i as u8 {
        0 => (v, t, p),
        1 => (q, v, p),
        2 => (p, v, t),
        3 => (p, q, v),
        4 => (t, p, v),
        _ => (v, p, q),
    };
    [(r * 255.0 + 0.5) as u8, (g * 255.0 + 0.5) as u8, (b * 255.0 + 0.5) as u8]
}

/// Smooth "distance to the nearest integer" of `x`, in units of one pixel given the
/// local gradient magnitude `g` (per pixel). Returns line coverage in [0, 1].
#[inline]
fn line_coverage(x: f64, g: f64, half_width_px: f64) -> f64 {
    if !x.is_finite() || !g.is_finite() || g <= 0.0 {
        return 0.0;
    }
    let d = (x - x.round()).abs() / g; // distance to line in pixels
    (half_width_px + 0.5 - d).clamp(0.0, 1.0)
}

pub fn render(program: &Program, w: usize, h: usize, rect: [f64; 4], flags: RenderFlags, grid_step: f64) -> Vec<u8> {
    let [x0, x1, y0, y1] = rect;
    let (dx, dy) = ((x1 - x0) / w as f64, (y1 - y0) / h as f64);
    let mut stack = program.stack();

    // Pass 1: sample f at pixel centres.
    let mut values = vec![C::new(0.0, 0.0); w * h];
    for j in 0..h {
        let y = y1 - (j as f64 + 0.5) * dy;
        let row = &mut values[j * w..(j + 1) * w];
        for (i, v) in row.iter_mut().enumerate() {
            let x = x0 + (i as f64 + 0.5) * dx;
            *v = program.eval(C::new(x, y), &mut stack);
        }
    }

    // Pass 2: colour.
    let mut out = vec![0u8; w * h * 4];
    let step = if grid_step > 0.0 { grid_step } else { 1.0 };
    for j in 0..h {
        for i in 0..w {
            let k = j * w + i;
            let v = values[k];
            let px = &mut out[k * 4..k * 4 + 4];
            px[3] = 255;
            if !v.re.is_finite() || !v.im.is_finite() {
                // ∞ (a pole hit exactly) → white; NaN (undefined) → neutral grey.
                let c = if v.re.is_nan() || v.im.is_nan() { 128 } else { 255 };
                px[0] = c;
                px[1] = c;
                px[2] = c;
                continue;
            }

            let phase = v.im.atan2(v.re) / TAU; // (−1/2, 1/2]
            let hue = phase - phase.floor();
            let mut value = 1.0;
            let saturation = 0.85;

            if flags.modulus {
                let m = v.norm().log2();
                if m.is_finite() {
                    let f = m - m.floor();
                    value *= 0.62 + 0.38 * f;
                } else {
                    value *= 0.62; // |f| = 0
                }
            }
            if flags.phase_lines {
                let p = hue * 12.0;
                let f = p - p.floor();
                value *= 0.78 + 0.22 * f;
            }
            let mut rgb = hsv_to_rgb(hue, saturation, value);

            if flags.grid {
                // Discrete gradient (per pixel) of Re f / step and Im f / step.
                let right = if i + 1 < w { values[k + 1] } else { values[k - 1] };
                let down = if j + 1 < h { values[k + w] } else { values[k - w] };
                let gr = ((right.re - v.re).hypot(down.re - v.re)) / step;
                let gi = ((right.im - v.im).hypot(down.im - v.im)) / step;
                let cov = line_coverage(v.re / step, gr, 0.6).max(line_coverage(v.im / step, gi, 0.6));
                if cov > 0.0 {
                    let a = 0.75 * cov;
                    for c in rgb.iter_mut() {
                        *c = (*c as f64 * (1.0 - a) + 20.0 * a) as u8;
                    }
                }
            }
            px[0] = rgb[0];
            px[1] = rgb[1];
            px[2] = rgb[2];
        }
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn identity_has_red_on_positive_axis() {
        let p = Program::compile("z").unwrap();
        // A 3×1 strip around z = 1: centre pixel is at (1, 0) exactly.
        let img = render(&p, 3, 1, [0.5, 1.5, -0.1, 0.1], RenderFlags::default(), 1.0);
        let centre = &img[4..8];
        assert!(centre[0] > 200 && centre[1] < 60 && centre[2] < 60, "{centre:?}");
    }

    #[test]
    fn buffer_size() {
        let p = Program::compile("z^2").unwrap();
        let img = render(&p, 17, 9, [-1.0, 1.0, -1.0, 1.0], RenderFlags::from_bits(7), 0.5);
        assert_eq!(img.len(), 17 * 9 * 4);
    }
}
