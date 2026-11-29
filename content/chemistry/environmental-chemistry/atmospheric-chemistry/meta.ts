import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Atmospheric Chemistry and Air Pollution',
  summary: 'Primary and secondary pollutants (NOx, O₃, SO₂, CO, PM, VOCs), photochemical smog, indoor pollution and air-quality models.',
  level: 'undergraduate',
  status: 'planned',
  order: 1,
  prerequisites: ['chemistry/chemical-kinetics/reaction-mechanisms-kinetics', 'physics/atmospheric-physics/atmospheric-structure'],
  tags: ['air pollution', 'ozone', 'particulate matter', 'photochemical smog', 'VOC'],
  outline: [
    'Primary and secondary pollutants',
    'Tropospheric ozone and smog; stratospheric ozone',
    'Particulate matter; indoor air; dispersion models',
  ],
})
