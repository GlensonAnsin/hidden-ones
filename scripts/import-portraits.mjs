// Turns the images you drop in portraits-inbox/ into small WebP portraits.
//   node scripts/import-portraits.mjs           import everything in portraits-inbox/
//   node scripts/import-portraits.mjs --missing  list the characters that still have no portrait
// A file is matched to a character by name or slug, e.g. "Ezio Auditore.png", "rodrigo-borgia.jpg".
import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'
import sharp from 'sharp'

const dataDir = 'src/features/assassins/data/characters'
const inbox = 'portraits-inbox'
const outDir = 'public/characters'
const flagsFile = path.join(dataDir, 'images.json')
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')

const entries = []
for (const file of fs.readdirSync(dataDir).filter((f) => f.endsWith('.js'))) {
  entries.push(...(await import(pathToFileURL(path.resolve(dataDir, file)).href)).default)
}
const flags = JSON.parse(fs.readFileSync(flagsFile, 'utf8'))
const bundled = new Set([...fs.readFileSync('src/features/assassins/data/portraits.js', 'utf8').matchAll(/^ {2}'([^']+)':/gm)].map((m) => m[1]))

if (process.argv.includes('--missing')) {
  const missing = entries.filter((e) => !flags[e.slug] && !bundled.has(e.slug))
  console.log(missing.map((e) => `${e.slug}\t${e.name}\t${e.game}`).join('\n'))
  console.log(`\n${missing.length} of ${entries.length} characters have no portrait`)
  process.exit(0)
}

const index = new Map()
for (const e of entries) {
  index.set(norm(e.slug), e)
  index.set(norm(e.name), e)
}
fs.mkdirSync(outDir, { recursive: true })
let done = 0
const unmatched = []
for (const file of fs.existsSync(inbox) ? fs.readdirSync(inbox) : []) {
  if (!/\.(png|jpe?g|webp|avif|gif)$/i.test(file)) continue
  const base = norm(path.parse(file).name)
  let entry = index.get(base)
  if (!entry) {
    // wiki filenames often add suffixes (ACU, Pro, Render); take the longest character name found inside the filename
    const hits = [...index.keys()].filter((key) => key.length >= 5 && base.includes(key)).sort((a, b) => b.length - a.length)
    if (hits.length) entry = index.get(hits[0])
  }
  if (!entry) { unmatched.push(file); continue }
  await sharp(path.join(inbox, file)).resize({ width: 300, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(outDir, `${entry.slug}.webp`))
  flags[entry.slug] = true
  done++
}
fs.writeFileSync(flagsFile, JSON.stringify(flags, null, 2) + '\n')
console.log(`${done} portraits imported`)
if (unmatched.length) console.log('No character matched these files (rename them to the character name or slug):\n' + unmatched.join('\n'))
