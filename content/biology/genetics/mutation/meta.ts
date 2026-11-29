import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Mutation and Complementation',
  summary: 'Types of gene mutations, loss and gain of function, the Luria–Delbrück fluctuation test, the Ames test and complementation.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['biology/genetics/mendelian-inheritance', 'biology/molecular-biology/repair-and-recombination'],
  tags: ['mutation', 'complementation test', 'Luria-Delbrück', 'loss of function', 'Ames test'],
  outline: [
    'Loss and gain of function; dominant negative',
    'Luria–Delbrück: random mutation vs induction',
    'Complementation and its exceptions',
  ],
})
