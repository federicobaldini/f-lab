import { defineModule } from '@/registry/types'

export default defineModule({
  title: "The Real Numbers",
  summary:
    "ℝ is the unique complete ordered field. Completeness, the existence of suprema, is the single axiom behind every existence theorem of analysis.",
  level: 'undergraduate',
  status: 'published',
  order: 1,
  prerequisites: ['math/elementary-mathematics/absolute-value-and-radical-equations'],
  tags: ['real numbers', 'completeness', 'supremum', 'Archimedean property', 'density', 'nested intervals', 'Dedekind cuts', 'uncountability'],
  references: [
    { authors: 'W. Rudin', title: 'Principles of Mathematical Analysis', note: '3rd ed., McGraw-Hill, Ch. 1', year: 1976 },
    { authors: 'M. Spivak', title: 'Calculus', note: '4th ed., Publish or Perish', year: 2008 },
    { authors: 'S. Abbott', title: 'Understanding Analysis', note: '2nd ed., Springer UTM, Ch. 1', year: 2015 },
    { authors: 'J. Propp', title: 'Real Analysis in Reverse', note: 'American Mathematical Monthly 120(5), 392–408', year: 2013 },
  ],
})
