// Collects the cover link of each spin-off game from the wiki API (links only, nothing is downloaded).
import fs from 'fs'

const titles = {
  'assassins-creed-altairs-chronicles': "Assassin's Creed: Altaïr's Chronicles",
  'assassins-creed-bloodlines': "Assassin's Creed: Bloodlines",
  'assassins-creed-ii-discovery': "Assassin's Creed II: Discovery",
  'assassins-creed-pirates': "Assassin's Creed: Pirates",
  'assassins-creed-chronicles-china': "Assassin's Creed Chronicles: China",
  'assassins-creed-chronicles-india': "Assassin's Creed Chronicles: India",
  'assassins-creed-chronicles-russia': "Assassin's Creed Chronicles: Russia",
  'assassins-creed-identity': "Assassin's Creed: Identity",
  'assassins-creed-rebellion': "Assassin's Creed: Rebellion",
  'assassins-creed-nexus-vr': "Assassin's Creed Nexus VR",
}
const url = 'https://assassinscreed.fandom.com/api.php?format=json&action=query&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=400&titles=' + encodeURIComponent(Object.values(titles).join('|'))
const data = await (await fetch(url, { headers: { 'User-Agent': 'hidden-ones-fan-site-dev/1.0' } })).json()
const moved = new Map([...(data.query.normalized ?? []), ...(data.query.redirects ?? [])].map((r) => [r.from, r.to]))
const thumbs = new Map(Object.values(data.query.pages).map((p) => [p.title, p.thumbnail?.source ?? null]))
const out = {}
for (const [slug, title] of Object.entries(titles)) {
  const t = moved.get(moved.get(title) ?? title) ?? moved.get(title) ?? title
  out[slug] = thumbs.get(t) ?? null
}
fs.writeFileSync('src/features/games/data/spinoff-images.json', JSON.stringify(out, null, 1) + '\n')
console.log(Object.values(out).filter(Boolean).length, 'of', Object.keys(out).length, 'covers found')
