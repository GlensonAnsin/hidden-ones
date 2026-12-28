// Copies the critic scores from each game's Wikipedia review table into reviews.json.
// Scores rarely change, so the file is committed. Refresh it with `npm run reviews`.
import fs from 'fs'

const outFile = 'src/features/games/data/reviews.json'
const pages = {
  'assassins-creed': "Assassin's Creed (video game)",
  'assassins-creed-2': "Assassin's Creed II",
  'assassins-creed-brotherhood': "Assassin's Creed: Brotherhood",
  'assassins-creed-revelations': "Assassin's Creed: Revelations",
  'assassins-creed-3': "Assassin's Creed III",
  'assassins-creed-liberation': "Assassin's Creed III: Liberation",
  'assassins-creed-black-flag': "Assassin's Creed IV: Black Flag",
  'assassins-creed-freedom-cry': "Assassin's Creed Freedom Cry",
  'assassins-creed-rogue': "Assassin's Creed Rogue",
  'assassins-creed-unity': "Assassin's Creed Unity",
  'assassins-creed-syndicate': "Assassin's Creed Syndicate",
  'assassins-creed-origins': "Assassin's Creed Origins",
  'assassins-creed-odyssey': "Assassin's Creed Odyssey",
  'assassins-creed-valhalla': "Assassin's Creed Valhalla",
  'assassins-creed-mirage': "Assassin's Creed Mirage",
  'assassins-creed-shadows': "Assassin's Creed Shadows",
  'assassins-creed-altairs-chronicles': "Assassin's Creed: Altaïr's Chronicles",
  'assassins-creed-bloodlines': "Assassin's Creed: Bloodlines",
  'assassins-creed-ii-discovery': "Assassin's Creed II: Discovery",
  'assassins-creed-pirates': "Assassin's Creed: Pirates",
  'assassins-creed-chronicles-china': "Assassin's Creed Chronicles: China",
  'assassins-creed-chronicles-india': "Assassin's Creed Chronicles: India",
  'assassins-creed-chronicles-russia': "Assassin's Creed Chronicles: Russia",
  'assassins-creed-identity': "Assassin's Creed Identity",
  'assassins-creed-rebellion': "Assassin's Creed Rebellion",
  'assassins-creed-nexus-vr': "Assassin's Creed Nexus VR",
}
const outlets = {
  MC: 'Metacritic',
  OC: 'OpenCritic',
  IGN: 'IGN',
  GSpot: 'GameSpot',
  EuroG: 'Eurogamer',
  Edge: 'Edge',
  GI: 'Game Informer',
  GRadar: 'GamesRadar+',
  PCGUS: 'PC Gamer',
  Destruct: 'Destructoid',
  EGM: 'Electronic Gaming Monthly',
  TA: 'TouchArcade',
}

// The template's own closing braces, counting the templates nested inside it.
const reviewTable = (wikitext) => {
  const start = wikitext.search(/\{\{\s*Video game reviews/i)
  if (start < 0) return ''
  let depth = 0
  for (const match of wikitext.slice(start).matchAll(/\{\{|\}\}/g)) {
    depth += match[0] === '{{' ? 1 : -1
    if (!depth) return wikitext.slice(start, start + match.index)
  }
  return ''
}

const clean = (value) =>
  value
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<ref[^>]*\/>/g, '')
    .replace(/<ref[\s\S]*?<\/ref>/g, '')
    .replace(/\{\{\s*(?:citation needed|efn|refn|sfn)[^{}]*\}\}/gi, '')
    .replace(/\{\{\s*rating\s*\|\s*([\d.]+)\s*\|\s*(\d+)[^{}]*\}\}/gi, '$1/$2')
    .replace(/\{\{\s*(?:ubl|unbulleted list|plainlist)\s*\|/gi, '')
    .replace(/<br\s*\/?>|\n\*/gi, '\n')
    .replace(/\|/g, '\n')
    .replace(/\[\[(?:[^\]\n]*\n)?([^\]]*)\]\]/g, '$1')
    .replace(/\{\{[^{}]*\}\}|\}\}|'{2,}|<[^>]+>/g, '')

const scores = (value) =>
  clean(value)
    .split('\n')
    .map((line) => line.replace(/^[*\s]+/, '').trim().replace(/^\(([^)]+)\):?\s*/, '$1: '))
    .filter((line) => /\d+(\.\d+)?\s*(\/\s*\d+|%)|^([\w ]+:\s*)?[A-F][+−-]?$/.test(line))

// One request for every page, because Wikipedia rate-limits a burst of single ones.
async function readPages(titles) {
  const query = new URLSearchParams({ action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', titles: titles.join('|'), redirects: 1, format: 'json', formatversion: 2 })
  const response = await fetch('https://en.wikipedia.org/w/api.php', {
    method: 'POST',
    body: query,
    headers: { 'user-agent': 'hidden-ones-fan-site/1.0' },
  })
  if (!response.ok) throw new Error(`Wikipedia answered HTTP ${response.status}`)
  const { query: result } = await response.json()

  const renamed = new Map([...(result.normalized ?? []), ...(result.redirects ?? [])].map(({ from, to }) => [from, to]))
  const byTitle = new Map(result.pages.map((page) => [page.title, page.revisions?.[0].slots.main.content]))
  return (title) => {
    let name = title
    while (renamed.has(name)) name = renamed.get(name)
    return { title: name, wikitext: byTitle.get(name) }
  }
}

const parseReviews = (wikitext) => {
  // Split only on the parameters that start a line, so multi-line values stay whole.
  const fields = Object.fromEntries(
    reviewTable(wikitext)
      .split(/\n\s*\|\s*(?=[\w ]+=)/)
      .slice(1)
      .map((field) => [field.slice(0, field.indexOf('=')).trim(), field.slice(field.indexOf('=') + 1)]),
  )
  return Object.entries(outlets)
    .map(([key, name]) => ({ name, scores: scores(fields[key] ?? '') }))
    .filter((review) => review.scores.length)
}

const find = await readPages(Object.values(pages))
const saved = {}
for (const [slug, page] of Object.entries(pages)) {
  const { title, wikitext } = find(page)
  const reviews = wikitext ? parseReviews(wikitext) : []
  if (reviews.length) saved[slug] = { url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`, reviews }
  else console.warn(`${slug}: no review table`)
}
fs.writeFileSync(outFile, JSON.stringify(saved, null, 1) + '\n')
console.log(`Saved reviews for ${Object.keys(saved).length} games`)
