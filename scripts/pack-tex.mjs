#!/usr/bin/env node
/**
 * Pack the TeX files listed in vendor/pdftex/files.txt into vendor/pdftex/texmf.pack, the only TeX
 * files the in-browser book builder has. See vendor/pdftex/README.md.
 *
 *   node scripts/pack-tex.mjs <texmf folder> [<texmf folder> …]
 *
 * Each file is taken from the first folder that has it. The font map is reduced to the packed fonts.
 * Format: gzip of [uint32 LE: length of the JSON index][JSON: [path, size][]][file contents].
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const vendor = fileURLToPath(new URL('../vendor/pdftex/', import.meta.url))
const trees = process.argv.slice(2)
if (!trees.length) {
  console.error('usage: node scripts/pack-tex.mjs <texmf folder> [<texmf folder> …]')
  process.exit(1)
}
const MAP = 'fonts/map/pdftex/updmap/pdftex.map'
const find = (file) => trees.map((t) => join(t, file)).find(existsSync)

const files = new Map()
for (const file of readFileSync(join(vendor, 'files.txt'), 'utf8').split('\n').filter(Boolean)) {
  const source = find(file)
  if (!source) throw new Error(`${file} is in none of the folders`)
  files.set(file, readFileSync(source))
}

// One line per TeX font name, from every map in the folders, for the outline fonts that are packed.
const outlines = new Set([...files.keys()].filter((f) => f.endsWith('.pfb')).map((f) => basename(f)))
const encodings = new Set([...files.keys()].filter((f) => f.endsWith('.enc')).map((f) => basename(f)))
const lines = new Map()
const maps = trees.flatMap((t) => {
  const dir = join(t, 'fonts/map')
  return existsSync(dir) ? readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.map')).map((f) => join(dir, f)) : []
})
for (const map of maps)
  for (const line of readFileSync(map, 'latin1').split('\n')) {
    const used = [...line.matchAll(/<[<[]?\s*(\S+)/g)].map((m) => m[1])
    const name = line.split(/\s/)[0]
    const complete = used.every((f) => (f.endsWith('.enc') ? encodings : outlines).has(f))
    if (name && !/^[%#*]/.test(name) && used.some((f) => outlines.has(f)) && complete && !lines.has(name)) lines.set(name, line.trim())
  }
files.set(MAP, Buffer.from(`${[...lines.values()].sort().join('\n')}\n`, 'latin1'))

const entries = [...files].sort(([a], [b]) => (a < b ? -1 : 1))
const index = Buffer.from(JSON.stringify(entries.map(([path, data]) => [path, data.length])))
const size = Buffer.alloc(4)
size.writeUInt32LE(index.length)
const pack = gzipSync(Buffer.concat([size, index, ...entries.map(([, data]) => data)]), { level: 9 })
writeFileSync(join(vendor, 'texmf.pack'), pack)
console.log(`${entries.length} files, ${lines.size} font map lines, ${(pack.length / 1e6).toFixed(1)} MB`)
