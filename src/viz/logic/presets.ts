/** Preset types for TruthTableLab. Formulas are source strings in the syntax of `parseFormula`. */

/** Is the conclusion a logical consequence of the premises? */
export interface ConsequencePreset {
  kind: 'consequence'
  id: string
  /** Chip label (plain text). */
  label: string
  premises: string[]
  conclusion: string
  /** One or two sentences shown under the verdict. */
  note?: string
}

/** Do the two formulas have the same truth table? */
export interface EquivalencePreset {
  kind: 'equivalence'
  id: string
  label: string
  left: string
  right: string
  note?: string
}

export type LogicLabPreset = ConsequencePreset | EquivalencePreset

/** A preset together with the verdict the module's text claims (equivalent / valid), checked in its tests. */
export type ClaimedPreset = LogicLabPreset & { holds: boolean }

/** Largest number of distinct variables the lab tabulates (2^5 = 32 rows). */
export const LAB_MAX_VARIABLES = 5
