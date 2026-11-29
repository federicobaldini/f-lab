import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Combustion',
  summary: 'Stoichiometry, excess air, heating values and adiabatic flame temperature.',
  level: 'undergraduate',
  status: 'planned',
  order: 4,
  prerequisites: ['chemistry/general-chemistry/chemical-thermodynamics'],
  tags: ['combustion', 'stoichiometry', 'heating value', 'adiabatic flame temperature', 'excess air'],
  outline: [
    'Stoichiometry of methane and hydrogen',
    'Excess air; combustion efficiency',
    'Higher and lower heating values; flame temperature',
  ],
})
