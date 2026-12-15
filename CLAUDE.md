# f-lab

A library of rigorous, visual, interactive explanations (mathematics, physics, chemistry, biology, engineering). Vue 3 + TypeScript + Vite; Rust → WebAssembly for heavy numerics.

## Language

All code, comments, documentation and module content are written in **English**, even when the request is in another language.

## Commands

Node ≥ 22.12 is required (see `.nvmrc`).

| Command | What it does |
| --- | --- |
| `npm run dev` | build changed WASM crates, start the dev server |
| `npm run check` | WASM build + `vue-tsc` + Vitest + `cargo test` + production build. **Run it before you declare any work done.** |
| `npm test` | Vitest only (includes the registry integrity test) |
| `npm run new-module -- <domain>/<subject>/<topic> ["Title"]` | scaffold a module from `templates/module/` |
| `npm run next-module [-- N]` | rank the planned modules whose prerequisites are all written (what `/new-module` with no argument proposes) |
| `npm run book -- <id>… [--only] [--list]` | print modules, subjects or a domain as one LaTeX book in `dist-book/book.pdf` (needs LaTeX and Chrome) |
| `npm run wasm -- --force` | rebuild all WASM crates |

## Layout

```text
content/<domain>/<subject>/subject.ts         subject metadata
content/<domain>/<subject>/<topic>/           one module (auto-discovered, nothing to register)
  meta.ts        defineModule({...}) — title, summary, level, status, order, prerequisites, tags, references
  index.md       the text (Markdown + KaTeX + theorem environments + Vue components)
  components/    figures used only by this module
  model.ts       pure logic (no Vue), with model.test.ts
src/viz/         shared visualization kit (Figure, Plane, PlanePoint, PlaneArrow, PlanePath, Readout, Slider, Tex)
src/viz/complex/ DomainColoring (phase portraits rendered in a worker by the complex-field crate)
src/numerics/    tested TS numerics (complex arithmetic, Wirtinger derivatives, quadrature, winding numbers)
src/registry/    content discovery + prerequisite-graph validation
src/notes/       reader highlights, comments and module notes (localStorage, JSON export)
src/book/        the printed book: reading order, Markdown → LaTeX, figure capture, pdfTeX in a worker
src/glossary/    term index search and find-in-page; the index is built by build/term-index.ts
crates/<name>/   Rust crates; any crate with crate-type "cdylib" is built to src/wasm/<name>/ (git-ignored)
build/markdown.ts  Markdown pipeline (KaTeX at build time, ::: environments)
build/book*.ts   `npm run book`: the same LaTeX, with vector figures from headless Chrome and the local LaTeX
vendor/pdftex/   third-party pdfTeX (WASM), macros and fonts; not MIT, see its README before changing the preamble
docs/            architecture and the module authoring guide
```

## Rules

- **Adding a module:** follow `docs/module-authoring.md` (mechanics) and `docs/style-guide.md` (voice, rigour, and the rules for each discipline), or use the `/new-module` skill. The reference modules are in `content/math/complex-analysis/`.
- `meta.ts` imports from `@/registry/types`, **never** from `@/registry`: that would be a circular import.
- Prerequisite ids are full paths (`math/complex-analysis/holomorphy`). The registry test fails on unknown ids, cycles, or a status that does not match the files on disk.
- Reuse `src/viz` and `src/numerics` before writing new primitives. If a figure primitive would help more than one module, add it to `src/viz` and not to a module folder.
- Logic goes in `model.ts` / `src/numerics` with tests. Components only render.
- Use Rust/WASM only when TS is measurably too slow: per-pixel work, large simulations, O(n²) or worse per frame. WASM always runs in a Web Worker via Comlink, and it is loaded lazily from the component that needs it.
- Prose math is rendered at build time, and invalid TeX fails the build. Use `<Tex>` only for labels that change at runtime. Shared macros (`\C`, `\Re`, `\dbar`, `\Log`, `\Res`, …) live in `src/viz/tex-macros.ts`.
- Colours: use CSS tokens (`var(--c1)`…`var(--c5)`, `--ink`, `--muted`, …). Never hard-code colours. Both themes must work.
- Figures must work on a phone (390 px): use `.two` for side-by-side panes (figures stay within the text column). Draggable elements also need keyboard support (PlanePoint provides it).
- Never cite from memory: every reference detail (edition, year, chapter, theorem, page) must be checked against a source in the same session, or removed. See the source-check step of the `/new-module` skill.

## Commits

- Title: `type(scope): summary`, **at most 50 characters**, imperative, lowercase, no trailing period. Examples: `content(complex-analysis): add power series`, `fix(viz): clamp drag to view`.
- Types: `feat`, `fix`, `content` (modules and subjects), `docs`, `refactor`, `perf`, `test`, `chore`. The scope is optional.
- Body (optional): at most a short description, separated by a blank line and wrapped at 72 characters. It explains *why*, not *what*.
- No trailers: no `Co-Authored-By`, no "Generated with" lines.
- One logical change per commit. Keep unrelated areas (tooling, numerics, viz, a module) in separate commits.
