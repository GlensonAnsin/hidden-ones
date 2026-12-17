import { heading, list, paragraphs } from './blocks'

export default {
  slug: 'assassins-creed-ii-discovery',
  title: "Assassin's Creed II: Discovery",
  releaseDate: '2009',
  platform: 'iOS',
  developer: 'Griptonite Games',
  publisher: 'Ubisoft',
  settingInfo: 'Spain, 1491 onward',
  protagonist: 'Ezio Auditore da Firenze',
  summary: paragraphs(
    "Discovery is a side-scrolling companion to Assassin's Creed II, released in 2009 and set during the events of that game. It was released on the iPhone and the Nintendo DSi, and the iOS version was removed from the App Store in 2013.",
    "Ezio Auditore da Firenze puts his search for the Apple of Eden on hold to help rebuild the Assassin Brotherhood in Spain, which has been crushed by the Spanish Inquisition.",
  ),
  keyCharacters: [
    list([
      ['Ezio Auditore da Firenze', 'The Italian Assassin who travels to Spain to help the Brotherhood there.'],
      ['Luis de Santángel', "A well-connected Spaniard who represents the navigator Christoffa Corombo and is revealed to be an Assassin at the court of King Ferdinand II of Aragon."],
      ['Raphael Sánchez', "A member of the Spanish Assassin Guild who turns out to be the Treasurer to Queen Isabella I of Castile."],
      ['Christoffa Corombo', 'The navigator whose westward expedition the Templars want to stop.'],
      ['Tomás de Torquemada', 'The Grand Inquisitor, a religious extremist who is being used by the Templars.'],
      ['Antonio de Magianis', 'The Venetian Thieves Guild leader who sends Ezio to Spain.'],
    ]),
  ],
  plot: [
    heading('Venice to Barcelona'),
    ...paragraphs(
      "In 1491, Antonio de Magianis asks Ezio to protect Luis de Santángel's charge Christoffa Corombo, who is being targeted in an attack. After Luis reveals that the Spanish Assassin Guild has been arrested by the Inquisition, Ezio decides that restoring the Brotherhood in Spain must come before his own search, and sets off for Barcelona.",
      "There he meets Raphael Sánchez, kills the Inquisitor Gaspar Martínez, and rescues an Assassin from execution.",
    ),
    heading('The Inquisition and the Granada War'),
    ...paragraphs(
      "Ezio and Raphael follow a list of names found on Martínez to Zaragoza, where Ezio frees imprisoned Assassins and kills the Inquisition's calificador Pedro Llorente. In Granada, he is reunited with Luis, learns that the Inquisition is a Templar scheme, and works to end the siege of the Alhambra by persuading the Emir to surrender. Prolonging the war was part of a Templar plan to keep Queen Isabella from funding Christoffa's voyage.",
      "He goes on to stop a further round of arrests, assassinate the Inquisitor Juan de Marillo, and intercept Christoffa before he accepts an offer from France.",
    ),
    heading('Torquemada'),
    ...paragraphs(
      "After the expedition sets sail, Ezio decides to end his time in Spain by killing Torquemada, but the Grand Inquisitor escapes behind a portcullis. Ezio concludes that Torquemada is a fanatic rather than a Templar and that his death might have made things worse, and returns to Italy while Luis and Raphael continue the fight.",
    ),
  ],
  setting: paragraphs(
    "The story takes place mostly in Spain at the end of the fifteenth century, during the Spanish Inquisition and the final stage of the Granada War, and starts in Venice. Ezio's missions take him to Barcelona, Zaragoza and Granada, including the besieged Alhambra.",
  ),
  gameplay: [
    ...paragraphs(
      "Discovery is a side-scroller. Ezio climbs, rolls, jumps and swings through the levels, and has a Hidden Blade, a sword and throwing knives at his disposal. He can assassinate guards by pulling them off ledges or from hay bales and barrels. Several enemy types appear, including halberd guards, captain guards and archers.",
      "Sword combat includes chain attacks that break a guard's defence, counterattacks and clashes where players fight against a pressure bar. Missions are structured as memories, and the player earns synchronisation points based on time, kills, damage taken and notoriety. There are three mission types:",
    ),
    list(
      [
        ['Normal', 'Missions can be approached freely, with room to look for collectibles.'],
        ['Chase', 'The player must run to the objective while arrows rain down.'],
        ['Stealth', 'Open confrontation must be avoided, and being spotted three times fails the mission.'],
      ],
    ),
    ...paragraphs(
      "Challenge rooms and unlockable cheats called Animus hacks complete the package. Collectibles include memory paths, Renaissance maps, knives, wanted posters and art pieces. The iPhone and Nintendo DSi versions let players put their own face on the wanted posters.",
    ),
  ],
  themes: paragraphs(
    "The game shows how the Templars use the Inquisition and religious fervour for their own ends, and ends with Ezio's realisation that Torquemada was a manipulated extremist rather than a true enemy within the Order.",
  ),
}
