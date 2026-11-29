#!/usr/bin/env node
/**
 * Rank the planned modules that can be written next.
 *
 *   npm run next-module            # top 10
 *   npm run next-module -- 20      # top 20
 *
 * A candidate is a planned module (not an overview) whose prerequisites are all written
 * (draft or published). Ranking:
 *   1. modules of a subject that is already started (it has a written module other than its overview);
 *   2. modules that unlock more planned modules downstream (transitive dependents);
 *   3. reading order within the subject.
 * A subject must have its overview written before its first module. If the overview is still
 * planned, the candidate's "write" field names the overview, which is written first.
 */
import { readFileSync, globSync } from 'node:fs'
import { dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const limit = Number(process.argv[2] ?? 10)

const modules = new Map()
for (const file of globSync('content/*/*/*/meta.ts', { cwd: root })) {
  const id = relative('content', dirname(file))
  const text = readFileSync(`${root}/${file}`, 'utf8')
  const field = (re) => text.match(re)?.[1]
  modules.set(id, {
    id,
    subject: id.split('/').slice(0, 2).join('/'),
    overview: id.endsWith('/overview'),
    title: text.match(/title:\s*(['"`])(.*?)\1/s)?.[2] ?? id,
    status: field(/status:\s*'(\w+)'/) ?? 'planned',
    order: Number(field(/order:\s*(\d+)/) ?? 0),
    prerequisites: (field(/prerequisites:\s*\[([^\]]*)\]/s) ?? '').match(/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+/g) ?? [],
  })
}

const written = (m) => m && m.status !== 'planned'
const dependents = new Map([...modules.keys()].map((id) => [id, []]))
for (const m of modules.values()) for (const p of m.prerequisites) dependents.get(p)?.push(m.id)

/** Number of planned modules that depend on `id`, directly or transitively. */
const unlocks = (id) => {
  const seen = new Set()
  const stack = [...dependents.get(id)]
  while (stack.length) {
    const x = stack.pop()
    if (seen.has(x)) continue
    seen.add(x)
    stack.push(...dependents.get(x))
  }
  return [...seen].filter((x) => !written(modules.get(x))).length
}
const started = (subject) =>
  [...modules.values()].some((m) => m.subject === subject && !m.overview && written(m))

const candidates = [...modules.values()]
  .filter((m) => !m.overview && !written(m) && m.prerequisites.every((p) => written(modules.get(p))))
  .map((m) => {
    const overview = modules.get(`${m.subject}/overview`)
    return {
      id: m.id,
      title: m.title,
      started: started(m.subject),
      unlocks: unlocks(m.id),
      order: m.order,
      write: overview && !written(overview) ? [overview.id, m.id] : [m.id],
    }
  })
  .sort((a, b) => Number(b.started) - Number(a.started) || b.unlocks - a.unlocks || a.order - b.order || a.id.localeCompare(b.id))

console.log(`${candidates.length} planned modules have all their prerequisites written.\n`)
for (const [i, c] of candidates.slice(0, limit).entries()) {
  const reasons = [c.started ? 'subject already started' : 'starts a new subject', `unlocks ${c.unlocks} planned`]
  console.log(`${i + 1}. ${c.id} — ${c.title}`)
  console.log(`   ${reasons.join(' · ')}`)
  if (c.write.length > 1) console.log(`   overview still planned: write ${c.write[0]} first`)
}
