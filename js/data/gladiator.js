/* Gladiator content. Same structure as templar.js / assassin.js / sorcerer.js.
   Status flags used in the UI: ok = published by a top-player guide / dataset, derived = our own merge, unv = not verified / unknown */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {}, pantheon: {} };

  window.AION_CLASSES.gladiator = {
    name: "Gladiator",
    tagline: "Greatsword bruiser. Knock the target down, then punish it with Overhead Slam and Aerial Snare; Rending Blow and Ruinous Blow carry the rest of the damage. Easy to play, strong in PvP.",
    updated: "2026-11-25",
    modes: {
      pve: { label: "PvE", intro: "Hold the macro: Overhead Slam over Rage Burst on the main line, Rending Blow, Sword Aura Rampage and Ruinous Blow on a second line, buffs on a third. Overhead Slam and Rending Blow are the two skills that must reach 20.",
        facts: [["20", "Target level: Overhead Slam, Rending Blow"], ["91 %", "Overhead Slam at Lv 20+, KR PvE top"], ["97 %", "Lunge Stance usage, Global top players"], ["4", "Stigma slots on Global"]],
        loop: ["Opener: Lunge Stance and Zikel’s Blessing, Leaping Slam in, Ruinous Blow, then hold the macro", "Main line (right click): Overhead Slam over Rage Burst. Keep Rending Blow and Overhead Slam on separate lines", "Ruinous line: Rending Blow, Sword Aura Rampage, Ruinous Blow (Sword Aura Rampage only hits staggered targets)", "Buff line: Lifestealing Blade, Wave Armor, Lunge Stance, Zikel’s Blessing (the last two matter on Global; the first two only if equipped)", "By hand: Focused Block, Mocking Blade, Leaping Slam, Crushing Wave", "Set every macro delay to 10 ms. Never a mouse macro: NCSoft bans for that"] },
      pvp: { label: "PvP", intro: "Knockdown-and-punish: Overhead Slam and Aerial Snare only hit knocked-down targets, so every fight is about landing the knockdown (Mocking Blade, Rush Strike, Blade Toss) and surviving the first hard CC with Defiance.",
        facts: [["S", "PvP tier (aion2-meta)"], ["96 %", "Overhead Slam at Lv 20+, KR PvP top"], ["16", "Core: Mocking Blade, Defiance, Aerial Snare"], ["4", "Stigma slots on Global"]],
        loop: ["Engage from range: Blade Toss, then dodge into Rush Strike or Leaping Slam", "Knockdown punish: Mocking Blade → Overhead Slam (repeat) → Aerial Snare → Forced Fall", "No knockdown? Rage Burst or Forced Restraint opens the window; Rage Burst also enables Overhead Slam on its target for 10 s", "Defiance breaks the first hard CC; save Tenaciousness for the follow-ups; Armor of Balance before you dive", "Against healers: Blade Toss first (−20 % incoming heal), then Crushing Wave"] },
      bf: { label: "Battlefield", intro: "Battlefield (Arena of Tactics) is the 10v10 objective mode. Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork. No Gladiator Battlefield guide exists yet; this build is derived from the PvP builds.",
        facts: [["10v10", "Push the Shard Catalyst, 10 min limit"], ["10 s", "Respawn timer"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
        loop: ["Dive the backline with Blade Toss → Rush Strike, then the knockdown punish", "Leaping Slam at 16 pulls enemies in (AoE): good for breaking a clump on the Catalyst", "Defiance and Tenaciousness keep you alive in the middle of the fight; Armor of Balance before each dive", "Respawn is 10 s: trade if it keeps the Catalyst contested"] }
    },

    /* ---------------- SKILLS ---------------- */
    skills: {
      patch: ["No Gladiator skill changes on Global (25 Nov).", "Fifth stigma slot: see the Stigmas tab."],
      // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
      active: [
        ["Overhead Slam", "20", "20", ["Lv 8: Upward Strike chain (alternatives: absorbs 0.7 % HP, or AoE)", "Lv 12: Critical Hit on hit", "Lv 16: cooldown removed", "Lv 20: guaranteed crit in the third slot"], ["Lv 8: Upward Strike chain", "Lv 12: Critical Hit on hit", "Lv 16: cooldown removed"], "Core damage. Level 20+ on 91 % (PvE) and 96 % (PvP) of KR top players; Global average 20.5. Only hits knocked-down targets, except on bosses."],
        ["Rending Blow", "20", "16", ["Lv 8: becomes a mobile skill (must-have; alternatives −20 % MP cost or +200 Block)", "Lv 12: up to +12 % damage when fewer targets are hit", "Lv 16: restores 50 MP on Critical Hit"], ["Lv 8: mobile skill", "Lv 12: up to +12 % damage vs few targets", "Lv 16: restores 50 MP on Critical Hit"], "If only one more skill can reach 20, pick Rending Blow over Ruinous Blow."],
        ["Ruinous Blow", "16", "12–16", ["Lv 8: +30 % Skill Critical Hit (Grobs: +20 % skill speed; or +12.5 m range)", "Lv 12: extra damage on hit", "Lv 16: ignores Block and Evasion, lands as Multi-Hit"], ["Lv 8: +12.5 m range", "Lv 12: extra damage on hit", "Lv 16: ignores Block and Evasion (useful vs Templars)"], "Level 20+ on 73 % (PvE) and 81 % (PvP) of KR top players."],
        ["Mocking Blade", "10", "16", ["Lv 8: absorbs 4 % HP (15 % vs a target with Incapacitated Immunity)", "Lv 12: +1 s knockdown", "Lv 16: ignores Block and Evasion, Multi-Hit"], ["Lv 8: absorbs 4 % HP", "Lv 12: +1 s knockdown", "Lv 16: ignores Block and Evasion, Multi-Hit"], "The PvP knockdown opener; elites in PvE: Mocking Blade, then Overhead Slam spam."],
        ["Aerial Snare", "10 (12 optional for bosses)", "16", ["Lv 8: Multi-Hit, or +25 % airborne chance, or +100 % damage vs Incapacitated Immunity (bosses)", "Lv 12: Forced Fall chain", "Lv 16: −50 % cooldown"], ["Lv 8: +25 % airborne chance", "Lv 12: Forced Fall chain", "Lv 16: −50 % cooldown"], "Only hits knocked-down targets. +4 on the PvP Daevanion route."],
        ["Leaping Slam", "12", "12", ["Lv 8: Prepare for Battle on the caster for 3 s, or cooldown reset on kill", "Lv 12: +20 % PvE / +10 % PvP Damage Tolerance for 3 s", "Lv 16: AoE and pulls in enemies"], ["Lv 8: Prepare for Battle for 3 s", "Lv 12: +10 % PvP Damage Tolerance for 3 s", "Lv 16: AoE and pulls in enemies"], "Gap closer. In packs: Leaping Slam, Crushing Wave, Rending Blow."],
        ["Rush Strike", "12", "12–16", ["Lv 8: restores 300 Stamina on hit (or +10 m range)", "Lv 12: −10 s cooldown", "Lv 16: +25 % knockdown chance"], ["Lv 8: +10 m range", "Lv 12: −10 s cooldown", "Lv 16: +25 % knockdown chance"], "66 % of KR PvP players take it to 20."],
        ["Crushing Wave", "12", "16", ["Lv 8: absorbs 2 % HP", "Lv 12: cooldown reset on Critical Hit", "Lv 16: 50 % chance to pull"], ["Lv 8: absorbs 2 % HP", "Lv 12: cooldown reset on Critical Hit", "Lv 16: 50 % chance to pull"], "Used by 39–41 % of KR players at Lv 20+."],
        ["Defiance", "16 if spare", "16", ["Lv 12: +2 s Tenacity", "Lv 16: +50 % PvE / +25 % PvP Damage Tolerance during Tenacity"], ["Lv 12: +2 s Tenacity", "Lv 16: +25 % PvP Damage Tolerance during Tenacity"], "Breaks the first hard CC. Level 20+ on 39 % of KR PvP players, 0.6 % in PvE."],
        ["Sword Aura Rampage", "16", "skip", ["Only hits staggered targets", "Lv 16: each hit cuts all cooldowns by 1 s"], [], "Cooldown reduction for the stagger window, not raw damage."],
        ["Keen Strike", "12 (leveling)", "skip", ["+20 % MP restored", "Lv 12: −1 s Ruinous Blow cooldown per hit"], [], "Basic attack on left click. Stop using it once Overhead Slam and Rending Blow reach 16."],
        ["Ankle Slice", "10", "12", ["Lv 8: +16 m range, or 30 % knockdown chance on landing", "Skip the Ankle Smash chain"], ["Lv 8: +16 m range", "Lv 8: 30 % knockdown chance on landing"], "A ranged knockdown for PvP: 22 % of KR PvP players take it to 20."]
      ],
      passive: [
        ["Attack Preparation", "1st", "1st", "The top passive: Global average level 21.4, on 60 % of PvE gear lines."],
        ["Experienced Counterstrike", "2nd", "–", "Party PvE damage buff on block. On 74 % of PvE gear lines."],
        ["Murderous Burst", "3rd", "–", "Damage passive; 69 % of PvE gear lines. Wave Armor (stigma, Lv 15) multiplies it."],
        ["Impact Hit", "3rd", "4th", "More knockdowns; 61 % of PvE and 45 % of PvP gear lines."],
        ["Survival Willpower", "–", "2nd", "Status resist and tolerance while CC’d; 24 % of PvP gear lines."],
        ["Survival Stance", "–", "3rd", "HP and PvP tolerance; 40 % of PvP gear lines."],
        ["Identify Weakness", "points", "points", "Multiplied by Lunge Stance at Lv 15; 21 % of PvE gear lines."],
        ["Destructive Impulse", "situational", "–", "Bonus damage vs staggered targets; pairs with Sword Aura Rampage."],
        ["Blood Absorption", "no points", "no points", "50 % heal chance per hit plus a big heal at 50 % HP; Armor of Balance multiplies it."],
        ["Protection Armor", "skip", "skip", "A weak pick."]
      ],
      levelOrder: "Skill points reach Lv 10, Daevanion adds up to 14, two rings add 1 each (16), and Arcana lifts the last skills to 20. Get Overhead Slam, Rending Blow and Ruinous Blow to 10 first, then switch to the PvE build. Keep separate skill presets for PvE and PvP.",
      passiveNote: "Gear lines first: Attack Preparation, Experienced Counterstrike, then Murderous Burst or Impact Hit.",
      bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Leaping Slam at 16 (AoE pull) and Crushing Wave’s pull are the group tools.", "Mocking Blade, Overhead Slam and Aerial Snare keep working on any knocked-down enemy: chain them on isolated targets."]
    },

    /* ---------------- STIGMAS ---------------- */
    stigmas: {
      cost: [[5, 5], [10, 15], [15, 35], [20, 75]],
      effects: {
        "Lunge Stance": [["5", "+5 % Double Chance"], ["10", "+20 % Move Speed"], ["15", "Identify Weakness ×1.5"], ["20", "50 % chance of −1 s to all cooldowns on Critical Hit"]],
        "Focused Block": [["5", "+1 consecutive use"], ["10", "Becomes a mobile skill"], ["15", "+20 % Move Speed for 3 s on Parry"], ["20", "Restores 10 % HP once on Parry"]],
        "Rage Burst": [["5", "−5 to 15 s cooldown"], ["10", "+10 % Attack reduction"], ["15", "Critical Hit on hit"], ["20", "+10 % PvE and +5 % PvP Damage Boost"]],
        "Zikel’s Blessing": [["5", "+50 % Stagger Gauge Damage"], ["10", "+10 % PvE and +5 % PvP Damage Boost"], ["15", "+50 % Multi-Hit chance"], ["20", "+20 % Status Effect Chance"]],
        "Lifestealing Blade": [["5", "Up to +20 % damage with more targets"], ["10", "Predation on the party for 20 s"], ["15", "30 s cooldown"], ["20", "+5 % HP absorbed"]],
        "Blade Toss": [["5", "−20 % incoming heal"], ["10", "Slow for 5 s"], ["15", "Breaks protective shields"], ["20", "30 % knockdown chance via Blade Dance"]],
        "Wave Armor": [["5", "Absorbs 2 % HP"], ["10", "Experienced Counterstrike ×1.5"], ["15", "Murderous Burst ×1.5"], ["20", "Reflects 10 % of damage taken"]],
        "Armor of Balance": [["5", "+20 % Ailment and Mental Resist"], ["10", "Blood Absorption ×1.5"], ["15", "Protection Armor ×1.5"], ["20", "+50 % Impact Resist"]],
        "Tenaciousness": [["5", "+100 % incoming heal"], ["10", "Restores 20 % Max HP at the end"], ["15", "+20 % Attack"], ["20", "Triggers on Impact-type status"]],
        "Forced Restraint": [["5", "50 % Root for 5 s"], ["10", "−1,000 Stamina"], ["15", "+2 s Seal"], ["20", "+25 % Seal chance"]]
      },
      loadouts: {
        pve: [
          { id: "dps", title: "Damage · Lunge Stance", order: ["Lunge Stance", "Zikel’s Blessing", "Focused Block", "Rage Burst", "Lifestealing Blade"], status: "ok", why: "aion2-guides.info PvE loadout: Lunge Stance 20, Focused Block 5, Rage Burst 5, Zikel’s Blessing 10. Global usage: Lunge Stance 97 %, Rage Burst 92 %, Zikel’s Blessing 91 %, Focused Block 45 %. Take Lunge Stance first, then Zikel’s Blessing to 10. Fifth slot (25 Nov patch): Lifestealing Blade, 94 % in KR with more slots; sustain plus party buff.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 5, 5, 5, 5]), row([15, 5, 5, 10, 10]), row([20, 5, 5, 10, 10])] },
          { id: "party", title: "Organized party · Lifestealing Blade", order: ["Lunge Stance", "Zikel’s Blessing", "Rage Burst", "Lifestealing Blade", "Wave Armor"], status: "ok", why: "In an organized party Lifestealing Blade (Lv 20) replaces Focused Block. It sits in the buff line of the macro. Only 12 % of Global players run it so far, 94 % in KR with six slots. Fifth slot (25 Nov patch): Wave Armor, multiplies Experienced Counterstrike and Murderous Burst.",
            rows: [row([10, 5, 5, 5, 5]), row([15, 10, 5, 10, 5]), row([20, 10, 5, 20, 10])] },
          { id: "wave", title: "Alternative · Wave Armor (no Templar in the party)", order: ["Lunge Stance", "Zikel’s Blessing", "Rage Burst", "Wave Armor", "Lifestealing Blade"], status: "derived", why: "Wave Armor at 15 multiplies Experienced Counterstrike and Murderous Burst, your two best passives, and is used by 32 % of Global players. The guide marks it for parties without a Templar. Fifth slot (25 Nov patch): Lifestealing Blade, the KR fifth pick.",
            rows: [row([10, 5, 5, 5, 5]), row([15, 10, 5, 15, 5]), row([20, 10, 5, 15, 10])] }
        ],
        pvp: [
          { id: "abyss", title: "Abyss", order: ["Lunge Stance", "Tenaciousness", "Armor of Balance", "Blade Toss", "Forced Restraint"], status: "ok", why: "aion2-guides.info PvP Abyss bar: Lunge Stance 20, Armor of Balance 5, Tenaciousness 10, Blade Toss 5. KR PvP usage: Lunge Stance 99.6 %, Tenaciousness 98.5 %, Armor of Balance 91 %, Blade Toss 65 %. Fifth slot (25 Nov patch): Forced Restraint, root 50 % and seal open the knockdown window.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 5, 5, 5]), row([15, 10, 5, 5, 10]), row([20, 10, 5, 5, 10])] },
          { id: "arena", title: "Arena", order: ["Lunge Stance", "Tenaciousness", "Armor of Balance", "Focused Block", "Blade Toss"], status: "derived", why: "Arena bar: Lunge Stance 20, Armor of Balance, Tenaciousness and Focused Block. The guide gives the stigmas but no levels for the last three; levels here are our spread over the shard curve. Fifth slot (25 Nov patch): Blade Toss, heal cut, slow and shield break.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 5, 5, 5]), row([15, 10, 10, 5, 10]), row([20, 10, 10, 5, 10])] }
        ],
        bf: [
          { id: "bf", title: "10v10 dive", order: ["Lunge Stance", "Tenaciousness", "Armor of Balance", "Blade Toss", "Forced Restraint"], status: "unv", why: "Derived: the Abyss bar, because a 10v10 is closest to open-field group fights. Blade Toss (heal cut, slow, shield break) and Armor of Balance help on dives. Gear is equalized, so stigma levels matter more. Fifth slot (25 Nov patch): Forced Restraint, root and seal on divers.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 5, 5, 5]), row([15, 10, 5, 5, 10]), row([20, 10, 5, 5, 10])] },
          { id: "bf2", title: "Alternative · knockdown control", order: ["Lunge Stance", "Tenaciousness", "Forced Restraint", "Blade Toss", "Armor of Balance"], status: "unv", why: "Forced Restraint (root 50 %, seal) opens the knockdown window when nothing else lands. Unproven in Battlefield. Fifth slot (25 Nov patch): Armor of Balance, back from the main bar.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 5, 10, 5]), row([15, 10, 10, 10, 10])] }
        ]
      },
      shardNotes: ["25 Nov patch: five slots. New Stigma Shard sources add 50 shards; Nightmare and Shugo Festival shop limits rise from 35 to 50 per character; Wind Breeze Merchants (Special tab) sell 20 more at 250,000 Kina each. The fifth slot’s unlock level is not given in the patch notes.", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375.", "Stigma shard sources: Abyss shop (200 total across four steps), Nightmare shop (50 per character), Shugo shop (50 per character), plus a few from levels and story: about 270 in total.", "Slots unlock at Lv 22, 27, 32 and 37. Leveling order: Focused Block, then Lunge Stance to 20, then Rage Burst to 5."],
      later: ["Slot 6 (KR/TW since 25 Mar 2026; Global got slot 5 on 25 Nov 2026): Lifestealing Blade and Wave Armor join the main four", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW since 1 Jul 2026)", "Wrath Wave and Fracturing Rush are common in KR (45–60 % / 25–32 %) but rare on Global"]
    },

    /* ---------------- GEAR ---------------- */
    gear: {
      intro: "Top Global Gladiators wear the Splendent Ebony or Wise Dragon Lord set with a Greatsword and Guard, an Ascension Bracelet, Revelation Amulet, Noble Belt and Clash Runes. Crafted pieces roll 5 Soul Binding lines and keep them when upgraded.",
      pvpLabel: "PvP",
      // [slot, item, pve, pvp, extras]
      rows: [
        ["Greatsword", "Splendent Ebony Dragon Lord Greatsword (60 %) or Wise (38 %), +15", "Weapon Damage Boost, Combat Speed, Damage Boost, Might (soul binds in this order)", "Combat Speed, Weapon Damage Boost, Damage Boost", "Attack, Front Attack Damage Boost, HP, MP"],
        ["Guard (off-hand)", "Splendent Ebony Dragon Lord Guard (59 %) or Wise (39 %), +15", "Weapon Damage Boost, Combat Speed, Damage Boost, Might", "Same", "Attack, Front Attack Damage Boost, Accuracy Bonus"],
        ["Helm", "Splendent Ebony Dragon Lord Helm (37 %) or Wise (27 %)", "Double Chance, Attack Increase, Attack", "Same, Incoming Heal", "Attack, HP, Front Attack Damage Boost"],
        ["Shoulders", "Splendent Ebony Dragon Lord Pauldrons (39 %) or Nuakum Pauldrons (25 %)", "Critical Damage Boost, Attack, Accuracy", "Critical Damage Boost, Attack, Accuracy", "Attack, Front Attack Damage Boost, Critical Hit"],
        ["Chest", "Splendent Ebony Dragon Lord Breastplate (40 %) or Wise (26 %)", "Damage Boost, Attack, Accuracy", "Damage Boost, Attack, Accuracy", "Attack, Front Attack Damage Boost, MP"],
        ["Legs", "Splendent Ebony Dragon Lord Greaves (36 %) or Wise (27 %)", "Attack Increase, Perfect Chance, Damage Tolerance, Attack", "Same", "Attack, HP, Critical Hit"],
        ["Gloves", "Splendent Ebony Dragon Lord Gloves (44 %) or Wise (31 %)", "Combat Speed, Perfect Chance, Attack", "Combat Speed, Perfect Chance, Attack", "Attack, Front Attack Damage Boost, HP"],
        ["Boots", "Splendent Ebony Dragon Lord Boots (36 %) or Wise (27 %)", "Move Speed, Perfect Chance, Attack", "Move Speed, Perfect Chance, Attack", "Attack, HP, Critical Hit"],
        ["Cloak", "Splendent Ebony Dragon Lord Cloak (37 %) or Wise (29 %)", "Double Chance, Attack Increase, Perfect Chance, Attack", "Same", "Attack, Front Attack Damage Boost, MP"],
        ["Necklace", "Splendent Ebony Dragon Lord Necklace (57 %) or Wise (39 %)", "Attack, Accuracy, Critical Hit", "Attack, Accuracy, Critical Hit, Block", "Attack, HP, MP, Critical Hit"],
        ["Earrings", "Splendent Ebony Dragon Lord Earrings (55 %) or Wise (37 %)", "Attack, Accuracy, Critical Hit", "Attack, Accuracy, Critical Hit, Block", "Attack, HP, MP, Accuracy Bonus"],
        ["Rings ×2", "Splendent Ebony Dragon Lord Ring (56 %) or Wise (37 %)", "Attack, Accuracy, Critical Hit · Skill levels for Overhead Slam and Rending Blow (+1 each ring)", "Attack, Accuracy, Critical Hit, Block", "Attack, HP, MP, Critical Hit"],
        ["Bracelets ×2", "Ascension Bracelet (50 %), Liberator Bracelet (31 %)", "God stats: Time, Destruction, Wisdom, Illusion", "Same", "Attack, HP, MP, Critical Hit"],
        ["Amulet", "Revelation Amulet (74 %) · Fierce Battle Amulet (26 %)", "Weapon Damage Boost 10 %, Perfect Chance 5 %", "PvP Damage Boost, Weapon Damage Boost 10 %", "–"],
        ["Belt · Runes", "Noble Belt · Clash Rune ×2", "Used by 100 % of Global top players", "Same", "–"]
      ],
      misc: {
        pve: ["Wings: Dark Veil (51 % of Global top players) or Talisra (37 %); Nightmare is the KR boss-damage pick.", "Titles: Empty Closet (73 %), Unbound by Genus (40 %); Global title effects are lower than KR.", "Manastones: Attack first, then Front Attack Damage Boost, HP and MP. Do not chase perfect rolls: rerolls cost about 200–300k each on TW."],
        pvp: ["Wings: Talisra (56 % KR PvP) or Brawler (24 %).", "Titles: Empty Closet, Saint of Altgard/Verteron, Rule All Creation.", "Swap the amulet to Fierce Battle for PvP."]
      },
      stats: ["PvE: any line with damage (Critical Hit, Damage Boost). Soul binds on weapon and guard: Weapon Damage Boost, Combat Speed, Damage Boost, Might", "God stats: Wisdom (Double Chance), Time (Combat Speed), Destruction (damage), some Accuracy", "MP fallback: Max MP, MP regen, +50 MP Daevanion nodes, mana potions", "PvP: keep the PvE gear and add Accuracy, Critical Hit, Combat Speed and PvP Damage Boost / Tolerance where available", "Genus Insight: roll attack lines, since they raise Combat Power"],
      ludra: ["25 Nov update (Global): fifth stigma slot; 50 new Stigma Shards (Bound) across new sources; Nightmare and Shugo Festival shop shard limits 35 → 50; Wind Breeze Merchants sell 20 shards at 250,000 Kina; Sync Stones from Transcendence Season Missions 3 → 12 per week (4 per ‘Way of the Transcended’ step); new daily dungeon Crobakhi’s Secret Depository (Kina, shares entries with the other daily dungeons); World Market and World Exchange (20 % fee); Abyss Corridor portal for the losing faction (−30 % Abyss Points); event Corroded Decontamination Facility (boss Bargott, item level 2,100, 7 runs a week, until 16 Dec).", "11 Nov update (Global): Ludra now gives 2 hours per run (Normal and Hard) and a weaker Fusion Reactor; Fire Temple and Ferocious Horn Den get Hard mode at item level 2,800; consumables last 10 minutes and survive death. No class changes were found in the Global notes of 4 or 11 Nov.", "Sanctuary Raid: Ludra (Global, 4 Nov 2026): Normal needs item level 2,800, Hard needs 3,000. Both open from day one.", "Early-access Ludra gear returns on 4 Nov with upgrade materials refunded.", "Global gear carries one line fewer than KR/TW and can roll Might, Precision and Combat Speed."],
      open: "Item names and shares are from the aion2-meta Global gear top 496 (29 Oct) and the global top 105. Substat lists are the KR top 810 priority table and aion2-guides.info; the PvP column is derived from them (the guide says to keep PvE gear and favor Accuracy, Crit and Combat Speed). Splendent Wise or Ebony depends on faction.",
      bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits. Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: it is not documented."
    },

    /* ---------------- ARCANA ---------------- */
    arcana: {
      // [card, pveGod, pvpGod, actives, passives, note]
      cards: [
        ["Parchment", "Life [Yustiel] (Vigor, 87 % KR, 71 % Global) or Marchutan (Magic, 94 %)", "Life [Yustiel] (Vigor, 92 % KR PvP)", "Overhead Slam, Ruinous Blow", "–", "Only these two of the six skill lines matter. Look for them when leveling the card."],
        ["Compass", "Death [Triniel] (Magic, KR PvE 83 %)", "Freedom [Vaizel]: Accuracy (Vigor, KR PvP 81 %)", "Rending Blow", "–", "Use the Freedom version for Accuracy."],
        ["Chalice", "Time [Siel]: Combat Speed (Vigor, 98 %)", "Time [Siel] (Vigor, 98 %)", "Any skill (crafting lets you choose two)", "–", "Craft it first. Vigor is near-universal."],
        ["Mirror", "Wisdom [Lumiel]: Double Chance (Magic, KR PvE 94 %)", "Illusion [Kaisinel] (Vigor, 55 %)", "–", "Attack Preparation, Experienced Counterstrike, Murderous Burst, Impact Hit, Identify Weakness", "Passive card: Attack Preparation first."],
        ["Bell", "Destruction [Zikel]: Attack (Magic, KR 97 %)", "Destruction (Magic, 93 %) or Nezekan (Vigor, 68 %)", "–", "Attack Preparation, Experienced Counterstrike, Murderous Burst, Impact Hit, Identify Weakness", "Second passive card."]
      ],
      sets: [["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Four-piece Vigor: the guide’s preferred set"], ["Magic Armor", "Restores 1,500 MP at MP ≤ 20 % (30 s)", "+1,000 PvE Defense at MP ≥ 50 %", "Two-piece, if MP runs dry"]],
      advice: "Leveling a card to 5 averages about +2 to a random skill. Average math from the guide: 14 (skill points and Daevanion) + 2 (ring) + 2 + 2 = 20 on Overhead Slam. If only one more skill can reach 20, pick Rending Blow over Ruinous Blow. Item level per card: Common 20, Rare 40, Epic 60, Unique 80.",
      globalNote: "The Global sample (top ~500) shows only Chalice (97 % Vigor) and Parchment (71 % Vigor, 30 % Magic); Compass, Mirror and Bell are at 0 %. Percentages are KR top 8,510 (25 Oct) unless marked Global. All cards are replaced in Season 2."
    },

    /* ---------------- PETS ---------------- */
    pets: {
      wheels: [
        ["Cogni", "Probably the first pick: Crit and Might scale melee damage.", "PvE Damage Boost 2–4 %", "PvE Tolerance", "Max-level bonus: HP +30, Crit +2, Might +1"],
        ["Fera", "Second pick: Accuracy for PvP.", "Weapon Damage Boost 1.5–3 %", "PvE Tolerance", "Max-level bonus: Accuracy +2, Dexterity +1, mount speed +3"],
        ["Natura", "Precision and Crit Resist when you have room.", "PvE Damage Boost 2–4 %", "Endurance", "Max-level bonus: Stamina +9, Crit Resist +2, Precision +1"],
        ["Varian", "Front Attack Damage Boost: pairs with the Gladiator’s Front Attack manastones.", "Front Attack Damage Boost 1.5–3 %", "Endurance", "Max-level bonus: Evasion +2, Constitution +1"],
        ["Special", "The only wheel with Double Chance in slot 4.", "Double Chance 1.5–3 %", "Damage Tolerance", "No owned effect"]
      ],
      slots: [["1 and 5", "Attack Bonus 8–16 (or Max Attack)", "Attack Bonus"], ["2 and 8", "HP Increase 0.8–1.6 %", "HP Increase"], ["3, 6 and 9", "Critical Hit or Accuracy Bonus 20–40", "Critical Hit and Accuracy Bonus"], ["4", "Wheel line (see the cards)", "Wheel line"], ["7", "PvE Damage Tolerance 2–4 %", "Damage Tolerance"]],
      rolling: T.pets.rolling || ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8"],
      ranges: T.pets.ranges || [],
      conflict: "The Gladiator guide only says to roll attack lines (they raise Combat Power) and links to a separate pet page. The slot values hold for damage classes in general (Aragon, aion2-guides.info) and the wheel order is derived from the owned effects. Pet levels and Genus Insight apply to all characters on the server."
    },

    /* ---------------- PANTHEON ---------------- */
    pantheon: {
      pvpTitle: "PvP",
      unlock: T.pantheon.unlock || [],
      sources: T.pantheon.sources || [],
      items: T.pantheon.items || [],
      god: [
        ["Wisdom", "Double Chance", "1", "3", ""],
        ["Time", "Combat Speed", "2", "1", ""],
        ["Destruction", "Attack", "3", "–", ""],
        ["Freedom", "Accuracy", "4", "2", ""],
        ["Life", "HP", "–", "4", ""]
      ],
      conflict: "The Gladiator guide does not cover the Pantheon. The god-stat order follows its gear advice (Wisdom for Double Chance, Time for Combat Speed, Destruction for damage, some Accuracy) and the KR top-810 bracelet lines (Time and Destruction at 100 %). The item lists above are the general placements, not Gladiator-specific. Statues are replaced, not upgraded.",
      later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
    },

    /* ---------------- DAEVANION ---------------- */
    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "aion2-guides.info quotes 223 skill-level points for the PvE route (Overhead Slam, Rending Blow, Attack Preparation, Ruinous Blow at +4 each) and 404 for the PvP route (Aerial Snare, Overhead Slam, Defiance, Mocking Blade at +4 each). Stage totals here are computed from the real layout; spend the remainder on cheap stat nodes along the way.",
      plans: {
        pve: [
          { t: "Core skill levels", d: "Overhead Slam and Rending Blow on every board, then Ruinous Blow.", targets: ["Overhead Slam", "Rending Blow", "Ruinous Blow"] },
          { t: "Passives", d: "Attack Preparation, Experienced Counterstrike, Murderous Burst, Impact Hit.", targets: ["Attack Preparation", "Experienced Counterstrike", "Murderous Burst", "Impact Hit"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Damage Boost, Crit Damage Boost.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2]] },
          { t: "Utility", d: "Sword Aura Rampage, Destructive Impulse, Identify Weakness, Crushing Wave, Leaping Slam.", targets: ["Sword Aura Rampage", "Destructive Impulse", "Identify Weakness", "Crushing Wave", "Leaping Slam"] }
        ],
        pvp: [
          { t: "Core skill levels", d: "Aerial Snare, Overhead Slam, Defiance, Mocking Blade (+4 each in the PvP route).", targets: ["Aerial Snare", "Overhead Slam", "Defiance", "Mocking Blade"] },
          { t: "Knockdown and survival", d: "Rush Strike, Ruinous Blow, Crushing Wave, Ankle Slice, Survival Willpower, Survival Stance.", targets: ["Rush Strike", "Ruinous Blow", "Crushing Wave", "Ankle Slice", "Survival Willpower", "Survival Stance"] },
          { t: "Corners both ways", d: "Offensive and defensive corners: Damage Tolerance, Crit Damage Tolerance, Multi-Hit Resist next to Combat Speed, Cooldown Reduction, Damage Boost.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Rending Blow, Leaping Slam, Attack Preparation, Impact Hit.", targets: ["Rending Blow", "Leaping Slam", "Attack Preparation", "Impact Hit"] }
        ],
        bf: [
          { t: "Core skill levels", d: "Aerial Snare, Overhead Slam, Defiance, Mocking Blade.", targets: ["Aerial Snare", "Overhead Slam", "Defiance", "Mocking Blade"] },
          { t: "Team-fight skills", d: "Leaping Slam (AoE pull at 16), Crushing Wave, Rush Strike, Survival Willpower, Impact Hit.", targets: ["Leaping Slam", "Crushing Wave", "Rush Strike", "Survival Willpower", "Impact Hit"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Ruinous Blow, Survival Stance, Ankle Slice.", targets: ["Ruinous Blow", "Survival Stance", "Ankle Slice"] }
        ]
      },
      azphel: {
        pvp: [
          { t: "Tolerance first", d: "Azphel adds PvP Damage Boost and Tolerance on the 4-point corners and Status Effect Chance / Resist on the 3-point nodes. Take PvP Damage Tolerance and Status Effect Resist first: a knocked-down or stunned bruiser is out of the fight.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Resist", 3]] },
          { t: "Damage and chance", d: "PvP Damage Boost corners, then Status Effect Chance (knockdown and root procs).", targets: [["PvP Damage Boost@U", 4], ["Status Effect Chance", 3]] }
        ]
      },
      skip: { pve: ["Aerial Snare", "Blood Absorption", "Protection Armor", "Max MP"], pvp: ["Keen Strike", "Sword Aura Rampage", "Blood Absorption", "Protection Armor", "Max MP"], bf: ["Keen Strike", "Sword Aura Rampage", "Blood Absorption", "Protection Armor", "Max MP"] },
      ariel: Object.assign({}, T.daevanion.ariel, {
        order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content; the guide’s route takes four PvE Damage Boost (+6 %), four Boss Damage Boost (+4 %), four PvE Damage Tolerance (+6 %) and two Critical Hit (+20)", "Critical Hit nodes next, then PvE Attack and Boss Attack pairs", "Damage Tolerance corners only for hard bosses", "Max MP nodes: skip unless a path forces you through them"]
      }),
      later: ["Marchutan board: orange Weapon Damage Boost/Tolerance (KR; not on the Global board list)", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
    },

    /* ---------------- SOURCES ---------------- */
    sources: [
      ["Global", "aion2-guides.info · Gladiator (Arthars Gaming, aLuckyRO, Sen, Ulfhednar, Grobs), upd. 31 Oct 2026", "https://aion2-guides.info/en/gladiator"],
      ["Global", "aion2-meta.com · Gladiator: KR top 8,510 (25 Oct), Global top 105 skills (29 Oct) and top 496 gear", "https://aion2-meta.com/guides/gladiator"],
      ["Global", "Ulfhednar · global macro variant (as listed on aion2-guides.info)", "https://aion2-guides.info/en/gladiator"],
      ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
      ["TW", "Arthars Gaming (Taiwan server) · PvE macro and gear costs, as listed on aion2-guides.info", "https://aion2-guides.info/en/gladiator"],
      ["KR", "Vortex Gaming · Korean PvP builds (as listed on aion2-guides.info)", "https://aion2-guides.info/en/gladiator"],
      ["KR", "AION2CAL data via aion2-meta.com: skill, stigma, arcana and gear usage of the Korean top players", "https://aion2-meta.com/guides/gladiator"],
      ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
      ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
      ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
      ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
      ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
      ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
      ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
    ],
    sourceNotes: ["No Gladiator Battlefield guide, Pet or Pantheon section exists in the sources; Battlefield is derived from the PvP builds, Pets and Pantheon are marked derived.", "The guide lists Ruinous Blow’s Lv 8 pick as +30 % Skill Critical Hit while Grobs prefers +20 % skill speed: treat it as a creator preference.", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
  };
})();
