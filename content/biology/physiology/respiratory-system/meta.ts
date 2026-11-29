import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'The Respiratory System',
  summary: 'Ventilation mechanics, gas exchange and oxygen transport.',
  level: 'undergraduate',
  status: 'planned',
  order: 8,
  prerequisites: ['biology/physiology/cardiovascular-system', 'biology/biochemistry/oxygen-binding-proteins'],
  tags: ['ventilation', 'gas exchange', 'lung', 'respiration'],
  outline: [
    'Mechanics of ventilation; compliance',
    'Diffusion and gas exchange',
    'O₂ and CO₂ transport; control of breathing',
  ],
})
