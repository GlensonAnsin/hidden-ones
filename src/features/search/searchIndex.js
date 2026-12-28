import { assassins } from '../assassins/data'
import { games } from '../games/data'
import { templars } from '../templars/data'

const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const entry = (name, path, kind) => ({ name, path, kind, key: normalize(name) })

const entries = [
  ...games.map((game) => entry(game.title, `/acgames/${game.slug}`, 'Game')),
  ...assassins.map((assassin) => entry(assassin.name, `/assassins/${assassin.slug}`, 'Assassin')),
  ...templars.map((templar) => entry(templar.name, `/templars/${templar.slug}`, 'Templar')),
]

export const search = (query, limit = 8) => {
  const term = normalize(query.trim())
  if (!term) return []
  return entries
    .filter(({ key }) => key.includes(term))
    .sort((a, b) => Number(b.key.startsWith(term)) - Number(a.key.startsWith(term)))
    .slice(0, limit)
}
