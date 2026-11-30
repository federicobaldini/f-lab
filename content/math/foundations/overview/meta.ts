import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Sets, Logic and Proof: An Overview',
  summary:
    'Why forty prime values of n² + n + 41 prove nothing, and why “p → q, p, so q” is valid while “p → q, q, so p” is not: a proof convinces by its form. The history from Aristotle and Euclid through Boole, Frege, Cantor and Russell’s paradox to Gödel, the main ideas from quantifiers to Cantor’s theorem, and a map of the modules.',
  level: 'introductory',
  status: 'published',
  order: 0,
  prerequisites: [],
  tags: ['logic', 'set theory', 'proof', 'history of logic', 'valid argument', 'sound argument', 'axiomatic method', 'Russell’s paradox'],
  references: [
    { authors: 'D. J. Velleman', title: 'How to Prove It: A Structured Approach', note: '3rd ed., Cambridge University Press', year: 2019 },
    { authors: 'H. B. Enderton', title: 'A Mathematical Introduction to Logic', note: '2nd ed., Harcourt/Academic Press', year: 2001 },
    { authors: 'J. van Heijenoort (ed.)', title: 'From Frege to Gödel: A Source Book in Mathematical Logic, 1879–1931', note: 'Harvard University Press', year: 1967 },
    { authors: 'J. Ferreirós', title: 'Labyrinth of Thought: A History of Set Theory and Its Role in Modern Mathematics', note: '2nd ed., Birkhäuser', year: 2007 },
    { authors: 'G. Cantor', title: 'Ueber eine Eigenschaft des Inbegriffes aller reellen algebraischen Zahlen', note: 'Journal für die reine und angewandte Mathematik 77, 258–262', year: 1874 },
    { authors: 'S. A. Cook', title: 'The complexity of theorem-proving procedures', note: 'Proceedings of the 3rd ACM Symposium on Theory of Computing (STOC), 151–158', year: 1971 },
    { authors: 'T. C. Hales et al.', title: 'A formal proof of the Kepler conjecture', note: 'Forum of Mathematics, Pi 5, e2', year: 2017 },
    { authors: 'Stanford Encyclopedia of Philosophy', title: 'Entries “Aristotle’s Logic”, “George Boole”, “Frege’s Logic”, “Russell’s Paradox”, “Kurt Gödel”', note: 'https://plato.stanford.edu' },
  ],
})
