import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Ab Initio and Density-Functional Methods',
  summary: 'Hartree–Fock, basis sets, electron correlation and density-functional theory in practice.',
  level: 'undergraduate',
  status: 'planned',
  order: 3,
  prerequisites: ['chemistry/physical-chemistry/molecular-electronic-structure', 'physics/atomic-and-molecular-physics/many-electron-atoms'],
  tags: ['Hartree-Fock', 'basis set', 'density functional theory', 'electron correlation'],
  outline: [
    'Hartree–Fock and SCF',
    'Basis sets; correlation methods',
    'DFT; choosing a method',
  ],
})
