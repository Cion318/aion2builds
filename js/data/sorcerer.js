/* Sorcerer content. Same structure as templar.js / assassin.js.
   Status flags used in the UI: ok = published by a top-player guide / dataset, derived = our own merge, unv = not verified / unknown */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {}, pantheon: {} };

  window.AION_CLASSES.sorcerer = {
    name: "Sorcerer",
    tagline: "Ranged fire-and-ice caster. Fire Mark sets up Blaze and Hellfire for the damage, Ice Chain and Winter’s Shackles keep enemies slowed and rooted. Mana is the resource: above 50 % MP you crit more, above 25 % you deal 20 % more.",
    updated: "2026-11-25",
    modes: {
      pve: { label: "PvE", intro: "Fire does the damage: Fire Mark marks the target and Blaze cashes it in, Hellfire is charged and cast by hand. Keep MP high with Flame Arrow, which fires automatically on a locked target.",
        facts: [["16 → 20", "Wish of Concentration first, then Hellfire"], ["~21,100", "DPS with stacked macro lines vs ~17,400 for one macro (EUTOPIA)"], ["100 %", "Element Enhancement usage, Global top players"], ["4", "Stigma slots on Global"]],
        loop: ["Lock the target (Tab or click): Flame Arrow keeps firing and restores MP", "Below Lv 16: Wish of Concentration first. From 16 it goes last, because it only cuts cooldowns", "Element Enhancement → Delayed Explosion → Winter’s Shackles → Hellfire fully charged (cast by hand, never in the macro)", "Fire Wall and Cold Storm, then Bittercold Wind, Blaze (needs Fire Mark), Firestorm", "Flame Arrow when everything is on cooldown", "Use the built-in macro (10 ms per step below 50 ping, 15–20 ms above). Never a mouse macro: NCSoft bans for that"] },
      pvp: { label: "PvP", intro: "No dedicated Sorcerer PvP guide exists for Global. This build is derived from the KR top-728 PvP data (aion2-meta) and the notes in the PvE guides: more control (Bittercold Wind, Winter’s Shackles, Frost), Steel Barrier for tolerance and Firestorm’s heal cut.",
        facts: [["85 %", "Bittercold Wind at Lv 20+ (KR PvP)"], ["A", "PvP tier (aion2-meta)"], ["−60 %", "Incoming heal for 5 s: Firestorm PvP pick"], ["4", "Stigma slots on Global"]],
        loop: ["Open from range: Bittercold Wind (Critical Hit, ignores Block and Evasion) and Winter’s Shackles (+10 % PvP damage on landing)", "Root and slow with Ice Chain and Cold Storm; keep enemies off you", "Firestorm with the heal-cut specialty against healers (EPIC PLK)", "Steel Barrier and Defiance for tolerance when the fight turns", "Never let MP drop under 50 %: crit and damage bonuses depend on it"] },
      bf: { label: "Battlefield", intro: "Battlefield (Arena of Tactics) is the 10v10 objective mode. Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork. No Sorcerer Battlefield guide exists yet; this build is derived from PvP data.",
        facts: [["10v10", "Push the Shard Catalyst, 10 min limit"], ["10 s", "Respawn timer"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
        loop: ["Stay behind your front line: you are a backliner with roots and slows", "Cold Storm and Winter’s Shackles hold groups on the Catalyst, Hellfire punishes rooted targets", "Delayed Explosion becomes AoE at stigma Lv 15 and is the team-fight pick", "MP management decides your uptime: fight from range and let Flame Arrow restore it", "Respawn is 10 s: do not overextend, but trade if it keeps the Catalyst contested"] }
    },

    /* ---------------- SKILLS ---------------- */
    skills: {
      patch: ["No Sorcerer skill changes on Global (25 Nov).", "Fifth stigma slot: see the Stigmas tab."],
      // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
      active: [
        ["Wish of Concentration", "16 → 20", "16–20", ["Lv 8: +10 % additional Attack", "Lv 12: +10 % Combat Speed", "Lv 16: −10 s all skill cooldowns"], ["Lv 8: +10 % additional Attack", "Lv 12: +10 % Combat Speed", "Lv 16: −10 s all skill cooldowns"], "Cast first below Lv 16, last at 16+. Level 20+ on 80 % (PvE) and 70 % (PvP) of KR top players."],
        ["Hellfire", "16 → 20", "12–16", ["Lv 8: +30 % skill speed (alternative: Fire DoT for 10 s, mobile)", "Lv 12: ignores Block and Evasion, Multi-Hit", "Lv 16: −15 s cooldown"], ["Lv 8: +30 % skill speed", "Lv 12: ignores Block and Evasion", "Lv 16: −15 s cooldown"], "Charge fully and cast by hand. Level 20 is the endgame goal (Global average 20.1)."],
        ["Firestorm", "16 → 20", "16", ["Lv 8: +20 % skill speed (or −50 % MP cost early)", "Lv 12: −2 s Hellfire cooldown per fireball", "Lv 16: +15 % damage per fireball, up to +75 %"], ["Lv 8: +20 % skill speed", "Heal cut: −60 % incoming heal for 5 s (EPIC PLK)", "Lv 16: +15 % damage per fireball"], "In PvP take the heal-cut specialty."],
        ["Blaze", "16 → 20", "16", ["Lv 8: delayed damage after 3 s (or HP absorb on solo hard bosses)", "Lv 12: Multi-Hit", "Lv 16: −3 s Wish cooldown on hit"], ["Lv 8: delayed damage after 3 s", "Lv 12: Multi-Hit", "Lv 16: −3 s Wish cooldown on hit"], "Needs Fire Mark on the target. On the Daevanion board this node is listed as Flame Explosion (our reading of the name)."],
        ["Bittercold Wind", "16", "16–20", ["Lv 8: +1 s duration (alternatives: mobile, pull effect)", "Lv 12: ignores Block and Evasion, Critical Hit", "Lv 16: −1 s Frost cooldown on hit"], ["Lv 8: pull effect", "Lv 12: ignores Block and Evasion, Critical Hit", "Lv 16: −1 s Frost cooldown on hit"], "Level 20+ on 85 % of KR PvP top players, the most used PvP skill."],
        ["Winter’s Shackles", "16 → 20", "16", ["Lv 8: +20 % PvE and +10 % PvP Damage Boost for 5 s on landing", "Lv 12: Winter’s Illusion chain", "Lv 16: −15 s cooldown"], ["Lv 8: +10 % PvP Damage Boost for 5 s on landing", "Lv 12: Winter’s Illusion chain", "Alternative: 30 % Frost for 3 s"], "A damage buff in PvE, a control tool in PvP."],
        ["Flame Arrow", "16 → 20", "16", ["Early: +20 % MP restored", "Lv 8: +50 % Multi-Hit", "Lv 12: +5 % Fire Damage Boost for 10 s on Pyroclasm", "Lv 16: Blaze cooldown reset on Pyroclasm"], ["Lv 8: +50 % Multi-Hit", "Lv 12: +5 % Fire Damage Boost for 10 s on Pyroclasm"], "Basic attack on left click. It keeps your MP up."],
        ["Ice Chain", "12", "12–16", ["Lv 8: +20 % skill speed (or −20 % MP cost)", "Lv 12: −1 s Winter’s Shackles cooldown per hit", "Lv 16: 5 % Frost for 2 s on Cold Wave"], ["Lv 8: +20 % skill speed", "Lv 12: −1 s Winter’s Shackles cooldown per hit"], "Dropped from the in-game macro on 17 Oct. Used by 35 % of KR PvP players at Lv 20+."],
        ["Flame Scattershot", "12", "skip", ["Only on staggered targets", "Lv 8: mobile", "Lv 12: Multi-Hit"], [], "Needs its own key. Only 0.8 % of KR players level it to 20."],
        ["Frost", "leveling / skip", "12", ["Restores 200 MP", "Lv 8: −5 s cooldown, Frost resets Frost Burst", "Lv 16: +1 s Frost duration"], ["Lv 12: +25 % Frost chance vs player targets", "Lv 16: +1 s Frost duration"], "Mostly a leveling skill; the PvP route gives it +4."],
        ["Defiance", "12", "12–16", ["Lv 8: restores 20 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +50 % PvE / +25 % PvP Damage Tolerance during Tenacity"], ["Lv 8: restores 20 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +25 % PvP Damage Tolerance during Tenacity"], "Level 20+ on 22 % of KR PvP players, 0.2 % in PvE."],
        ["Frost Burst", "skip", "12", ["Only on frozen targets; Krix Domi keeps it until about 2,700 GS and 150k CP"], ["Only on frozen targets"], "Results vary. 12 % of KR PvP players take it to 20."]
      ],
      passive: [
        ["Robe of Flame (Flame Robe)", "max first", "high", "Accuracy, PvE Damage Boost, Double Chance. On 75 % of KR PvE gear lines, 37 % in PvP (Global average level 23.6)."],
        ["Fire Mark", "max", "low", "Applies the mark Blaze needs. 17 % of PvE gear lines."],
        ["Grace of Enhancement", "max", "low", "+20 % PvE Damage Boost at 25 %+ MP, extra hits. Multiplied by Element Enhancement at stigma Lv 15."],
        ["Robe of Earth (Earth Robe)", "max", "–", "Max MP and Crit at 50 %+ MP."],
        ["Vitality Evaporation", "points", "–", "Extra damage on targets above 70 % HP."],
        ["Robe of Cold", "points", "mid", "Defense, Crit Resist, slows attackers. 7 % of PvP gear lines."],
        ["Cold Snap", "low", "–", "Extra damage on slowed targets. EUTOPIA leaves it low."],
        ["Revitalization Contract", "–", "high", "23 % of KR PvP gear lines."],
        ["Grace of Resistance, Absorb Essence", "–", "points", "PvP survival; 12 % and 7 % of PvP gear lines."]
      ],
      levelOrder: "Wish of Concentration to 16 first (and 20 later), then Hellfire to 20 in the endgame. Flame Arrow, Firestorm and Blaze only need 16. Rings add +2 Bittercold Wind and +2 Wish. Keep separate skill presets for PvE and PvP.",
      passiveNote: "Gear lines: Robe of Flame on every piece (EUTOPIA).",
      bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Bittercold Wind and Winter’s Shackles root and slow groups: take the duration and cooldown specialties.", "Firestorm’s heal cut is strong against enemy supports in a 10v10."]
    },

    /* ---------------- STIGMAS ---------------- */
    stigmas: {
      cost: [[5, 5], [10, 15], [15, 35], [20, 75]],
      effects: {
        "Element Enhancement": [["5", "+200 Accuracy"], ["10", "Robe of Flame ×1.5"], ["15", "Grace of Enhancement ×1.5"], ["20", "+10 % additional Fire and Water Attack"]],
        "Delayed Explosion": [["5", "Restores 200 MP"], ["10", "−10 s cooldown"], ["15", "Becomes an AoE"], ["20", "+10 % additional damage taken by the target"]],
        "Fire Wall": [["5", "Enhanced Embers"], ["10", "+2 m width"], ["15", "+2 s summon duration"], ["20", "+10 s Embers duration"]],
        "Cold Storm": [["5", "Enhanced Frostbite"], ["10", "30 % Root for 2 s"], ["15", "+3 s summon duration"], ["20", "+10 s Frostbite duration"]],
        "Steel Barrier": [["5", "+10 % Move Speed"], ["10", "HP regeneration"], ["15", "+10 % PvE and +5 % PvP Damage Tolerance"], ["20", "−15 s cooldown"]],
        "Glacial Smite": [["5", "Up to +20 % damage on multiple targets"], ["10", "−30 s cooldown"], ["15", "50 % Frost for 3 s"], ["20", "Multi-Hit, ignores Block and Evasion"]],
        "Divine Burst": [["5", "+20 % skill speed"], ["10", "Absorbs 10 % HP"], ["15", "75 % Knock Back"], ["20", "Stun for 3 s after Knock Back"]],
        "Arctic Armor": [["?", "Breakpoints not documented in the sources used"]],
        "Hibernation": [["?", "Breakpoints not documented in the sources used"]],
        "Soul Freeze": [["?", "Breakpoints not documented in the sources used"]]
      },
      loadouts: {
        pve: [
          { id: "dps", title: "Damage · Element Enhancement", order: ["Element Enhancement", "Delayed Explosion", "Fire Wall", "Cold Storm", "Glacial Smite"], status: "ok", why: "EUTOPIA’s order: all four to 5, then all to 10, then Element Enhancement to 20. His own character sits at 11 / 7 / 5 / 5. Global usage: Element Enhancement 100 %, Delayed Explosion and Fire Wall 73 %, Cold Storm 67 %. Fifth slot (25 Nov patch): Glacial Smite, KR/TW slot-5 pick, up to +20 % vs several targets.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 10, 10, 10, 10]), row([20, 10, 10, 10, 10])] },
          { id: "lev", title: "Leveling · Steel Barrier", order: ["Element Enhancement", "Steel Barrier", "Fire Wall", "Cold Storm", "Delayed Explosion"], status: "ok", why: "While leveling, Steel Barrier gives distance and a small regeneration; swap it for Delayed Explosion in groups at the level cap. Slots open at Lv 22, 27, 32 and 37. Fifth slot (25 Nov patch): Delayed Explosion, no longer needs a swap at the cap.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 5, 5, 5, 5]), row([10, 10, 5, 5, 10])] },
          { id: "alt", title: "Alternative · Taiwan six-slot setup (aLuckyRO)", order: ["Element Enhancement", "Delayed Explosion", "Fire Wall", "Cold Storm", "Divine Burst"], status: "derived", why: "aLuckyRO’s Taiwan client uses six slots: the four above plus Glacial Smite and Divine Burst. Global now fits five (25 Nov), so Divine Burst takes the fifth slot here. Fifth slot (25 Nov patch): Divine Burst, the other TW reserve pick.",
            rows: [row([10, 10, 5, 5, 5]), row([15, 10, 10, 10, 10])] }
        ],
        pvp: [
          { id: "duel", title: "Control and tolerance", order: ["Element Enhancement", "Steel Barrier", "Cold Storm", "Delayed Explosion", "Glacial Smite"], status: "derived", why: "Derived from the KR PvP top 728: Element Enhancement 99.5 %, Steel Barrier 98.5 %, Delayed Explosion 97.7 %, Cold Storm 96.7 %. Steel Barrier at 15 gives +5 % PvP tolerance. Fifth slot (25 Nov patch): Glacial Smite, 92 % in KR PvP, freezes.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 5, 5, 5]), row([15, 15, 10, 10, 10]), row([20, 15, 10, 10, 10])] },
          { id: "swap", title: "Swap · Glacial Smite", order: ["Element Enhancement", "Steel Barrier", "Cold Storm", "Glacial Smite", "Delayed Explosion"], status: "derived", why: "Glacial Smite (KR PvP 92 %): 50 % Frost for 3 s at Lv 15 and ignore-Block Multi-Hit at 20. Replaces Delayed Explosion when you want more freezes. Fifth slot (25 Nov patch): Delayed Explosion, back in next to Glacial Smite.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 5, 5]), row([15, 15, 10, 15, 10])] }
        ],
        bf: [
          { id: "bf", title: "10v10 team fights", order: ["Element Enhancement", "Delayed Explosion", "Cold Storm", "Steel Barrier", "Divine Burst"], status: "unv", why: "Derived from the PvP data. Delayed Explosion turns into an AoE at 15 and Cold Storm roots at 10: both help in a crowd. Gear is equalized, so stigma levels matter more than usual. Fifth slot (25 Nov patch): Divine Burst, knock-back and stun to peel divers.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 5, 5]), row([15, 15, 10, 10, 10]), row([20, 15, 10, 10, 10])] },
          { id: "bf2", title: "Alternative · Divine Burst peel", order: ["Element Enhancement", "Delayed Explosion", "Cold Storm", "Divine Burst", "Steel Barrier"], status: "unv", why: "Divine Burst knocks back at 15 and stuns at 20: a peel tool against divers. Unproven in Battlefield. Fifth slot (25 Nov patch): Steel Barrier, +5 % PvP tolerance at 15.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 10, 15, 10])] }
        ]
      },
      shardNotes: ["25 Nov patch: five slots. New Stigma Shard sources add 50 shards; Nightmare and Shugo Festival shop limits rise from 35 to 50 per character; Wind Breeze Merchants (Special tab) sell 20 more at 250,000 Kina each. The fifth slot’s unlock level is not given in the patch notes.", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375.", "Leveling alone gives about 30 shards by Lv 45; the rest comes from Nightmare Fragments, Shugo Tokens and Abyss purchases.", "Stigma breakpoints are our budget spread of the guide targets: the guide itself only gives the end state (20 / 10 / 10 / 10)."],
      later: ["Slot 6 (KR/TW since 25 Mar 2026; Global got slot 5 on 25 Nov 2026): Glacial Smite and Divine Burst join the main four", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW since 1 Jul 2026)", "Arctic Armor, Hibernation and Soul Freeze are common in KR (up to 96 % in PvP) but rare on Global (12–21 %)"]
    },

    /* ---------------- GEAR ---------------- */
    gear: {
      intro: "Top Global Sorcerers wear the Splendent Ebony or Wise Dragon Lord set with a Spellbook and Guard, an Ascension Bracelet, Revelation Amulet, Noble Belt and Clash Runes. Every piece carries Robe of Flame (EUTOPIA). Crafted pieces roll 5 Soul Binding lines and keep them when upgraded.",
      pvpLabel: "PvP",
      // [slot, item, pve, pvp, extras]
      rows: [
        ["Spellbook", "Splendent Ebony Dragon Lord Spellbook (57 %) or Wise (41 %), +15 to +20", "Combat Speed, Weapon Damage Boost, Might, Multi-Hit Chance, Damage Boost · Skill: Robe of Flame", "Combat Speed, Weapon Damage Boost, Might, Damage Boost", "Attack, Weapon Damage Boost, MP, Accuracy Bonus"],
        ["Guard (off-hand)", "Splendent Ebony Dragon Lord Guard (52 %) or Wise (43 %)", "Combat Speed, Weapon Damage Boost, Might, Damage Boost", "Same", "Attack, HP, MP"],
        ["Helm", "Splendent Ebony Dragon Lord Helm (32 %) or Wise (29 %)", "Double Chance, Attack Increase, Attack; free fifth: Crit or Accuracy", "Same, Incoming Heal", "Attack, HP, Critical Hit"],
        ["Shoulders", "Splendent Ebony Dragon Lord Pauldrons (33 %)", "Double Chance, Attack, Critical Damage Boost; one free line", "Critical Damage Boost, Attack, Critical Hit", "Attack, Critical Hit, HP"],
        ["Chest", "Splendent Ebony / Wise Dragon Lord Breastplate (30 % each)", "Damage Boost, Perfect Chance, Attack; one free line", "Damage Boost, Attack, Critical Hit, Accuracy", "Attack, MP, HP"],
        ["Legs", "Splendent Ebony Dragon Lord Greaves (32 %) or Nuakum Greaves (29 %)", "Attack Increase, Damage Tolerance, Attack, Perfect Chance", "Same", "Attack, HP, MP"],
        ["Gloves", "Splendent Ebony Dragon Lord Gloves (37 %) or Nuakum Gloves (27 %)", "Perfect Chance, Combat Speed, Attack", "Combat Speed, Attack, Critical Hit", "Attack, Critical Hit, Accuracy Bonus"],
        ["Boots", "Splendent Ebony Dragon Lord Boots (35 %)", "Move Speed, Perfect Chance, Attack", "Move Speed, Attack, Critical Hit", "Attack, Critical Hit, MP"],
        ["Cloak", "Splendent Ebony Dragon Lord Cloak (38 %)", "Double Chance, Attack Increase, Attack", "Double Chance, Attack Increase, Perfect Chance", "Attack, Critical Hit, HP"],
        ["Necklace", "Splendent Ebony Dragon Lord Necklace (46 %)", "Combat Speed, Might, Attack · Skill: Robe of Flame", "Attack, Critical Hit, Accuracy", "Attack, MP, HP"],
        ["Earrings", "Splendent Ebony Dragon Lord Earrings (45 %)", "Might, Precision, Move Speed, Attack (Precision and Move Speed can give way to Attack or Crit)", "Attack, Critical Hit, Accuracy", "Attack, Critical Hit, HP, Accuracy Bonus"],
        ["Rings ×2", "Splendent Ebony Dragon Lord Ring (54 %)", "Skill levels to fill Arcana gaps (+2 Bittercold Wind, +2 Wish)", "Attack, Critical Hit", "Attack, HP, Critical Hit, MP"],
        ["Bracelets ×2", "Ascension Bracelet (50 %), Liberator Bracelet (29 %)", "God stats: Time, Destruction, Illusion, Wisdom", "Same", "Attack, HP, Critical Hit, MP"],
        ["Amulet", "Revelation Amulet (64 %) · Fierce Battle Amulet (37 %)", "Weapon Damage Boost 10 %, Perfect Chance 5 %", "PvP Damage Boost, Weapon Damage Boost 10 %", "–"],
        ["Belt · Runes", "Noble Belt · Clash Rune ×2", "Used by 100 % of Global top players", "Same", "–"]
      ],
      misc: {
        pve: ["Wings: Talisra (cooldown reduction; 60 % of Global top players), Dark Veil (22 %), Forest Spirit as a stand-in.", "Titles: Unbound by Genus, Saint of Vanguard; Through Heaven Back early (needs 700 skins). Empty Closet is used by 76 % of KR top players.", "Manastones: Attack, Critical Hit, Accuracy. Watch Max MP and MP regen so the rotation does not run dry."],
        pvp: ["Wings: Talisra or Brawler (KR PvP 65 % / 20 %).", "Titles: Empty Closet, Rule All Creation, Saint of Altgard/Verteron.", "Swap the amulet to Fierce Battle for PvP."]
      },
      stats: ["Damage: Attack, Double Chance, Combat Speed, Damage Boost, Weapon Damage Boost, Might", "MP: above 50 % MP grants more crit, above 25 % grants +20 % damage: keep Max MP and MP regen up", "Critical Hit and Accuracy via manastones on shoulders, gloves, boots, necklace and earrings", "PvP: add Incoming Heal, Damage Tolerance and Critical Hit Resist; HP manastones matter more"],
      ludra: ["25 Nov update (Global): fifth stigma slot; 50 new Stigma Shards (Bound) across new sources; Nightmare and Shugo Festival shop shard limits 35 → 50; Wind Breeze Merchants sell 20 shards at 250,000 Kina; Sync Stones from Transcendence Season Missions 3 → 12 per week (4 per ‘Way of the Transcended’ step); new daily dungeon Crobakhi’s Secret Depository (Kina, shares entries with the other daily dungeons); World Market and World Exchange (20 % fee); Abyss Corridor portal for the losing faction (−30 % Abyss Points); event Corroded Decontamination Facility (boss Bargott, item level 2,100, 7 runs a week, until 16 Dec).", "11 Nov update (Global): Ludra now gives 2 hours per run (Normal and Hard) and a weaker Fusion Reactor; Fire Temple and Ferocious Horn Den get Hard mode at item level 2,800; consumables last 10 minutes and survive death. No class changes were found in the Global notes of 4 or 11 Nov.", "Sanctuary Raid: Ludra (Global, 4 Nov 2026): Normal needs item level 2,800, Hard needs 3,000. Both open from day one.", "Early-access Ludra gear returns on 4 Nov with upgrade materials refunded.", "Global gear carries one line fewer than KR/TW and can roll Might, Precision and Combat Speed."],
      open: "Item names and shares are from the aion2-meta Global gear top 496 (29 Oct); substat lists are EUTOPIA’s (Global) and the KR top 760 priority table. The PvP column is derived: no Global PvP gear guide exists for the Sorcerer. Splendent Wise or Ebony depends on faction.",
      bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits. Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: it is not documented."
    },

    /* ---------------- ARCANA ---------------- */
    arcana: {
      // [card, pveGod, pvpGod, actives, passives, note]
      cards: [
        ["Chalice", "Time [Siel]: Combat Speed (Vigor, 98 % KR, 83 % Global)", "Time [Siel] (Vigor, 99 % KR PvP)", "Firestorm +3, Blaze +2, Bittercold Wind +2, Wish +2", "–", "Primal Vigor. Craft it first and pick the skill line."],
        ["Parchment", "Life [Yustiel] (Vigor, 92 % KR, 59 % Global) or Marchutan (Magic, 94 %)", "Life [Yustiel] (Vigor, 93 % KR PvP)", "Hellfire +3, Firestorm +2, Blaze +2, Wish +2", "–", "Primal Vigor. The Hellfire line is the endgame goal."],
        ["Compass", "Freedom [Vaizel]: Accuracy / Triniel (Magic, KR PvE 89 %)", "Vaizel (Vigor, KR PvP 64 %)", "Bittercold Wind +3, Winter’s Shackles +3, Defiance +2, Ice Chain +1", "–", "Magic Armor set on the Krix Domi build."],
        ["Mirror", "Illusion [Kaisinel]: Cooldown Reduction (KR PvE: Lumiel Magic 77 %)", "Illusion [Kaisinel] (Vigor, KR PvP 56 %)", "–", "Robe of Flame +4, Robe of Earth +2, Vitality Evaporation +2, Absorb Essence +1", "Four passive lines, Robe of Flame first."],
        ["Bell", "Destruction [Zikel]: Attack (Magic, KR 98 %)", "Destruction (Magic, KR PvP 94 %) or Nezekan (Vigor, 56 %)", "–", "Fire Mark +4, Robe of Cold +2, Revitalization Contract +2, Grace of Resistance +1", "Fire Mark gets the largest line."]
      ],
      sets: [["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Chalice and Parchment: the Global standard"], ["Magic Armor", "Restores 1,500 MP at MP ≤ 20 % (30 s)", "+1,000 PvE Defense at MP ≥ 50 %", "Compass, Mirror and Bell in Krix Domi’s build; the MP refill matters for a mana class"]],
      advice: "Krix Domi’s goals: Wish of Concentration to 20 first, then Hellfire to 20 in the endgame; Flame Arrow, Firestorm and Blaze only need 16. Earlier stages use the same lines at +2 / +1. Item level per card: Common 20, Rare 40, Epic 60, Unique 80.",
      globalNote: "The Global sample (top ~500, NCSoft data) shows only Chalice and Parchment so far; Compass, Mirror and Bell are at 0 %. All cards are replaced in Season 2. Percentages are KR top 6,138 (25 Oct) unless marked Global."
    },

    /* ---------------- PETS ---------------- */
    pets: {
      wheels: [
        ["Cogni", "Probably the first pick: Crit and Might scale caster damage.", "PvE Damage Boost 2–4 %", "PvE Tolerance", "Max-level bonus: HP +30, Crit +2, Might +1"],
        ["Natura", "Precision and Crit Resist, helps hold crit while MP is high.", "PvE Damage Boost 2–4 %", "Endurance", "Max-level bonus: Stamina +9, Crit Resist +2, Precision +1"],
        ["Fera", "Accuracy for the PvP and the title Unbound by Genus.", "Weapon Damage Boost 1.5–3 %", "PvE Tolerance", "Max-level bonus: Accuracy +2, Dexterity +1, mount speed +3"],
        ["Varian", "Not needed, except for the title Unbound by Genus.", "Front Attack Damage Boost 1.5–3 %", "Endurance", "Max-level bonus: Evasion +2, Constitution +1"],
        ["Special", "The only wheel with Double Chance in slot 4.", "Double Chance 1.5–3 %", "Damage Tolerance", "No owned effect"]
      ],
      slots: [["1 and 5", "Attack Bonus 8–16 (or Max Attack)", "Attack Bonus"], ["2 and 8", "HP Increase 0.8–1.6 % (MP lines if offered)", "HP Increase"], ["3, 6 and 9", "Critical Hit or Accuracy Bonus 20–40", "Critical Hit and Accuracy Bonus"], ["4", "Wheel line (see the cards)", "Wheel line"], ["7", "PvE Damage Tolerance 2–4 %", "Damage Tolerance"]],
      rolling: T.pets.rolling || ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8"],
      ranges: T.pets.ranges || [],
      conflict: "The Sorcerer sources only link to a separate pet page; no caster-specific pet list was published. The slot values hold for damage classes in general (Aragon, aion2-guides.info) and the wheel order is derived from the owned effects. Pet levels and Genus Insight apply to all characters on the server."
    },

    /* ---------------- PANTHEON ---------------- */
    pantheon: {
      pvpTitle: "PvP",
      unlock: T.pantheon.unlock || [],
      sources: T.pantheon.sources || [],
      items: T.pantheon.items || [],
      god: [
        ["Time", "Combat Speed", "1", "1", ""],
        ["Destruction", "Attack", "2", "–", ""],
        ["Illusion", "Cooldown Reduction (Wish and Hellfire windows)", "3", "2", ""],
        ["Wisdom", "Double Chance", "4", "–", ""],
        ["Freedom", "Accuracy", "–", "3", ""],
        ["Life", "HP", "–", "4", ""]
      ],
      conflict: "The Sorcerer sources do not mention the Pantheon. The god-stat order is derived from the bracelet lines of the KR top 760 (Time, Destruction and Illusion at 100 %, Wisdom at 99 %). The item lists above are the general placements, not Sorcerer-specific. Statues are replaced, not upgraded.",
      later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
    },

    /* ---------------- DAEVANION ---------------- */
    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "aion2-guides.info quotes a PvE route of 264 skill-level points and a PvP route of 383. Stage totals here are computed from the real layout; spend the remainder on cheap stat nodes along the way. The Blaze skill appears as “Flame Explosion” on the board (our reading).",
      plans: {
        pve: [
          { t: "Core skill levels", d: "Wish of Concentration, Firestorm, Flame Arrow and Flame Explosion (Blaze) on every board.", targets: ["Wish of Concentration", "Firestorm", "Flame Arrow", "Flame Explosion"] },
          { t: "Hellfire and passives", d: "Hellfire, Bittercold Wind, Winter’s Shackles, Fire Mark, Grace of Enhancement, Earth Robe.", targets: ["Hellfire", "Bittercold Wind", "Winter’s Shackles".replace("’", "'"), "Fire Mark", "Grace of Enhancement", "Earth Robe"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction first, then Damage Boost and Crit Damage Boost. Skip Multi-Hit and defensive corners.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2]] },
          { t: "Utility", d: "Flame Scattershot, Flame Robe, Vitality Evaporation, Cold Snap, Ice Chain.", targets: ["Flame Scattershot", "Flame Robe", "Vitality Evaporation", "Cold Snap", "Ice Chain"] }
        ],
        pvp: [
          { t: "Core skill levels", d: "Firestorm, Winter's Shackles and Frost first (+4 each in the PvP route).", targets: ["Firestorm", "Winter's Shackles", "Frost"] },
          { t: "Control and survival", d: "Revitalization Contract (+4), Flame Arrow, Ice Chain, Bittercold Wind, Wish of Concentration, Defiance.", targets: ["Revitalization Contract", "Flame Arrow", "Ice Chain", "Bittercold Wind", "Wish of Concentration", "Defiance"] },
          { t: "Corners both ways", d: "Offensive and defensive corners: Damage Tolerance, Crit Damage Tolerance, Multi-Hit Resist next to Combat Speed, Cooldown Reduction, Damage Boost.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Flame Explosion (Blaze), Frost Burst, Grace of Resistance, Cold Snap, Flame Robe.", targets: ["Flame Explosion", "Frost Burst", "Grace of Resistance", "Cold Snap", "Flame Robe"] }
        ],
        bf: [
          { t: "Core skill levels", d: "Firestorm, Winter's Shackles, Frost.", targets: ["Firestorm", "Winter's Shackles", "Frost"] },
          { t: "Team-fight skills", d: "Bittercold Wind, Ice Chain, Wish of Concentration, Hellfire, Defiance.", targets: ["Bittercold Wind", "Ice Chain", "Wish of Concentration", "Hellfire", "Defiance"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Revitalization Contract, Flame Arrow, Flame Explosion.", targets: ["Revitalization Contract", "Flame Arrow", "Flame Explosion"] }
        ]
      },
      azphel: {
        pvp: [
          { t: "Tolerance first", d: "Azphel adds PvP Damage Boost and Tolerance on the 4-point corners and Status Effect Chance / Resist on the 3-point nodes. A rooted caster dies: take PvP Damage Tolerance and Status Effect Resist first.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Resist", 3]] },
          { t: "Damage and chance", d: "PvP Damage Boost corners, then Status Effect Chance (your Frost and Root procs).", targets: [["PvP Damage Boost@U", 4], ["Status Effect Chance", 3]] }
        ]
      },
      skip: { pve: ["Frost Burst", "Defiance", "Revitalization Contract", "Grace of Resistance", "Max MP"], pvp: ["Earth Robe", "Vitality Evaporation", "Max MP"], bf: ["Earth Robe", "Vitality Evaporation", "Max MP"] },
      ariel: Object.assign({}, T.daevanion.ariel, {
        order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content", "Critical Hit nodes: above 50 % MP you crit more, so crit stacks well", "PvE Attack and Boss Attack pairs", "Damage Tolerance corners only for hard bosses; Max MP nodes only when a path forces you through them (MP is your resource, so they are not wasted)"]
      }),
      later: ["Marchutan board: orange Weapon Damage Boost/Tolerance (KR; not on the Global board list)", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
    },

    /* ---------------- SOURCES ---------------- */
    sources: [
      ["Global", "aion2-guides.info · Sorcerer (EUTOPIA, Krix Domi, aLuckyRO, MMO Codex/Grobs, EPIC PLK), upd. 28 Oct 2026", "https://aion2-guides.info/en/sorcerer"],
      ["Global", "aion2-meta.com · Sorcerer: KR top 6,138 (25 Oct), Global top 63 skills (29 Oct) and top 496 gear", "https://aion2-meta.com/guides/sorcerer"],
      ["Global", "Krix Domi · top Sorcerer on the Global DPS meter (Arcana goals, Oct 14)", "https://www.youtube.com/watch?v=y2PAgn3oFLw"],
      ["Global", "EUTOPIA · global, Korean and Taiwan boss logs (Oct 11, global update)", "https://www.youtube.com/watch?v=Qr9NvMvI1-M"],
      ["Global", "EPIC PLK · PvP heal-cut pick on Firestorm", "https://www.youtube.com/watch?v=i7a95jUerKE"],
      ["Global", "MMO Codex · Sorcerer guide (stigma priority, macro order)", "https://mmo-codex.com/articles/aion-2-sorcerer-guide/"],
      ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
      ["TW", "aLuckyRO · Taiwan client beginner guide (Sep 15), six-slot stigma setup", "https://www.youtube.com/watch?v=s-pYR_fmMDk"],
      ["KR", "Vortex Gaming · Korean servers", "https://vortexgaming.io/en/postdetail/724101"],
      ["KR", "AION2CAL data via aion2-meta.com: skill, stigma, arcana and gear usage of the Korean top players", "https://aion2-meta.com/guides/sorcerer"],
      ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
      ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
      ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
      ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
      ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
      ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
      ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
    ],
    sourceNotes: ["The Sorcerer page on aion2-guides.info states that no PvP guide exists yet: the PvP and Battlefield builds are derived from the KR PvP top 728 and the PvE guides’ side notes.", "Pantheon and pets have no Sorcerer-specific source; those tabs are marked as derived.", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
  };
})();
