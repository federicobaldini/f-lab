import * as Comlink from 'comlink'
import type { DomainColoringApi } from './domain-coloring.worker'

let remote: Comlink.Remote<DomainColoringApi> | null = null

/** Shared worker instance (created on first use, so pages without phase portraits never load WASM). */
export function domainColoringWorker(): Comlink.Remote<DomainColoringApi> {
  if (!remote) {
    const worker = new Worker(new URL('./domain-coloring.worker.ts', import.meta.url), { type: 'module', name: 'domain-coloring' })
    remote = Comlink.wrap<DomainColoringApi>(worker)
  }
  return remote
}

/** Bit flags understood by the Rust renderer (see crates/complex-field/src/color.rs). */
export const FLAG = { modulus: 1, phaseLines: 2, grid: 4 } as const

export interface PortraitOptions {
  modulus?: boolean
  phaseLines?: boolean
  grid?: boolean
}

export const flagBits = (o: PortraitOptions) =>
  (o.modulus ? FLAG.modulus : 0) | (o.phaseLines ? FLAG.phaseLines : 0) | (o.grid ? FLAG.grid : 0)

/** Viewport of a phase portrait: centre and width of the x-range (height follows the aspect). */
export interface PortraitView {
  cx: number
  cy: number
  span: number
}
