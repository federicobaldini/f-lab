import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Electrode Kinetics',
  summary: 'The electrical double layer, Butler–Volmer and Tafel equations, mass transport and electrocatalysis.',
  level: 'undergraduate',
  status: 'planned',
  order: 6,
  prerequisites: ['chemistry/general-chemistry/electrochemistry', 'chemistry/chemical-kinetics/arrhenius-and-transition-state'],
  tags: ['Butler-Volmer equation', 'Tafel plot', 'double layer', 'overpotential', 'electrocatalysis'],
  outline: [
    'Double layer',
    'Butler–Volmer; Tafel; exchange current',
    'Mass-transport limits; electrocatalysis',
  ],
})
