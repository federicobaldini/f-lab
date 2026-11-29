import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Formal Languages and Grammars',
  summary: 'Alphabets, languages, grammars and EBNF, and how a programming language’s syntax is specified.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['engineering/algorithms-and-data-structures/turing-machines'],
  tags: ['formal grammar', 'EBNF', 'syntax', 'Chomsky hierarchy', 'parsing'],
  outline: [
    'Languages and grammars; Chomsky hierarchy (overview)',
    'EBNF; syntax diagrams',
    'Machine languages vs high-level languages',
  ],
})
