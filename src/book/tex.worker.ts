/// <reference lib="webworker" />
/**
 * pdfLaTeX in a worker: the WebAssembly engine and the TeX files of vendor/pdftex, in a file system in
 * memory. Nothing is fetched from outside the site.
 */
import * as Comlink from 'comlink'
import createPdftex from '../../vendor/pdftex/pdflatex.js'
import wasmUrl from '../../vendor/pdftex/pdflatex.wasm?url'
import packUrl from '../../vendor/pdftex/texmf.pack?url'
import { needsAnotherPass } from './passes'

const TEXMF = '/texmf-dist'
const WORK = '/work'
const MAX_PASSES = 5
/** Files that LaTeX writes in one pass and reads in the next. */
const AUXILIARY = ['book.aux', 'book.toc', 'book.out']

const SETTINGS = Object.entries({
  TEXMFCNF: `${TEXMF}/web2c`,
  TEXMF,
  TEXMFDIST: TEXMF,
  TEXMFDBS: TEXMF,
  TEXMFVAR: '/tmp/texmf-var',
  TEXINPUTS: `.;${TEXMF}/tex//`,
  TFMFONTS: `${TEXMF}/fonts/tfm//`,
  VFFONTS: `${TEXMF}/fonts/vf//`,
  T1FONTS: `${TEXMF}/fonts/type1//`,
  ENCFONTS: `${TEXMF}/fonts/enc//`,
  TEXFONTMAPS: `${TEXMF}/fonts/map//`,
}).map(([key, value]) => `-cnf-line=${key}=${value}`)

type Files = Map<string, Uint8Array>

async function download(url: string): Promise<Response> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Cannot download ${url} (${response.status}).`)
  return response
}

/** See scripts/pack-tex.mjs for the format. */
async function unpack(): Promise<Files> {
  const response = await download(packUrl)
  const bytes = new Uint8Array(await new Response(response.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  const length = new DataView(bytes.buffer).getUint32(0, true)
  const index = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + length))) as [string, number][]
  const files: Files = new Map()
  let at = 4 + length
  for (const [path, size] of index) files.set(`${TEXMF}/${path}`, bytes.subarray(at, (at += size)))
  return files
}

let engine: Promise<[ArrayBuffer, Files]> | undefined
const loadEngine = () => (engine ??= Promise.all([download(wasmUrl).then((r) => r.arrayBuffer()), unpack()]))

interface Pass {
  ok: boolean
  log: string
  pdf: Uint8Array<ArrayBuffer> | null
  auxiliary: Files
}

/** One run of pdfLaTeX. TeX cannot run twice in the same instance, so each pass starts a new one. */
async function run(files: Files, auxiliary: Files, draft: boolean): Promise<Pass> {
  const [wasmBinary, texmf] = await loadEngine()
  const output: string[] = []
  const print = (line: string) => void output.push(line)
  const { FS, callMain } = await createPdftex({ noInitialRun: true, thisProgram: '/bin/pdflatex', wasmBinary, print, printErr: print })
  const write = (path: string, data: Uint8Array) => {
    FS.mkdirTree(path.slice(0, path.lastIndexOf('/')))
    FS.writeFile(path, data)
  }
  const read = (name: string) => {
    try {
      return FS.readFile(`${WORK}/${name}`)
    } catch {
      return null // not written in this pass
    }
  }
  for (const [path, data] of texmf) write(path, data)
  for (const [name, data] of [...files, ...auxiliary]) write(`${WORK}/${name}`, data)
  write('/bin/pdflatex', new Uint8Array(1)) // kpathsea looks for the program it runs in
  FS.mkdirTree('/tmp/texmf-var')
  FS.chdir(WORK)

  let status: unknown
  try {
    status = callMain([...SETTINGS, '-fmt=pdflatex', '-interaction=nonstopmode', '-halt-on-error', '-no-shell-escape', ...(draft ? ['-draftmode'] : []), 'book.tex'])
  } catch (e) {
    // Emscripten ends the program with an exception that carries the exit status.
    status = (e as { status?: number }).status ?? String(e)
  }
  const log = read('book.log')
  const written: Files = new Map()
  for (const name of AUXILIARY) {
    const data = read(name)
    if (data) written.set(name, data)
  }
  return {
    ok: status === 0,
    log: [log ? new TextDecoder('latin1').decode(log) : '', ...output.slice(-20), status === 0 ? '' : `exit status: ${status}`].join('\n'),
    pdf: draft ? null : read('book.pdf'),
    auxiliary: written,
  }
}

const api = {
  /** Download the engine, so that this step can be shown apart from typesetting. */
  async load(): Promise<void> {
    await loadEngine()
  },
  /**
   * Compile `book.tex`. The first two passes only collect references and the table of contents
   * (draft mode: no fonts or images); then full passes run until those no longer change.
   */
  async compile(files: Files, progress: (pass: number) => void): Promise<{ pdf: Uint8Array<ArrayBuffer> } | { log: string }> {
    let auxiliary: Files = new Map()
    for (let pass = 1; ; pass++) {
      progress(pass)
      const draft = pass <= 2
      const result = await run(files, auxiliary, draft)
      if (!result.ok) return { log: result.log }
      const again = needsAnotherPass(auxiliary, result.auxiliary)
      auxiliary = result.auxiliary
      if (draft || (again && pass < MAX_PASSES)) continue
      if (!result.pdf) return { log: result.log }
      return Comlink.transfer({ pdf: result.pdf }, [result.pdf.buffer])
    }
  },
}

export type TexApi = typeof api
Comlink.expose(api)
