/**
 * Data for the overview's figure: arguments whose validity depends only on their form.
 * Pure data and logic, no Vue; checked in model.test.ts.
 */
import type { ConsequencePreset } from '@/viz/logic/presets'

/** An argument preset together with the verdict the text claims for it. */
export type ArgumentPreset = ConsequencePreset & { valid: boolean }

export const argumentPresets: ArgumentPreset[] = [
  {
    kind: 'consequence',
    id: 'modus-ponens',
    label: 'modus ponens',
    premises: ['rain -> wet', 'rain'],
    conclusion: 'wet',
    valid: true,
    note: 'If it rains the street is wet; it rains; so the street is wet. The only row with both premises true has a true conclusion.',
  },
  {
    kind: 'consequence',
    id: 'affirming-consequent',
    label: 'affirming the consequent',
    premises: ['rain -> wet', 'wet'],
    conclusion: 'rain',
    valid: false,
    note: 'If it rains the street is wet; the street is wet; so it rained. The marked row is a street washed by a cleaning truck on a dry day.',
  },
  {
    kind: 'consequence',
    id: 'modus-tollens',
    label: 'modus tollens',
    premises: ['rain -> wet', '~wet'],
    conclusion: '~rain',
    valid: true,
    note: 'If it rains the street is wet; the street is dry; so it did not rain. This is the form of every proof by contraposition.',
  },
  {
    kind: 'consequence',
    id: 'chain',
    label: 'chain of implications',
    premises: ['p -> q', 'q -> r'],
    conclusion: 'p -> r',
    valid: true,
    note: 'Implications compose. A long proof is a chain of such steps, and each step can be checked on its own.',
  },
  {
    kind: 'consequence',
    id: 'explosion',
    label: 'contradictory premises',
    premises: ['p', '~p'],
    conclusion: 'q',
    valid: true,
    note: 'No row makes both premises true, so nothing can refute the argument: from a contradiction anything follows. This is why a theory with a contradiction is useless.',
  },
]

/** The polynomial n² + n + 41, prime for n = 0, …, 39: the text uses it as evidence that is not proof. */
export const primePolynomial = (n: number) => n * n + n + 41
