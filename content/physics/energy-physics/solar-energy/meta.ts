import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Solar Energy',
  summary: 'Solar radiation, thermal collectors and the physics of photovoltaic cells.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/energy-physics/energy-scales', 'physics/condensed-matter/semiconductors'],
  tags: ['solar energy', 'photovoltaics', 'Shockley-Queisser', 'solar radiation'],
  outline: [
    'Solar spectrum and insolation',
    'Thermal collectors',
    'Photovoltaic cells and their efficiency limit',
  ],
})
