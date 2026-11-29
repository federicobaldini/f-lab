#!/usr/bin/env node
/**
 * Scaffold a module from templates/module.
 *   npm run new-module -- <domain>/<subject>/<topic> ["Title"]
 * - Creates content/<domain>/<subject>/subject.ts if the subject is new.
 * - If the module exists as `planned` (meta.ts only), keeps its meta.ts, switches status to draft,
 *   and adds the remaining template files.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const [id, titleArg] = process.argv.slice(2)
const DOMAINS = ['math', 'physics', 'chemistry', 'biology', 'engineering']
if (!id || !/^[a-z]+\/[a-z0-9-]+\/[a-z0-9-]+$/.test(id)) {
  console.error('usage: npm run new-module -- <domain>/<subject>/<topic> ["Title"]   (kebab-case)')
  process.exit(1)
}
const [domain, subject, topic] = id.split('/')
if (!DOMAINS.includes(domain)) {
  console.error(`unknown domain "${domain}" (expected one of ${DOMAINS.join(', ')})`)
  process.exit(1)
}
const titleCase = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')
const title = titleArg ?? titleCase(topic)

const subjectDir = join(root, 'content', domain, subject)
mkdirSync(subjectDir, { recursive: true })
if (!existsSync(join(subjectDir, 'subject.ts'))) {
  writeFileSync(
    join(subjectDir, 'subject.ts'),
    `import { defineSubject } from '@/registry/types'\n\nexport default defineSubject({\n  title: '${titleCase(subject)}',\n  summary: 'TODO: what this subject covers.',\n  order: 99,\n})\n`,
  )
  console.log(`created content/${domain}/${subject}/subject.ts`)
}

const dir = join(subjectDir, topic)
const template = join(root, 'templates', 'module')
const metaPath = join(dir, 'meta.ts')
if (existsSync(join(dir, 'index.md'))) {
  console.error(`content/${id}/index.md already exists — nothing to do`)
  process.exit(1)
}
mkdirSync(dir, { recursive: true })
const planned = existsSync(metaPath)
for (const entry of readdirSync(template)) {
  if (planned && entry === 'meta.ts') continue
  cpSync(join(template, entry), join(dir, entry), { recursive: true })
}
if (planned) {
  writeFileSync(metaPath, readFileSync(metaPath, 'utf8').replace(/status: 'planned'/, "status: 'draft'"))
  console.log(`content/${id}: planned → draft (meta.ts kept, outline preserved)`)
} else {
  writeFileSync(metaPath, readFileSync(metaPath, 'utf8').replace('__TITLE__', title.replace(/'/g, "\\'")))
  console.log(`created content/${id}/`)
}
