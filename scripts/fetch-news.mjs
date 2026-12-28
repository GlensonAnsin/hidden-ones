// Collects Assassin's Creed stories from gaming site feeds into public/news.json.
// Runs before `npm run dev` and `npm run build`; refresh by hand with `npm run news`.
import fs from 'fs'

const feeds = [
  { name: 'PC Gamer', url: 'https://www.pcgamer.com/feeds/tag/assassins-creed' },
  { name: 'GamesRadar+', url: 'https://www.gamesradar.com/feeds/tag/assassins-creed' },
  { name: 'Game Rant', url: 'https://gamerant.com/feed/tag/assassins-creed/' },
  { name: 'TheGamer', url: 'https://www.thegamer.com/feed/tag/assassins-creed/' },
  { name: 'DualShockers', url: 'https://www.dualshockers.com/feed/tag/assassins-creed/' },
  { name: 'MP1st', url: 'https://mp1st.com/tag/assassins-creed/feed' },
]
const outFile = 'public/news.json'
const limit = 30
const topic = /assassin['’]?s['’]?\s+creed/i
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…' }

const decode = (text) =>
  text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
    if (code[0] !== '#') return entities[code.toLowerCase()] ?? match
    const hex = code[1].toLowerCase() === 'x'
    return String.fromCodePoint(parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10))
  })

const tag = (item, name) => {
  const value = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] ?? ''
  return value.replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '').trim()
}

const plainText = (html) =>
  decode(decode(html).replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim()

const findImage = (item) => {
  const url =
    item.match(/<(?:enclosure|media:content|media:thumbnail)\s[^>]*?url="([^"]+)"/)?.[1] ??
    item.match(/<img\s[^>]*?src="([^"]+)"/)?.[1]
  return url?.startsWith('https://') ? decode(url) : null
}

// MP1st opens every description with a "read the original" notice.
const excerpt = (item) => {
  const text = plainText(tag(item, 'description').replace(/<p>Having trouble viewing[\s\S]*?<\/p>/, ''))
  return text.length > 220 ? `${text.slice(0, 220).replace(/\s+\S*$/, '')}…` : text
}

async function readFeed({ name, url }) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'hidden-ones-news/1.0' },
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const items = (await response.text()).match(/<item[\s>][\s\S]*?<\/item>/g) ?? []

  return items
    .filter((item) => topic.test(plainText(`${tag(item, 'title')} ${tag(item, 'description')}`)))
    .map((item) => ({
      source: { name },
      title: plainText(tag(item, 'title')),
      url: decode(tag(item, 'link')),
      description: excerpt(item),
      urlToImage: findImage(item),
      publishedAt: new Date(tag(item, 'pubDate')),
    }))
    .filter((article) => article.url.startsWith('https://') && !Number.isNaN(article.publishedAt.getTime()))
}

const results = await Promise.allSettled(feeds.map(readFeed))
results.forEach((result, index) => {
  if (result.status === 'rejected') console.warn(`${feeds[index].name}: ${result.reason.message}`)
})

const articles = results.flatMap((result) => result.value ?? [])
const unique = [...new Map(articles.map((article) => [article.url, article])).values()]
  .sort((a, b) => b.publishedAt - a.publishedAt)
  .slice(0, limit)

// Keep the last good file when every feed fails, so an offline build still has news.
if (unique.length) {
  fs.writeFileSync(outFile, JSON.stringify(unique, null, 2))
  console.log(`Saved ${unique.length} articles to ${outFile}`)
} else {
  console.warn('No articles fetched')
}
