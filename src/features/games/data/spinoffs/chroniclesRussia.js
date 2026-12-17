import { list, paragraphs, plainList } from './blocks'

export default {
  slug: 'assassins-creed-chronicles-russia',
  title: "Assassin's Creed Chronicles: Russia",
  releaseDate: '2016',
  platform: 'Windows, PlayStation 4, Xbox One, PlayStation Vita',
  developer: 'Climax Studios',
  publisher: 'Ubisoft',
  settingInfo: 'Russia, 1918',
  protagonist: 'Nikolai Orelov',
  summary: paragraphs(
    "Chronicles: Russia is the final game of the Assassin's Creed Chronicles series. It was released on Xbox One, PlayStation 4 and PC on 9 February 2016, and on PlayStation Vita on 5 April 2016 as part of a trilogy pack.",
    "It follows Nikolai Orelov in Russia in 1918, in the period between the comics Assassin's Creed: The Fall and Assassin's Creed: The Chain. As in the other Chronicles games, the action is set on a 2.5D plane.",
  ),
  keyCharacters: [
    list([
      ['Nikolai Orelov', 'An Assassin who is trying to leave Russia with his family during the revolution.'],
      ['Anastasia', 'The Grand Duchess whom Nikolai saves and has to protect.'],
    ]),
  ],
  plot: [
    ...paragraphs(
      "In the chaos of the Russian Revolution, Nikolai tries to leave the country with his family, but accepts one last assignment from the Assassins: to steal an artifact from the family of Tsar Nicholas II. He witnesses the Bolsheviks murder most of the Tsar's children, saves Grand Duchess Anastasia, and must then protect both her and the artifact from the Templars.",
      "The campaign is divided into ten memories:",
    ),
    plainList(
      ['Dawn of the Tsars', 'Red Fury', 'Power from the Past', 'The Train of Revolution', 'A Friendly Hand', 'The Two-Faced Girl', 'Reunited', 'In Safe Hands', 'Dark Secrets', 'A Race to Freedom'],
    ),
  ],
  setting: paragraphs(
    "The game takes place in Russia in 1918, during the Russian Revolution.",
  ),
}
