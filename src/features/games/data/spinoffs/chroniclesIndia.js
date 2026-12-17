import { list, paragraphs, plainList } from './blocks'

export default {
  slug: 'assassins-creed-chronicles-india',
  title: "Assassin's Creed Chronicles: India",
  releaseDate: '2016',
  platform: 'Windows, PlayStation 4, Xbox One, PlayStation Vita',
  developer: 'Climax Studios',
  publisher: 'Ubisoft',
  settingInfo: 'India, 1841',
  protagonist: 'Arbaaz Mir',
  summary: paragraphs(
    "Chronicles: India is the second game of the Assassin's Creed Chronicles series. It was released on Xbox One, PlayStation 4 and PC on 12 January 2016, and on PlayStation Vita on 5 April 2016 as part of a trilogy pack.",
    "The game follows Arbaaz Mir in 1841, two years after the events of the graphic novel Assassin's Creed: Brahman. Like the other Chronicles games, it is set on a 2.5D plane, in the style of Assassin's Creed II: Discovery.",
  ),
  keyCharacters: [
    list([
      ['Arbaaz Mir', 'An Indian Assassin who must recover a Piece of Eden.'],
      ['Hamid', "Arbaaz's Mentor, whom he must protect."],
      ['Pyara Kaur', "Arbaaz's lover, who is also in danger."],
    ]),
  ],
  plot: [
    ...paragraphs(
      "With tensions growing between the Sikh Empire and the East India Company, Arbaaz must recover the famous Koh-i-Noor diamond, a Piece of Eden that used to belong to the Assassin Brotherhood, from a newly arrived Master Templar. At the same time, he has to protect his Mentor Hamid and his lover Pyara Kaur.",
      "The campaign is divided into ten memories:",
    ),
    plainList(
      ["The Assassin's Heart", 'The Absent Handler', 'The Quest Begins', 'The Secret Below', 'The Enemy Revealed', 'The Silent Assist', 'What Lies Beneath', 'The Thief Within', 'The Escape', 'The Rescue'],
    ),
  ],
  setting: paragraphs(
    "The game is set in India in 1841, against the background of the rivalry between the Sikh Empire and the British East India Company.",
  ),
}
