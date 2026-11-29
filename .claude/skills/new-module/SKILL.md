---
name: new-module
description: Implement a new f-lab module (or a planned one) from the user's topic, notes and attached material. Use when the user asks to add, write or implement a module, topic or lesson, or types /new-module <domain>/<subject>/<topic>.
---

# Implement an f-lab module

Arguments: a module id `<domain>/<subject>/<topic>` (kebab-case) or a topic description. The user may attach notes, PDFs or code as context.

1. **Orient.** Read `CLAUDE.md`, `docs/module-authoring.md` and `docs/style-guide.md`, in particular the section for the module's domain. Read one reference module in full: `content/math/complex-analysis/holomorphy/` (index.md, model.ts, its component).
2. **Place it.** If only a topic was given, choose a domain, subject and slug. Run `ls content/*/*/` to see what exists, and check whether a `planned` module already covers the topic (`grep -rl "status: 'planned'" content`). If the topic is too large for one module, propose a decomposition (published + planned modules) to the user before writing.
3. **Scaffold.** Run `npm run new-module -- <id> "Title"`. A planned module keeps its `meta.ts`; its `outline` is your brief.
4. **Design before you write.** Decide (a) the 3–6 sections, (b) the theorems and which ones get full proofs, (c) one to three figures, each tied to a specific statement the reader can check, (d) what goes into `model.ts` and how to test it, and (e) whether anything needs Rust (usually not). Reuse `src/viz` and `src/numerics`.
5. **Check for shared logic.** For each piece of logic, component or Rust code you plan to write, search `src/viz`, `src/numerics`, `crates/` and the other modules' `model.ts` and `components/` for something that does the same thing.
   - **It exists but is tied to another context** (for example it uses complex types for plain 2D geometry): generalise it in place and update its existing users. Do not copy it.
   - **You are about to write its second copy**: extract it into the shared layer (`src/viz`, `src/numerics`, a crate) with tests, and make both users depend on it.
   - **It has only one user so far**: keep it local. Do not abstract speculatively.

   Check the "Pending abstractions" list in `docs/architecture.md`. If this module is the second user of an item there, do that extraction now and remove the item from the list. Do any extraction as a separate `refactor` commit, before the module's own commits, and mention it in the report.
6. **Write** `model.ts` and its tests first, then the components, then `index.md`, then complete `meta.ts` (summary, level, prerequisites, tags, references with no invented details). Everything in English.
7. **Verify.** Go through the style checklist (style-guide §9). Run `npm run check` and fix everything. Then run `npm run dev` and check the page renders: no console errors, both themes, a narrow viewport.
8. **Report.** Give the module's URL path, what it covers, the figures, any shared code you extracted or generalised, and the planned follow-ups you added or suggest.
