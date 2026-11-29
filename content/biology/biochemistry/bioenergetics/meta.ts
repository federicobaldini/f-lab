import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Bioenergetics',
  summary: 'Free energy in the cell, ATP and coupled reactions, redox carriers NADH and FADH₂.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['chemistry/general-chemistry/chemical-thermodynamics', 'biology/biochemistry/enzymes'],
  tags: ['bioenergetics', 'ATP', 'NADH', 'coupled reactions', 'free energy'],
  outline: [
    'ΔG and coupling; ATP as currency',
    'Redox potentials; NADH, FADH₂',
    'Coenzymes and vitamins',
  ],
})
