import images from './spinoff-images.json'
import altairsChronicles from './spinoffs/altairsChronicles'
import bloodlines from './spinoffs/bloodlines'
import discovery from './spinoffs/discovery'
import pirates from './spinoffs/pirates'
import chroniclesChina from './spinoffs/chroniclesChina'
import chroniclesIndia from './spinoffs/chroniclesIndia'
import chroniclesRussia from './spinoffs/chroniclesRussia'
import identity from './spinoffs/identity'
import rebellion from './spinoffs/rebellion'
import nexusVr from './spinoffs/nexusVr'

const spinOffs = [
  altairsChronicles,
  bloodlines,
  discovery,
  pirates,
  chroniclesChina,
  chroniclesIndia,
  chroniclesRussia,
  identity,
  rebellion,
  nexusVr,
]

export default spinOffs.map((game) => ({
  ...game,
  poster: images[game.slug] ?? undefined,
  spinOff: true,
}))
