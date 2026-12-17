import { GAME_ORDER } from './meta'
import imageFlags from './characters/images.json'
import core from './characters/core'
import portraits from './portraits'
import baseDetails from './details'
import imageUrls from './characters/image-urls.json'

const generatedDetails = Object.assign(
  {},
  ...Object.values(import.meta.glob('./details-gen/*.js', { eager: true })).map((module) => module.default),
)

const details = { ...generatedDetails, ...baseDetails }

const coreSlugs = new Set(core.map(({ slug }) => slug))

const gameRank = (game) => {
  const index = GAME_ORDER.indexOf(game)
  return index === -1 ? GAME_ORDER.length : index
}

const toEntry = ({ slug, name, game, role, summary }) => ({
  slug,
  name,
  poster: portraits[slug]?.poster ?? (imageFlags[slug] ? `/characters/${slug}.webp` : imageUrls[slug] ?? undefined),
  cardPoster: portraits[slug]?.card,
  hasDetail: true,
  born: details[slug]?.born,
  died: details[slug]?.died,
  affiliation: details[slug]?.affiliation,
  rank: details[slug]?.rank ?? role,
  biography: details[slug]?.biography ?? [{ type: 'paragraph', text: summary }],
  faction: 'assassins',
  compact: !details[slug],
  game,
})

const taken = new Set()

export const assassins = Object.values(import.meta.glob('./characters/*.js', { eager: true }))
  .flatMap((module) => module.default ?? [])
  .filter((entry) => entry?.slug && entry.name && !taken.has(entry.slug) && taken.add(entry.slug))
  .map(toEntry)
  .sort(
    (a, b) =>
      gameRank(a.game) - gameRank(b.game) ||
      Number(coreSlugs.has(b.slug)) - Number(coreSlugs.has(a.slug)) ||
      a.name.localeCompare(b.name),
  )

export const getAssassinBySlug = (slug) => assassins.find((assassin) => assassin.slug === slug)
