import { list, paragraphs } from './blocks'

export default {
  slug: 'assassins-creed-identity',
  title: "Assassin's Creed: Identity",
  releaseDate: '2016',
  platform: 'iOS, Android',
  developer: 'Ubisoft Blue Byte',
  publisher: 'Ubisoft',
  settingInfo: 'Renaissance Italy',
  protagonist: 'A player-created Assassin',
  summary: paragraphs(
    "Identity was a mobile action role-playing game developed by Ubisoft Blue Byte. It was soft-launched on iOS in September 2014, launched worldwide on iOS on 25 February 2016, and reached Android on 18 May 2016.",
    "The game let players explore the Italian Renaissance through an Assassin of their own making. Its servers were shut down in 2021 and it was removed from all digital stores the same year, with no plan for offline play.",
  ),
  keyCharacters: [
    list([
      ['Lo Sparviero', "The player's Assassin, who executes targets once the Kill Token meter is full."],
      ['The Crows', 'A gang at the centre of the missions, along with the Isu.'],
    ]),
  ],
  plot: paragraphs(
    "Missions in Identity centred on the Crows gang and the Isu, and the player unravelled what the game called the mystery of the Crows. A story rework in September 2015 changed the campaign, and an unlockable heroic difficulty became available after finishing it. Later updates added content tied to Forlì, the Black Flag era and the 2016 film.",
  ),
  setting: paragraphs(
    "The game was set mostly in Florence and Rome during the Renaissance. New locations were unlocked as the player progressed, including the Santa Croce area in Florence and, after an early update, the Colosseum area in Rome. The in-game database returned with entries on monuments, characters and events.",
  ),
  gameplay: [
    ...paragraphs(
      "Players created and developed their own Assassin from a choice of four classes (Berserker, Shadow Blade, Trickster and Thief), each with its own strengths and weaknesses.",
    ),
    ...paragraphs(
      "Assassins could be customised with outfits and gear obtained through loot and the forge system, and the player could train and equip two Assassins at once. Missions were short and varied, drawn from sixteen mission types, and players could hire friends and other players to help. Defeating guards filled a three-bar Kill Token meter, and a full meter allowed a finishing move, while injuries reduced it.",
      "Controls supported tap-to-move, dual virtual sticks and gamepads. The game ran on the Unity engine and included a dynamic crowd system, lighting, and day, night and weather presets.",
    ),
  ],
  reception: paragraphs(
    "Identity won a 2016 HMMA award in the mobile video game song and score category, and was a runner-up for iPad Game of the Year in the App Store's Best of 2016 in South Africa and the Middle East.",
  ),
}
