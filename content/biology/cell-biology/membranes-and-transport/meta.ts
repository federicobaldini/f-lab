import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Membranes and Transport',
  summary: 'The lipid bilayer, membrane proteins, diffusion, channels, carriers and pumps, endocytosis and cell junctions.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['biology/cell-biology/cells-and-microscopy', 'biology/biochemistry/lipids-and-membranes'],
  tags: ['plasma membrane', 'membrane transport', 'ion channel', 'endocytosis', 'cell junction'],
  outline: [
    'Bilayer structure, fluidity, asymmetry',
    'Passive and active transport; channels, carriers, pumps',
    'Endo- and exocytosis; junctions, glycocalyx, basal lamina',
  ],
})
