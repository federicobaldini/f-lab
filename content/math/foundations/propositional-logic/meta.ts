import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Propositions and Quantifiers',
  summary:
    'Connectives defined by truth tables, why “if p then q” is true when p is false, the contrapositive and the converse, valid inference and functional completeness. Then quantifiers, why ∀x∃y differs from ∃y∀x, and how to negate any statement, with the ε–δ definitions of analysis as examples.',
  level: 'undergraduate',
  status: 'published',
  order: 1,
  prerequisites: [],
  tags: [
    'logic',
    'proposition',
    'truth table',
    'connective',
    'implication',
    'contrapositive',
    'converse',
    'De Morgan’s laws',
    'tautology',
    'logical equivalence',
    'logical consequence',
    'modus ponens',
    'disjunctive normal form',
    'functional completeness',
    'quantifier',
    'negation',
    'order of quantifiers',
    'epsilon-delta',
  ],
  references: [
    { authors: 'D. J. Velleman', title: 'How to Prove It: A Structured Approach', note: '3rd ed., Cambridge University Press, Ch. 1 (Sentential Logic) and Ch. 2 (Quantificational Logic)', year: 2019 },
    { authors: 'H. B. Enderton', title: 'A Mathematical Introduction to Logic', note: '2nd ed., Harcourt/Academic Press, Ch. 1 (Sentential Logic)', year: 2001 },
    { authors: 'S. A. Cook', title: 'The complexity of theorem-proving procedures', note: 'Proceedings of the 3rd ACM Symposium on Theory of Computing (STOC), 151–158', year: 1971 },
    { authors: 'Stanford Encyclopedia of Philosophy', title: 'Supplement to “Alonzo Church”: Church’s theorem', note: 'online at plato.stanford.edu, entry “Alonzo Church”' },
  ],
})
