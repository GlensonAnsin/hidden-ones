import { heading, list, paragraph, paragraphs } from './blocks'

export default {
  slug: 'assassins-creed-altairs-chronicles',
  title: "Assassin's Creed: Altaïr's Chronicles",
  releaseDate: '2008',
  platform: 'Nintendo DS, mobile',
  developer: 'Gameloft Bucharest',
  publisher: 'Ubisoft',
  settingInfo: 'The Holy Land, 1190',
  protagonist: 'Altaïr Ibn-La\'Ahad',
  summary: paragraphs(
    "Altaïr's Chronicles is the first spin-off of the series and a prequel to the original game. It is set in 1190, one year before the events of Assassin's Creed, in the middle of the Third Crusade, and sends the Master Assassin Altaïr Ibn-La'Ahad in search of a legendary object known as the Chalice.",
    "It was developed by Gameloft Bucharest and published by Ubisoft. Released on the Nintendo DS in early 2008, it was later ported to iOS and to several other mobile platforms, although the iOS and Android versions were taken off their stores in 2013.",
  ),
  keyCharacters: [
    list([
      ["Altaïr Ibn-La'Ahad", 'A renowned Master Assassin sent to recover the Chalice before either side of the Crusade can use it.'],
      ['Al Mualim', 'The Mentor of the Levantine Assassins, who gives Altaïr the mission.'],
      ['Lord Basilisk', 'The Templar leader of the region and the main antagonist, who keeps slipping out of Altaïr\'s reach.'],
      ['Adha', 'A woman from Altaïr\'s past who turns out to be the "Chalice" itself.'],
      ['Harash', 'The second-in-command of the Assassins, who has been bought off by the Templars.'],
    ]),
  ],
  plot: [
    heading('The Chalice'),
    ...paragraphs(
      "Altaïr returns to Alep to find the Assassin fortress under attack by the Templars. Once the attack is beaten back, Al Mualim sends him after the Chalice, a sacred object said to be able to unite every faction under a single banner, which would let either the Crusaders or the Saracens win the Third Crusade.",
    ),
    heading('The three keys'),
    ...paragraphs(
      "His trail leads from Damascus to Tyre and Jerusalem. He learns that the Chalice is kept in the Temple of Sand, which can only be opened with three keys, and he gathers them one by one: from a circus dancer, from a prisoner held in a Templar hospital, and from Lord Basilisk himself during a confrontation at a royal party.",
      "Along the way he assassinates a series of Templar officials, storms a Templar tower to take a map of the temple, and finally reaches the Temple of Sand, only to find the chest empty and Basilisk mocking him with the hint that the Chalice is a person.",
    ),
    heading('Acre and the betrayal'),
    ...paragraphs(
      "Altaïr forces more information out of Basilisk, burns his ships, and helps defend Acre against a Templar siege. In Jerusalem he rescues the Chalice and recognises her as Adha, who warns him that the Templars have bought off Harash.",
      "The story closes with a final duel with Basilisk aboard his ship in Tyre. Adha, however, has been taken aboard another vessel, and Altaïr can only watch it sail away and swear that he will find her.",
    ),
  ],
  setting: paragraphs(
    "The game takes place in the Holy Land during the Third Crusade, while Crusaders and Saracens fight over Jerusalem. Altaïr's journey takes him through Alep, Damascus, Tyre, Jerusalem and the besieged city of Acre, as well as a Templar tower and the desert Temple of Sand.",
  ),
  gameplay: [
    ...paragraphs(
      "Altaïr's Chronicles is mainly a 2.5D platformer that mixes stealth and combat. The touch screen of the Nintendo DS is used for mini-games such as interrogation and pickpocketing, and also shows the map. The menus and the health bar, built like a strand of DNA, present the game as being played through an Abstergo Animus.",
      "Combat is built around weak attacks, strong attacks and combos of the two, supported by tools. Seven weapons are available:",
    ),
    list(
      [
        ['Hidden Blade', 'The classic Assassin weapon.'],
        ['Sword', 'The main melee weapon.'],
        ['Crossbow', 'A ranged option.'],
        ['Bombs', 'Both explosive and smoke bombs.'],
        ['Throwing knives', 'Quick projectile attacks.'],
        ['Grappling hook', 'Used to pull enemies off their feet and to swing across gaps.'],
      ],
    ),
    paragraph("Orbs found in the levels are used to unlock and upgrade weapons and skills, and snakes act as traps that can be killed with a precise sword strike or by dropping a box on them."),
  ],
  themes: paragraphs(
    "The story is built around the cost of the Assassins' mission: the object Altaïr is sent to take turns out to be someone he knows, and the order he serves has been compromised from within by Harash's betrayal. It sets up the doubts about loyalty and trust that run through the first game.",
  ),
}
