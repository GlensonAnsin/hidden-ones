import { GAME_ORDER, FACTION_LABELS } from './meta'
import imageFlags from './characters/images.json'
import altair from './altair'
import ezio from './ezio'
import connor from './connor'
import aveline from './aveline'
import edward from './edward'
import adewale from './adewale'
import shay from './shay'
import arno from './arno'
import jacob from './jacob'
import evie from './evie'
import bayek from './bayek'
import aya from './aya'
import kassandra from './kassandra'
import eivor from './eivor'
import basim from './basim'
import yasuke from './yasuke'
import naoe from './naoe'
import lydia from './lydia'
import achilles from './achilles'
import almualim from './almualim'
import darius from './darius'
import giovanni from './giovanni'
import henry from './henry'
import hope from './hope'
import hytham from './hytham'
import kadar from './kadar'
import malik from './malik'
import liam from './liam'
import mario from './mario'
import mary from './mary'
import niccolo from './niccolo'
import pierre from './pierre'
import roshan from './roshan'
import tabai from './tabai'
import tahira from './tahira'
import yusuf from './yusuf'

const handWritten = [
  altair,
  ezio,
  connor,
  aveline,
  edward,
  adewale,
  shay,
  arno,
  jacob,
  evie,
  bayek,
  aya,
  kassandra,
  eivor,
  basim,
  yasuke,
  naoe,
  lydia,
  achilles,
  almualim,
  darius,
  giovanni,
  henry,
  hope,
  hytham,
  kadar,
  malik,
  liam,
  mario,
  mary,
  niccolo,
  pierre,
  roshan,
  tabai,
  tahira,
  yusuf,
]

const GAME_BY_SLUG = {
  altair: 'ac1',
  almualim: 'ac1',
  kadar: 'ac1',
  malik: 'ac1',
  ezio: 'ac2',
  mario: 'ac2',
  giovanni: 'ac2',
  connor: 'ac3',
  achilles: 'ac3',
  aveline: 'liberation',
  edward: 'blackflag',
  adewale: 'blackflag',
  mary: 'blackflag',
  shay: 'rogue',
  arno: 'unity',
  jacob: 'syndicate',
  evie: 'syndicate',
  bayek: 'origins',
  aya: 'origins',
  kassandra: 'odyssey',
  eivor: 'valhalla',
  basim: 'mirage',
  roshan: 'mirage',
  tabai: 'blackflag',
  darius: 'odyssey',
  henry: 'syndicate',
  hope: 'rogue',
  hytham: 'valhalla',
  lydia: 'syndicate',
  liam: 'rogue',
  niccolo: 'revelations',
  pierre: 'unity',
  tahira: 'origins',
  yusuf: 'revelations',
  yasuke: 'shadows',
  naoe: 'shadows',
}

const factionOf = ({ affiliation = '' }) =>
  /templar/i.test(affiliation) && !/assassin|hidden/i.test(affiliation) ? 'templars' : 'assassins'

const withMeta = (entry) => ({
  ...entry,
  faction: factionOf(entry),
  game: GAME_BY_SLUG[entry.slug],
})

const gameRank = (game) => {
  const index = GAME_ORDER.indexOf(game)
  return index === -1 ? GAME_ORDER.length : index
}

const toEntry = ({ slug, name, game, faction, role, summary }) => ({
  slug,
  name,
  poster: imageFlags[slug] ? `/characters/${slug}.webp` : undefined,
  hasDetail: true,
  affiliation: faction === 'assassins' ? undefined : FACTION_LABELS[faction],
  rank: role,
  biography: [{ type: 'paragraph', text: summary }],
  faction,
  game,
  compact: true,
})

const normalise = (name) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')

const taken = new Set(handWritten.map(({ slug }) => slug))
const takenNames = new Set(handWritten.map(({ name }) => normalise(name)))
const compact = Object.values(import.meta.glob('./characters/*.js', { eager: true }))
  .flatMap((module) => module.default ?? [])
  .filter((entry) => entry?.slug && entry.name && !taken.has(entry.slug) && !takenNames.has(normalise(entry.name)) && taken.add(entry.slug))
  .map(toEntry)
  .sort((a, b) => gameRank(a.game) - gameRank(b.game) || a.name.localeCompare(b.name))

export const assassins = [...handWritten.map(withMeta), ...compact].sort((a, b) => gameRank(a.game) - gameRank(b.game))

export const getAssassinBySlug = (slug) => assassins.find((assassin) => assassin.hasDetail && assassin.slug === slug)
