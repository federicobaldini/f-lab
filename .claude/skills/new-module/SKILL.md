---
name: new-module
description: Implement a new f-lab module (or a planned one) from the user's topic, notes and attached material. Use when the user asks to add, write or implement a module, topic or lesson, or types /new-module <domain>/<subject>/<topic>. With no argument, it proposes the next planned module to write and waits for confirmation.
---

# Implement an f-lab module

Arguments: a module id `<domain>/<subject>/<topic>` (kebab-case), a topic description, or nothing. The user may attach notes, PDFs or code as context.

0. **Choose (only when no argument was given).** Run `npm run next-module`. It lists the planned modules whose prerequisites are all written, ranked: modules of a subject already started first, then those that unlock more planned modules, then reading order.
   - Propose the first candidate and the next two as alternatives. For each, give one line on why (from the script's output) and the outline in `meta.ts`. If the script says the subject's overview is still planned, say that the overview will be written first.
   - **Ask for confirmation and stop.** Write nothing until the user picks a module. They may pick an alternative or name a different one.
   - Do not override the ranking with your own preference. If you think a lower-ranked module is the better choice, propose it as an alternative and say why.

1. **Orient.** Read `CLAUDE.md`, `docs/module-authoring.md` and `docs/style-guide.md`, in particular the section for the module's domain. Read one reference module in full: `content/math/complex-analysis/holomorphy/` (index.md, model.ts, its component).
2. **Place it.** If only a topic was given, choose a domain, subject and slug. Run `ls content/*/*/` to see what exists, and check whether a `planned` module already covers the topic (`grep -rl "status: 'planned'" content`). If the topic is too large for one module, propose a decomposition (published + planned modules) to the user before writing.
   - **Every subject has an overview module** at `content/<domain>/<subject>/overview/` (see "Subject overview modules" below). When you create a new subject, add its overview as a `planned` module in the same decomposition. When you add a module to a subject that has no overview, say so in the report.
   - **The overview comes first.** Never write a subject's first module while its overview is still `planned`. Write the overview first (structure in "Subject overview modules" below), commit it, then write the module. The user's confirmation of the module covers the overview too, but name both in the proposal.
3. **Scaffold.** Run `npm run new-module -- <id> "Title"`. A planned module keeps its `meta.ts`; its `outline` is your brief.
4. **Design before you write.** Decide (a) the 3–6 sections, (b) the theorems and which ones get full proofs, (c) one to three figures, each tied to a specific statement the reader can check, (d) what goes into `model.ts` and how to test it, and (e) whether anything needs Rust (usually not). Reuse `src/viz` and `src/numerics`.
5. **Check for shared logic.** For each piece of logic, component or Rust code you plan to write, search `src/viz`, `src/numerics`, `crates/` and the other modules' `model.ts` and `components/` for something that does the same thing.
   - **It exists but is tied to another context** (for example it uses complex types for plain 2D geometry): generalise it in place and update its existing users. Do not copy it.
   - **You are about to write its second copy**: extract it into the shared layer (`src/viz`, `src/numerics`, a crate) with tests, and make both users depend on it.
   - **It has only one user so far**: keep it local. Do not abstract speculatively.

   Check the "Pending abstractions" list in `docs/architecture.md`. If this module is the second user of an item there, do that extraction now and remove the item from the list. Do any extraction as a separate `refactor` commit, before the module's own commits, and mention it in the report.
6. **Write** `model.ts` and its tests first, then the components, then `index.md`, then complete `meta.ts` (summary, level, prerequisites, tags, references with no invented details). Everything in English.
   - **Write for the index.** The Index page (`/index`) is rebuilt from `index.md` at every build (`build/term-index.ts`), so there is nothing to register. What it finds depends on how you write:
     - In every `::: definition` (and `model`, `assumption`), put the defined term in **bold** words. A definition that is only a formula, such as $\Gamma(s)=\int\ldots$, puts nothing in the index. Write "The **Gamma function** is …" instead.
     - Bold the whole term, not a bare verb or adjective: "**convergent infinite product**", not "the product **converges**".
     - Name the boxes a reader would look up: `::: theorem Hadamard factorization`, `::: theorem Zeta has no zeros on Re s = 1`. Unnamed boxes are reachable only through mentions.
     - Use bold of at most four words only for terms. Longer bold text, or bold on a common word ("**every**"), is ignored, so emphasise sentences with italics.
     - `tags` in `meta.ts` are index terms too. Use the names a reader would search for.
7. **Verify.** Go through the style checklist (style-guide §9). Run `npm run check` and fix everything. Then run `npm run dev` and check the page renders: no console errors, both themes, a narrow viewport. Open `/index?q=<term>` for two or three of the module's key terms and check that each appears under Terms and links to its definition or theorem.
8. **Check the sources.** Do this before committing. Covers every entry in `meta.ts` `references` and every claim in `index.md` attributed to a source: names, years, theorem numbers, constants, counts ("Propp examines eighteen…"), historical attributions.
   - **Bibliographic data:** confirm authors, title, venue, volume(issue), pages, year and edition with a web search. Prefer the publisher, DOI, arXiv or a library catalogue.
   - **Attributed content:** read the source itself (an arXiv, author or journal PDF) when the text quotes a theorem number, a formula or a count. A search snippet is not enough. Check the conventions as well as the formula: for example, whether n counts points or degree.
   - **Nothing from memory, ever.** This covers well-known textbooks too, and their chapter or section numbers, editions, years and publishers. Each one is confirmed against a source read in this session: the publisher's table of contents, a library catalogue, or the book's front matter. "I'm fairly sure" counts as unverified. Never report a detail as "checked from memory" or as left for the user. Either verify it or remove it.
   - **What cannot be verified:** drop the specific detail (keep the book or chapter, remove the theorem or page number), restate the claim at what the sources support, or remove it. Never leave an unverified specific in the text.
   - **Fixes:** commit them separately with a body explaining what was wrong.
   - **Report:** list the sources checked, their links, what was corrected, and anything left for the user to verify by hand. For example, a printed book's section title that has no reliable online table of contents.
9. **Update the subject overview.** If the subject has an overview module, add the new module to its map section (or change its status there from planned to available), in the same commit as the module.
10. **Report.** Give the module's URL path, what it covers, the figures, any shared code you extracted or generalised, the source check from step 8, and the planned follow-ups you added or suggest.

## Subject overview modules

Each subject opens with one introductory module: a clear, simple entry point that tells the reader what the subject is about, where it came from, what its main ideas are, and how its modules fit together. It is the page to read before deciding to study the subject, and the page to come back to as a map.

**Mechanics.**

- Slug `overview`, so the id is `<domain>/<subject>/overview`. Title: a plain name such as "Complex Analysis: An Overview" or "What Is Number Theory?".
- `meta.ts`: `order: 0`, `level: 'introductory'`, `prerequisites: []`. Do **not** list the overview as a prerequisite of other modules: it orients the reader, and the graph should show the real logical dependencies.
- `summary` says what the reader will be able to see about the subject after reading, not "an introduction to X". It is longer and more concrete than the one-line summary in `subject.ts`, which it must not contradict.
- `tags`: the subject's name and its main objects, so the Index finds the overview.
- Length: 10–20 minutes of reading. `model.ts` is optional.

**Structure.** These sections, in this order (they may be renamed to fit the subject):

1. **The central question, informally.** What problem the subject solves or what phenomenon it explains, with one concrete, striking example and no prerequisites beyond the subject's entry level. Open with the idea in bold, as style-guide §1 requires.
2. **History.** How the subject arose: the problems that motivated it, the people and works that shaped it, and how it changed (for example from computation to structure). A few verified milestones, told as a story of ideas, not a list of dates. No anecdotes or myths unless a source read in this session supports them.
3. **The main ideas, technically.** The key objects, methods and results of the subject, stated precisely but without proofs. Every result stated here points to the module that proves it ("proved in [Cauchy's integral formula](/math/complex-analysis/cauchy-integral-formula)"), or, if no module covers it, to a verified reference. Say what makes the subject different from its neighbours.
4. **Map of the subject.** The modules in reading order, grouped by strand, each linked by its path (`/<domain>/<subject>/<topic>`) with one sentence on what it adds. Include planned modules, marked as planned. Suggest reading paths where the dependency graph allows more than one.
5. **Where it leads.** Connections to other subjects in f-lab and outside it, applications, and, where they exist, open problems, clearly labelled.

**Rigour and style.** The style guide applies, with these exceptions to the arc of style-guide §2:

- No proofs are required, and exercises are optional (at most two or three warm-up questions).
- Use `::: theorem` and the other numbered boxes only for statements given with exact hypotheses and a pointer to their proof. Informal statements go in prose or in `::: intuition` / `::: remark` boxes and are labelled as informal.
- Still define the terms you use, in `::: definition` boxes with bold terms, so the Index can find them.
- One or two figures that show the subject's central phenomenon. Prefer reusing a figure from one of the subject's modules: if it lives in that module's `components/`, this is its second user, so extract it to `src/viz` as step 5 requires.
- History is where invented details are most likely. Every name, date, title, attribution and quotation goes through the source check of step 8. Prefer histories by historians of the field and the original works, cited in `references`.

**Maintenance.** The map section must match the subject's modules. Step 9 keeps it current whenever a module is added, published or renamed.
