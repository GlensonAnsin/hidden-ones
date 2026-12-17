import assassinsCreed from './assassinsCreed'
import assassinsCreed2 from './assassinsCreed2'
import assassinsCreedBrotherhood from './assassinsCreedBrotherhood'
import assassinsCreedRevelations from './assassinsCreedRevelations'
import assassinsCreed3 from './assassinsCreed3'
import assassinsCreedLiberation from './assassinsCreedLiberation'
import assassinsCreedBlackFlag from './assassinsCreedBlackFlag'
import assassinsCreedFreedomCry from './assassinsCreedFreedomCry'
import assassinsCreedRogue from './assassinsCreedRogue'
import assassinsCreedUnity from './assassinsCreedUnity'
import assassinsCreedSyndicate from './assassinsCreedSyndicate'
import assassinsCreedOrigins from './assassinsCreedOrigins'
import assassinsCreedOdyssey from './assassinsCreedOdyssey'
import assassinsCreedValhalla from './assassinsCreedValhalla'
import assassinsCreedMirage from './assassinsCreedMirage'
import assassinsCreedShadows from './assassinsCreedShadows'
import spinOffs from './spinoffs'

export const games = [
  assassinsCreed,
  assassinsCreed2,
  assassinsCreedBrotherhood,
  assassinsCreedRevelations,
  assassinsCreed3,
  assassinsCreedLiberation,
  assassinsCreedBlackFlag,
  assassinsCreedFreedomCry,
  assassinsCreedRogue,
  assassinsCreedUnity,
  assassinsCreedSyndicate,
  assassinsCreedOrigins,
  assassinsCreedOdyssey,
  assassinsCreedValhalla,
  assassinsCreedMirage,
  assassinsCreedShadows,
  ...spinOffs,
]

export const getGameBySlug = (slug) => games.find((game) => game.slug === slug)
