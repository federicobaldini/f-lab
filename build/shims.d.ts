declare module 'markdown-it-texmath' {
  import type { MarkdownExit } from 'markdown-exit'
  const texmath: (md: MarkdownExit, options?: Record<string, unknown>) => void
  export default texmath
}
