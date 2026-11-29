/// <reference lib="webworker" />
/**
 * Off-main-thread phase-portrait renderer backed by the `complex-field` WASM crate.
 * Compiled expressions are cached (small LRU) so pan/zoom never re-parses.
 */
import * as Comlink from 'comlink'
import init, { Field } from '@/wasm/complex-field/complex_field.js'

const ready = init()
const cache = new Map<string, Field>()
const CACHE_SIZE = 8

async function field(source: string): Promise<Field> {
  await ready
  const hit = cache.get(source)
  if (hit) {
    cache.delete(source)
    cache.set(source, hit) // refresh LRU position
    return hit
  }
  const f = new Field(source) // throws with a readable message on syntax errors
  cache.set(source, f)
  if (cache.size > CACHE_SIZE) {
    const [oldest, old] = cache.entries().next().value!
    cache.delete(oldest)
    old.free()
  }
  return f
}

const api = {
  /** Returns null if `source` compiles, otherwise the error message. */
  async validate(source: string): Promise<string | null> {
    try {
      await field(source)
      return null
    } catch (e) {
      return e instanceof Error ? e.message : String(e)
    }
  },
  async render(
    source: string,
    width: number,
    height: number,
    rect: readonly [number, number, number, number],
    flags: number,
    gridStep: number,
  ): Promise<Uint8Array> {
    const f = await field(source)
    const px = f.render(width, height, rect[0], rect[1], rect[2], rect[3], flags, gridStep)
    return Comlink.transfer(px, [px.buffer])
  },
  async evaluate(source: string, re: number, im: number): Promise<[number, number]> {
    const v = (await field(source)).evaluate(re, im)
    return [v[0]!, v[1]!]
  },
}

export type DomainColoringApi = typeof api
Comlink.expose(api)
