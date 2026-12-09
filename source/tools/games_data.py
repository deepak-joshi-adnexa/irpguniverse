# Boss, build and ending data for all 30 games.
# Status: DRAFT from knowledge unless marked "checked". Every page shows the status.
# Boss tuple: (name, where, weak_to, level_or_note, [tips])
# Build: dict(name, style, stats {label: (early, mid, end)} or None, gear [(slot, item, where)], tips [], weak [])
# Ending tuple: (name, how)

G = []
def add(slug, name, genre, art, bosses, build, endings, online=False, checked=()):
    G.append(dict(slug=slug, name=name, genre=genre, art=art, bosses=bosses, build=build,
                  endings=endings, online=online, checked=set(checked)))

add('elden-ring', 'Elden Ring', 'Soulslike', 'a1', [
  ('Margit, the Fell Omen', 'Stormhill', 'Holy', 'Lv 20–25', ["Use Margit's Shackle (Patches sells it for 5,000 runes, Murkwater Cave) to pin him twice.", 'Punish after his delayed hammer slam.', 'Summon Spirit Ashes.']),
  ('Godrick the Grafted', 'Stormveil Castle', 'Bleed, poison, scarlet rot (guides differ on lightning)', 'Lv 30–40', ['Stay at his side, away from the axe.', 'Phase 2 adds a dragon-head arm: back off from its fire.', 'Summon Nepheli Loux.']),
  ('Rennala, Queen of the Full Moon', 'Raya Lucaria', 'Physical; resists Magic', 'Lv 50–60', ['Hit the gold-glowing students to break her shield.', 'Phase 2: roll late through the Full Moon.', 'Spirit Ashes work in phase 2 only.']),
  ('Starscourge Radahn', 'Redmane Castle (festival)', 'Scarlet Rot', 'Lv 60–80', ['Use the many summon signs on the battlefield.', 'Ride Torrent to dodge his arrows.', 'Watch for his meteor dive in phase 2.']),
  ('Malenia, Blade of Miquella', 'Elphael, Haligtree', 'Frostbite ⚠', 'Lv 120+', ['She heals on every hit, even blocked ones.', 'Waterfowl Dance: run away from the first flurry, then roll through.', 'Bleed and frost stack fast.'])],
 dict(name='Moonlight Sorcerer', style='Ranged + melee · Intelligence', stats={'Vigor':(20,45,60),'Mind':(14,22,30),'Endurance':(10,16,25),'Intelligence':(30,60,80)},
      gear=[('Weapon','Dark Moon Greatsword','End of Ranni\'s quest'),('Staff','Meteorite Staff','Caelid, Street of Sages Ruins'),('Spells','Rock Sling, Comet Azur','Caelid; Hermit Village'),('Talisman','Graven-Mass Talisman','Albinauric Rise')],
      tips=['Most bosses die before reaching you.','Rock Sling hits magic-resistant bosses.'], weak=['Low health early.','Heavy FP use.']),
 [('Age of Fracture','Default ending.'),('Age of the Stars','Finish Ranni\'s quest; summon her at the throne.'),('Lord of Frenzied Flame','Accept the Three Fingers\' flame (overrides the others).'),('Age of Order','Goldmask\'s quest; Mending Rune of Perfect Order.'),('Age of the Duskborn','Fia\'s quest; Mending Rune of the Death-Prince.'),('Blessing of Despair','Dung Eater\'s quest; Mending Rune of the Fell Curse.')])

add('elden-ring-nightreign', 'Elden Ring Nightreign', 'Soulslike', 'a3', [
  ('Gladius, Beast of Night', 'Tricephalos expedition', 'Holy (some guides: Madness)', 'Day 3', ['Split up so its three heads separate.', 'Holy damage speeds up the kill.']),
  ('Adel, Baron of Night', 'Gaping Jaw', 'Poison', 'Day 3', ['Bait the bite, then hit its side.', 'Poison weapons and incantations.']),
  ('Gnoster, Wisdom of Night', 'Sentient Pest', 'Fire', 'Day 3', ['Two targets: focus the moth first.', 'Fire builds shine here.']),
  ('Maris, Fathom of Night', 'Augur', 'Lightning', 'Day 3', ['Stay mobile; it fights from range.', 'Lightning damage.']),
  ('Libra, Creature of Night', 'Equilibrious Beast', 'Madness', 'Day 3', ['Refuse its deals unless you know the cost.', 'Madness builds up fast on it.']),
  ('Fulghor, Champion of Nightglow', 'Darkdrift Knight', 'Lightning', 'Day 3', ['Watch its charging lance.', 'Lightning damage.']),
  ('Caligo, Miasma of Night', 'Fissure in the Fog', 'Holy', 'Day 3', ['Bring frost resistance.', 'Holy damage.']),
  ('Heolstor the Nightlord', 'Night Aspect (final)', 'Holy', 'After 4 Nightlords', ['Unlocks after beating 4 Nightlords (Tricephalos counts).', 'Holy damage; save ultimates for phase 2.']),
  ('The Balancers', 'Forsaken Hollows DLC', 'Sleep', 'DLC', ['Unlocks after the new Nightfarers plus two bosses.', 'Sleep is its main weakness.']),
  ('Dreglord', 'Forsaken Hollows DLC', 'None', 'DLC', ['Faced after the Balancers.', 'No weakness: bring your best all-round damage.'])],
 dict(name='Wylder all-rounder', style='Melee · team carry', stats=None,
      gear=[('Character','Wylder','Starter Nightfarer'),('Weapon','Any greatsword you find','Field drops'),('Relics','Health and damage relics','Roundtable Hold')],
      tips=['Grappling hook skill closes gaps.','Ultimate staggers bosses.'], weak=['Few ranged options.']),
 [('Story completion','Beat Heolstor the Nightlord.'),('Nightfarer remembrances','Each character has its own story ending in their Remembrance quest.')],
 online=True, checked=['bosses','endings'])

add('dark-souls-iii', 'Dark Souls III', 'Soulslike', 'a3', [
  ('Iudex Gundyr', 'Cemetery of Ash', 'Fire', 'Tutorial', ['Phase 2: use a Firebomb when he transforms.', 'Stay behind him.']),
  ('Vordt of the Boreal Valley', 'High Wall of Lothric', 'Fire, Dark', 'Lv 15–20', ['Fight from his rear left leg.', 'Bring frost resistance.']),
  ('Abyss Watchers', 'Farron Keep', 'Physical', 'Lv 35–45', ['Phase 1: let the red-eyed Watchers attack the others.', 'Phase 2: dodge the fire trail late.']),
  ('Pontiff Sulyvahn', 'Irithyll', 'Physical', 'Lv 60', ['Kill the phantom clone fast in phase 2.', 'Parryable.']),
  ('Nameless King', 'Archdragon Peak (optional)', 'Physical on the King', 'Lv 80+', ['Target the dragon\'s head in phase 1.', 'Dodge the King\'s lightning late.']),
  ('Soul of Cinder', 'Kiln of the First Flame', 'Physical', 'Final', ['Switches movesets each phase.', 'Phase 2 copies Gwyn: parry him.'])],
 dict(name='Quality knight', style='Melee · Strength + Dexterity', stats={'Vigor':(20,30,40),'Endurance':(15,20,30),'Strength':(16,30,40),'Dexterity':(14,30,40)},
      gear=[('Weapon','Claymore','High Wall of Lothric'),('Shield','Grass Crest Shield','Farron Keep'),('Ring','Chloranthy Ring','High Wall')],
      tips=['Claymore is strong all game.'], weak=['Needs refined/heavy infusion choice.']),
 [('To Link the First Flame','Default: link the fire after the final boss.'),('The End of Fire','Give the Fire Keeper the Eyes of a Fire Keeper (Untended Graves); summon her after the boss.'),('The Usurpation of Fire','Yuria/Anri questline with the Rite of Avowal, plus eight Dark Sigils.'),('Lord of Hollows','Yuria\'s questline without the full Usurpation steps ⚠.')],
 checked=['endings'])

add('lies-of-p', 'Lies of P', 'Soulslike', 'a2', [
  ('Parade Master', 'Krat Central Station (Ch. 1)', '⚠', 'Tutorial', ['Hit and run; stay patient.', 'Watch for the spinning wrecking-ball attack.']),
  ('King\'s Flame Fuoco', 'Venigni Works ⚠', 'Acid ⚠', 'Early', ['Break its arm.', 'Stay under it.']),
  ('Romeo, King of Puppets', 'Estella Opera House (Ch. 6)', 'Electric (P1), Acid (P2)', 'Mid', ['Two phases.', 'Learn the delayed swings.']),
  ('Champion Victor', 'Grand Exhibition Gallery (Ch. 7)', 'Acid or Fire (guides differ)', 'Mid', ['Corrupts on hit.', 'Fable Art on stagger.']),
  ('Laxasia the Complete', 'Arche Abbey (Ch. 11)', '⚠', 'Late', ['Lightning sword arcs: dodge sideways.']),
  ('Nameless Puppet', 'Arche Abbey (final)', '⚠', 'Final', ['Very fast; learn the guard timing.', 'Use your strongest Legion Arm.'])],
 dict(name='Motivity heavy', style='Melee · Motivity', stats={'Vitality':(15,25,35),'Capacity':(10,15,20),'Motivity':(20,40,60)},
      gear=[('Weapon','Puppet Ripper / heavy blade','Shops'),('Legion Arm','Puppeteer','Starter ⚠'),('Amulet','Motivity amulets','Exploration')],
      tips=['Big stagger damage.'], weak=['Slow; needs guard timing.']),
 [('Free from the Puppet String','Hand your heart to Geppetto.'),('Rise of P','Refuse, fight the final boss; low humanity.'),('Real Boy','Refuse, beat the final boss, high humanity (lie often) ⚠.')],
 checked=['bosses'])

add('baldurs-gate-3', "Baldur's Gate 3", 'CRPG', 'a2', [
  ('Auntie Ethel', 'Riverside Teahouse / Sunlit Wetlands', 'Radiant, fire ⚠', 'Act 1', ['Kill the illusion copies to find the real one.', 'Bring see-invisibility or area attacks.']),
  ('Minthara / Dror Ragzlin / Priestess Gut', 'Goblin Camp', 'Varies', 'Act 1', ['Fight them one at a time.', 'Use high ground.']),
  ('Ketheric Thorm', 'Moonrise Towers', 'Radiant ⚠', 'Act 2', ['Destroy the Nightsong-protection first (story).', 'Phase 2 becomes the Apostle of Myrkul.']),
  ('Orin the Red', 'Temple of Bhaal', 'Varies', 'Act 3', ['Rescue the hostage early.', 'She shapeshifts.']),
  ('The Netherbrain', 'Upper City finale', 'Story', 'Final', ['Hold the Astral Prism choices you made.', 'Use your full party and allies.'])],
 dict(name='Battle Master Fighter', style='Martial · Strength', stats={'STR':(17,18,20),'DEX':(14,14,14),'CON':(16,16,18)},
      gear=[('Weapon','Greatsword / Halberd','Act 1 traders'),('Armour','Heavy armour','Grymforge'),('Feat','Great Weapon Master','Level 4')],
      tips=['Three attacks at level 11.','Manoeuvres control the field.'], weak=['Limited magic utility.']),
 [('Many epilogues','Decided by the Netherbrain choice, the Emperor vs Orpheus decision, Karlach\'s fate, and the Dark Urge choice.'),('Dark Urge ending','Origin-only: embrace or reject Bhaal.')])

add('divinity-original-sin-2', 'Divinity: Original Sin 2', 'CRPG', 'a4', [
  ('Alexandar', 'Fort Joy', 'Varies', 'Act 1', ['Fight during the escape; pick off the magisters first.']),
  ('Bloodmoon Island trial ⚠', "Reaper's Coast", '⚠', 'Act 2', ['Use teleport and elevation.']),
  ('Braccus Rex', 'Arx finale', 'Physical armour first', 'Final', ['His death ends the fight; focus him.'])],
 dict(name='Summoner + Polymorph', style='Support · Intelligence', stats=None,
      gear=[('Skills','Summoning (Incarnate)','Fort Joy vendors'),('Skills','Polymorph (Chicken Claw)','Fort Joy'),('Talent','Pet Pal','Level up')],
      tips=['Incarnate soaks damage.'], weak=['Slow start.']),
 [('Ascend to Divinity','Become the Divine.'),('Release the Source','Free the Source to all.'),('Share Divinity','Give it to a companion or ally, e.g. The Doctor.')])

add('pillars-of-eternity-2', 'Pillars of Eternity II: Deadfire', 'CRPG', 'a2', [
  ('Eothas (story)', 'Ukaizo', 'Story', 'Final', ['Talk, not fight; your choices decide.']),
  ('Ship captains', 'Open sea', 'Varies', 'Any', ['Board ships when your crew is strong.'])],
 dict(name='Chanter', style='Support', stats=None, gear=[('Class','Chanter','Start'),('Phrase','Ancient Memory','Level up')], tips=['Strong passive buffs.'], weak=['Low burst.']),
 [('Faction endings','Huana, Príncipi, RDC, Vailian or independent.'),('Watcher\'s choice','Your talk with Eothas shapes the epilogue.')])

add('disco-elysium', 'Disco Elysium', 'CRPG', 'a1', [
  ('The Tribunal', 'Day 4, the Whirling', 'Skill checks', 'Story', ['Save before; it\'s a chain of checks.']),
  ('The Deserter', 'The Island', 'Dialogue', 'Final', ['Bring your strongest thoughts.'])],
 dict(name='Thinker detective', style='Intellect', stats={'Intellect':(5,5,5),'Psyche':(2,2,2),'Physique':(1,1,1),'Motorics':(4,4,4)}, gear=[('Thoughts','Thought Cabinet picks','Unlock in dialogue')], tips=['Huge logic checks.'], weak=['Low health/morale.']),
 [('One ending, many shapes','Your politics, Kim\'s respect and your case solving shape the closing scenes.')])

add('witcher-3', 'The Witcher 3', 'Action RPG', 'a4', [
  ('Griffin', 'White Orchard', 'Grapeshot, Aard', 'Lv 3', ['Shoot it down with the crossbow.']),
  ('The Crones', 'Velen', 'Story', 'Mid', ['Follow the quest choices.']),
  ('Imlerith', 'Bald Mountain', 'Golden Oriole, Grapeshot, Aard', 'Late', ['Break his shield.', 'Silver sword with Elementa Oil.']),
  ('Eredin', 'Tedd Deireadh', 'Specter oil', 'Final', ['Use Quen; strike after combos.'])],
 dict(name='Alchemy/Sign hybrid', style='Signs + bombs', stats=None, gear=[('Gear','Griffin School set','Witcher gear hunts'),('Mutagens','Red/blue','Alchemy')], tips=['Igni burns crowds.'], weak=['Weak in long melee.']),
 [('Ciri becomes a Witcher','Positive choices with Ciri (snowballs, Skjall, Avallac\'h, the Lodge).'),('Ciri becomes Empress','Visit Emhyr with her, plus the right choices.'),('Ciri lost','Too many negative choices.')])

add('cyberpunk-2077', 'Cyberpunk 2077', 'Action RPG', 'a3', [
  ('Royce', 'The Pickup', 'Tech/headshots', 'Act 1', ['Hit the backpack.']),
  ('Adam Smasher', 'Arasaka Tower', 'Electric', 'Final', ['Take out his back pack.']),
  ('Sandayu Oda', 'Play It Safe (Act 2)', 'Shock ⚠', 'Act 2', ['Fight starts after you unplug the netrunner.', 'Hack his optics; you can spare or kill him.'])],
 dict(name='Netrunner', style='Quickhacks · Intelligence', stats={'Body':(3,6,6),'Reflexes':(3,6,6),'Technical':(3,6,15),'Intelligence':(10,20,20),'Cool':(3,6,9)},
      gear=[('Cyberdeck','Tetratronic Rippler','Ripperdoc'),('Hacks','Overheat, Short Circuit','Hack shops')], tips=['Clear rooms unseen.'], weak=['Few options vs bosses with no hacks.']),
 [('The Devil','Arasaka.'),('The Star','Aldecaldos.'),('The Sun','Rogue/Johnny.'),('Temperance','Johnny lives.'),('Secret ending','High Johnny relationship ⚠.'),('Path of Least Resistance','Give up.'),('The Tower','Phantom Liberty.')])

add('diablo-iv', 'Diablo IV', 'Action RPG', 'a3', [
  ('Andariel', 'Act IV', 'Poison resistance helps', 'Campaign', ['Dodge the blade spins.']),
  ('Duriel', 'Act V', 'Physical', 'Campaign', ['Burrow attacks; keep moving.']),
  ('Lilith', 'Act VI, Hell', '—', 'Final', ['Two phases; the platforms crumble.'])],
 dict(name='Paladin (Lord of Hatred)', style='Holy melee', stats=None, gear=[('Skill','Blessed Hammer','Paladin'),('Aura','Aura skills','Paladin')], tips=['Returns Diablo II favourites.'], weak=['Season balance changes ⚠.']),
 [('Campaign end','Lilith\'s defeat; continues into Vessel of Hatred and Lord of Hatred.')], online=True)

add('path-of-exile-2', 'Path of Exile 2', 'Action RPG', 'a1', [
  ('Count Geonor', 'Act 1', '⚠', 'Act 1', ['Dodge-roll his charges.']),
  ('Jamanra', 'Act 2', '⚠', 'Act 2', ['Clear adds first.']),
  ('Doryani', 'Act 3', '⚠', 'Act 3', ['Final boss of Act 3.'])],
 dict(name='Starter build', style='Varies by class', stats=None, gear=[('Class','Pick a class','Start'),('Gems','Skill gems','Drops')], tips=['Check builds after 1.0 launch (11 Dec 2026).'], weak=['Pre-1.0 data.']),
 [('Campaign end','Acts 5–6 added with 1.0; endgame Atlas follows.')], online=True, checked=['bosses'])

add('monster-hunter-wilds', 'Monster Hunter Wilds', 'Action RPG', 'a4', [
  ('Chatacabra', 'Windward Plains', 'Ice, Thunder', 'Ch. 1', ['Break its tongue.']),
  ('Rey Dau', 'Windward Plains', 'Guides differ (Ice?) ⚠; resists Water/Thunder', 'Story', ['Avoid the railgun beam.']),
  ('Arkveld', 'Ruins of Wyveria', 'Dragon (mainly ends its rage)', 'Story', ['Watch its chain whips.']),
  ('Zoh Shia', 'Final', 'Dragon', 'Final', ['Final story fight.'])],
 dict(name='Great Sword', style='Big hits', stats=None, gear=[('Weapon','Great Sword','Smithy'),('Skill','Focus Mode','Default')], tips=['True Charged Slash.'], weak=['Slow.']),
 [('Story end','Low Rank then High Rank continues.')])

add('ff7-rebirth', 'Final Fantasy VII Rebirth', 'JRPG', 'a2', [
  ('Materia Guardian', 'Nibelheim (Ch. 1)', 'Ice ⚠', 'Ch. 1', ['Stagger it with Sephiroth.']),
  ('Dyne', 'Corel Prison (Ch. 7)', '—', 'Ch. 7', ['Barret solo-style fight.']),
  ('Sephiroth', 'End of the World (Ch. 14)', '—', 'Final', ['Use elemental spells when he plants the Masamune.'])],
 dict(name='Cloud punisher', style='Melee', stats=None, gear=[('Materia','Lightning, Healing','Shops'),('Weapon','Buster Sword','Start')], tips=['Punisher counters.'], weak=['Ranged foes.']),
 [('Single ending','Leads into the trilogy\'s final part.')], checked=['endings'])

add('ff16', 'Final Fantasy XVI', 'JRPG', 'a3', [
  ('Garuda', 'Part 1', '—', 'Early', ['Eikon battle; dodge wind gusts.']),
  ('Titan', 'Part 2', '—', 'Mid', ['Multi-stage Eikon fight.']),
  ('Ultima', 'Origin', '—', 'Final', ['Final battle.'])],
 dict(name='Eikon combo', style='Action', stats=None, gear=[('Abilities','Phoenix, Garuda, Titan','Story')], tips=['Mix cooldowns.'], weak=['—']),
 [('Single ending','Clive\'s story ends at Origin.')])

add('persona-5-royal', 'Persona 5 Royal', 'JRPG', 'a3', [
  ('Kamoshida', 'Castle of Lust', 'Varies', 'Lv 10', ['Steal the crown with Ryuji.']),
  ('Okumura', 'Spaceport of Greed', '—', 'Lv 45', ['Kill robots fast.']),
  ('Shido', 'Cruiser of Pride', '—', 'Lv 65', ['Multi-phase.']),
  ('Maruki', 'Maruki\'s Lab', '—', 'Lv 80', ['Royal final boss.'])],
 dict(name='Joker fusion', style='Persona fusion', stats=None, gear=[('Persona','Satanael','Story'),('Persona','Lucifer','Fusion')], tips=['Max Confidants.'], weak=['Deadlines.']),
 [('Normal ending','Story end 24 Dec.'),('Third Semester','Max Akechi, Maruki, Kasumi by deadlines ⚠.'),('Bad endings','Miss deadlines or accept bad deals.')])

add('persona-3-reload', 'Persona 3 Reload', 'JRPG', 'a2', [
  ('Magician', '9 Apr', '—', 'Full moon', ['Dorm roof.']),
  ('Hanged Man', '3 Nov', '—', 'Full moon', ['Story fight.']),
  ('Nyx Avatar', '31 Jan', 'Varies by arcana', 'Final', ['Each phase changes arcana.'])],
 dict(name='Protagonist wildcard', style='Persona fusion', stats=None, gear=[('Persona','Messiah','Fusion')], tips=['Max Social Links.'], weak=['—']),
 [('Normal ending','Beat Nyx.'),('Bad ending','Accept Ryoji\'s offer.')], checked=['bosses'])

add('metaphor-refantazio', 'Metaphor: ReFantazio', 'JRPG', 'a1', [
  ('Grand Cathedral boss ⚠', 'Grand Cathedral', '⚠', 'Early', ['First dungeon.']),
  ('Helmsman Cabio, Grand Chief Salva', 'Skybound Avatar', '⚠', 'Late', ['Penultimate dungeon.']),
  ('Destroyer Charadrius (Louis)', 'Final', '—', 'Final', ['Break the three masks.'])],
 dict(name='Archetypes', style='Class mixing', stats=None, gear=[('Archetype','Seeker → Prince ⚠','Progress')], tips=['Inherit skills.'], weak=['—']),
 [('True ending','Win the tournament.'),('Bad endings','Fail objectives.')], checked=['bosses'])

add('dragon-quest-xi-s', 'Dragon Quest XI S', 'JRPG', 'a4', [
  ('Jasper Unbound', 'Tower of Terror ⚠', '—', 'Act 2 ⚠', ['Story fight; Hendrik also duels Shadow Jasper post-game.']),
  ('Mordegon', 'Act 2', '—', 'Act 2', ['Final of Act 2.']),
  ('Calasmos', 'Post-game', '—', 'True final', ['True ending boss.'])],
 dict(name='Luminary hero', style='Sword + magic', stats=None, gear=[('Weapon','Sword of Light','Story')], tips=['Pep powers.'], weak=['—']),
 [('Act 2 ending','Beat Mordegon.'),('True ending','Beat Calasmos.')])

add('clair-obscur-expedition-33', 'Clair Obscur: Expedition 33', 'JRPG', 'a1', [
  ('Eveque', 'Spring Meadows', '⚠', 'Act I', ['Parry-heavy.']),
  ('Renoir', 'Act II', '⚠', 'Act II', ['Learn parry timing.']),
  ('The Paintress', 'Act II', '⚠', 'Act II', ['Story fight.'])],
 dict(name='Gustave/Maelle', style='Turn-based with parries', stats=None, gear=[('Pictos','Pictos','Exploration')], tips=['Perfect parries.'], weak=['—']),
 [('Two endings','Chosen in the final chapter ⚠.')])

add('ffxiv', 'Final Fantasy XIV', 'MMO & Live', 'a2', [
  ('Lahabrea', 'The Praetorium', '—', 'ARR end', ['MSQ duty.']),
  ('Emet-Selch', 'Amaurot', '—', 'Shadowbringers', ['Party trial.']),
  ('Meteion', 'Endwalker', '—', 'Endwalker', ['Final trial.'])],
 dict(name='Any job', style='Role-based', stats=None, gear=[('Job','Tank/Healer/DPS','Classes')], tips=['Follow rotation guides.'], weak=['—']),
 [('Ongoing story','Continues into Evercold (8.0, 23 Feb 2027).')], online=True)

add('genshin-impact', 'Genshin Impact', 'MMO & Live', 'a4', [
  ('Stormterror Dvalin', 'Mondstadt', '—', 'Prologue', ['Aim at the weak points.']),
  ('La Signora', 'Inazuma', '—', 'Ch. II', ['Two phases.'])],
 dict(name='Team building', style='Elemental reactions', stats=None, gear=[('Team','Vaporize/Freeze','Banners')], tips=['Build reactions.'], weak=['Gacha.']),
 [('Ongoing story','Continues each version.')], online=True)

add('honkai-star-rail', 'Honkai: Star Rail', 'MMO & Live', 'a2', [
  ('Cocolia', 'Jarilo-VI', '—', 'Story', ['Break weakness bars.']),
  ('Phantylia', 'Xianzhou Luofu', '—', 'Story', ['Multi-phase.'])],
 dict(name='Team building', style='Weakness break', stats=None, gear=[('Team','DPS + support + sustain','Banners')], tips=['Match weaknesses.'], weak=['Gacha.']),
 [('Ongoing story','Planarcadia from 4.0.')], online=True)

add('elder-scrolls-online', 'The Elder Scrolls Online', 'MMO & Live', 'a1', [
  ('Molag Bal', 'Coldharbour', '—', 'Main Quest', ['Final main quest fight.'])],
 dict(name='Any class', style='Role-based', stats=None, gear=[('Sets','Two 5-piece sets','Dungeons')], tips=['Light-attack weave.'], weak=['—']),
 [('Ongoing story','Seasons from 2 Apr 2026.')], online=True)

add('fire-emblem-three-houses', 'Fire Emblem: Three Houses', 'Tactics & Cozy', 'a3', [
  ('Death Knight', 'Part 1', '—', 'Mid', ['Lure him with ranged units.']),
  ('Rhea (Immaculate One)', 'Crimson Flower and Silver Snow', '—', 'Final', ['Kill the summons.']),
  ('Nemesis', 'Verdant Wind', '—', 'Final', ['Break his barriers.'])],
 dict(name='Dark Flier Byleth', style='Mobile mage', stats=None, gear=[('Class','Dark Flier','Female, Part 2')], tips=['Warp + Physic.'], weak=['—']),
 [('Crimson Flower','Side with Edelgard.'),('Azure Moon','Blue Lions.'),('Verdant Wind','Golden Deer.'),('Silver Snow','Black Eagles, side with the Church.')])

add('triangle-strategy', 'Triangle Strategy', 'Tactics & Cozy', 'a2', [
  ('Route finales ⚠', 'Chapter 17 onward', '—', 'Late', ['Final battle depends on your route.'])],
 dict(name='Balanced party', style='Tactics', stats=None, gear=[('Units','Healer + archer','Recruit')], tips=['Use height.'], weak=['—']),
 [('Roland route','Roland.'),('Frederica route','Frederica.'),('Benedict route','Benedict.'),('Golden Route','All Golden Route flags; decided in Chapter 17.')], checked=['endings'])

add('unicorn-overlord', 'Unicorn Overlord', 'Tactics & Cozy', 'a1', [
  ('Emperor Galerius', 'Fevrith/Zenoira ⚠', '—', 'Final', ['Final battle.'])],
 dict(name='Tactics setup', style='If/then rules', stats=None, gear=[('Unit','Hoplite front','Recruit')], tips=['Set tactics.'], weak=['—']),
 [('Main ending','Beat Galerius.')])

add('stardew-valley', 'Stardew Valley', 'Tactics & Cozy', 'a4', [
  ('Skull Cavern', 'Calico Desert', '—', 'Year 1+', ['Bring bombs and staircases.'])],
 dict(name='Year 1 money plan', style='Farming', stats=None, gear=[('Crop','Strawberries/Blueberries','Pierre\'s')], tips=['Keg everything.'], weak=['—']),
 [('No ending','Grandpa\'s evaluation in Year 3.')])

add('undertale', 'Undertale', 'Tactics & Cozy', 'a3', [
  ('Toriel', 'Ruins', '—', 'Area 1', ['Spare repeatedly.']),
  ('Papyrus', 'Snowdin', '—', 'Area 2', ['Spare him.']),
  ('Undyne', 'Waterfall', '—', 'Area 3', ['Flee to Hotland.']),
  ('Sans', 'Genocide final', '—', 'Final', ['Hardest fight.'])],
 dict(name='Pacifist', style='Spare everyone', stats=None, gear=[('Item','None','—')], tips=['Spare.'], weak=['—']),
 [('Neutral','Any mix.'),('True Pacifist','No kills, befriend all.'),('Genocide','Kill all.')])

add('hades-ii', 'Hades II', 'Tactics & Cozy', 'a1', [
  ('Hecate', 'Erebus', '—', 'Biome 1', ['Watch for her clones.']),
  ('Chronos', 'Tartarus', '—', 'Underworld final', ['Dodge the time zones.']),
  ('Typhon', 'Summit', '—', 'Surface final', ['Four phases; hidden health bar.'])],
 dict(name='Witch\'s Staff', style='Melee/spell', stats=None, gear=[('Weapon','Witch\'s Staff','Start')], tips=['Pick boons with Cast.'], weak=['—']),
 [('True ending','Beat Typhon with the Entropy reagent.')], checked=['bosses'])
