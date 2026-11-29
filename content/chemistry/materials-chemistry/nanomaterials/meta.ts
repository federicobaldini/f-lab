import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Nanomaterials',
  summary: 'Size effects, synthesis and characterisation of nanoparticles, and carbon nanostructures.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/materials-chemistry/synthesis-routes'],
  tags: ['nanomaterials', 'nanoparticle', 'quantum confinement', 'graphene'],
  outline: [
    'Size effects; quantum confinement',
    'Nanoparticle synthesis',
    'Carbon nanostructures',
  ],
})
