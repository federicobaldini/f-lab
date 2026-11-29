/**
 * Shape of the term index built from every module's index.md (build/term-index.ts) and
 * served as the `virtual:term-index` module.
 */

/** Text with each inline formula replaced by MATH (see text.ts); `math` holds the formulas' TeX in order. */
export interface Rich {
  text: string
  math?: string[]
}

/**
 * Where a term comes from:
 * - `definition`: bold text inside a definition-like box (the term being defined);
 * - `bold`: bold text elsewhere, a key idea of its section;
 * - an environment kind (`theorem`, `lemma`, `law`, …): the name of that box;
 * - `section`: a heading;
 * - `module`, `tag`: added at runtime from the registry.
 */
export type TermKind = 'definition' | 'bold' | 'section' | 'module' | 'tag' | (string & {})

export interface IndexedTerm extends Rich {
  kind: TermKind
  module: string
  /** Element id to link to inside the module page, if any. */
  anchor: string | null
  /** Where in the module: the box ("Definition 2") or the heading it sits in; empty for headings and the opening. */
  where: Rich
}

/** One paragraph, list item or table cell of prose. */
export interface IndexedBlock extends Rich {
  module: string
  anchor: string | null
  /** The heading or named box it sits in. */
  where: Rich
}

export interface TermIndex {
  terms: IndexedTerm[]
  blocks: IndexedBlock[]
}
