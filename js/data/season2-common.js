/* Season 2 (Global, 16 Dec 2026): data shared by every class page.
   Official = read from NC's Global patch notes of 16 Dec 2026 (aion2.plaync.com, read the same day).
   KR = Korean client/community (KR runs months ahead); values there can differ from Global.
   Status flags: ok = official or published dataset, derived = our own merge, unv = early / unconfirmed. */
window.AION_S2 = {
  patchDate: "16 Dec 2026",
  patchUrl: "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2",
  reviewed: ["templar", "assassin", "gladiator", "ranger", "sorcerer", "spiritmaster", "chanter", "cleric", "brawler"],
  /* ---------- Skill icons: game icons, loaded from astralia.gg's CDN (private use). Put your own copies in assets/skills/<code>.webp to work offline. ---------- */
  iconBase: "https://cdn.astralia.gg/aion-2/skills/ICON_",
  icons: {
    "Vicious Strike": "TE_SKILL_001", "Pummel": "TE_SKILL_006", "Poach": "TE_SKILL_013", "Shield Smite": "TE_SKILL_010", "Judgment": "TE_SKILL_004", "Release trick": "TE_SKILL_004", "Buff column 5": "TE_SKILL_045", "Shadowstrike → Shadow Fall": "AS_SKILL_007", "Flash Rampage": "GL_SKILL_027",
    "Debilitating Smash": "TE_SKILL_025", "Warding Strike": "TE_SKILL_035", "Shield Rush": "TE_SKILL_015", "Annihilate": "TE_SKILL_028", "Punishment": "TE_SKILL_009", "Defiance": "CO_SKILL_002",
    "Fury": "TE_SKILL_Passive_008", "Doom Shield": "TE_SKILL_007", "Shield of Protection": "TE_SKILL_011", "Taunt": "TE_SKILL_012", "Second Skin": "TE_SKILL_018", "Grapple": "TE_SKILL_021",
    "Noble Armor": "TE_SKILL_022", "Comrade in Arms": "TE_SKILL_024", "Empyrean Lord’s Punishment": "TE_SKILL_029", "Nezekan’s Shield": "TE_SKILL_030", "Executing Blade": "TE_SKILL_041", "Battlefield Banner": "TE_SKILL_045", "Assault Fury": "CO_SKILL_003",
    "Quick Slice": "AS_SKILL_001", "Shadowstrike": "AS_SKILL_007", "Savage Roar": "AS_SKILL_009", "Ambush": "AS_SKILL_006", "Heart Gore": "AS_SKILL_035", "Storm Rampage": "AS_SKILL_034", "Whirlwind Slice": "AS_SKILL_019",
    "Flash Slice": "AS_SKILL_005", "Infiltrate": "AS_SKILL_036", "Shadow Fall": "AS_SKILL_020", "Insignia Explosion": "AS_SKILL_013", "Throw Shadowblade": "AS_SKILL_031", "Evasion Stance": "AS_SKILL_024",
    "Shadowstep": "AS_SKILL_014", "Shadow Walk": "AS_SKILL_016", "Aerial Bind": "AS_SKILL_026", "Smoke Bomb": "AS_SKILL_023", "Savage Fang": "AS_SKILL_025", "Spiral Slice": "AS_SKILL_022",
    "Triniel’s Dagger": "AS_SKILL_028", "Illusive Clone": "AS_SKILL_029", "Evasion Contract": "AS_SKILL_039", "Swift Contract": "AS_SKILL_037", "Apply Poison": "AS_SKILL_Passive_003"
  },

  outdatedNote: "This class has not been reviewed for Season 2 yet. Everything on this page is Season 1 data (researched up to 25 Nov 2026). The 16 Dec patch changed skills, Arcana, gear and the Daevanion boards for every class, so check the official notes before you spend resources.",

  /* ---------- In-game macro system (applies to every class) ---------- */
  macro: {
    how: [
      "<b>Hotkey columns.</b> Every quick-bar key holds up to 4 skills, stacked in rows 0–3 above the key. Row 0 (bottom) is checked first; if it is on cooldown or its condition is not met, the key fires row 1, then row 2, then row 3. One key = one small priority list.",
      "<b>Macros.</b> Skill window (K) › Macro › Add Macro. Each entry is a whole hotkey column (the icon shows its key, e.g. T or R), with its own delay in ms (default 10 ms). Up to 20 entries. The macro is linked to the column position, not the skill: change the column and the macro changes with it.",
      "Bind it under Esc › Key Settings › General › Gameplay › Macro. It runs while the key is held, goes through the entries top to bottom, weaves in basic attacks and loops. Entries that are on cooldown, lack MP or fail a condition are skipped.",
      "Manual input always wins over a running macro. That is why the skills with a timing decision stay in their own columns.",
      "Changing the skill preset stops a running macro. Some skills cannot be registered and some states block macros. Mouse buttons as macro keys do not work in AION 1 control mode.",
      "Skill Queue (skill reservation) on: inputs are not lost under lag (Abyss, sieges) but feel a little slower. Off: faster chaining on a stable connection. KR players keep it on for PvP and off for PvE dummy parsing."
    ],
    warn: "Korean top players mostly use hardware mouse macros (Razer / G HUB, “마매”) on top of the in-game macro. Those are third-party automation and against NC’s rules: the main setup uses in-game macros only; an optional Razer Synapse variant is listed separately with its risk. The slot layouts below are adapted from KR mouse-macro setups to the in-game system, so expect a few percent less than the KR parses.",
    sources: ["metabot.gg macro guide (6 Nov 2026)", "allthings.how hotbar priority and macro guides (Dec 2026)", "Inven KR Templar and Assassin boards (Nov–Dec 2026)"]
  },

  /* ---------- New Arcana (official Global values) ---------- */
  razer: {
    risk: "Hardware macros are a risk on your account. NC’s Code of Conduct forbids third-party programs and devices that act without your input. In Korea NC blocked Razer Synapse, Logitech G HUB and Corsair iCUE on 17 Dec 2025, lifted the block two hours later and since then says it detects <i>active macro use</i> instead of the program. There is no Global statement that allows Synapse macros. The variants below only fire a fixed sequence once per button press (no endless loop, no turbo), which is the closest to normal play, but the risk is still yours.",
    how: [
      "Synapse › your mouse › Customize: assign a side button to <b>Macro</b> and pick the macro.",
      "Playback: <b>Play once</b> for everything here. “Repeat while pressed” and “Toggle” keep firing even when a skill is not ready and drift out of sync with Shield Smite.",
      "In the macro editor, turn off <i>Record delay</i> and type the delays in by hand. Each key press is a key down, 30 ms, key up; the waits in the tables come after the key up.",
      "A Synapse macro cannot be stopped while it waits (Razer Insider), so keep each macro short: one chain, not a whole rotation.",
      "Synapse only presses keys, so it presses your hotkey columns and the column priority (row 0 first) still applies. A skill that must fire on its own needs a column where nothing below it can win. Your in-game macros stay as they are, as a fallback.",
      "The delays depend on your attack speed. Start with the values shown, then shorten them by 20–30 ms at a time on the training dummy until a cast gets skipped, and go one step back."
    ],
    sources: [
      ["KR", "Boosting-Ground · NC blocks Razer / Logitech / Corsair software in KR, reverted after two hours (Dec 2025)", "https://boosting-ground.com/aion-2/news/bot-crisis-gaming-ban-fail"],
      ["Data", "TheGamesWiki · Aion 2 macros and third-party programs (NC Code of Conduct, KR notices)", "https://thegameswiki.com/aion-2/wiki/macros-and-third-party-programs"],
      ["Data", "Razer Insider · macros cannot be interrupted during a delay (Synapse 4)", "https://insider.razer.com/razer-synapse-4-55/we-can-t-interrupt-macro-during-delay-in-razer-synapse-77650"]
    ]
  },
  arcana: {
    facts: [["6", "Arcana slots (new Scales slot)"], ["4 + 2", "One 4-piece and one 2-piece set at once"], ["×2", "XP needed and extraction points of the new cards"], ["Unique / Epic", "Only grades the new sets drop in"]],
    sets: [
      ["Punishing Overture (Punishment)", "+5 % PvE Damage Tolerance", "+100 PvE Attack and +5 % Boss Damage Boost while HP ≥ 70 %", "PvE damage"],
      ["Protected Soul (Protection)", "+5 % Restoration", "+10 % Status Effect Resist; at HP ≤ 30 % a shield that absorbs 10,000 damage for 5 s (2 min cooldown)", "PvP survival, progression tanking"],
      ["Indomitable Dedication (Indomitability)", "+5 % PvP Damage Tolerance", "When stunned, knocked down, airborne, grabbed, frozen or feared: +50 % PvP Damage Tolerance and +1,000 Crit Resist for 5 s (2 min 30 s cooldown)", "PvP vs CC"],
      ["Primal Vigor (Season 1)", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "keep as the 2-piece until new cards are rolled"],
      ["Magic Armor (Season 1)", "Restores 1,500 MP at MP ≤ 20 % (30 s)", "+1,000 PvE Defense at MP ≥ 50 %", "–"]
    ],
    // God stat per set and card, total on a Unique +5 card (base + enhancement). Read 23 Dec 2026 from the cards of the EU top 24 per class
    // (NCSoft character info, 1,268 cards): every copy of a card has the same god stat. Vigor and Magic have no Scales card.
    godDate: "23 Dec 2026",
    godParts: ["Chalice", "Parchment", "Compass", "Bell", "Mirror", "Scales"],
    godEffects: { Time: "Combat Speed", Space: "Movement Speed", Life: "HP", Destiny: "MP", Freedom: "Accuracy", Death: "Critical Hit", Justice: "Defense", Destruction: "Attack", Illusion: "Cooldown Reduction", Wisdom: "Double Chance" },
    godCards: [
      ["Punishment", "Punishing Overture · Season 2", [["Space", 30], ["Destiny", 30], ["Death", 30], ["Destruction", 30], ["Wisdom", 30], ["Destruction", 15, "Destiny", 15]]],
      ["Protection", "Protected Soul · Season 2", [["Time", 30], ["Life", 30], ["Freedom", 30], ["Justice", 30], ["Illusion", 30], ["Justice", 15, "Life", 15]]],
      ["Indomitability", "Indomitable Dedication · Season 2", [["Time", 30], ["Destiny", 30], ["Freedom", 30], ["Justice", 30], ["Wisdom", 30], ["Life", 15, "Destruction", 15]]],
      ["Vigor", "Primal Vigor · Season 1", [["Time", 25], ["Life", 25], ["Freedom", 25], ["Justice", 25], ["Illusion", 25], null]],
      ["Magic", "Magic Armor · Season 1", [["Space", 25], ["Destiny", 25], ["Death", 25], ["Destruction", 25], ["Wisdom", 25], null]]
    ],
    rules: [
      "Source: the new Transcendence dungeon Submerged Life Temple (Stage 1 needs 180k Combat Power, Stage 2 210k, Stage 3 240k). Drop rates rise with the stage.",
      "Transmute with up to 4 filters: 1 filter 10 Mysterious Crystals + 2 M Kina, 2 filters 30 + 5 M, 3 filters 50 + 8 M, 4 filters 70 + 11 M.",
      "New: skill redistribution on fully enhanced +5 cards, 2 Mysterious Crystals + 100,000 Kina per skill line. The god stat is fixed by set and card, so pick the set first and fix the skill lines afterwards.",
      "The new cards need twice the XP to level but also give twice the extraction points and XP when fed.",
      "Transcendence now has a guaranteed reward (Substance Change Voucher: Submerged Life Temple → Ancient Treasure Selection Chest) and a 1-hour time limit."
    ],
    krNote: "KR values differ: the Korean Punishment 4-piece gives +60 PvE Attack and +10 % PvE Damage Boost and the Protection 4-piece +5 % Weapon Damage Boost (Inven, AI-written tip post, 19 May 2026). KR also has 10 Arcana slots, so its usual “4 Protection + 4 Punishment + 2 Indomitable” cannot be copied to Global’s 6 slots. The recommendations on the class pages use the Global numbers above."
  },

  /* ---------- Marchutan Daevanion board ---------- */
  marchutan: {
    facts: [["153", "Nodes incl. start"], ["232", "Crystals for the full board"], ["0", "Skill-level nodes: stats only"], ["+10 %", "Weapon Damage Boost from the 4 corners"]],
    // [stat, total on a full board, nodes]
    stats: [
      ["Weapon Damage Boost", "+10 %", "4 (unique corners)"], ["Weapon Damage Tolerance", "+10 %", "4 (unique corners)"],
      ["Attack Bonus", "+110", "22"], ["Critical Hit", "+210", "21"], ["Accuracy Bonus", "+210", "21"],
      ["Block", "+210", "21"], ["Critical Hit Resist", "+210", "21"], ["Defense Bonus", "+1,100", "22"], ["HP", "+1,600", "16"],
      ["HP Increase", "+4 %", "4"], ["Endurance", "+4 %", "4"], ["Endurance Penetration", "+4 %", "4"], ["Regeneration", "+4 %", "4"], ["Regeneration Penetration", "+4 %", "4"]
    ],
    sources: [
      "Marchutan Fragment: Cradle of Nihility (Bound) drops with a 100 % chance in the new Expedition Cradle of Nihility, Normal (180k CP) and Hard (220k CP).",
      "Substance Morph turns the fragments into Daevanion Crystal: Marchutan (Bound), 1 crystal = 1 Marchutan point. Own pool, not shared with the white boards or Ariel.",
      "The same fragments can instead be morphed into Ariel Fragments of the Tier 1–3 Expeditions. Ariel Fragments now also drop on Exploration and Normal of Tier 1–3 Expeditions.",
      "Board needs Lv 45. Morph caps per week were not in the notes: check the counter on the Substance Morph screen."
    ],
    status: "Global notes only say “various stats”. Node counts and totals are from the Korean client data on astralia.gg (Templar board, marked KR-only before the patch). The board map is drawn from the astralia.gg planner layout (same board for every class)."
  },

  /* ---------- New gear (official) ---------- */
  gear: {
    levels: [["98", "Unique", "Expedition", "T4 Expedition gear (Cradle of Nihility)"], ["110", "Heroic", "Expedition", "Ancient Spirit Set (only some pieces drop so far; the rest comes with later Expeditions)"], ["118", "Heroic", "Crafting", "Noble Dragon / Horned Dragon Set"], ["126", "Heroic", "Crafting", "Splendent Noble Dragon / Horned Dragon Set"]],
    rules: [
      "Every set has weapon, guard, helm, pauldrons, top, legs, gloves, cloak, shoes, earrings, necklace and ring.",
      "Noble Dragon / Horned Dragon are made by Transfer Crafting from your Wise Dragon / Ebony Dragon pieces plus Wrathful Curse and Rampaging Fearsome Mind. The Splendent version also needs the Artisan’s Splendent piece.",
      "All Heroic gear has one extra Soul Binding line (6 instead of 5). Soul Binding now has Auto-Sync.",
      "Superior Transfer moves a Unique piece to Heroic (1 Transfer Stone (Heroic)); levels drop at thresholds, e.g. Unique Amp +5 → Heroic +20, Amp +1 → +16.",
      "Sync Stone (Bound) now works on Unique and Heroic, 100 % success. 2 Amplify Stones (Unique) → 1 Amplify Stone (Heroic).",
      "Ancient Spirit pieces can be swapped via Substance Change Voucher + Kina (e.g. breastplate + 10 M Kina → armor selection chest, fist + 30 M → weapon selection chest).",
      "Ludra’s Bracelet: 3 Substance Change Vouchers: Ludra + 5 M Kina (Sanctuary reward points: Easy 1, Normal 2, Hard 4 per cube, ×2 with Membership, 8 needed).",
      "Abyss shop: Fighting Spirit Belt (enhance with scrolls, morph to Unique), Potential Stone: Abyss (Heroic), Devotion Rune Chest.",
      "Nightmare shop: Unique Colossus Kaisinel’s Illusion; Stigma Shard limits in Nightmare and Shugo Festival shops 50 → 70 per character.",
      "Content is now gated by Combat Power, not item level: Cradle of Nihility Normal 180k / Hard 220k, older Hard Expeditions 120k."
    ]
  },

  /* ---------- What changed for all classes ---------- */
  common: [
    "Stagger skills, specialty 5: “−1 s on all cooldowns” → “−0.5 s on Mastery Skill cooldowns”.",
    "Assault skills (Assault Fury, Assault Ambush, …): up to +80 % Defense and All Element Tolerance for 5 s by targets hit, +50 % skill speed, cooldown reduction no longer applies.",
    "Block / Evasion / Defense stances (Shield of Protection, Evasion Stance, …): −0.1 s cooldown per successful defense.",
    "Heal-cut skills (Debilitating Smash, Apply Poison, …): stronger Incoming Heal reduction and a new HP-absorb reduction.",
    "Nightmare: in solo mode 50 % of Back Attack Damage Boost is added to Front Attack Damage Boost.",
    "New class Brawler (Fist): see the Brawler page."
  ]
};

// extra skill icons for every class (astralia.gg CDN codes, read 17 Dec 2026). Names with ' and ’ are both looked up.
window.AION_S2.icons2 = {"Aerial Snare": "GL_SKILL_015", "Ankle Slice": "GL_SKILL_020", "Armor of Balance": "GL_SKILL_013", "Assault Strike": "CO_SKILL_003", "Attack Preparation": "GL_SKILL_Passive_005", "Blade Toss": "GL_SKILL_008", "Blood Absorption": "GL_SKILL_Passive_003", "Crushing Wave": "GL_SKILL_005", "Defiance": "CO_SKILL_002", "Destructive Impulse": "GL_SKILL_Passive_007", "Experienced Counterstrike": "GL_SKILL_Passive_008", "Focused Block": "GL_SKILL_011", "Forced Fall": "GL_SKILL_016", "Forced Restraint": "GL_SKILL_043", "Fracturing Rush": "GL_SKILL_045", "Identify Weakness": "GL_SKILL_Passive_004", "Impact Hit": "GL_SKILL_Passive_006", "Keen Strike": "GL_SKILL_002", "Leaping Slam": "GL_SKILL_019", "Lifestealing Blade": "GL_SKILL_034", "Lunge Stance": "GL_SKILL_040", "Mocking Blade": "GL_SKILL_028", "Murderous Burst": "GL_SKILL_Passive_010", "Overhead Slam": "GL_SKILL_017", "Protection Armor": "GL_SKILL_Passive_002", "Rage Burst": "GL_SKILL_039", "Rending Blow": "GL_SKILL_001", "Ruinous Blow": "GL_SKILL_010", "Rush Strike": "GL_SKILL_036", "Survival Stance": "GL_SKILL_Passive_001", "Survival Willpower": "GL_SKILL_Passive_009", "Sword Aura Rampage": "TE_SKILL_034", "Tenaciousness": "GL_SKILL_038", "Wave Armor": "GL_SKILL_041", "Wrath Wave": "GL_SKILL_007", "Zikel's Blessing": "GL_SKILL_024", "Ambush Kick": "RA_SKILL_012", "Arrow Scattershot": "RA_SKILL_033", "Arrow Storm": "RA_SKILL_026", "Assault Smite": "CO_SKILL_003", "Bow of Blessing": "RA_SKILL_030", "Burst Arrow": "RA_SKILL_008", "Concentrated Fire": "RA_SKILL_Passive_003", "Deadshot": "RA_SKILL_002", "Drill Dart": "RA_SKILL_005", "Ensnaring Trap": "RA_SKILL_018", "Explosion Trap": "RA_SKILL_017", "Explosive Arrow": "RA_SKILL_023", "Focused Eye": "RA_SKILL_Passive_001", "Gale Arrow": "RA_SKILL_011", "Griffon Arrow": "RA_SKILL_006", "Hunter's Resolve": "RA_SKILL_Passive_011", "Hunter's Soul": "RA_SKILL_Passive_007", "Illusory Arrow": "RA_SKILL_015", "Marking Shot": "RA_SKILL_031", "Melee Fire": "RA_SKILL_Passive_013", "Mother Nature's Breath": "RA_SKILL_035", "Revitalization Contract": "AS_SKILL_Passive_009", "Rooting Eye": "RA_SKILL_Passive_008", "Sealing Arrow": "RA_SKILL_016", "Snare Shot": "RA_SKILL_013", "Snipe": "RA_SKILL_001", "Stealth": "RA_SKILL_019", "Supporting Fire": "RA_SKILL_038", "Suppressing Arrow": "RA_SKILL_007", "Tempest Shot": "RA_SKILL_034", "Unyielding Resolve": "RA_SKILL_Passive_012", "Vaizel's Authority": "RA_SKILL_022", "Vigilant Eye": "RA_SKILL_Passive_004", "Wind Vigor": "RA_SKILL_Passive_006", "Absorb Essence": "SO_SKILL_Passive_001", "Arctic Armor": "SO_SKILL_021", "Assault Bombardment": "CO_SKILL_003", "Bittercold Wind": "SO_SKILL_025", "Blaze": "SO_SKILL_005", "Cold Snap": "SO_SKILL_Passive_003", "Cold Storm": "SO_SKILL_019", "Curse: Tree": "SO_SKILL_014", "Delayed Explosion": "SO_SKILL_032", "Divine Burst": "SO_SKILL_036", "Element Enhancement": "SO_SKILL_040", "Fire Mark": "SO_SKILL_Passive_002", "Fire Wall": "SO_SKILL_039", "Firestorm": "SO_SKILL_004", "Flame Arrow": "SO_SKILL_020", "Flame Scattershot": "SO_SKILL_001", "Frost": "SO_SKILL_015", "Frost Burst": "SO_SKILL_022", "Glacial Smite": "SO_SKILL_012", "Grace of Enhancement": "SO_SKILL_Passive_007", "Grace of Resistance": "SO_SKILL_038", "Hellfire": "SO_SKILL_006", "Hibernation": "SO_SKILL_041", "Ice Chain": "SO_SKILL_009", "Lumiel's Space": "SO_SKILL_027", "Robe of Cold": "SO_SKILL_Passive_005", "Robe of Earth": "SO_SKILL_Passive_006", "Robe of Flame": "SO_SKILL_Passive_004", "Soul Freeze": "SO_SKILL_013", "Steel Barrier": "SO_SKILL_016", "Vitality Evaporation": "SO_SKILL_Passive_008", "Winter's Shackles": "SO_SKILL_011", "Winter's Illusion": "SO_SKILL_011", "Wish of Concentration": "SO_SKILL_028", "Assault Shock": "CO_SKILL_003", "Barrier Spell": "CH_SKILL_044", "Blessing of Life": "CH_SKILL_Passive_012", "Crossguard": "CH_SKILL_Passive_002", "Dark Crush": "CH_SKILL_010", "Earth's Promise": "CH_SKILL_Passive_010", "Ensnaring Mark": "CH_SKILL_023", "Focused Defense": "CH_SKILL_014", "Fracturing Blow": "CH_SKILL_043", "Guardian Blessing": "CH_SKILL_042", "Gust Rampage": "CH_SKILL_030", "Healing Touch": "CH_SKILL_017", "Heat Wave Blow": "CH_SKILL_015", "Impactful Crush": "CH_SKILL_006", "Impeding Authority": "CH_SKILL_024", "Incandescent Blow": "CH_SKILL_004", "Inspiring Spell": "CH_SKILL_Passive_011", "Marchutan's Wrath": "CH_SKILL_033", "Obliterate": "CH_SKILL_022", "Onslaught": "CH_SKILL_001", "Power of the Storm": "CH_SKILL_025", "Protection Circle": "CH_SKILL_Passive_001", "Raging Spell": "CH_SKILL_Passive_007", "Recuperation": "CH_SKILL_013", "Rushing Smash": "CH_SKILL_009", "Spinning Strike": "CH_SKILL_029", "Tremor Crush": "CH_SKILL_021", "Undefeated Mantra": "CH_SKILL_019", "Wave Blow": "CH_SKILL_008", "Wind's Promise": "CH_SKILL_Passive_008", "Absolution": "CL_SKILL_028", "Assault Mark": "CO_SKILL_003", "Benevolence": "CL_SKILL_016", "Bolt": "CL_SKILL_006", "Chain of Torment": "CL_SKILL_007", "Condemnation": "CL_SKILL_035", "Debilitating Mark": "CL_SKILL_008", "Divine Aura": "CL_SKILL_015", "Earth Punishment": "CL_SKILL_040", "Earth's Grace": "CL_SKILL_Passive_008", "Earth's Retribution": "CL_SKILL_001", "Empyrean Lord's Grace": "CL_SKILL_Passive_012", "Empyrean Lords' Benediction": "CL_SKILL_Passive_002", "Heal Block": "CL_SKILL_Passive_005", "Healing Enhancement": "CL_SKILL_Passive_003", "Healing Light": "CL_SKILL_010", "Immortal Veil": "CL_SKILL_Passive_011", "Judgment Thunder": "CL_SKILL_004", "Light of Protection": "CL_SKILL_041", "Light of Regeneration": "CL_SKILL_009", "Lightning Strike Scattershot": "CL_SKILL_037", "Noble Aura": "CL_SKILL_046", "Power Burst": "CL_SKILL_027", "Prayer of Amplification": "CL_SKILL_044", "Prayer of Concentration": "CL_SKILL_Passive_006", "Radiant Benediction": "CL_SKILL_Passive_007", "Radiant Recovery": "CL_SKILL_012", "Root": "CL_SKILL_019", "Salvation": "CL_SKILL_026", "Summon Resurrection": "CL_SKILL_039", "Voice of Doom": "CL_SKILL_029", "Warm Benediction": "CL_SKILL_Passive_001", "Yustiel's Power": "CL_SKILL_042", "Ascending Blow": "GT_SKILL_016", "Chain Fist": "GT_SKILL_042", "Cold Shock": "EL_SKILL_001", "Combustion": "EL_SKILL_004", "Command: Proxy": "EL_SKILL_017", "Consecutive Countercurrent": "EL_SKILL_Passive_013", "Corrode": "EL_SKILL_Passive_012", "Cry of Terror": "EL_SKILL_008", "Cursed Cloud": "EL_SKILL_022", "Dimensional Control": "EL_SKILL_033", "Discharge Energy": "GT_SKILL_039", "Dominance": "GT_SKILL_Passive_004", "Element Unification": "EL_SKILL_Passive_008", "Elemental Fusion": "EL_SKILL_030", "Enhance: Spirit's Benediction": "EL_SKILL_019", "Exploding Fist": "GT_SKILL_020", "Ferocity": "GT_SKILL_028", "Flame Blessing": "EL_SKILL_037", "Flash Step": "GT_SKILL_046", "Flurry": "GT_SKILL_001", "Full Force": "GT_SKILL_037", "Ground Smash": "GT_SKILL_009", "Hold the Line": "GT_SKILL_Passive_001", "Impact Blow": "GT_SKILL_Passive_008", "Jointstrike: Corrode": "EL_SKILL_015", "Jointstrike: Curse": "EL_SKILL_014", "Jointstrike: Destructive Attack": "EL_SKILL_024", "Kaisinel's Power": "EL_SKILL_036", "Lightweight": "GT_SKILL_Passive_010", "Magic Block": "EL_SKILL_026", "Massive Rage": "GT_SKILL_Passive_007", "Mental Conversion": "GT_SKILL_Passive_003", "Mental Focus": "EL_SKILL_Passive_006", "Phantom": "GT_SKILL_033", "Pulverize": "GT_SKILL_031", "Quake": "GT_SKILL_030", "Rampage": "GT_SKILL_013", "Rampage Boost": "GT_SKILL_Passive_005", "Rapid Scattershot": "EL_SKILL_034", "Roundhouse": "GT_SKILL_004", "Seize Magic": "EL_SKILL_023", "Sever Bloodstream": "GT_SKILL_032", "Shatter Frontline": "GT_SKILL_Passive_002", "Shoulder Tackle": "GT_SKILL_023", "Siphon": "EL_SKILL_006", "Soul's Cry": "EL_SKILL_007", "Spirit Communion": "EL_SKILL_Passive_007", "Spirit Protection": "EL_SKILL_Passive_002", "Spirit Revitalization": "EL_SKILL_Passive_011", "Spirit Strike": "EL_SKILL_Passive_004", "Spirit's Descent": "EL_SKILL_Passive_003", "Summon: Ancient Spirit": "EL_SKILL_025", "Summon: Earth Spirit": "EL_SKILL_013", "Summon: Fire Spirit": "EL_SKILL_010", "Summon: Water Spirit": "EL_SKILL_011", "Summon: Wind Spirit": "EL_SKILL_012", "Surging Cleave": "GT_SKILL_029", "Sweeping Kick": "GT_SKILL_017", "Time Bomb": "GT_SKILL_040", "Typhoon Flurry": "GT_SKILL_025", "Unstoppable": "GT_SKILL_036", "Whirlwind": "GT_SKILL_007", "Assault Blow": "CO_SKILL_003", "Assault Terror": "CO_SKILL_003"};
// a few names exist in two classes with different icons
window.AION_S2.classIcons = { brawler: { "Focused Block": "GT_SKILL_035", "Impact Hit": "GT_SKILL_Passive_006", "Revitalization Contract": "GT_SKILL_Passive_009" } };

/* Changes from Season 1 to Season 2 that apply to every class, per tab (official notes 16 Dec 2026). Class-specific lines live in each class file. */
window.AION_S2.changelog = {
  skills: [
    "Stagger-exclusive skills, specialty 5: “−1 s on all cooldowns” became “−0.5 s on Mastery Skill cooldowns”.",
    "Assault skills (Assault Strike, Fury, Ambush, Smite, Bombardment, Terror, Shock, Mark): Defense and All Element Tolerance up to +80 % for 5 s by targets hit (was Defense +20 %), +50 % skill speed, cooldown reduction no longer applies.",
    "Block / Evasion / Defense skills (Focused Block, Shield of Protection, Evasion Stance, Focused Defense): −0.1 s cooldown per successful defense.",
    "Heal-cut skills (Blade Toss, Debilitating Smash, Apply Poison, Marchutan’s Wrath, Sever Bloodstream, Drill Dart, Firestorm, Jointstrike: Curse, Heal Block, Voice of Doom): stronger Incoming Heal reduction and a new HP-absorb reduction.",
    "Sorcerer, Spiritmaster and Cleric attack skills now deal elemental damage (All Element Damage Boost and Tolerance matter).",
    "Many “−1 s to all cooldowns” specialties now only shorten their own skill (Lunge Stance, Vaizel’s Authority, Evasion Contract).",
    "Macros: no change to the in-game macro system in Season 2."
  ],
  gear: [
    "New item levels: 98 T4 Expedition (Unique), 110 Ancient Spirit (Heroic, Expedition), 118 Noble / Horned Dragon (Heroic, crafted), 126 Splendent Noble / Horned Dragon. Season 1 best-in-slot (Splendent Wise / Ebony Dragon Lord) is now the crafting base.",
    "Every Heroic piece has a 6th Soul Binding line.",
    "Superior Transfer moves Unique gear to Heroic (1 Heroic Transfer Stone; some enhancement levels drop). Sync Stones work on Unique and Heroic, 100 % success.",
    "Ludra’s Bracelet: 3 Substance Change Vouchers: Ludra + 5 M Kina (Sanctuary). Fighting Spirit Belt in the Abyss shop.",
    "Entry to Expeditions and Transcendence is gated by Combat Power instead of item level.",
    "Battleground gear is still equalized (no change in the notes)."
  ],
  stigmas: [
    "Stigma Shard limit in the Nightmare and Shugo Festival shops: 50 → 70 per character (+40 shards).",
    "No new slot and no stigma levels 21–25 on Global; those stay KR-only.",
    "Several stigmas changed their specialties; changed ones are marked S2 in the effect cards."
  ],
  arcana: [
    "New sets from Submerged Life Temple: Punishing Overture, Protected Soul, Indomitable Dedication (Unique and Epic only).",
    "New 6th slot: Scales. You now run one 4-piece and one 2-piece set.",
    "New cards need twice the XP and give twice the extraction points. Transmute filters: up to 4 (10–70 Mysterious Crystals + 2–11 M Kina).",
    "Skill redistribution on +5 cards: 2 Mysterious Crystals + 100,000 Kina per skill.",
    "Season 1 Vigor / Magic cards still work as the 2-piece set; their 4-piece is replaced by the new sets."
  ],
  daevanion: [
    "New board: Marchutan. Own pool, stats only, points from Expedition rewards.",
    "The white boards (Nezekan, Zikel, Vaizel, Triniel), Azphel and Ariel are unchanged."
  ],
  pets: ["No pet or Genus changes in the Season 2 notes."],
  pantheon: ["Nightmare shop now sells Rare and Legendary Statues and a second Unique Colossus, Kaisinel’s Illusion (19,000 Phantasmal Fragments).", "Kaisinel’s Illusion has the same 45 Destruction and 45 Time as the Season 1 Colossus Zikel’s Apparition, but Wisdom instead of Justice. Wisdom is on almost every PvE priority list, Justice on none, so it is the better Nightmare Colossus for most builds."],
  abyss: [
    "Base Abyss time for Lower and Outer Abyss: 1 hour per character per week. Rift Stones from the Wind Breeze Merchants (Lower 6, Outer 2 per server per week, 10,000 Kina).",
    "The 3× Abyss Points event in the Outer Abyss ended. Abyss Points over the limit: +5 % more once you reach 100 %.",
    "Command Merchant in the Outer Abyss (Outer-only Commands, 12 per server).",
    "Ranking seasons: two halves of six weeks; fewer Rank Points needed per rank.",
    "Abyss Corridors: keys from Artifact Siege (2 per corridor won, 1 per corridor lost), entered from the stronghold, 5 minutes.",
    "Abyss shop: Fighting Spirit Belt (+ enhance scrolls), Heroic Potential Stone, Devotion Rune Chest, Tribunus skins."
  ]
};
window.AION_S2.bf = {
  title: "Stormslumber Snowfield",
  facts: [["Flags", "Capture the enemy flag, defend your own"], ["New", "Replaces Odyle Shard Cradle in Season 2"], ["Equal", "Gear stays equalized"], ["Team", "Roles: carrier, escort, defender"]],
  note: "Season 2 replaced the 10v10 Shard Catalyst map with Stormslumber Snowfield, a capture-the-flag battleground. No Global build guide exists yet, so every Battlefield setup on this site is our derivation from the PvP build, tuned for the flag roles (carry, escort, defend)."
};
