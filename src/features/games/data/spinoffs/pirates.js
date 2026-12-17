import { list, paragraphs } from './blocks'

export default {
  slug: 'assassins-creed-pirates',
  title: "Assassin's Creed: Pirates",
  releaseDate: '2013',
  platform: 'iOS, Android',
  developer: 'Ubisoft Paris',
  publisher: 'Ubisoft',
  settingInfo: 'The Caribbean, Golden Age of Piracy',
  protagonist: 'Alonzo Batilla',
  summary: paragraphs(
    "Pirates is a smartphone and tablet game developed by Ubisoft Paris and released on 5 December 2013. The player is Alonzo Batilla, a young and ambitious French pirate captain who sails the Caribbean during the Golden Age of Piracy.",
    "It was announced in September 2013, alongside Assassin's Creed III: Liberation HD, and its story is not linked to Assassin's Creed IV: Black Flag. The game is no longer available on the App Store or Google Play.",
  ),
  keyCharacters: [
    list([
      ['Alonzo Batilla', 'A French pirate captain and the player character.'],
      ['La Buse', 'A famous French pirate and assassin whose lost treasure drives the quest.'],
      ['Notorious pirates', 'Pirates of the era such as Sam Bellamy, Ben Hornigold, Charles Vane and Blackbeard also appear.'],
    ]),
  ],
  plot: paragraphs(
    "The story follows Alonzo Batilla's quest for the lost treasure of La Buse, a famous French pirate and assassin. On the way he crosses paths with Assassins and Templars and takes part in their old struggle, while the English empire and the Spanish crown hunt him as a pirate.",
    "Updates extended the story with a final expansion called Quest for Eden, released in June 2015, which concluded Alonzo's quest. There is no modern-day story; the only link is a short reference in the opening cutscene to Abstergo Entertainment finding Batilla's connection to La Buse.",
  ),
  setting: paragraphs(
    "The game takes place in the Caribbean during the Golden Age of Piracy. The player sails an open map of islands, with weather such as storms and fog affecting the ship. Updates added new locations, including Nassau, La Boca del Diablo and Isla de la Juventud, and a set of arctic areas inspired by Assassin's Creed Rogue.",
  ),
  gameplay: paragraphs(
    "The focus is naval combat, similar to Assassin's Creed IV: Black Flag, played in real time with touch controls. The player can steer the ship either from an immersive view or from a tactical view, fire broadside cannons by aiming and tapping, and dodge or counter enemy shots when it is the enemy's turn to fire.",
    "Alonzo can recruit crew members, who grant perks, buy and upgrade ships with gold and plunder, and increase his bounty. Each map has a story mission and many secondary missions, as well as treasure maps and lost files to find. Later updates added fishing and whale hunting, daily challenges, survival missions, and the Lost Temples expansion, which lets the player leave the ship and run through collapsing Mayan temples in a first-person parkour mode that ends with a Leap of Faith.",
  ),
}
