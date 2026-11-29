#!/usr/bin/env node
/**
 * Build every crate under crates/ that declares `crate-type = ["cdylib", ...]`
 * into src/wasm/<crate-name>/ with wasm-pack (target: web).
 *
 * Incremental: a crate is rebuilt only if any file in crates/<name>/ (or the
 * workspace Cargo.toml) is newer than its generated .wasm.
 *
 * Usage: node scripts/build-wasm.mjs [--force] [crate-name ...]
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const cratesDir = join(root, 'crates')
const args = process.argv.slice(2)
const force = args.includes('--force')
const only = args.filter((a) => !a.startsWith('--'))

function newestMtime(dir) {
  let newest = 0
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'target' || entry.name === 'pkg') continue
    const p = join(dir, entry.name)
    newest = Math.max(newest, entry.isDirectory() ? newestMtime(p) : statSync(p).mtimeMs)
  }
  return newest
}

const crates = readdirSync(cratesDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .filter((name) => {
    const toml = join(cratesDir, name, 'Cargo.toml')
    return existsSync(toml) && /crate-type\s*=\s*\[[^\]]*"cdylib"/.test(readFileSync(toml, 'utf8'))
  })
  .filter((name) => only.length === 0 || only.includes(name))

let built = 0
for (const name of crates) {
  const crateDir = join(cratesDir, name)
  const outDir = join(root, 'src', 'wasm', name)
  const outName = name.replaceAll('-', '_')
  const wasmFile = join(outDir, `${outName}_bg.wasm`)
  // all of crates/: a cdylib may depend on path crates such as crates/special
  const srcTime = Math.max(newestMtime(cratesDir), statSync(join(root, 'Cargo.toml')).mtimeMs)
  if (!force && existsSync(wasmFile) && statSync(wasmFile).mtimeMs >= srcTime) continue

  console.log(`[wasm] building ${name} → src/wasm/${name}/`)
  try {
    execFileSync(
      'wasm-pack',
      ['build', crateDir, '--release', '--target', 'web', '--out-dir', outDir, '--out-name', outName],
      { stdio: 'inherit' },
    )
  } catch (e) {
    if (e.code === 'ENOENT') {
      console.error('[wasm] wasm-pack not found. Install it: cargo install wasm-pack  (and: rustup target add wasm32-unknown-unknown)')
    }
    process.exit(1)
  }
  built++
}
if (built === 0) console.log('[wasm] all crates up to date')
