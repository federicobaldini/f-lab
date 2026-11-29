import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Radiative Transitions',
  summary: 'Dipole transitions, selection rules, transition rates and line widths.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/quantum-mechanics/time-dependent-perturbation'],
  tags: ['selection rules', 'dipole transition', 'line width', 'spontaneous emission'],
  outline: [
    'Electric dipole approximation; selection rules',
    'Transition probabilities; natural, Doppler and collisional widths',
  ],
})
