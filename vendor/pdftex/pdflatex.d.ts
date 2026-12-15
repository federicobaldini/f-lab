/** The part of the Emscripten module that src/book/tex.worker.ts uses. */
export interface PdftexModule {
  FS: {
    mkdirTree(path: string): void
    chdir(path: string): void
    writeFile(path: string, data: Uint8Array): void
    readFile(path: string): Uint8Array<ArrayBuffer>
  }
  callMain(args: string[]): number
}
export interface PdftexOptions {
  noInitialRun: boolean
  thisProgram: string
  wasmBinary: ArrayBuffer
  print: (line: string) => void
  printErr: (line: string) => void
}
export default function createPdftex(options: PdftexOptions): Promise<PdftexModule>
