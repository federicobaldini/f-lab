import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Carboxylic Acids and Their Derivatives',
  summary: 'Acidity, and nucleophilic acyl substitution of acyl halides, anhydrides, esters, thioesters, amides and nitriles.',
  level: 'undergraduate',
  status: 'planned',
  order: 10,
  prerequisites: ['chemistry/organic-chemistry/carbonyl-chemistry'],
  tags: ['carboxylic acid', 'ester', 'amide', 'nucleophilic acyl substitution'],
  outline: [
    'Acidity of carboxylic acids',
    'Reactivity order of derivatives',
    'Hydrolysis, transesterification; nucleophilicity scales',
  ],
})
