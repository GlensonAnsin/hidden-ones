// Collects each character's portrait link from the Assassin's Creed wiki API (links only, nothing is downloaded).
// Re-run it to continue after a rate limit: links already collected are kept.
import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

const dataDir = 'src/features/assassins/data/characters'
const outFile = path.join(dataDir, 'image-urls.json')
const API = 'https://assassinscreed.fandom.com/api.php'
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const entries = []
for (const file of fs.readdirSync(dataDir).filter((f) => f.endsWith('.js'))) {
  entries.push(...(await import(pathToFileURL(path.resolve(dataDir, file)).href)).default)
}
const urls = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {}
entries.push(...(await import(pathToFileURL(path.resolve('src/features/templars/roster.js')).href)).default)
const todo = entries.filter((e) => e.wiki && !(e.slug in urls))
console.log(`${todo.length} characters to look up`)

for (let i = 0; i < todo.length; i += 25) {
  const batch = todo.slice(i, i + 25)
  const titles = batch.map((e) => e.wiki.replace(/_/g, ' ')).join('|')
  const res = await fetch(`${API}?format=json&action=query&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=300&titles=${encodeURIComponent(titles)}`, { headers: { 'User-Agent': 'hidden-ones-fan-site-dev/1.0' } })
  let data
  try { data = await res.json() } catch { console.log('Rate limited, stopping. Run again later to continue.'); break }
  const moved = new Map([...(data.query.normalized ?? []), ...(data.query.redirects ?? [])].map((r) => [r.from, r.to]))
  const thumbs = new Map(Object.values(data.query.pages).map((p) => [p.title, p.thumbnail?.source ?? null]))
  for (const e of batch) {
    let title = e.wiki.replace(/_/g, ' ')
    title = moved.get(moved.get(title) ?? title) ?? moved.get(title) ?? title
    urls[e.slug] = thumbs.get(title) ?? null
  }
  fs.writeFileSync(outFile, JSON.stringify(urls, null, 1) + '\n')
  await sleep(1500)
}
const found = Object.values(urls).filter(Boolean).length
console.log(`${found} links found, ${Object.keys(urls).length} looked up`)
