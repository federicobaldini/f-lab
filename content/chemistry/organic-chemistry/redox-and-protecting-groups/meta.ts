import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Oxidation, Reduction and Protecting Groups',
  summary: 'Modern oxidants and reductants and their selectivity, Felkin–Anh and chelation models, and protecting groups.',
  level: 'undergraduate',
  status: 'planned',
  order: 12,
  prerequisites: ['chemistry/organic-chemistry/enolate-chemistry'],
  tags: ['oxidation', 'reduction', 'protecting group', 'Felkin-Anh', 'chemoselectivity'],
  outline: [
    'Oxidations: Swern, Dess–Martin, TEMPO',
    'Hydride reductions; diastereoselection models',
    'Protecting alcohols, carbonyls, amines',
  ],
})
