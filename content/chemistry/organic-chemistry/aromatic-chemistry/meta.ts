import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Aromaticity and Aromatic Substitution',
  summary: 'Hückel’s rule, heteroaromatics, electrophilic aromatic substitution and directing effects, and nucleophilic aromatic substitution.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['chemistry/organic-chemistry/alkenes-and-alkynes'],
  tags: ['aromaticity', 'Hückel rule', 'electrophilic aromatic substitution', 'directing effects'],
  outline: [
    'Benzene stability; Hückel rule; heteroaromatics',
    'EAS: halogenation, nitration, Friedel–Crafts; directing groups',
    'SNAr; diazonium chemistry',
  ],
})
