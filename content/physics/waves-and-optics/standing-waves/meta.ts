import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Superposition, Standing Waves and Normal Modes',
  summary: 'Superposition, beats, reflection and transmission at a junction, standing waves and harmonics.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['physics/waves-and-optics/wave-equation', 'math/fourier-analysis/fourier-series'],
  tags: ['standing wave', 'normal modes', 'beats', 'impedance', 'harmonics'],
  outline: [
    'Superposition and beats',
    'Impedance; reflection and transmission',
    'Standing waves on a fixed string; harmonics and musical notes',
  ],
})
