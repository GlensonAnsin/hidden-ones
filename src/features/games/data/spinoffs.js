import images from './spinoff-images.json'

const spinOffs = [
  { slug: 'assassins-creed-altairs-chronicles', title: "Assassin's Creed: Altaïr's Chronicles", releaseDate: '2008', platform: 'Nintendo DS, mobile', text: "A side-scrolling prequel to the first game that follows Altaïr as he searches for a Templar treasure during the Third Crusade." },
  { slug: 'assassins-creed-bloodlines', title: "Assassin's Creed: Bloodlines", releaseDate: '2009', platform: 'PlayStation Portable', text: "A portable sequel to the first game set on Cyprus, where Altaïr hunts the remaining Templar leaders and uncovers a plot on the island." },
  { slug: 'assassins-creed-ii-discovery', title: "Assassin's Creed II: Discovery", releaseDate: '2009', platform: 'iOS', text: "A side-scrolling companion to Assassin's Creed II that follows Ezio Auditore through missions in Spain during the Spanish Inquisition." },
  { slug: 'assassins-creed-pirates', title: "Assassin's Creed: Pirates", releaseDate: '2013', platform: 'iOS, Android', text: "A mobile naval adventure set in the Golden Age of Piracy, in which the player captains a ship and sails the Caribbean." },
  { slug: 'assassins-creed-chronicles-china', title: "Assassin's Creed Chronicles: China", releaseDate: '2015', platform: 'Windows, PlayStation 4, Xbox One, PlayStation Vita', text: "A 2.5D stealth platformer set in 16th-century China that follows Shao Jun, the last surviving member of the Chinese Brotherhood." },
  { slug: 'assassins-creed-chronicles-india', title: "Assassin's Creed Chronicles: India", releaseDate: '2016', platform: 'Windows, PlayStation 4, Xbox One, PlayStation Vita', text: "A 2.5D stealth platformer set in 1841 that follows the Indian Assassin Arbaaz Mir during the rise of the British East India Company." },
  { slug: 'assassins-creed-chronicles-russia', title: "Assassin's Creed Chronicles: Russia", releaseDate: '2016', platform: 'Windows, PlayStation 4, Xbox One, PlayStation Vita', text: "A 2.5D stealth platformer set in Russia in 1918 that follows the Assassin Nikolai Orelov as he pursues a relic during the revolution." },
  { slug: 'assassins-creed-identity', title: "Assassin's Creed: Identity", releaseDate: '2016', platform: 'iOS, Android', text: "A mobile action role-playing game set in Renaissance Italy that lets players create and train their own Assassin." },
  { slug: 'assassins-creed-rebellion', title: "Assassin's Creed: Rebellion", releaseDate: '2018', platform: 'iOS, Android', text: "A mobile strategy role-playing game set in Spain during the Inquisition, in which the player builds a Brotherhood hideout and recruits Assassins." },
  { slug: 'assassins-creed-nexus-vr', title: "Assassin's Creed Nexus VR", releaseDate: '2023', platform: 'Meta Quest 2, Meta Quest 3, Meta Quest Pro', text: "A first-person virtual reality game in which the player relives memories of Ezio Auditore, Connor and Kassandra." },
]

export default spinOffs.map(({ text, ...game }) => ({
  ...game,
  publisher: game.slug === 'assassins-creed-altairs-chronicles' ? undefined : 'Ubisoft',
  poster: images[game.slug] ?? undefined,
  summary: [{ type: 'paragraph', text }],
  spinOff: true,
}))
