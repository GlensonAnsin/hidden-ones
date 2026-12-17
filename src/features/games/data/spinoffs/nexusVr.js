import { list, paragraphs } from './blocks'

export default {
  slug: 'assassins-creed-nexus-vr',
  title: 'Assassin\'s Creed Nexus VR',
  releaseDate: '2023',
  platform: 'Meta Quest 2, Meta Quest 3, Meta Quest Pro',
  developer: 'Red Storm Entertainment',
  publisher: 'Ubisoft',
  settingInfo: 'Renaissance Italy, Ancient Greece and Colonial America',
  protagonist: 'Ezio Auditore, Kassandra and Connor',
  summary: paragraphs(
    "Nexus VR is a virtual reality spin-off developed by Red Storm Entertainment and released on 16 November 2023 for the Meta Quest 2 and 3. It lets the player take on three Assassins in a full-length campaign: Ezio Auditore, Kassandra and Connor.",
    "The player uncovers new memories from each of them while trying to stop Abstergo from gaining the power to manipulate people's beliefs.",
  ),
  keyCharacters: [
    list([
      ['Ezio Auditore da Firenze', "A master Assassin of the Italian Renaissance. The game takes place two years after his adventures in Rome, and he is reunited with his family and friends such as Leonardo da Vinci."],
      ['Kassandra', 'A Greek misthios from Sparta who fought in the Peloponnesian War. The game takes place twenty years after the Battle of Amphipolis, while the Thirty Tyrants rule Athens.'],
      ['Connor Kenway', 'Born Ratonhnhaké:ton to the Mohawk people, he is contacted by Achilles to rescue an imprisoned Son of Liberty in Boston.'],
    ]),
  ],
  plot: paragraphs(
    "Each Assassin has his or her own chapter of the story. Ezio's is described as an untold chapter full of harrowing conflict, stolen treasures and revenge. Kassandra is caught up in a new battle between Athens and Sparta under the Thirty Tyrants, and Connor gets involved in espionage, intrigue and betrayal in Boston. Together they are meant to stop Abstergo from gaining the power to manipulate beliefs.",
  ),
  setting: paragraphs(
    "The game offers large open maps based on Renaissance Italy, Ancient Greece and Colonial America, where the player meets historical figures such as Leonardo da Vinci.",
  ),
  gameplay: [
    ...paragraphs(
      "Nexus VR uses a full-body avatar and the player's own hands to perform the core Assassin's Creed activities:",
    ),
    list([
      ['Parkour', 'Free movement across open maps, finished by the Leap of Faith.'],
      ['Combat', 'Blocking, parrying, countering and duelling, with a Hidden Blade released by a flick of the wrist and weapons such as bow and arrows, swords, throwing knives, the tomahawk, the crossbow and bombs.'],
      ['Stealth', 'Sneaking up on targets from behind, air assassinations, blending into crowds and distracting enemies with objects.'],
    ]),
  ],
}
