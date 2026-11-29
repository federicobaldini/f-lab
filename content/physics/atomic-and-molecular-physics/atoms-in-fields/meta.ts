import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Atoms in External Fields',
  summary: 'The Zeeman and Stark effects.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['physics/atomic-and-molecular-physics/fine-structure'],
  tags: ['Zeeman effect', 'Stark effect', 'Landé factor', 'Paschen-Back'],
  outline: [
    'Normal and anomalous Zeeman effect; Landé factor',
    'Paschen–Back regime',
    'Stark effect',
  ],
})
