import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Landmark Discoveries and Open Questions',
  summary: 'Heavy quarks, the tau, CP violation, neutrino oscillations, the quark–gluon plasma and the Higgs boson; physics beyond the Standard Model.',
  level: 'undergraduate',
  status: 'planned',
  order: 9,
  prerequisites: ['physics/nuclear-and-particle-physics/strong-interaction', 'physics/nuclear-and-particle-physics/weak-interaction'],
  tags: ['neutrino oscillations', 'Higgs boson', 'CP violation', 'beyond the Standard Model'],
  outline: [
    'Charm, bottom, top, tau',
    'CP violation; neutrino oscillations',
    'Higgs boson; open problems and future colliders',
  ],
})
