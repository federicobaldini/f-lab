import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Carbohydrates',
  summary: 'Monosaccharides, cyclic forms and mutarotation, glycosides, disaccharides and polysaccharides.',
  level: 'undergraduate',
  status: 'planned',
  order: 5,
  prerequisites: ['chemistry/organic-chemistry/stereochemistry'],
  tags: ['carbohydrate', 'monosaccharide', 'glycoside', 'polysaccharide', 'Haworth projection'],
  outline: [
    'Fischer and Haworth projections; D/L; anomers',
    'Glycosidic bond; disaccharides',
    'Starch, glycogen, cellulose; glycoproteins',
  ],
})
