import roster from './roster'
import imageUrls from '../assassins/data/characters/image-urls.json'

export const templars = roster.map(({ slug, name, game, role, summary }) => ({
  slug,
  name,
  game,
  rank: role,
  poster: imageUrls[slug] ?? undefined,
  biography: [{ type: 'paragraph', text: summary }],
  hasDetail: true,
  compact: true,
}))

export const getTemplarBySlug = (slug) => templars.find((templar) => templar.slug === slug)
