// Dados de pacotes (jogos-base + DLCs) e Legendary Lords do Total War: Warhammer I/II/III
// para o modo Immortal Empires.
//
// Fonte principal: faction-lord-package.csv (fornecido pelo usuário — race, lord name,
// required DLC), transcrito linha a linha para os arrays abaixo. "appId" é o Steam App ID
// de cada pacote (confirmado via Steam Store API), usado por app.js + server.py pra buscar
// o preço atual. Pacotes sem appId são conteúdo gratuito (sem produto na Steam pra comprar).
//
// Algumas colunas "required DLC" do CSV eram variações de texto pra a mesma ideia de
// "gratuito, sem compra" (ex: "Free download on Steam (TW2)", "Free download from Total War
// Access (TW2)") — essas foram agrupadas num único pacote "Free Content" por jogo, já que não
// representam uma decisão de compra distinta. Casos como "Base game, Total War: Warhammer III
// Upgrade Pack" (exigem os dois) viraram um único pacote combinado, pra manter o modelo de
// "1 pacote por lord". O CSV não lista Naestra and Arahan (Wood Elves, Realm of the Wood
// Elves) — como não está na fonte, foi removido daqui; adicione de volta se isso não foi
// intencional.

window.TWW_DATA = {
  packages: [
    // --- Total War: WARHAMMER (I) ---
    { id: "tww1-base", name: "Total War: WARHAMMER", game: "TWW1", type: "base", appId: 364360 },
    { id: "tww1-chaos-warriors", name: "Chaos Warriors Race Pack", game: "TWW1", type: "race-pack", appId: 404010 },
    { id: "tww1-call-of-the-beastmen", name: "Call of the Beastmen", game: "TWW1", type: "race-pack", appId: 404012 },
    { id: "tww1-grim-and-grave", name: "The Grim and the Grave", game: "TWW1", type: "campaign-pack", appId: 404013 },
    { id: "tww1-king-and-warlord", name: "The King and the Warlord", game: "TWW1", type: "campaign-pack", appId: 404014 },
    { id: "tww1-realm-of-wood-elves", name: "Realm of the Wood Elves", game: "TWW1", type: "race-pack", appId: 534331 },
    { id: "tww1-norsca", name: "Norsca", game: "TWW1", type: "race-pack", appId: 455040 },
    { id: "tww1-free-content", name: "Free Content (Warhammer I)", game: "TWW1", type: "free", appId: null },

    // --- Total War: WARHAMMER II ---
    { id: "tww2-base", name: "Total War: WARHAMMER II", game: "TWW2", type: "base", appId: 594570 },
    { id: "tww2-rise-of-tomb-kings", name: "Rise of the Tomb Kings", game: "TWW2", type: "race-pack", appId: 617870 },
    { id: "tww2-curse-of-vampire-coast", name: "Curse of the Vampire Coast", game: "TWW2", type: "race-pack", appId: 835670 },
    { id: "tww2-queen-and-crone", name: "The Queen & The Crone", game: "TWW2", type: "campaign-pack", appId: 779880 },
    { id: "tww2-prophet-and-warlock", name: "The Prophet & The Warlock", game: "TWW2", type: "campaign-pack", appId: 965220 },
    { id: "tww2-hunter-and-beast", name: "The Hunter & The Beast", game: "TWW2", type: "campaign-pack", appId: 1074320 },
    { id: "tww2-shadow-and-blade", name: "The Shadow & The Blade", game: "TWW2", type: "campaign-pack", appId: 1158180 },
    { id: "tww2-warden-and-paunch", name: "The Warden & The Paunch", game: "TWW2", type: "campaign-pack", appId: 1209120 },
    { id: "tww2-twisted-and-twilight", name: "The Twisted & The Twilight", game: "TWW2", type: "campaign-pack", appId: 1315750 },
    { id: "tww2-silence-and-fury", name: "The Silence & The Fury", game: "TWW2", type: "campaign-pack", appId: 1556110 },
    { id: "tww2-free-content", name: "Free Content (Warhammer II)", game: "TWW2", type: "free", appId: null },

    // --- Total War: WARHAMMER III ---
    { id: "tww3-base", name: "Total War: WARHAMMER III", game: "TWW3", type: "base", appId: 1142710 },
    { id: "tww3-base-upgrade", name: "Total War: WARHAMMER III + Upgrade Pack", game: "TWW3", type: "base", appId: 3858050 },
    { id: "tww3-ogre-kingdoms", name: "Ogre Kingdoms", game: "TWW3", type: "race-pack", appId: 1670540 },
    { id: "tww3-champions-of-chaos", name: "Champions of Chaos", game: "TWW3", type: "campaign-pack", appId: 1824060 },
    { id: "tww3-forge-of-chaos-dwarfs", name: "Forge of the Chaos Dwarfs", game: "TWW3", type: "race-pack", appId: 2059190 },

    // Shadows of Change — Lord Packs individuais
    { id: "tww3-soc-the-changeling", name: "The Changeling — Shadows of Change", game: "TWW3", type: "lord-pack", appId: 3301110 },
    { id: "tww3-soc-yuan-bo", name: "Yuan Bo — Shadows of Change", game: "TWW3", type: "lord-pack", appId: 3301120 },
    { id: "tww3-soc-mother-ostankya", name: "Mother Ostankya — Shadows of Change", game: "TWW3", type: "lord-pack", appId: 3301130 },

    // Thrones of Decay — Lord Packs individuais
    { id: "tww3-tod-elspeth", name: "Elspeth von Draken — Thrones of Decay", game: "TWW3", type: "lord-pack", appId: 2325832 },
    { id: "tww3-tod-malakai", name: "Malakai Makaisson — Thrones of Decay", game: "TWW3", type: "lord-pack", appId: 2891710 },
    { id: "tww3-tod-tamurkhan", name: "Tamurkhan — Thrones of Decay", game: "TWW3", type: "lord-pack", appId: 2891700 },

    // Omens of Destruction — Lord Packs individuais
    { id: "tww3-ood-skulltaker", name: "Skulltaker — Omens of Destruction", game: "TWW3", type: "lord-pack", appId: 3130750 },
    { id: "tww3-ood-gorbad", name: "Gorbad Ironclaw — Omens of Destruction", game: "TWW3", type: "lord-pack", appId: 2574900 },
    { id: "tww3-ood-golgfag", name: "Golgfag Maneater — Omens of Destruction", game: "TWW3", type: "lord-pack", appId: 3130740 },

    // Tides of Torment — Lord Packs individuais
    { id: "tww3-tot-aislinn", name: "Aislinn — Tides of Torment", game: "TWW3", type: "lord-pack", appId: 3450960 },
    { id: "tww3-tot-sayl", name: "Sayl — Tides of Torment", game: "TWW3", type: "lord-pack", appId: 3450970 },
    { id: "tww3-tot-dechala", name: "Dechala — Tides of Torment", game: "TWW3", type: "lord-pack", appId: 3450980 },

    // Character Pack avulso
    { id: "tww3-bhashiva", name: "Bhashiva — Character Pack", game: "TWW3", type: "lord-pack", appId: 4399460 },

    // Lords of the End Times — Lord Packs individuais
    { id: "tww3-lotet-nagash", name: "Nagash — Lords of the End Times", game: "TWW3", type: "lord-pack", appId: 3589650 },
    { id: "tww3-lotet-thanquol", name: "Thanquol — Lords of the End Times", game: "TWW3", type: "lord-pack", appId: 3589660 },
    { id: "tww3-lotet-boris-todbringer", name: "Boris Todbringer — Lords of the End Times", game: "TWW3", type: "lord-pack", appId: 3589670 },
    { id: "tww3-lotet-glottkin", name: "The Glottkin — Lords of the End Times", game: "TWW3", type: "lord-pack", appId: 3589680 },

    { id: "tww3-free-content", name: "Free Content (Warhammer III updates)", game: "TWW3", type: "free", appId: null },
  ],

  factions: [
    { id: "empire", name: "The Empire" },
    { id: "dwarfs", name: "Dwarfs" },
    { id: "greenskins", name: "Greenskins" },
    { id: "vampire-counts", name: "Vampire Counts" },
    { id: "warriors-of-chaos", name: "Warriors of Chaos" },
    { id: "beastmen", name: "Beastmen" },
    { id: "wood-elves", name: "Wood Elves" },
    { id: "norsca", name: "Norsca" },
    { id: "high-elves", name: "High Elves" },
    { id: "dark-elves", name: "Dark Elves" },
    { id: "lizardmen", name: "Lizardmen" },
    { id: "skaven", name: "Skaven" },
    { id: "tomb-kings", name: "Tomb Kings" },
    { id: "vampire-coast", name: "Vampire Coast" },
    { id: "khorne", name: "Khorne" },
    { id: "nurgle", name: "Nurgle" },
    { id: "slaanesh", name: "Slaanesh" },
    { id: "tzeentch", name: "Tzeentch" },
    { id: "cathay", name: "Grand Cathay" },
    { id: "kislev", name: "Kislev" },
    { id: "ogre-kingdoms", name: "Ogre Kingdoms" },
    { id: "chaos-dwarfs", name: "Chaos Dwarfs" },
    { id: "bretonnia", name: "Bretonnia" },
    { id: "daemons-of-chaos", name: "Daemons of Chaos" },
    { id: "undead-legions", name: "Undead Legions" },
  ],

  lords: [
    // Chaos Dwarfs — Forge of the Chaos Dwarfs
    { id: "astragoth-ironhand", name: "Astragoth Ironhand", factionId: "chaos-dwarfs", packageId: "tww3-forge-of-chaos-dwarfs" },
    { id: "drazhoath-the-ashen", name: "Drazhoath the Ashen", factionId: "chaos-dwarfs", packageId: "tww3-forge-of-chaos-dwarfs" },
    { id: "zhatan-the-black", name: "Zhatan the Black", factionId: "chaos-dwarfs", packageId: "tww3-forge-of-chaos-dwarfs" },

    // Daemons of Chaos
    { id: "the-daemon-prince", name: "The Daemon Prince", factionId: "daemons-of-chaos", packageId: "tww3-base-upgrade" },

    // Dwarfs
    { id: "thorgrim-grudgebearer", name: "Thorgrim Grudgebearer", factionId: "dwarfs", packageId: "tww1-base" },
    { id: "grombrindal", name: "Grombrindal - The White Dwarf", factionId: "dwarfs", packageId: "tww1-free-content" },
    { id: "ungrim-ironfist", name: "Ungrim Ironfist", factionId: "dwarfs", packageId: "tww1-base" },
    { id: "belegar-ironhammer", name: "Belegar Ironhammer", factionId: "dwarfs", packageId: "tww1-king-and-warlord" },
    { id: "thorek-ironbrow", name: "Thorek Ironbrow", factionId: "dwarfs", packageId: "tww2-free-content" },
    { id: "malakai-makaisson", name: "Malakai Makaisson", factionId: "dwarfs", packageId: "tww3-tod-malakai" },

    // Grand Cathay
    { id: "miao-ying", name: "Miao Ying, the Storm Dragon", factionId: "cathay", packageId: "tww3-base-upgrade" },
    { id: "zhao-ming", name: "Zhao Ming, the Iron Dragon", factionId: "cathay", packageId: "tww3-base-upgrade" },
    { id: "yuan-bo", name: "Yuan Bo, the Jade Dragon", factionId: "cathay", packageId: "tww3-soc-yuan-bo" },
    { id: "bhashiva", name: "Bhashiva, the White Tiger", factionId: "cathay", packageId: "tww3-bhashiva" },

    // Greenskins
    { id: "grimgor-ironhide", name: "Grimgor Ironhide", factionId: "greenskins", packageId: "tww1-base" },
    { id: "azhag-the-slaughterer", name: "Azhag the Slaughterer", factionId: "greenskins", packageId: "tww1-base" },
    { id: "wurrzag", name: "Wurrzag da Great Green Prophet", factionId: "greenskins", packageId: "tww1-free-content" },
    { id: "skarsnik", name: "Skarsnik", factionId: "greenskins", packageId: "tww1-king-and-warlord" },
    { id: "grom-the-paunch", name: "Grom the Paunch", factionId: "greenskins", packageId: "tww2-warden-and-paunch" },
    { id: "gorbad-ironclaw", name: "Gorbad Ironclaw", factionId: "greenskins", packageId: "tww3-ood-gorbad" },

    // High Elves
    { id: "tyrion", name: "Tyrion", factionId: "high-elves", packageId: "tww2-base" },
    { id: "teclis", name: "Teclis", factionId: "high-elves", packageId: "tww2-base" },
    { id: "alith-anar", name: "Alith Anar", factionId: "high-elves", packageId: "tww2-free-content" },
    { id: "alarielle-the-radiant", name: "Alarielle the Radiant", factionId: "high-elves", packageId: "tww2-queen-and-crone" },
    { id: "eltharion-the-grim", name: "Eltharion the Grim", factionId: "high-elves", packageId: "tww2-warden-and-paunch" },
    { id: "imrik", name: "Imrik", factionId: "high-elves", packageId: "tww2-free-content" },
    { id: "aislinn", name: "Sea Lord Aislinn", factionId: "high-elves", packageId: "tww3-tot-aislinn" },

    // Khorne
    { id: "skarbrand", name: "Skarbrand the Exiled", factionId: "khorne", packageId: "tww3-base-upgrade" },
    { id: "skulltaker", name: "Skulltaker", factionId: "khorne", packageId: "tww3-ood-skulltaker" },
    { id: "arbaal-the-undefeated", name: "Arbaal the Undefeated", factionId: "khorne", packageId: "tww3-free-content" },

    // Kislev
    { id: "tzarina-katarin", name: "Tzarina Katarin", factionId: "kislev", packageId: "tww3-base-upgrade" },
    { id: "kostaltyn", name: "Kostaltyn", factionId: "kislev", packageId: "tww3-base-upgrade" },
    { id: "boris-ursus", name: "Boris Ursus", factionId: "kislev", packageId: "tww3-base-upgrade" },
    { id: "mother-ostankya", name: "Mother Ostankya", factionId: "kislev", packageId: "tww3-soc-mother-ostankya" },

    // Norsca
    { id: "wulfrik-the-wanderer", name: "Wulfrik the Wanderer", factionId: "norsca", packageId: "tww1-norsca" },
    { id: "throgg", name: "Throgg", factionId: "norsca", packageId: "tww1-norsca" },
    { id: "sayl-the-faithless", name: "Sayl the Faithless", factionId: "norsca", packageId: "tww3-tot-sayl" },

    // Nurgle
    { id: "kugath-plaguefather", name: "Ku'gath Plaguefather", factionId: "nurgle", packageId: "tww3-base-upgrade" },
    { id: "tamurkhan", name: "Tamurkhan the Maggot Lord", factionId: "nurgle", packageId: "tww3-tod-tamurkhan" },
    { id: "epidemius", name: "Epidemius", factionId: "nurgle", packageId: "tww3-free-content" },

    // Ogre Kingdoms
    { id: "greasus-goldtooth", name: "Greasus Goldtooth", factionId: "ogre-kingdoms", packageId: "tww3-ogre-kingdoms" },
    { id: "skrag-the-slaughterer", name: "Skrag the Slaughterer", factionId: "ogre-kingdoms", packageId: "tww3-ogre-kingdoms" },
    { id: "golgfag-maneater", name: "Golgfag Maneater", factionId: "ogre-kingdoms", packageId: "tww3-ood-golgfag" },

    // Skaven
    { id: "queek-headtaker", name: "Queek Headtaker", factionId: "skaven", packageId: "tww2-base" },
    { id: "skrolk", name: "Lord Skrolk", factionId: "skaven", packageId: "tww2-base" },
    { id: "tretch-craventail", name: "Tretch Craventail", factionId: "skaven", packageId: "tww2-free-content" },
    { id: "deathmaster-snikch", name: "Deathmaster Snikch", factionId: "skaven", packageId: "tww2-shadow-and-blade" },
    { id: "ikit-claw", name: "Ikit Claw", factionId: "skaven", packageId: "tww2-prophet-and-warlock" },
    { id: "throt-the-unclean", name: "Throt the Unclean", factionId: "skaven", packageId: "tww2-twisted-and-twilight" },
    { id: "thanquol", name: "Thanquol", factionId: "skaven", packageId: "tww3-lotet-thanquol" },

    // Slaanesh
    { id: "nkari", name: "N'Kari", factionId: "slaanesh", packageId: "tww3-base-upgrade" },
    { id: "dechala", name: "Dechala, the Denied One", factionId: "slaanesh", packageId: "tww3-tot-dechala" },
    { id: "masque-of-slaanesh", name: "The Masque of Slaanesh", factionId: "slaanesh", packageId: "tww3-free-content" },

    // The Empire
    { id: "karl-franz", name: "Emperor Karl Franz", factionId: "empire", packageId: "tww1-base" },
    { id: "volkmar-the-grim", name: "Volkmar the Grim", factionId: "empire", packageId: "tww1-grim-and-grave" },
    { id: "balthasar-gelt", name: "Balthasar Gelt", factionId: "empire", packageId: "tww1-base" },
    { id: "markus-wulfhart", name: "Markus Wulfhart", factionId: "empire", packageId: "tww2-hunter-and-beast" },
    { id: "elspeth-von-draken", name: "Elspeth von Draken", factionId: "empire", packageId: "tww3-tod-elspeth" },
    { id: "boris-todbringer", name: "Boris Todbringer", factionId: "empire", packageId: "tww3-lotet-boris-todbringer" },

    // Tzeentch
    { id: "kairos-fateweaver", name: "Kairos Fateweaver", factionId: "tzeentch", packageId: "tww3-base-upgrade" },
    { id: "the-changeling", name: "The Changeling", factionId: "tzeentch", packageId: "tww3-soc-the-changeling" },

    // Undead Legions
    { id: "nagash", name: "Nagash", factionId: "undead-legions", packageId: "tww3-lotet-nagash" },

    // Vampire Counts
    { id: "mannfred-von-carstein", name: "Mannfred von Carstein", factionId: "vampire-counts", packageId: "tww1-base" },
    { id: "helman-ghorst", name: "Helman Ghorst", factionId: "vampire-counts", packageId: "tww1-grim-and-grave" },
    { id: "heinrich-kemmler", name: "Heinrich Kemmler", factionId: "vampire-counts", packageId: "tww1-base" },
    { id: "vlad-von-carstein", name: "Vlad von Carstein", factionId: "vampire-counts", packageId: "tww1-free-content" },
    { id: "isabella-von-carstein", name: "Isabella von Carstein", factionId: "vampire-counts", packageId: "tww1-free-content" },
    { id: "neferata", name: "Neferata", factionId: "vampire-counts", packageId: "tww3-free-content" },

    // Warriors of Chaos
    { id: "archaon-the-everchosen", name: "Archaon the Everchosen", factionId: "warriors-of-chaos", packageId: "tww1-chaos-warriors" },
    { id: "sigvald-the-magnificent", name: "Prince Sigvald the Magnificent", factionId: "warriors-of-chaos", packageId: "tww1-chaos-warriors" },
    { id: "kholek-suneater", name: "Kholek Suneater", factionId: "warriors-of-chaos", packageId: "tww1-chaos-warriors" },
    { id: "valkia-the-bloody", name: "Valkia the Bloody", factionId: "warriors-of-chaos", packageId: "tww3-champions-of-chaos" },
    { id: "vilitch-the-curseling", name: "Vilitch the Curseling", factionId: "warriors-of-chaos", packageId: "tww3-champions-of-chaos" },
    { id: "belakor", name: "Be'lakor", factionId: "warriors-of-chaos", packageId: "tww3-base" },
    { id: "azazel", name: "Azazel", factionId: "warriors-of-chaos", packageId: "tww3-champions-of-chaos" },
    { id: "festus-the-leechlord", name: "Festus the Leechlord", factionId: "warriors-of-chaos", packageId: "tww3-champions-of-chaos" },
    { id: "the-glottkin", name: "The Glottkin", factionId: "warriors-of-chaos", packageId: "tww3-lotet-glottkin" },

    // Beastmen
    { id: "khazrak-one-eye", name: "Khazrak the One-Eye", factionId: "beastmen", packageId: "tww1-call-of-the-beastmen" },
    { id: "malagor-the-dark-omen", name: "Malagor the Dark Omen", factionId: "beastmen", packageId: "tww1-call-of-the-beastmen" },
    { id: "morghur-the-shadowgave", name: "Morghur the Shadowgave", factionId: "beastmen", packageId: "tww1-call-of-the-beastmen" },
    { id: "taurox-the-brass-bull", name: "Taurox the Brass Bull", factionId: "beastmen", packageId: "tww2-silence-and-fury" },

    // Bretonnia
    { id: "louen-leoncoeur", name: "King Louen Leoncoeur", factionId: "bretonnia", packageId: "tww3-free-content" },
    { id: "alberic-de-bordeleaux", name: "Alberic de Bordeleaux", factionId: "bretonnia", packageId: "tww3-free-content" },
    { id: "fay-enchantress", name: "Fay Enchantress", factionId: "bretonnia", packageId: "tww3-free-content" },
    { id: "repanse-de-lyonesse", name: "Repanse de Lyonesse", factionId: "bretonnia", packageId: "tww2-free-content" },

    // Dark Elves
    { id: "malekith", name: "Malekith", factionId: "dark-elves", packageId: "tww2-base" },
    { id: "morathi", name: "Morathi", factionId: "dark-elves", packageId: "tww2-base" },
    { id: "malus-darkblade", name: "Malus Darkblade", factionId: "dark-elves", packageId: "tww2-shadow-and-blade" },
    { id: "hellebron", name: "Crone Hellebron", factionId: "dark-elves", packageId: "tww2-queen-and-crone" },
    { id: "lokhir-fellheart", name: "Lokhir Fellheart", factionId: "dark-elves", packageId: "tww2-free-content" },
    { id: "rakarth", name: "Rakarth", factionId: "dark-elves", packageId: "tww2-free-content" },

    // Lizardmen
    { id: "mazdamundi", name: "Lord Mazdamundi", factionId: "lizardmen", packageId: "tww2-base" },
    { id: "kroq-gar", name: "Kroq-Gar", factionId: "lizardmen", packageId: "tww2-base" },
    { id: "tiktaqto", name: "Tiktaq'to", factionId: "lizardmen", packageId: "tww2-free-content" },
    { id: "tehenhauin", name: "Tehenhauin", factionId: "lizardmen", packageId: "tww2-prophet-and-warlock" },
    { id: "gor-rok", name: "Gor-Rok", factionId: "lizardmen", packageId: "tww2-free-content" },
    { id: "nakai-the-wanderer", name: "Nakai the Wanderer", factionId: "lizardmen", packageId: "tww2-hunter-and-beast" },
    { id: "oxyotl", name: "Oxyotl", factionId: "lizardmen", packageId: "tww2-silence-and-fury" },

    // Tomb Kings
    { id: "settra-the-imperishable", name: "Settra the Imperishable", factionId: "tomb-kings", packageId: "tww2-rise-of-tomb-kings" },
    { id: "khalida", name: "High Queen Khalida", factionId: "tomb-kings", packageId: "tww2-rise-of-tomb-kings" },
    { id: "khatep", name: "Grand Hierophant Khatep", factionId: "tomb-kings", packageId: "tww2-rise-of-tomb-kings" },
    { id: "arkhan-the-black", name: "Arkhan the Black", factionId: "tomb-kings", packageId: "tww2-rise-of-tomb-kings" },

    // Vampire Coast
    { id: "luthor-harkon", name: "Luthor Harkon", factionId: "vampire-coast", packageId: "tww2-curse-of-vampire-coast" },
    { id: "aranessa-saltspite", name: "Aranessa Saltspite", factionId: "vampire-coast", packageId: "tww2-curse-of-vampire-coast" },
    { id: "count-noctilus", name: "Count Noctilus", factionId: "vampire-coast", packageId: "tww2-curse-of-vampire-coast" },
    { id: "cylostra-direfin", name: "Cylostra Direfin", factionId: "vampire-coast", packageId: "tww2-curse-of-vampire-coast" },

    // Wood Elves
    { id: "orion", name: "Orion", factionId: "wood-elves", packageId: "tww1-realm-of-wood-elves" },
    { id: "durthu", name: "Durthu", factionId: "wood-elves", packageId: "tww1-realm-of-wood-elves" },
    { id: "sisters-of-twilight", name: "Sisters of Twilight", factionId: "wood-elves", packageId: "tww2-twisted-and-twilight" },
    { id: "drycha", name: "Drycha", factionId: "wood-elves", packageId: "tww1-realm-of-wood-elves" },
  ],
};
