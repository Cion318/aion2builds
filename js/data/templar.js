/* Templar content. Status flags used in the UI:
   ok = published by a top-player guide / dataset, derived = our own merge of several sources, unv = not verified / unknown */
window.AION_CLASSES = window.AION_CLASSES || {};
window.AION_CLASSES.templar = {
  name: "Templar",
  tagline: "Sword-and-shield tank and party buffer. Season 2: damage comes from chaining Judgment charges after Shield Smite (Power of Judgment), survivability from Block, Endurance and Status Resist.",
  updated: "2026-12-16",
  modes: {
    pve: { label: "PvE", intro: "Judgment chain for boss and dungeon damage while staying a tank: Shield Smite resets and opens Judgment every 7 s, three chained casts give Power of Judgment, Fury turns every block into party damage.",
      facts: [["20", "Target level: Judgment, Vicious Strike, Punishment"], ["3 (+2)", "Judgment charges per Shield Smite window"], ["~1000", "Block target (feeds Fury and the Shield of Protection reset)"], ["5", "Stigma slots on Global"]],
      loop: ["<span class=\"tag s2\">S2</span> Shield Smite (7 s) resets Judgment and opens it for 5 s; Doom Shield and a Block with Shield of Protection (Lv 15) do the same. Warding Strike and Shield Rush no longer open it", "<span class=\"tag s2\">S2</span> Fire Judgment’s 3 charges (5 with specialty 5) back to back inside 3 s: +25–100 % chain damage, and 3 chained casts give Power of Judgment (+20 % Attack, +10 % Front Attack Damage Boost, 10 s)", "Hold Vicious Strike on left click: +100 MP per hit, −1 s Warding Strike", "<span class=\"tag s2\">S2</span> Punishment is instant now and goes into a macro; by hand: Doom Shield, Shield of Protection, Taunt", "Use the built-in macro (see Season 2 tab). Never a mouse macro: NCSoft bans for that"] },
    pvp: { label: "PvP", intro: "Same Judgment core, but every slot is spent on not being locked down: Status Resist, Block and Damage Tolerance, plus Debilitating Smash for heal reduction and Doom Shield (opens Judgment) or Shield Rush to stay on the target.",
      facts: [["20", "Survival Willpower first (CC chains)"], ["~1000", "Block target, ~1400 buffed"], ["~66 %", "Status Resist (SolAshur profile)"], ["−75 %", "Incoming heal with Debilitating Smash (S2)"]],
      loop: ["Open with Doom Shield (opens Judgment) or Shield Rush (gap only since S2): melee gets kited", "Debilitating Smash: −75 % incoming heals and −37.5 % absorb since S2", "Let burst hit Shield of Protection: a Block reopens Judgment (Lv 15)", "Keep Survival Willpower and Impact Hit high: they decide CC trades", "Annihilate only on a CC’d target; Doom Shield resets it"] },
    bf: { label: "Battlefield", intro: "Season 2 Battlefield is Stormslumber Snowfield, a flag-capture mode (the Shard Catalyst map ended on 16 Dec). Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork.",
      facts: [["Flags", "Stormslumber Snowfield: capture the enemy flag, protect yours"], ["S2", "New Battlefield map since 16 Dec"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
      loop: ["Grapple pulls up to four enemies together and roots them: stop flag carriers and set up your team’s AoE", "Guard your own flag and peel for your carrier; tank space, do not chase kills", "Comrade in Arms shares damage with an ally and heals at the end", "Shield Smite AoE stun and Annihilate (AoE knockdown at 20) stop a flag run", "Check the system tab in chat: it tells you what the mode equalized"] }
  },

  /* ---------------- SKILLS ---------------- */
  skills: {
      patchTitle: "Season 2 · 16 Dec 2026 (Global).",
      patch: ["Judgment: +30 % PvE / +10 % PvP damage, 3 charges on a 7 s recharge, only usable 5 s after Shield Smite, Doom Shield or a Shield of Protection Block. Specialty 3 = chain bonus +25–100 %, 4 = +30 % Skill Crit, 5 = +2 uses and Power of Judgment.", "Shield Smite 7 s and resets Judgment; Warding Strike 45 s and Shield Rush no longer open Judgment; Punishment instant; Fury 0.5 % per level. Full list, skill bar and macros: Season 2 tab."],
    // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
    active: [
      ["Judgment", "20", "20", ["Chain bonus +25–100 % when cast consecutively (spec 3)", "+30 % Skill Crit (spec 4)", "+2 consecutive uses, Power of Judgment (spec 5, Lv 16)"], ["+30 % Skill Crit (spec 4)", "+2 consecutive uses, Power of Judgment (spec 5)", "Chain bonus (spec 3)"], "<span class=\"tag s2\">S2</span> 3 charges, 7 s recharge, usable 5 s after Shield Smite / Doom Shield / a Shield of Protection Block. Spend the charges back to back."],
      ["Pummel", "20", "20", ["−1 s Punishment cooldown per hit (Leonis, trueeevil)", "Up to +12 % damage vs few targets", "Punishing Strike: extra damage (SolAshur: absorb 3 % HP)"], ["Punishing Strike absorbs 3 % HP", "Up to +12 % damage vs few targets", "Punishing Strike: extra damage"], "Filler. Keep it out of the Judgment macro or Punishing Strike eats the window."],
      ["Vicious Strike", "20 (min 16)", "16", ["+50 % multi-hit", "−1 s Warding Strike cooldown (S2: was −2 s)", "Threatening Blow chain"], ["−1 s Warding Strike cooldown", "Threatening Blow chain", "+50 % multi-hit"], "Basic attack, returns 100 MP per hit."],
      ["Punishment", "20 (min 16)", "20", ["+50 % Multi-Hit on hit (spec 3, S2)", "Ignores Block and Evasion, crits (Lv 16)", "Damage over time (~+50 % extra)"], ["Ignores Block and Evasion, crits", "+50 % Multi-Hit on hit", "Absorb 10 % HP or mobile cast"], "<span class=\"tag s2\">S2</span> Instant cast now (no charging), put it in a macro. Whether the old full-charge Executor buff still exists is not stated: unconfirmed."],
      ["Warding Strike", "12–16", "16", ["−5 s cooldown", "+10 % PvE tolerance for the party (Lv 16)", "+100 Block while warding"], ["−5 s cooldown", "+100 Block while warding", "+5 % PvP tolerance for the party"], "<span class=\"tag s2\">S2</span> Cooldown 45 s and it no longer opens Judgment: a defensive heal now, lower priority."],
      ["Annihilate", "16 (20 for AoE)", "16–20", ["+100 % damage vs bosses with Incapacitated Immunity", "−10 s cooldown", "+50 % multi-hit"], ["+20 % knockdown chance", "−10 s cooldown", "+50 % multi-hit"], "Only on stunned or downed targets. Doom Shield resets it. At 20 it becomes an AoE knockdown."],
      ["Shield Smite", "16–20", "16–20", ["50 % chance to trigger Debilitating Smash", "+20 % stun chance (spec 4, S2: replaces −2 s)"], ["+1 s stun", "+20 % stun chance", "AoE stun (Lv 16)"], "<span class=\"tag s2\">S2</span> Core skill: 7 s cooldown, resets Judgment and opens it for 5 s. 60 % stun chance (always on NPCs)."],
      ["Debilitating Smash", "12", "15–20", ["+3 s Debilitate (−25 % Defense)", "Ignores Block and Evasion as multi-hit"], ["−75 % incoming heal and −37.5 % absorb during Debilitate (S2)", "+3 s Debilitate", "Ignore Block/Evasion or 30 % stun"], "A must in PvP for the heal reduction."],
      ["Shield Rush", "12", "12–16", ["+10 m range", "−10 s cooldown"], ["+10 m range", "−10 s cooldown", "+25 % stun chance (Lv 16)"], "<span class=\"tag s2\">S2</span> Gap closer and +200 Block; no longer opens Judgment."],
      ["Poach", "12", "12–16", ["Jumps to targets with Incapacitated Immunity", "Cooldown reset on kill (farming)"], ["−20 % target Status Resist for 5 s", "Shield 10 % Max HP every 15 s or cooldown reset", "50 % stun (Lv 16)"], "Pulls a target up to 20 m, 75 % root chance."],
      ["Defiance", "8–12", "16", ["Restores 20 % HP"], ["Restores 20 % HP", "+50 % PvE / +25 % PvP tolerance during Tenacity (Lv 16)"], "Breaks CC, then 5 s CC immunity."],
      ["Flash Rampage", "12 (optional)", "skip", ["Multi-hit; KR top players put it back into the buff macro after the rework (60 % of Compass cards)"], ["No use in PvP"], "<span class=\"tag s2\">S2</span> KR top players use it again (60 % of Compass cards); reason not documented (unconfirmed)."]
    ],
    passive: [
      ["Fury", "20+", "20", "<span class=\"tag s2\">S2</span> Now 0.5 % PvE (0.25 % PvP) Damage Boost per level from Lv 1 (was 5.5 % at Lv 1): every extra level counts. Every block gives you and the party 20 s of damage. Look for +1 on Arcana, gear and Daevanion."],
      ["Impact Hit", "15–18", "15–20", "Chance for impact CC (stun, knockdown) and some Double Chance. One of the two top PvP passives."],
      ["Insulting Roar", "15–18", "15", "Double enmity and attack on frontal hits. The enmity part does nothing in PvP."],
      ["Punishing Benediction", "15", "15", "+100 Crit and 50 % chance for extra damage, 1 s cooldown."],
      ["Survival Willpower", "5–10", "20", "Status effect resist. In PvP max it first so CC chains cannot remove you."],
      ["Ironclad Defense", "14–15", "15–20", "Defense +7 % and Endurance. Core of the Endurance variant."],
      ["Enhance Health", "14–15", "15", "+HP and +7.5 % Max HP, more incoming healing."],
      ["Block Pain", "5–14", "14–15", "PvP damage tolerance for 10 s after being hit."],
      ["Guarding Seal", "5–15", "15", "Shield below 50 % HP, 1 min cooldown."],
      ["Warding Shield", "5–15", "15", "Blocks heal you. Lowest priority."]
    ],
    levelOrder: "Season 2 order: Judgment, Vicious Strike, Punishment to 20 · Shield Smite 16–20 · Pummel 16–20 · Annihilate 16 · Warding Strike 12–16 · the rest 12. Keep separate skill presets for PvE and PvP.",
    later: ["Season 2 brought the KR/TW Judgment rework and the instant Punishment to Global on 16 Dec (see Season 2 tab)", "KR stigma levels 21–25 and a sixth stigma slot are still KR-only"],
    bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Annihilate at 20 is an AoE knockdown (SolAshur, aion2-guides): the best follow-up after Grapple or Shield Smite AoE stun.", "Shield Smite Lv 16 AoE stun and Warding Strike’s +5 % PvP tolerance for the party are the team picks.", "Whether skill levels from Daevanion, Arcana and gear carry into Battlefield is not documented. Treat the levels as targets for open-world PvP."]
  },

  /* ---------------- STIGMAS ---------------- */
  stigmas: {
    cost: [[5, 5], [10, 15], [15, 35], [20, 75]],   // [level, cumulative shards] per stigma
    effects: {
      "Doom Shield": [["S2", "Resets Judgment, opens it for 5 s; cooldown 30 → 45 s"], ["5", "Resets Annihilate"], ["10", "+200 Block for 5 s"], ["15", "Cooldown reset on kill"], ["20", "+25 % knockdown chance"]],
      "Battlefield Banner": [["5", "+10 % multi-hit"], ["10", "+10 % Weapon Damage Boost"], ["15", "+20 % attack from Defense"], ["20", "−30 s cooldown"]],
      "Empyrean Lord’s Punishment": [["5", "Up to +20 % damage vs few targets"], ["10", "+50 stagger damage"], ["15", "+10 % PvE / +5 % PvP damage for 10 s"], ["20", "+25 % stun chance"]],
      "Taunt": [["5", "Shrink: −10 % PvE / −5 % PvP damage tolerance on target"], ["10", "+10 % Shrink attack reduction"], ["15", "−5 s cooldown"], ["20", "+2 s Taunt, +5 s Shrink"]],
      "Shield of Protection": [["5", "+1 consecutive use"], ["10", "Move while active"], ["15", "S2: resets Judgment and opens it for 5 s on a Block"], ["20", "S2: +1 consecutive cast"], ["S2", "−0.1 s cooldown per Block"]],
      "Noble Armor": [["5", "+5 % Defense"], ["10", "Insulting Roar ×1.5"], ["15", "Fury ×1.5"], ["20", "+10 % incoming healing"]],
      "Nezekan’s Shield": [["5", "+20 % element tolerance"], ["10", "+2 s shield duration"], ["15", "+20 % PvE / +10 % PvP tolerance"], ["20", "20 % HP when the shield ends"]],
      "Comrade in Arms": [["5", "25 % HP once below 25 % HP"], ["10", "Guarding Seal ×1.5"], ["15", "Block Pain ×1.5"], ["20", "50 % of caster HP at the end"]],
      "Executing Blade": [["5", "−15 s cooldown"], ["10", "Exposed 5 s (−30 % Defense)"], ["15", "Critical hit"], ["20", "+30 % damage vs Impact status"]],
      "Grapple": [["?", "Pulls up to four enemies within 7 m and roots them for 3 s (Xia). Level breakpoints not documented."]]
    },
    loadouts: {
      pve: [
        { id: "s2", title: "Season 2 · Judgment resets", order: ["Shield of Protection", "Doom Shield", "Battlefield Banner", "Empyrean Lord’s Punishment", "Noble Armor"], why: "Season 2 (16 Dec): Shield of Protection Lv 15 resets Judgment on every Block and Doom Shield resets it too, so both move to the front. Noble Armor gains value because Fury now scales with level. Swap Noble Armor for Taunt as main tank. Details in the Season 2 tab.", status: "derived",
          rows: [[75, [10, 5, 5, 5, 5]], [115, [15, 10, 5, 5, 5]], [175, [15, 15, 10, 10, 5]], [255, [20, 15, 15, 15, 10]], [375, [20, 20, 20, 20, 20]]] },
        { id: "safe", title: "Boss progression · heavy mechanics", order: ["Shield of Protection", "Noble Armor", "Taunt", "Empyrean Lord’s Punishment", "Doom Shield"], why: "Metaroad and Game8: guaranteed Block feeds Fury, Noble Armor boosts Fury and Insulting Roar. Doom Shield is the fifth: in Season 2 it also resets Judgment.", status: "ok",
          rows: [[35, [5, 5, 5, 10, 5]], [55, [10, 10, 5, 10, 5]], [75, [15, 10, 5, 10, 5]], [105, [15, 15, 10, 10, 5]], [175, [20, 15, 10, 15, 10]], [235, [20, 20, 15, 15, 10]], [375, [20, 20, 20, 20, 20]]] },
        { id: "farm", title: "Open world · farming (PvX)", order: ["Doom Shield", "Battlefield Banner", "Empyrean Lord’s Punishment", "Executing Blade", "Grapple"], why: "Doom Shield 15 resets on kill: dash from mob to mob. SolAshur’s PvX bar is Nezekan’s Shield 20, Grapple 20, Doom Shield 20 instead. Fifth slot: Grapple, pulls up to four mobs, from SolAshur’s PvX bar.", status: "derived",
          rows: [[35, [10, 5, 5, 5, 5]], [75, [15, 10, 10, 5, 5]], [115, [15, 15, 10, 10, 10]], [175, [20, 15, 15, 10, 10]]] }
      ],
      pvp: [
        { id: "duel", title: "1v1 and small fights", order: ["Doom Shield", "Nezekan’s Shield", "Executing Blade", "Empyrean Lord’s Punishment", "Shield of Protection"], why: "aion2-guides PvP bar: Executing Blade 10, Empyrean 15, Doom Shield 15, Nezekan’s 15. Nezekan’s is weak before 15, so push it late. Fifth slot: Shield of Protection, guaranteed Block feeds Fury and survives bursts.", status: "ok",
          rows: [[35, [10, 5, 5, 5, 5]], [55, [15, 5, 5, 5, 5]], [85, [15, 10, 10, 10, 5]], [135, [15, 15, 10, 15, 10]], [175, [15, 20, 10, 15, 10]], [375, [20, 20, 20, 20, 20]]] },
        { id: "group", title: "5v5 and group fights", order: ["Grapple", "Comrade in Arms", "Doom Shield", "Nezekan’s Shield", "Shield of Protection"], why: "Xia and SolAshur: Grapple clumps up to four enemies, Comrade in Arms splits damage and heals 50 % at the end (best at 20). Second Skin (vs magic) stays the swap. Fifth slot: Shield of Protection, used by 99 % of KR PvP Templars.", status: "derived",
          rows: [[35, [10, 5, 5, 5, 5]], [55, [10, 10, 10, 5, 5]], [95, [15, 15, 10, 5, 5]], [155, [15, 15, 15, 15, 10]], [235, [20, 20, 15, 15, 10]], [375, [20, 20, 20, 20, 20]]] }
      ],
      bf: [
        { id: "bf", title: "Flag battle (Season 2)", order: ["Grapple", "Comrade in Arms", "Doom Shield", "Nezekan’s Shield", "Shield of Protection"], why: "Derived from the group PvP bar: in KR PvP data, Comrade in Arms (88 %), Grapple (79 %) and Second Skin (80 %) are the group picks. No Templar Battlefield build has been published for Global yet. Fifth slot: Shield of Protection, used by 99 % of KR PvP Templars.", status: "unv",
          rows: [[35, [10, 5, 5, 5, 5]], [55, [10, 10, 10, 5, 5]], [95, [15, 15, 10, 5, 5]], [155, [15, 15, 15, 15, 10]], [235, [20, 20, 15, 15, 10]], [375, [20, 20, 20, 20, 20]]] },
        { id: "bf2", title: "Alternative · frontline anchor", order: ["Shield of Protection", "Comrade in Arms", "Taunt", "Battlefield Banner", "Grapple"], why: "If the team already brings pull/CC: stay alive at your flag and hold aggro. Shield of Protection is used by 99 % of KR PvP Templars; Taunt shrinks enemy damage tolerance. Fifth slot: Grapple, pull the enemy flag carrier.", status: "unv",
          rows: [[35, [5, 10, 5, 5, 5]], [45, [5, 10, 10, 5, 5]], [95, [10, 15, 15, 5, 5]], [155, [15, 15, 15, 15, 10]], [235, [20, 20, 15, 15, 10]], [375, [20, 20, 20, 20, 20]]] }
      ]
    },
    shardNotes: ["Season 2 (16 Dec): Stigma Shard limits in the Nightmare and Shugo Festival shops rise from 50 to 70 per character. Wind Breeze Merchants still sell shards (Special tab).", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375 (metabot, odealo).", "Leveling alone gives about 30 shards by Lv 45: four stigmas at 5 plus one at 10. The first 75–120 shards matter most.", "Sources: Abyss shop (four steps, 50 shards each per character), Nightmare shop (1,500 Phantasmal Fragments per shard, 50 per character), Shugo Festival shop (300 Centuryroot Tokens per shard, 50 per character), achievements, battle pass, Arena/Battlefield trade shops.", "Slots open at character level 22 / 27 / 32 / 37."],
    later: ["Slot 6 (KR/TW since 25 Mar 2026; Global got slot 5 on 25 Nov 2026)", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW since 1 Jul 2026)", "Stigmas seen in KR builds but rare on Global: Second Skin, Executing Blade at high level, Ally Protection (reduces ally damage taken by 79 % at Lv 20, HiZeN)"]
  },

  /* ---------------- GEAR ---------------- */
  gear: {
    // [slot, item, pve, pvp, extras]
    rows: [
      ["Sword", "Splendent Dragon Lord Longsword (Wise/Ebony by faction), +15 to +20. SolAshur: +15 Aulamus Longsword", "Combat Speed, Damage Boost, Weapon Damage Boost, Might, Precision · Skill: Judgment +1, Vicious Strike, Warding Strike", "Combat Speed, Accuracy, Might · Skill: Judgment +1", "Front Attack Damage Boost, Weapon Damage Boost, Crit Damage Boost, Attack. PvP: Accuracy, Attack, Block, Defense. Theostone: Mahisha’s Wrath (SolAshur: Perion’s Tragedy)"],
      ["Guard", "Nuakum Guard or Splendent Dragon Lord Guard (SolAshur: +15 Vakron Guard)", "Combat Speed, Damage Boost, Weapon Damage Boost, Might · Skill: Punishment +1", "Combat Speed, Damage Boost, Accuracy, Block · Skill: Punishment +1", "as sword (SolAshur Theostone: Nua’s Scheme)"],
      ["Helm", "Nuakum Helm", "Double Chance, Attack Increase, Attack, Crit or Accuracy · Skill: Fury", "Attack Increase, Crit, Block · Skill: Fury", "Attack, HP, Accuracy Bonus"],
      ["Shoulders", "Nuakum Pauldrons", "Crit Damage Boost, Double Chance, Defense Increase, Attack · Skill: Insulting Roar", "Double Chance, Block, Attack · Skill: Insulting Roar", "Attack, HP, Accuracy Bonus"],
      ["Chest", "Nuakum Breastplate", "Damage Boost, Perfect Chance, Defense Increase, Attack · Skill: Impact Hit", "Damage Boost, Accuracy, Weapon Damage Tolerance · SolAshur: Status Resist, Willpower, Block, Crit", "Attack, HP, Defense"],
      ["Legs", "Nuakum Greaves", "Damage Tolerance, Perfect Chance, Attack Increase, Attack · Skill: Enhance Health / Fury", "Block, Defense, Accuracy · Skill: Enhance Health", "Attack, HP, MP"],
      ["Gloves", "Nuakum Gloves", "Combat Speed, Perfect Chance, Defense Increase, Attack · Skill: Punishing Benediction", "Combat Speed, Accuracy, Defense Increase · SolAshur: Survival Willpower", "Attack, HP, Crit"],
      ["Boots", "Nuakum Boots", "Move Speed, Perfect Chance, Defense Increase, Attack · Skill: Warding Shield", "Block, Move Speed, Attack", "Attack, HP, Crit"],
      ["Cloak", "Nuakum Cloak", "Double Chance, Attack Increase, Attack, Crit or Accuracy · Skill: Ironclad Defense / Fury", "Damage Tolerance, Accuracy, Block · SolAshur: Crit Damage Tolerance, Status Resist", "Attack, Crit, HP"],
      ["Necklace", "Enraged Kromede Necklace or Splendent Dragon Lord Necklace", "Combat Speed, Might, Precision, Attack · Skill: Fury, Insulting Roar, Ironclad", "Might, Combat Speed, Attack · Skill: Fury", "Soulstones: Attack, Defense, Block, HP"],
      ["Earrings", "Enraged Kromede Earrings or Splendent Dragon Lord", "Move Speed, Might, Precision, Attack · Skill: Fury, Insulting Roar, Impact Hit", "Might, Accuracy, Block, Attack · Skill: Guarding Seal or Fury", "Attack, Defense, Block, HP"],
      ["Rings ×2", "Enraged Kromede Ring or Splendent Dragon Lord Ring", "Might, Precision, Attack, Crit · Skill: Judgment, Vicious Strike, Annihilate / Punishment, Pummel", "Might, Accuracy, Attack, Crit · Skill: Judgment, Punishment", "Attack, Defense, Block, HP"],
      ["Bracelets ×2", "Abyssal Bracelet (transition: Ascension, Liberator)", "God stats: Destruction, Time, Wisdom, Illusion", "Time, Wisdom, Illusion, Destruction", "Soulstones: Attack, Defense, Block, HP"],
      ["Amulet", "Revelation Amulet (PvE) · Fierce Battle Amulet (PvP)", "Weapon Damage Boost 10 %, Perfect Chance 5 %", "PvP Damage Boost, Weapon Damage Boost 10 %", "–"],
      ["Belt · Runes", "Noble Belt · Clash Rune ×2", "Used by 100 % of Global top players", "Same", "–"]
    ],
    misc: {
      pve: ["Wings: Talisra (Cooldown Reduction 4 %); alternative Nightmare (boss damage). Global top players mostly wear Dark Veil (41 %) or Talisra (37 %).", "Titles: Playing God or Unbound by Genus · Dominator of Dimensions or Saint of Altgard/Verteron · Empty Closet (73.6 % of KR Templars).", "SolAshur’s title picks: Golden Glow or Executioner’s for PvE."],
      pvp: ["Wings: Talisra or Brawler (KR PvP: 26 % / 25 %).", "Titles: Treading on White/Black Wings · Saint of Altgard/Verteron · Empty Closet. SolAshur: Trading on Black Rings.", "Swap the amulet to Fierce Battle for PvP."]
    },
    stats: ["Damage: Double Chance (+0.80 % per 1 %), Attack Increase, Combat Speed, Front Attack Boost, Damage Boost", "Block: target ~1000 (+200 from Shield Rush, +100 from Warding Strike); SolAshur reports ~1400 buffed", "Status Resist ~60 % (amplified by Willpower), Perfect Resistance, Defense", "Crit cap 50 %: beyond it Accuracy is worth more than another Crit line", "Might is the main attack multiplier; Accuracy matters for PvP hit chance"],
    ludra: ["Season 2 (16 Dec): new Heroic sets Ancient Spirit (110), Noble/Horned Dragon (118) and Splendent Noble/Horned Dragon (126) with a 6th Soul Binding line; best-in-slot lines per slot are in the Season 2 tab", "Content is gated by Combat Power now: Cradle of Nihility Normal 180k / Hard 220k, older Hard Expeditions 120k, Submerged Life Temple 180k–240k", "Superior Transfer moves Unique gear to Heroic (Unique Amp +5 → Heroic +20); Sync Stones work on both grades", "Ludra’s Bracelet: 3 Substance Change Vouchers: Ludra + 5 M Kina", "The pieces in the table above are your Season 1 base: keep their Soul Binding lines, they carry over by transfer"],
    open: "Splendent Wise or Ebony depends on faction: Elyos craft True/White/Wise, Asmodians Star/Dark/Ebony. Dedicated KR/TW PvP sets are not confirmed for Global. No real damage tests exist between weapons: ranks follow item level, line count and what top players wear.",
    bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits (for example the Enraged Kromede weapon trait). Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: Game8 does not say, so those tabs are marked unverified for this mode."
  },

  /* ---------------- ARCANA ---------------- */
  arcana: {
    // [card, pveGod, pvpGod, actives, passives, note]
    cards: [
      ["Chalice", "Time [Siel]: Combat Speed (Vigor)", "Space [Israphel]: Move Speed (Magic, rare)", "Judgment, Punishment, Annihilate, Pummel", "Fury, Insulting Roar (flex slot)", "Craft first: only Chalice and Parchment roll Judgment. A Gold Chalice with free skill choice can be transmuted with 5 Mysterious Crystals. Chalice of Vigor is worn by 93 % of Global top players."],
      ["Parchment", "Destiny [Marchutan]: Endurance (Magic)", "Life [Yustiel]: HP (Vigor)", "Judgment, Punishment, Annihilate, Vicious Strike, Debilitating Smash", "–", "Pick by the skill line you already have. Parchment of Vigor is used by 89 % of Global top players; Destiny is picked by 95 % of KR players."],
      ["Compass", "Death [Triniel] (Magic, KR PvE 74 %)", "Freedom [Vaizel]: Accuracy (Vigor, KR PvP 80 %)", "Pummel, Warding Strike, Shield Smite, Shield Rush", "–", "PvP: Defiance instead of Flash Rampage."],
      ["Bell", "Destruction [Zikel]: Attack (Magic, KR 97 %)", "Justice [Nezekan] (Vigor, KR PvP 58 %)", "–", "Fury, Insulting Roar, Punishing Benediction, Enhance Health", "Three passives plus a heal line. Bell of Magic is the KR standard."],
      ["Mirror", "Wisdom [Lumiel]: Double Chance (Magic, KR PvE 93 %)", "Illusion [Kaisinel]: Cooldown Reduction (Vigor)", "–", "Impact Hit, Ironclad Defense, Survival Willpower, Block Pain, Warding Shield", "PvP: Survival Willpower and Impact Hit first."]
    ],
    sets: [["Punishing Overture (new)", "+5 % PvE Damage Tolerance", "+100 PvE Attack, +5 % Boss Damage Boost at HP ≥ 70 %", "Season 2 PvE damage set"], ["Protected Soul (new)", "+5 % Restoration", "+10 % Status Effect Resist; 10,000 shield for 5 s at HP ≤ 30 % (2 min)", "Season 2 PvP / survival set"], ["Indomitable Dedication (new)", "+5 % PvP Damage Tolerance", "+50 % PvP Damage Tolerance and +1,000 Crit Resist for 5 s when CC’d (2 min 30 s)", "Season 2 anti-CC set"], ["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Season 2: only as the 2-piece next to 4× Punishing Overture"]],
    advice: "Season 2: 4× Punishing Overture (Compass, Bell, Mirror, Scales) + 2× Primal Vigor (Chalice, Parchment) for PvE; 4× Protected Soul + 2× Indomitable Dedication for PvP. Chalice and Parchment carry the Judgment, Vicious Strike and Punishment lines. Full card plan in the Season 2 tab.",
    globalNote: "The god stats and skill lines per card below still apply to the new cards. Season 2 adds a sixth card (Scales; KR top lines: Fury, Insulting Roar, Impact Hit, Judgment) and redistribution of skill lines on +5 cards (2 Mysterious Crystals + 100,000 Kina per line)."
  },

  /* ---------------- PETS ---------------- */
  pets: {
    wheels: [
      ["Cogni", "Best pick: 77 % of bosses from Lv 45 are Cogni. Max this first.", "PvE Damage / Crit Damage", "PvE Tolerance", "Max-level bonus: +2 Crit, +1 Might"],
      ["Natura", "Second pick for Precision and multi-hit.", "PvE Damage or Perfect Chance", "Endurance", "Max-level bonus: +1 Precision"],
      ["Fera", "Low priority. Only Wheel 10 for the title Unbound by Genus.", "Weapon Damage Boost", "PvE Tolerance", "Mount speed, Accuracy"],
      ["Varian", "Useful vs Varian elites and for frontal damage.", "Front Attack Damage Boost", "Endurance", "Evasion"],
      ["Special", "Only wheel with Double Chance.", "Double Chance", "Damage Tolerance", "No owned effect"]
    ],
    slots: [["1 and 5", "Max Attack, else Attack Bonus", "Max Attack"], ["2 and 8", "HP Increase", "Defense (SolAshur) or HP Increase"], ["3, 6 and 9", "Critical Hit; Accuracy Bonus near the 50 % cap", "Accuracy Bonus, then Critical Hit"], ["4", "Wheel specific, see cards", "Wheel specific"], ["7", "PvE Damage Tolerance or Endurance", "Damage Tolerance, Endurance later"]],
    rolling: ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8", "Pet levels bring wheels to about 8–9, the rest costs Crystals (a cube is about 1,000, roughly 30–40 for all wheels)", "SolAshur: has 163 pets caught (+22 Might, +66 Accuracy, +30 Evasion, +31 Dex, +200 Stamina), locks gold stats now and moves to Heroic later"],
    ranges: ["Max Attack and Attack Bonus 8–16, Accuracy Bonus 20–40, HP 0.8–1.6 %", "PvE Damage Tolerance 2–4 %, PvE Damage 2–4 %, wheel line 4 usually 1.5–3 %", "Heroic starts at Wheel 9 with 1 %, at Wheel 10 with 5 %"],
    conflict: "Guides disagree on slots 4 and 7. Aragon takes PvE Damage Boost on Cogni and Natura, Metaroad Crit Damage Boost (Cogni) and Perfect Chance (Natura), aion2tierlist suggests Defense/Block/Damage Tolerance for Templar. Pick the damage line for PvE and Damage Tolerance plus Defense for PvP. If both lines roll Unique-top, keep the first and swap later."
  },

  /* ---------------- PANTHEON ---------------- */
  pantheon: {
    unlock: ["Complete the Ascension quest “The One Who Perceives”, fill the Ascension Gauge to 100 % a second time, then finish “The One Who Hears the Voice” (about character level 22, via the Dream Crossroad)", "Open the Pantheon from the game menu, register decorations from your inventory, then Place them in a matching stand", "Stands: 1 Colossus, 4 Statues, 12 Artworks. A decoration only fits its own type, and bonuses apply directly (no equipping)", "No upgrade NPC: improve by swapping in a better decoration. A lower-grade piece with two useful god stats can beat a higher-grade one"],
    sources: [["Statues", "Quests, achievements and the Nightmare Trade Shop (Phantasmal Fragments). Transcendent Bakarma and Fortress Guardian Notun have their own source info in the Pantheon menu"], ["Artworks", "Mostly crafted from dungeon remnants (10 remnants, 20 % success per recipe), plus enemy drops, quests, Shugo Festival trade shop, achievements and Substance Morph. Hard dungeons add a chance for Expedition Hero Artwork"], ["Colossus", "Not documented per source. Check “Source Information” on the item in the Pantheon menu"], ["Draupnir Artwork", "Unique frame with Wisdom, Illusion and Life, from Draupnir achievements"]],
    items: [
      ["Colossus", ["Zikel’s Apparition"], []],
      ["Statues", ["Transcendent Bakarma", "Kibelisk", "Asahr’s Mirror", "Fortress Guardian Notun"], []],
      ["Artworks · Asmodian", ["Immortal Gartua", "Visionary Karuka"], ["Executioner Barthien", "Dark Shadow Vishwada"]],
      ["Artworks · Elyos", ["Eternal Gartua", "Centurion Demiros"], ["Black Tentacle Lawa", "Sentinel K’nash"]],
      ["Dungeon artworks", ["Fire Temple", "Krao"], ["Urugugu", "Ferocious Horn Den"]]
    ],
    god: [
      ["Wisdom", "Double Chance", "1", "4", ""],
      ["Illusion", "Cooldown Reduction (more Judgment windows)", "2", "–", ""],
      ["Time", "Combat Speed", "3", "1", ""],
      ["Life", "HP", "4", "2", ""],
      ["Space", "Block", "5", "3", ""],
      ["Freedom", "Accuracy", "–", "3", ""],
      ["Justice", "Perfect Chance", "–", "4", ""],
      ["Destiny", "Endurance (late phase)", "–", "5", ""],
      ["Destruction", "Attack", "6", "–", ""]
    ],
    conflict: "Guides disagree: Game8 ranks Time, Life, Freedom, Justice for tank builds; Metaroad and aion2-guides put Wisdom and Illusion first; SolAshur says Illusion, Destiny, Space, Time. Practical merge: Wisdom and Illusion for PvE, Time, Life and Space for Block PvP. Statues come from quests, achievements and the Nightmare shop.",
    later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
  },

  /* ---------------- DAEVANION ---------------- */
  daevanion: {
    pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
    // stage targets: [name] or [name, count] ; "@U" = unique corners only
    plans: {
      pve: [
        { t: "Core skill levels", d: "Judgment, Pummel, Punishment, Vicious Strike on every board.", targets: ["Judgment", "Pummel", "Punishment", "Vicious Strike"] },
        { t: "Damage passives and finishers", d: "Fury, Insulting Roar, Impact Hit, Punishing Benediction, Annihilate, Warding Strike.", targets: ["Fury", "Insulting Roar", "Impact Hit", ["Punishing Benediction", 2], "Annihilate", "Warding Strike"] },
        { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Damage Boost, Crit Damage Boost, Multi-Hit Chance.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2], ["Multi-Hit Chance@U", 3]] },
        { t: "Defense and sustain", d: "Enhance Health, Ironclad Defense, Survival Willpower, Block Pain, Shield Smite, tolerance corners.", targets: [["Enhance Health", 2], ["Ironclad Defense", 2], "Survival Willpower", "Block Pain", "Shield Smite", ["Damage Tolerance@U", 2]] },
        { t: "Leftover points", d: "Stages 1–4 cost 347 of the 416 points on the four white boards. The last 69 go into the utility skill levels (Poach, Debilitating Smash, Shield Rush: Lv 12 targets) and then Critical Hit and Attack nodes along the paths. Stop adding Critical Hit once you sit at the 50 % cap and take Attack instead.", targets: ["Poach", "Debilitating Smash", "Shield Rush", ["Critical Hit", 3], ["Attack", 5]] }
      ],
      pvp: [
        { t: "Core skill levels", d: "Judgment, Pummel, Punishment, Vicious Strike on every board.", targets: ["Judgment", "Pummel", "Punishment", "Vicious Strike"] },
        { t: "Resist and control", d: "Survival Willpower, Impact Hit, Shield Smite, Debilitating Smash, Annihilate, Defiance.", targets: [["Survival Willpower", 2], "Impact Hit", "Shield Smite", "Debilitating Smash", "Annihilate", "Defiance"] },
        { t: "Corners both ways", d: "Offensive and defensive corners: Damage Tolerance, Crit Damage Tolerance, Multi-Hit Resist next to Combat Speed, Cooldown Reduction, Damage Boost.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
        { t: "Utility and survival", d: "Warding Strike, Shield Rush, Poach, Ironclad Defense, Block Pain, Enhance Health, Guarding Seal.", targets: ["Warding Strike", "Shield Rush", "Poach", ["Ironclad Defense", 2], "Block Pain", ["Enhance Health", 2], "Guarding Seal"] },
        { t: "Leftover points", d: "Stages 1–4 cost 376 of the 416 points on the four white boards. The last 40 go into Critical Hit and Attack nodes along the paths.", targets: [["Critical Hit", 4], ["Attack", 7]] }
      ],
      bf: [
        { t: "Core skill levels", d: "Judgment, Pummel, Punishment, Vicious Strike on every board.", targets: ["Judgment", "Pummel", "Punishment", "Vicious Strike"] },
        { t: "Team-fight skills", d: "Shield Smite (AoE stun), Debilitating Smash, Annihilate (AoE knockdown), Shield Rush, Survival Willpower.", targets: ["Shield Smite", "Debilitating Smash", "Annihilate", "Shield Rush", ["Survival Willpower", 2]] },
        { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
        { t: "Utility and survival", d: "Defiance, Poach, Warding Strike, Ironclad Defense, Block Pain.", targets: ["Defiance", "Poach", "Warding Strike", ["Ironclad Defense", 2], "Block Pain", "Impact Hit"] },
        { t: "Leftover points", d: "Stages 1–4 cost 361 of the 416 points on the four white boards. The last 55 go into Critical Hit and Attack nodes along the paths.", targets: [["Critical Hit", 6], ["Attack", 8]] }
      ]
    },
    azphel: {
      pvp: [
        { t: "Tolerance first", d: "trueeevil: PvP Damage Tolerance before Damage Boost on the 4-point corners, Status Resist before Chance on the 3-point nodes. A stunned tank is out of the fight.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Resist", 3]] },
        { t: "Damage and chance", d: "PvP Damage Boost corners, then Status Effect Chance (NoBS prefers chance first because stuns enable kills).", targets: [["PvP Damage Boost@U", 4], ["Status Effect Chance", 3]] }
      ]
    },
    skip: { pve: ["Flash Rampage", "Warding Shield", "Guarding Seal", "Max MP"], pvp: ["Flash Rampage", "Warding Shield", "Max MP"], bf: ["Flash Rampage", "Warding Shield", "Max MP"] },
    ariel: {
      name: "Ariel",
      facts: [["153", "Nodes incl. start (152 + start)"], ["232", "Crystals to fill the whole board"], ["0", "Skill-level nodes: stats only"], ["+6 % / +4 %", "PvE / Boss Damage Boost on a full board"]],
      sources: [["Krao Cave Hard", "2,600", "21 Oct 2026"], ["Draupnir Hard", "2,600", "21 Oct 2026"], ["Urugugu Canyon Hard", "2,700", "28 Oct 2026"], ["Vakron Sky Island Hard", "2,700", "28 Oct 2026"]],
      convert: ["Every Hard clear drops its own Ariel Fragment (bound). Fragments of different dungeons cannot be combined", "Substance Morph → Special → Daevanion: 100 fragments = 1 Daevanion Crystal: Ariel (Bound) = 1 Ariel point", "Game data lists about 60–90 fragments per Hard clear (aion2vault, endgametools: per eligible final-boss cube claim, 40 Odyle Energy). That is roughly 1–2 clears per crystal", "Spare fragments: 1 fragment = 5 Enhance Stones, no limit", "The board needs item level 2,600 to start and Lv 45"],
      cap: "Cap: 30 crystals per recipe and character. Sources disagree on the total: aion2vault and metammo say 30 overall, endgametools and timesaver.gg say each dungeon has its own 0/30 counter (60 for two dungeons, up to 120 for four). Check the counters on the Substance Morph screen. Even at the higher number you cannot reach 232 for now.",
      nodes: [["PvE Attack / Boss Attack", "1", "16 + 16"], ["PvE Defense / Boss Defense", "1", "16 + 16"], ["PvE Accuracy / PvE Evasion", "1", "16 + 16"], ["Max HP / Max MP", "1", "4 + 4"], ["PvE Attack + Defense (pair)", "2", "8"], ["Boss Attack + Defense (pair)", "2", "8"], ["PvE Accuracy + Evasion (pair)", "2", "8"], ["Critical Hit / Critical Hit Resist", "3", "4 + 4"], ["Boss Damage Boost +1 % / Boss Damage Tolerance +1 %", "3", "4 + 4"], ["PvE Damage Boost +1.5 % / PvE Damage Tolerance +1.5 % (orange corners)", "4", "4 + 4"]],
      routes: [["Two nearest PvE Damage Boost corners", "26", "about +3 % PvE Damage Boost plus small stats on the way (aion2vault calculation)"], ["One PvE Damage Boost corner plus the nearest Boss Damage Boost", "24", "+1.5 % PvE and +1 % boss damage (aion2vault calculation)"]],
      order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content", "Critical Hit nodes if you are below the 50 % crit cap, otherwise PvE Attack and Boss Attack pairs", "Damage Tolerance corners and Boss Damage Tolerance only if you tank hard bosses (aion2vault: skip them otherwise). Templar guides say damage, not survival, limits the class, so they come last", "Max MP nodes: skip unless a path forces you through them"],
      noMap: "The node map is not shown. The published planners that list Ariel could not be loaded here (certificate errors), and the planner used for the other boards does not include Ariel. The numbers above are exact; positions are not. Drop your own in-game screenshot at assets/daevanion/ariel.png and it appears here."
    },
    later: ["Marchutan board arrived on Global on 16 Dec (stats only, own pool): route in the Season 2 tab", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
  },

  /* ---------------- SOURCES ---------------- */
  sources: [
    ["Official", "NC · Patch Notes 16 Dec 2026 (Season 2, Global)", "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2"],
    ["KR", "aion2tool.com · Templar top-200 statistics (16 Dec 2026)", "https://aion2tool.com/statistics/jobstats/templar"],
    ["KR", "Inven Templar board · post-rework setups (Nov–Dec 2026)", "https://www.inven.co.kr/board/aion2/6438/29757"],
    ["Global", "SolAshur · Rank-1 Global Templar (Ashura Whole Heavens), upd. 30 Oct 2026", "https://solashur.com/builds/aion2-templar-global-build-guide.html"],
    ["Global", "aion2-guides.info · Templar (SolAshur, Leonis, trueeevil, NoBS, Grobs), upd. 2 Nov 2026", "https://aion2-guides.info/en/templar/"],
    ["Global", "aion2-meta.com · Global top ~500 (NCSoft data, 29 Oct) and KR top 6,457 (AION2CAL, 25 Oct)", "https://aion2-meta.com/guides/templar/"],
    ["Global", "Metaroad · Templar PvE Tank (Riesa), Ludra news (4 Nov)", "https://metaroad.gg/aion2/news/aion-2-ludra-returns-november-4-hard-mode-titles-rewards"],
    ["Global", "Game8 · Judgment Templar PvE, Tank Templar PvP", "https://game8.co/games/Aion-2/archives/626144"],
    ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
    ["Global", "Xia, NoBS, Leonis, trueeevil videos and boards (compiled 22 Oct 2026 for the earlier Templar build page)", "https://aion2-guides.info/en/templar/"],
    ["KR", "Inven · HiZeN, PvE Templar skill specialization and stigma setting (2 Apr 2026, 6-slot era, older)", "https://www.inven.co.kr/board/aion2/6438/12045"],
    ["KR", "aion2-meta.com KR dataset: skill, stigma and arcana usage of the top 6,457 Korean players", "https://aion2-meta.com/guides/templar/"],
    ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
    ["Data", "metabot.gg · Stigma guide (shard costs per level)", "https://metabot.gg/en/aion-2/guides/stigma-guide"],
    ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
    ["Data", "gamesfuze.com · Pantheon unlock and upgrade", "https://gamesfuze.com/guides/aion-2-pantheon-guide-how-to-unlock-and-upgrade-statues/"],
    ["Data", "Patch notes 28 Oct 2026 (community summary)", "https://aionpatch.github.io/"],
    ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
    ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
    ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
    ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
    ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
  ],
  sourceNotes: ["Taiwanese players: the Bahamut posts (甘蔗, 小水) could not be retrieved on 3 Nov 2026, so no TW-specific data is included. TW/KR overlap comes through the KR aggregates.", "KR sources describe a 6-slot stigma era; this page uses only Global-legal setups (5 slots).", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
};
