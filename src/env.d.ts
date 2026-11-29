/// <reference types="vite/client" />

declare module '*.md' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent
  export default component
}

declare module 'virtual:term-index' {
  import type { TermIndex } from '@/glossary/types'
  const index: TermIndex
  export default index
}
