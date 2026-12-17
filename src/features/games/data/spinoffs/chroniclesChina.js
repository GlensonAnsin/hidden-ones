import { list, paragraphs, plainList } from './blocks'

export default {
  slug: 'assassins-creed-chronicles-china',
  title: "Assassin's Creed Chronicles: China",
  releaseDate: '2015',
  platform: 'Windows, PlayStation 4, Xbox One, PlayStation Vita',
  developer: 'Climax Studios',
  publisher: 'Ubisoft',
  settingInfo: 'Ming China, 1526 to 1532',
  protagonist: 'Shao Jun',
  summary: paragraphs(
    "Chronicles: China is the first game of the Assassin's Creed Chronicles series, a set of downloadable games made by Climax Studios. It came out on Xbox One, PlayStation 4 and PC on 21 April 2015, and on PlayStation Vita on 5 April 2016 as part of a trilogy pack with India and Russia.",
    "It acts as a sequel to the 2011 short film Assassin's Creed: Embers and follows Shao Jun, the last remaining Assassin of the Chinese Brotherhood. Unlike most earlier games, it is played on a 2.5D plane, in the style of Assassin's Creed II: Discovery.",
  ),
  keyCharacters: [
    list([
      ['Shao Jun', 'The last surviving member of the Chinese Brotherhood, trained by Ezio Auditore and driven by vengeance against the Templars.'],
      ['Ezio Auditore', "The Mentor of the Italian Assassins, whose meeting with Shao Jun strengthens her resolve."],
    ]),
  ],
  plot: [
    ...paragraphs(
      "A deadly purge overseen by the Templars has wiped out the Chinese Brotherhood, leaving Shao Jun alone. Armed with her stealth and combat skills, she sets out on a quest for vengeance, hoping to restore peace and stability to China and rebuild her Brotherhood.",
      "The campaign is split into twelve memories:",
    ),
    plainList(
      ['The Escape', 'The Return', 'The Port', 'The Slaver', 'Consequences', 'The Search', 'The Snake', 'Hunted', 'An Old Friend', 'Demon Fire', 'The Betrayal', 'Vengeance'],
    ),
  ],
  setting: paragraphs(
    "The game takes place in Ming China between 1526 and 1532.",
  ),
  gameplay: paragraphs(
    "Gameplay is built on Shao Jun's stealth and combat skills, played on a 2.5D plane. The game is a platform-adventure for a single player and is distributed digitally.",
  ),
}
