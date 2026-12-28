import { assassins } from './assassins/data'
import { games } from './games/data'
import { ASSASSIN_GAME_KEYS, ASSASSIN_GAME_SLUGS } from './games/data/assassinKeys'
import { templars } from './templars/data'

const normalize = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[:\s]+$/, '')

const castLabels = new Map(
  games.map((game) => [
    game.slug,
    (game.keyCharacters ?? []).flatMap((block) => block.items ?? []).map((item) => normalize(item.label ?? '')),
  ]),
)

// "Altaïr" in a cast list should match "Altaïr Ibn-La'Ahad", and the other way round.
const isNamed = (name, label) => label === name || label.startsWith(`${name} `) || (label.includes(' ') && name.startsWith(`${label} `))

const appearsIn = (character, game) => {
  if (character.game && ASSASSIN_GAME_KEYS[game.slug] === character.game) return true
  if (ASSASSIN_GAME_SLUGS[game.slug]?.includes(character.slug)) return true
  const name = normalize(character.name)
  return castLabels.get(game.slug).some((label) => isNamed(name, label))
}

export const gamesFor = (character) => games.filter((game) => appearsIn(character, game))

export const assassinsIn = (game) => assassins.filter((assassin) => appearsIn(assassin, game))

export const templarsIn = (game) => templars.filter((templar) => appearsIn(templar, game))
