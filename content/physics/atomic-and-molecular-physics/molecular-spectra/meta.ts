import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Molecular Spectra',
  summary: 'Rotational and vibrational levels, anharmonicity and rovibrational spectra.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['physics/atomic-and-molecular-physics/chemical-bond', 'physics/quantum-mechanics/harmonic-oscillator'],
  tags: ['rotational spectrum', 'vibrational spectrum', 'Morse potential', 'rovibrational'],
  outline: [
    'Rigid rotor spectrum',
    'Vibrations; anharmonicity and the Morse potential',
    'Rovibrational bands',
  ],
})
