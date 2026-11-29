import { defineModule } from '@/registry/types'

export default defineModule({
  title: 'Cryptography for Systems',
  summary: 'Symmetric and public-key cryptography, hashes, signatures and certificates, and where systems use them.',
  level: 'undergraduate',
  status: 'planned',
  order: 2,
  prerequisites: ['math/number-theory/fermat-euler-wilson'],
  tags: ['cryptography', 'public-key', 'RSA', 'hash function', 'digital signature'],
  outline: [
    'Classical ciphers; symmetric encryption',
    'Public-key cryptography; RSA; Diffie–Hellman',
    'Hashes, signatures, certificates',
  ],
})
