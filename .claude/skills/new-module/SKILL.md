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
9. **Report.** Give the module's URL path, what it covers, the figures, any shared code you extracted or generalised, the source check from step 8, and the planned follow-ups you added or suggest.
