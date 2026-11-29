import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Haemodynamics and Windkessel Models',
  summary: 'Flow in vessels, pulsatile flow, the electrical analogy, vascular impedance and windkessel models.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/physiology/cardiovascular-system', 'engineering/circuit-theory/transients'],
  tags: ['haemodynamics', 'windkessel model', 'vascular impedance', 'pulsatile flow'],
  outline: [
    'Poiseuille and collapsible vessels; pulsatile flow',
    'Electrical analogy; vascular impedance',
    'Two- and three-element windkessel; figure: aortic pressure waveform',
  ],
})
