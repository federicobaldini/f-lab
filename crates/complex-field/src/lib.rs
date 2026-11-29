//! `complex-field`: evaluate user-supplied complex expressions on large grids.
//!
//! The expression is parsed and compiled once into a small stack-machine program
//! ([`expr::Program`]); the hot loop in [`color::render`] then evaluates it per pixel.
//! The WebAssembly surface is the [`Field`] class.

pub mod color;
pub mod expr;
pub mod special;

use num_complex::Complex64;
use wasm_bindgen::prelude::*;

pub use color::RenderFlags;
pub use expr::{CompileError, Program};

/// A compiled complex function, exposed to JavaScript.
#[wasm_bindgen]
pub struct Field {
    program: Program,
}

#[wasm_bindgen]
impl Field {
    /// Compile `source`, e.g. `"(z^2 - 1)/(z^2 + 1)"`. Throws on syntax errors.
    #[wasm_bindgen(constructor)]
    pub fn new(source: &str) -> Result<Field, JsError> {
        Program::compile(source)
            .map(|program| Field { program })
            .map_err(|e| JsError::new(&e.to_string()))
    }

    /// Evaluate at a single point; returns `[re, im]`.
    pub fn evaluate(&self, re: f64, im: f64) -> Vec<f64> {
        let w = self.program.eval_one(Complex64::new(re, im));
        vec![w.re, w.im]
    }

    /// Render a `width × height` RGBA phase portrait of the rectangle
    /// `[x_min, x_max] × [y_min, y_max]` (row 0 is the top edge, `y = y_max`).
    ///
    /// `flags` is a bit set of [`RenderFlags`]; `grid_step` is the spacing of the
    /// level lines of `Re f` and `Im f` when the conformal grid is enabled.
    #[allow(clippy::too_many_arguments)]
    pub fn render(
        &self,
        width: u32,
        height: u32,
        x_min: f64,
        x_max: f64,
        y_min: f64,
        y_max: f64,
        flags: u32,
        grid_step: f64,
    ) -> Vec<u8> {
        color::render(
            &self.program,
            width as usize,
            height as usize,
            [x_min, x_max, y_min, y_max],
            RenderFlags::from_bits(flags),
            grid_step,
        )
    }
}
