# Architecture

## Goals

1. **Adding content is cheap.** A module is a folder, discovered automatically. Its structure is fixed, so a session with only `CLAUDE.md` and this folder can produce a new module of consistent quality.
2. **Each page pays only for what it uses.** Every module is a separate lazy chunk. WebAssembly and workers load only on pages that use them. Prose math costs no JavaScript.
3. **Correctness is checked by machine.** Numerics are unit-tested in TS and Rust. The content graph (prerequisites, statuses, files) is validated by a test, and invalid TeX fails the build.

## Data flow

```
content/**/meta.ts ──(import.meta.glob, eager)──► src/registry ──► library, subject pages, graph, module header
content/**/index.md ──(glob, lazy)──► unplugin-vue-markdown + build/markdown.ts ──► Vue component per module
content/**/index.md ──(parsed at build time, build/term-index.ts)──► virtual:term-index ──► Index page (lazy)
crates/<name> ──(wasm-pack, scripts/build-wasm.mjs)──► src/wasm/<name>/ ──► Web Worker (Comlink) ──► components
```

## Rendering choices

| Need | Tool | Reason |
|---|---|---|
| Diagrams, draggable geometry | SVG (`Plane` + friends) | Crisp, accessible, styleable with CSS tokens, cheap for up to about 10⁴ elements |
| Per-pixel fields (phase portraits, heat maps) | Rust → WASM in a worker, drawn to `<canvas>` | 10⁵–10⁶ evaluations per frame without blocking the UI; low resolution while dragging, full resolution when idle |
| 3D (future: molecules, surfaces, fields) | add TresJS / three.js in a module-local component | Loaded only by modules that use it |
| Prose math | KaTeX at build time | No runtime cost; build fails on errors |
| Live labels | `<Tex>` (KaTeX at runtime) | Shared chunk, cached across modules |

## Markdown pipeline

`unplugin-vue-markdown` (on `markdown-exit`, a markdown-it fork) compiles `index.md` into a Vue SFC. `build/markdown.ts`:

- replaces the `markdown-it-texmath` renderers with KaTeX output wrapped in `v-pre`, so that Vue never parses `{{` inside math;
- registers `::: <kind> [Name]` containers for theorem-like environments, with one shared counter per page;
- adds heading anchors (`##`, `###`) for the table of contents.

## Reader notes and the index

- **Highlights and comments** (`src/notes/`) are stored in `localStorage` and can be exported to or imported from JSON. A highlight is found again by its text and a little context, not by DOM position, so it survives layout changes and small edits. Formula MathML, figures and controls are not part of the anchored text, and a selection that touches a formula widens to the whole formula. Highlights are drawn with the CSS Custom Highlight API, so the module DOM is never modified.
- **Formulas in notes** are typed between dollar signs (`src/notes/math.ts`) and drawn by KaTeX, which is loaded only when a note has one.
- **Look up** (`src/lookup/`): a selection of a few words without formulas also offers *Look up*, which shows the term's English Wiktionary entry (REST `page/definition`) and keeps the term painted with the `lookup` highlight while the card is open. Only the exact headword is fetched (retried in lowercase), never a search, so an unrelated page is never shown as the meaning. An inflected form also shows the entry of its lemma, and senses that use the words of the subject or domain title come first (the API drops labels such as "(mathematics)"). This is the only feature that sends anything off the site, and only the selected term, on the reader's request. Results are cached for the session.
- **Read marks** are stored with the notes (`read` in the notes JSON, one entry per module with its time) and travel with the same export. Unmarking keeps the entry as `read: false`, so merging an older export does not bring the mark back. The knowledge graph has two views: *Availability* (planned modules dashed) and *Reading progress* (`?view=progress`, unread modules dashed).
- **Graph views** (`/graph`, `/graph/subjects`) share their filters through the query string (`src/app/graph/useGraphQuery.ts`). Both use the layered layout in `src/registry/layout.ts`: longest-path layers with late roots pulled right, virtual nodes for long edges, barycentre sweeps, and transitive reduction of the drawn edges. The subject map collapses module prerequisites into weighted links between subjects and breaks the rare cycles before layout.
- **The index** (`/index`) is built from the parsed Markdown, not from word counts. Its terms are bold text (inside definition boxes, the defined term), box names, headings, and module titles and tags. Every paragraph is kept too, so a search also lists the paragraphs that mention a word. Stopwords and words under three letters are not searched. Writing `**term**` inside a `::: definition` is what puts a term in the index as *defined*.

## The printed book

The *Book* page builds the PDF entirely in the browser (`src/book/build.ts`), and `npm run book` builds it with the LaTeX and the Chrome of your computer (`build/book.ts`). Both use the same order and the same LaTeX source (`src/book/document.ts`):

1. **Order** (`src/book/order.ts`): a topological order of the selected modules that changes subject as rarely as possible. Subjects that can be finished without interruption come first, then those that rest on fewer modules of other subjects. A subject is split, and later *continued*, only when the prerequisites force it. Each run of a subject is a part, each module a chapter.
2. **Figures**: the page `/book/figures` mounts the modules one at a time and shows each figure alone, in its initial state. Captions are read from the page and set by LaTeX. Every figure component must have one `.figure` root (which `Figure` provides), because figures are matched to the text by order.
   - In the browser, the page runs in a hidden frame and draws each figure to a PNG through an SVG `foreignObject` (`src/book/capture.ts`).
   - On the command line, headless Chrome prints each figure to a vector PDF (`build/book-figures.ts`, `build/chrome.ts`).
3. **Text** (`src/book/latex.ts`): the Markdown tokens of the site become LaTeX. The shared KaTeX macros are exported as LaTeX commands. Box numbers match the site ("Theorem 5" is "Theorem 12.5" in chapter 12), and solutions move to the end of the chapter. A construct or character without a translation is an error, and a test translates all the content.
4. **Reader notes** (`src/book/notes.ts`), only on request. The highlighted passages are looked up in the text of the chapter as on the site, ignoring white space, and marked in the LaTeX source. The marks write their positions to the `.aux` file, and the next pass draws the highlights, the comments in the margins and the cords between them over the finished page (`preamble.tex`), so notes never change how the text is set. The module note goes to a section *My notes* at the end of the chapter, with comments too long for the margin and passages that are no longer in the text. When the comments beside a page do not fit, that column is set smaller, down to 80%; then its longest comments move to *My notes* and leave a reference. Only LaTeX knows this, so the source holds every comment in both places, and the `.aux` file tells the next pass which ones moved (`\flabmoved`). Stored passages hold formulas only as KaTeX output, so for that section the module is rendered again to find the TeX source of each. Notes are arbitrary text: a character that LaTeX cannot set becomes a square, and a typed formula is set only if KaTeX accepts it and it uses nothing but the commands listed in `notes.ts`.
5. **Typesetting**, with the preamble in `src/book/preamble.tex`: pdfTeX compiled to WebAssembly, in a worker (`src/book/tex.worker.ts`), or the local `latexmk`. Formulas wider than the page are scaled to fit. The browser has only the packages and fonts in `vendor/pdftex/`; its README explains how to add more.

## Hosting

`npm run build` produces a static site in `dist/` and can be deployed on any static host. `public/_redirects` gives SPA fallback on Cloudflare Pages and Netlify. On GitHub Pages, set `base` in `vite.config.ts` and add a 404 fallback.

## Extension points

- **New domain-wide primitive** → `src/viz/` (generic) or `src/viz/<area>/` (for example `src/viz/complex/`).
- **New heavy computation** → `crates/<name>` plus a worker and client next to the component that uses it.
- **New content metadata** → `src/registry/types.ts` (typed), and validate it in `registry.test.ts`.

## Pending abstractions

Code that is shared in principle but currently has a single user, or that is tied to complex analysis by accident. Rule: extract when the **second real user** appears (the `/new-module` skill checks this list), not before. Remove an item once it is done.

| Item | Today | Trigger | Target |
| --- | --- | --- | --- |
| Expression compiler | `crates/complex-field/src/expr.rs`, complex only | first module that evaluates user-typed real expressions (f(x), f(x,y), parametric curves, fields) | `crates/expr`, generic over the scalar (real or complex); `complex-field` depends on it |
| Field colouring | `crates/complex-field/src/color.rs`, domain colouring only | first real scalar field shown as an image (temperature, potential, probability density) | perceptual colour maps and contour lines shared between real and complex renderers |
| WASM worker client | `src/viz/complex/client.ts`, written for one crate | second WASM crate | generic helper: lazy worker, Comlink wrap, buffer transfer |
