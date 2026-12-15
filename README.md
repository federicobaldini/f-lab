# f-lab

**Understand it by seeing it, then prove it.**

f-lab is a library of rigorous, interactive explanations of mathematics, physics, chemistry, biology and engineering. Each module explains one idea. It starts with a figure you can manipulate, then states the definitions and theorems and proves them. The modules are ordered by their prerequisites, so you can always follow the path back to what a topic builds on.

**Live site: [federicobaldini.github.io/f-lab](https://federicobaldini.github.io/f-lab/)**

<p align="center">
  <img src="docs/images/argument-principle.gif" width="720" alt="Argument principle: dragging the contour γ over zeros and poles changes the winding number of f(γ) around 0">
</p>

## What it looks like

| Phase portraits, rendered in Rust/WebAssembly | Light and dark themes |
| --- | --- |
| ![Phase portrait explorer for a rational function with zeros and poles](docs/images/phase-light.jpg) | ![The same figure in the dark theme](docs/images/phase-dark.jpg) |

| A module: text, theorems and a table of contents | The knowledge graph of prerequisites |
| --- | --- |
| ![The module "Functions of a Complex Variable"](docs/images/module.jpg) | ![Knowledge graph of modules and their prerequisites](docs/images/graph.jpg) |

<p align="center">
  <img src="docs/images/mobile.jpg" width="260" alt="An interactive figure on a phone-sized screen"><br>
  <sub>Every figure works on a phone, and draggable points can also be moved with the keyboard.</sub>
</p>

## Features

- **Interactive figures.** Points can be dragged, parameters changed with sliders, and every figure works with the keyboard and on a phone.
- **Rigour.** Definitions, theorems and proofs are written out in full. Numerical claims in the text are covered by unit tests.
- **Prerequisite graph.** Each module lists what it depends on, and the knowledge graph shows the whole map.
- **Reader tools.** Highlights, comments and reading progress are stored in your browser and can be exported as JSON. An index of terms helps you find where an idea is defined.
- **Printable.** Choose modules on the *Book* page to typeset them with LaTeX, in your browser, as one PDF whose chapters follow the prerequisites.
- **Fast.** Prose math is rendered with KaTeX at build time. Each module is a separate lazy chunk. Heavy numerics, such as per-pixel phase portraits, run in Rust compiled to WebAssembly inside a Web Worker.

## Status

This is a work in progress. Complex analysis is complete. Real analysis and number theory are under way. Most other subjects exist as *planned* modules, which appear dashed in the library and the graph and record the outline of what is to come.

## Running it locally

Requirements: Node ≥ 22.12 (see `.nvmrc`), Rust with the `wasm32-unknown-unknown` target, and `wasm-pack`.

```bash
nvm use
npm install
npm run dev        # builds the Rust/WASM crates on first run, then starts Vite
npm run check      # WASM build, type check, Vitest, cargo test, production build
```

## Printing a book

The *Book* page builds the PDF in the browser, with no server: pdfTeX runs as WebAssembly, and the figures are included as images. The same book can be built on the command line, with vector figures:

```bash
npm run book -- math/number-theory           # a subject, with the modules it depends on
npm run book -- --all --title "Mathematics"  # everything that is written
npm run book -- math/number-theory --list    # only show the reading order
npm run book -- math/number-theory --notes f-lab-notes.json  # with your notes
```

Every page has wide margins on both sides for notes. Your own can be printed there: passages are highlighted in the text, comments stand beside them, joined by a line, and module notes close their chapters. Tick *Include my notes* on the *Book* page, or pass the file exported from the *Notes* page with `--notes`.

The result is `dist-book/book.pdf`, next to its LaTeX source. This needs a LaTeX installation with `latexmk` (TeX Live or MacTeX) and Chrome or Chromium to print the figures.

## Project layout

```text
content/<domain>/<subject>/<topic>/   one module: meta.ts, index.md, components/, model.ts + tests
src/viz/                              shared figure kit (Plane, PlanePoint, Slider, Readout, …)
src/numerics/                         tested numerical routines in TypeScript
crates/                               Rust crates compiled to WebAssembly
build/                                Markdown pipeline (KaTeX, theorem environments)
docs/                                 architecture, authoring guide, style guide
```

- How to write a module: [docs/module-authoring.md](docs/module-authoring.md) and [docs/style-guide.md](docs/style-guide.md).
- How the app is built: [docs/architecture.md](docs/architecture.md).

Stack: Vue 3, TypeScript, Vite, KaTeX, Rust → WebAssembly (via `wasm-bindgen` and Comlink).

## Contributing

Corrections are welcome: a wrong sign, a gap in a proof, or a figure that misbehaves. Please open an issue or a pull request. Run `npm run check` before you submit a pull request. New modules follow the authoring guide and the style guide linked above.

## License

The project uses two licenses, and includes third-party files with their own:

- **Code** (everything outside `content/`, `docs/` and `vendor/`, including `src/`, `crates/`, `build/`, `scripts/`, `templates/`, and the `.vue` and `.ts` files inside `content/`): [MIT](LICENSE).
- **Text and educational content** (the `index.md` files in `content/`, and `docs/`): [Creative Commons Attribution 4.0 International](LICENSE-CONTENT) (CC BY 4.0). You may share and adapt it, as long as you credit f-lab and link to the license.
- **TeX engine, macros and fonts** (`vendor/pdftex/`): the GNU GPL, the LaTeX Project Public License and others, listed in [vendor/pdftex/README.md](vendor/pdftex/README.md).
