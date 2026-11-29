import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Magnetic Circuits and Transformers',
  summary: 'Hopkinson’s law, inductance from magnetic circuits, ideal and real transformers and losses; rotating machines.',
  level: 'undergraduate',
  status: 'planned',
  order: 7,
  prerequisites: ['engineering/circuit-theory/components-and-kirchhoff', 'physics/electromagnetism/magnetic-materials'],
  tags: ['magnetic circuit', 'reluctance', 'transformer', 'eddy currents', 'hysteresis loss'],
  outline: [
    'Hopkinson’s law; reluctance',
    'Ideal and real transformers; equivalent circuit',
    'Losses; overview of rotating machines',
  ],
})
