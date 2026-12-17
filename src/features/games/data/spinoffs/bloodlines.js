import { heading, list, paragraphs } from './blocks'

export default {
  slug: 'assassins-creed-bloodlines',
  title: "Assassin's Creed: Bloodlines",
  releaseDate: '2009',
  platform: 'PlayStation Portable',
  developer: 'Griptonite Games',
  publisher: 'Ubisoft',
  settingInfo: 'Cyprus, 1191',
  protagonist: "Altaïr Ibn-La'Ahad",
  summary: paragraphs(
    "Bloodlines is a direct sequel to the first Assassin's Creed, made for the PlayStation Portable and released in November 2009. It follows Altaïr to the island of Cyprus, where the surviving Templars have regrouped under their new Grand Master, Armand Bouchart.",
    "The story begins one month after the death of Al Mualim. The Templars want the Apple of Eden back, and Altaïr decides not to wait for them to strike. Desmond Miles does not appear, but the interface and the design are still based on the Animus 1.28. The game was developed by Ubisoft Montreal together with Griptonite Games.",
  ),
  keyCharacters: [
    list([
      ["Altaïr Ibn-La'Ahad", 'The Levantine Assassin who takes the fight to the Templars on Cyprus.'],
      ['Maria Thorpe', "Robert de Sablé's former stewardess, who starts as Altaïr's prisoner and becomes an uneasy companion."],
      ['Armand Bouchart', 'The merciless Grand Master of the Templars and the main antagonist.'],
      ['Alexander', 'The informant in Limassol who helps Altaïr with the early missions.'],
      ['Markos', 'A member of the Kyrenia resistance who looks after Maria and keeps Altaïr informed.'],
      ['Moloch', 'A Templar figure who puts a price on Altaïr and Maria.'],
      ['Shalim and Shahar', "Moloch's twin sons, who are both fought at Saint Hilarion Castle."],
    ]),
  ],
  plot: [
    heading('Arrival on Cyprus'),
    ...paragraphs(
      "In autumn 1191, Altaïr hears that the Templars are leaving Acre for Cyprus. He attacks them in the harbour, captures Maria Thorpe, and learns that the Templars bought the island from King Richard. Suspecting that they want more than an island to govern, he sails there with Maria in tow.",
      "In Limassol he meets the resistance and breaks into Limassol Castle, but his plans start to fall apart: a resistance safe house is burned down, and Bouchart announces a crackdown in the city.",
    ),
    heading('Kyrenia'),
    ...paragraphs(
      "In Kyrenia, Altaïr works with the local resistance, kills a supposed traitor, and removes the Templar Moloch. He is then forced to rescue Maria and other resistance members when their hideout is betrayed, and learns that the man he knew as the resistance leader Barnabas was an impostor.",
      "His hunt continues through Buffavento Castle, where he faces the so-called Dark Oracle, and Saint Hilarion Castle, where he fights Moloch's twin sons.",
    ),
    heading('The Archive'),
    ...paragraphs(
      "Back in Limassol, Altaïr is branded a traitor and has to use the Apple of Eden to drive off an angry mob. Maria then leads him to an archive beneath the castle, which the Templars have bought the island to protect. After a final fight with Bouchart, the two escape as the archive collapses, and part ways in the harbour with a shared plan to travel east.",
    ),
  ],
  setting: paragraphs(
    "The game is centred on the island of Cyprus in the early 1190s, in the aftermath of the Third Crusade. Its world is built from two main areas, Limassol and Kyrenia, with castles such as Limassol Castle, Kantara, Buffavento and Saint Hilarion forming the key locations.",
  ),
  gameplay: [
    ...paragraphs(
      "Bloodlines plays much like the first game, with a modified control scheme. Several features were dropped, including Eagle Vision, the Gentle Push and horseback riding, while a new ledge assassination was added. Altaïr can still synchronise from high vantage points, which in this game reveals side missions rather than the map itself.",
      "Combat uses the weapons of the first game, such as the sword, the short blade, throwing knives and fists. Throwing knives can now be picked up again after use, and downed enemies can be finished off instantly. Story missions follow the structure of Assassin's Creed II, with Altaïr completing one task after another instead of pickpocketing and eavesdropping to collect information.",
      "Templar coins replace flags as the main collectible and are used to improve health and weapon damage. They are also awarded for in-game accomplishments. Side missions, such as saving civilians, delivering letters and intercepting couriers, reward the player with coins.",
      "The game could also be linked to Assassin's Creed II on the PlayStation 3. Collecting Codex pages in that game unlocked bonuses in Bloodlines, including more health, an armoured Hidden Blade that can block, and a blade that fires knives.",
    ),
  ],
  themes: paragraphs(
    "Trust and deception drive the plot: an impostor leads the resistance, allies turn out to be informers, and Altaïr himself is branded a traitor by the people he came to help. Between missions, Altaïr writes down his thoughts on the Apple of Eden, on violence and on the purpose of life, continuing his search for a deeper understanding of the Creed.",
  ),
}
