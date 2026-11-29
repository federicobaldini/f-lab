import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Heat Flow and Thermal Structure',
  summary: 'Terrestrial heat flow, conduction and convection, continental geotherms and the cooling of oceanic lithosphere.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['physics/continuum-mechanics/heat-conduction'],
  tags: ['heat flow', 'geotherm', 'half-space cooling', 'seafloor topography'],
  outline: [
    'Heat flow measurements',
    'Steady 1D conduction and geotherms',
    'Half-space cooling; oceanic lithosphere and seafloor depth',
  ],
})
