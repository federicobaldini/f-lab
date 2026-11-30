# Module authoring guide

A module explains **one concept** at research and university level. It is written so that the visual intuition comes *before* the formal statement and the formal statement is then proved. The reference implementations are the four published modules in `content/math/complex-analysis/`. Read at least one of them in full before you write a new module.

## 1. Scope and decomposition

- One module = one idea that fits in roughly 20–40 minutes of focused reading. If a topic needs more, split it into a **subject** (`content/<domain>/<subject>/`) with an ordered sequence of modules, as was done for Complex Analysis.
- You may add the future parts of a sequence as **planned** modules: a `meta.ts` with `status: 'planned'` and an `outline`, and no `index.md`. They appear dashed in the library and graph, and they record the plan for later sessions.
- Prerequisites are *direct* dependencies only. The app computes the transitive learning path.
- Every subject opens with an **overview module** at `<subject>/overview` (`order: 0`, `level: 'introductory'`, no prerequisites, and never a prerequisite of other modules). It gives an informal introduction, the history, the main ideas without proofs and a map of the subject's modules. Its structure and its exceptions to the arc in style-guide §2 are in the "Subject overview modules" section of `.claude/skills/new-module/SKILL.md`. Keep its map current when you add or publish a module. Write the overview before the subject's first module.

## 2. Files

```
content/<domain>/<subject>/<topic>/
  meta.ts            defineModule — see src/registry/types.ts for every field
  index.md           text
  model.ts           pure logic, no Vue imports
  model.test.ts      tests for model.ts (numerical claims made in the text must be tested here)
  components/*.vue   figures
```

Scaffold it with `npm run new-module -- <id> "Title"`. For a planned module this keeps its `meta.ts` and outline and switches the status to `draft`. Set `status: 'published'` when the module is complete.

## 3. Structure of `index.md`

1. **Opening paragraph** (no heading): the question answered, why it matters, and what comes next.
2. **Sections** (`##`, numbered automatically; `###` for subsections). They follow the order intuition → figure → definition → theorem → proof → consequences.
3. **Exercises** last. Each one is followed by a `::: solution` block, which is collapsible.

Boxes use the syntax `::: kind Optional name` … `:::`. The available kinds are mathematical (`definition`, `theorem`, `proof`, …), scientific (`law`, `model`, `assumption`, `derivation`, `experiment`, `check`, `estimate`) and shared (`example`, `exercise`, `solution`, `remark`, `intuition`). **When to use each one, and how to write the text, is in [style-guide.md](style-guide.md). Read it before writing.**

Math: `$...$` inline and `$$...$$` display. Add `$$...$$ (3)` for a numbered equation. Macros are listed in `src/viz/tex-macros.ts`.

Components are imported in a `<script setup>` block at the top of `index.md` and placed on their own line: `<MyFigure />`.

## 4. Rigour standard (summary; the full rules by discipline are in style-guide.md)

- State hypotheses exactly. Where a hypothesis is necessary, give a counterexample that shows it cannot be dropped (see `holomorphy`: Cauchy–Riemann without continuity).
- Prove what can be proved in reasonable space. Otherwise state the result precisely, say where the proof is (book or paper, no invented theorem numbers), and give the idea.
- Point out the research-level connections where they exist (for example the Beltrami coefficient → quasiconformal maps), clearly labelled as remarks.
- Numerical claims in figures must match the mathematics and be tested: the lab in `contour-integrals` compares quadrature against the exact residue sum, and its test asserts agreement.

## 5. Figures

- A figure must let the reader **check** a statement in the text. The caption says what to do and what to observe.
- Use the kit: `Figure` (frame, controls slot, caption; it stays within the text column), `Plane` (equal-scale SVG plane), `PlanePoint` (draggable, keyboard accessible, `v-model`), `PlaneArrow`, `PlanePath`, `Readout` (TeX labels, live values), `Slider`, `Tex`, `ResidueCircle` (the residues modulo n on a circle, with arrows for a map), `RelationGrid` (a finite relation as a table of toggle cells, with witness marks and tints), `DomainColoring` (phase portraits through WASM).
- Plane points have type `Point`: a real `Vec2 = { x, y }` or a complex `C = { re, im }`. `PlanePoint` writes back in the shape it was given. Vertical tick labels have no suffix unless you pass `imag-unit="i"`, as every complex-plane figure does.
- Layout: `.two` for two panes (stacked on phones), `.chips` and `.chip` for preset buttons, `.control` for labelled inputs.
- Colours: `var(--c1..c5)` and the semantic tokens only.
- Performance: keep per-frame work in TS under about 10⁵ simple operations. Above that, write or extend a Rust crate and call it from a worker. Compute derived data in `computed`, not in templates.

## 6. When to write Rust

Write a crate in `crates/<name>` (crate-type `cdylib` + `rlib`, `wasm-bindgen`) when the work is per-pixel, a simulation with many bodies or cells, linear algebra beyond tiny matrices, or an expression evaluator. Expose a small class API, add `#[cfg(test)]` tests, and wrap it in a worker as in `src/viz/complex/domain-coloring.worker.ts` with a client like `client.ts`. The build script picks up the crate automatically.

## 7. Definition of done

- [ ] `npm run check` passes (types, Vitest including the registry integrity test, cargo tests, build).
- [ ] The page works in light and dark themes and at 390 px width.
- [ ] Each figure has a caption explaining what to try, and an accessible `label`.
- [ ] `meta.ts`: honest `level`, direct `prerequisites`, useful `tags`, real `references`.
- [ ] The style checklist in [style-guide.md](style-guide.md) §9 is satisfied.
- [ ] Every reference (including textbook editions, years and chapter numbers) and every attributed claim (theorem numbers, constants, counts, dates) has been checked against a source read in this session, never from memory. Unverifiable specifics have been removed.
- [ ] `status` is `published` only when every section and exercise is complete.
