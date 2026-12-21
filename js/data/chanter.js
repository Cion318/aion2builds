/* Chanter content. Same structure as the other class files.
   Status flags used in the UI: ok = published by a guide / dataset, derived = our own merge, unv = not verified / unknown.
   Sources: metabot.gg skill pages (specializations, level-1 data), gamerblurb build guide, roonby PvE guide, gamewith.ai planner. No aion2-guides.info or aion2-meta page could be loaded. */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {}, pantheon: {} };

  window.AION_CLASSES.chanter = {
    name: "Chanter",
    tagline: "Staff-and-guard support DPS. Party Mantras carry the group, Dark Crush is triggered by Spinning Strike, Impactful Crush and Marchutan’s Wrath, and Recuperation heals the party.",
    updated: "2026-11-25",
    modes: {
      pve: { label: "PvE", intro: "Mantras first: Undefeated Mantra (PvE Damage Boost and Tolerance for the party), Sprint Mantra, then Power of the Storm before the boss. Run one macro that keeps Dark Crush firing and heal by hand with Recuperation.",
        facts: [["10.5 %", "Undefeated Mantra, PvE Damage Boost and Tolerance at Lv 1"], ["+20 %", "Power of the Storm: Combat Speed, and −20 % cooldowns for 10 s"], ["50 %", "Critical Hit cap on Global"], ["4", "Stigma slots on Global"]],
        loop: ["Before the pull: Undefeated Mantra, Sprint Mantra, Power of the Storm; Rushing Smash to reach the boss", "Macro priority: Dark Crush, Spinning Strike (it triggers Dark Crush), Marchutan’s Wrath, Impactful Crush, then Onslaught and Incandescent Blow as fallback. Put all four Dark Crush triggers on the same macro line", "Press Impactful Crush by hand when Dark Crush is ready and the other triggers are on cooldown", "Recuperation when a teammate takes real damage", "Spinning Strike stacks +15 % Critical Damage Boost for 30 s, twice", "Never a mouse macro: NCSoft bans for that"] },
      pvp: { label: "PvP", intro: "Bruiser build: Recuperation and Defiance lead the skill list, HP and PvP Damage Tolerance lead the stats. Arena duels use Undefeated Mantra, Marchutan’s Wrath, Fracturing Blow and Focused Defense; group PvP swaps in Sprint Mantra, Impeding Authority and Barrier Spell.",
        facts: [["HP", "First PvP stat"], ["Recuperation", "Skill priority #1 for PvP"], ["−30 %", "Target Defense for 5 s (Fracturing Blow)"], ["4", "Stigma slots on Global"]],
        loop: ["Open with Impactful Crush (ranged stun) into Dark Crush", "Fracturing Blow lowers the target’s Defense by 30 % for 5 s: use it before your burst", "Marchutan’s Wrath and Spinning Strike as the damage window", "Focused Defense gives guaranteed Block and restores MP and Stamina", "Defiance breaks the first hard crowd control; Recuperation keeps you up"] },
      bf: { label: "Battlefield", intro: "Battlefield (Arena of Tactics) is the 10v10 objective mode. Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork. No Chanter Battlefield guide exists; this build is derived from the group-PvP build.",
        facts: [["10v10", "Push the Shard Catalyst, 10 min limit"], ["10 s", "Respawn timer"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
        loop: ["Keep the party Mantras up and stand with the Catalyst holders", "Recuperation on the push, Barrier Spell when the group would drop (HP cannot fall below 10 % for 3 s)", "Impeding Authority shields you for 20 s while you hold the point", "Impactful Crush stun on whoever contests the Catalyst", "Respawn is 10 s: trade if it keeps the Catalyst contested"] }
    },

    /* ---------------- SKILLS ---------------- */
    skills: {
      patch: ["Incandescent Blow / Bursting Blow: Specialty 5 now only lands as a Multi-Hit; it no longer ignores Block and Evasion.", "Spinning Strike: Specialty 5 now only lands as a Critical Hit; it no longer ignores Block and Evasion. Against Templars and other Block-heavy targets the Lv 16 pick lost value, keep Accuracy higher in PvP.", "Fifth stigma slot: see the Stigmas tab."],
      // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
      active: [
        ["Dark Crush", "16", "16", ["Lv 8: Critical Hit on hit (alternatives: absorbs 70 % HP, extra damage vs Impact-type targets)", "Lv 12: adds the Piercing Strike chain", "Lv 16: removes the Dark Crush cooldown"], ["Lv 8: absorbs HP", "Lv 12: adds the Piercing Strike chain", "Lv 16: removes the cooldown"], "Needs a trigger before it can be cast. First on the PvE list, fourth on the PvP list (gamerblurb)."],
        ["Spinning Strike", "16", "12–16", ["Lv 8: up to +20 % damage vs few targets (alternatives: −5 s cooldown, +10 % Heal Boost)", "Lv 12: 40 % chance to Seal for 3 s", "Lv 16: lands as a Critical Hit (no longer ignores Block and Evasion since 25 Nov)"], ["Lv 8: −5 s cooldown", "Lv 12: 40 % Seal chance", "Lv 16: Critical Hit (no longer ignores Block and Evasion)"], "Stacks +15 % Critical Damage Boost twice and triggers Dark Crush. Cooldown 30 s."],
        ["Onslaught", "12–16", "–", ["Lv 8: +50 % Multi-Hit (alternatives: +20 % MP restored, absorbs HP)", "Lv 12: −1 s Spinning Strike cooldown on hit", "Lv 16: adds the Storm Chain skill"], [], "No cooldown, restores MP. Second on the PvE list (gamerblurb)."],
        ["Recuperation", "12–16", "16", ["Lv 8: +1 consecutive use and the Heal over Time stacks twice (alternatives: removes up to 2 debuffs, +4 s duration)", "Lv 12: +5 % HP restored", "Lv 16: −3 s cooldown"], ["Lv 8: removes up to 2 debuffs", "Lv 12: +5 % HP restored", "Lv 16: −3 s cooldown"], "Party heal and debuff removal within 40 m. First on the PvP list."],
        ["Impactful Crush", "8–16", "16", ["Lv 8: mobile skill (alternatives: AoE damage, +1 s Stun)", "Lv 12: +30 % Skill Speed", "Lv 16: +20 % Stun chance"], ["Lv 8: +1 s Stun", "Lv 12: +30 % Skill Speed", "Lv 16: +20 % Stun chance"], "Ranged stun that triggers Dark Crush."],
        ["Incandescent Blow", "8", "–", ["Lv 8: up to +12 % damage vs few targets (alternatives: −20 % MP cost, +200 Block)", "Lv 12: −200 enemy Accuracy for 3 s on Bursting Blow", "Lv 16: lands as Multi-Hit (no longer ignores Block and Evasion since 25 Nov)"], [], "Spends MP; the macro filler."],
        ["Rushing Smash", "12", "–", ["Lv 8: charge skill, up to +200 % damage (alternatives: −20 % Impact resist, 50 % Heat Wave Blow)", "Lv 12: resets its cooldown when it kills", "Lv 16: ignores Block and Evasion, Multi-Hit"], [], "Gap-closer, 20 m. The Daevanion board calls it Charging Smash."],
        ["Defiance", "–", "16–20", ["Not needed in PvE"], ["HP recovery, +2 s Tenacity and PvP Damage Tolerance during Tenacity (gamerblurb; exact Lv unpublished)"], "Removes Stun, Knockdown, Airborne, Grab, Frost and Fear, grants Tenacity for 5 s. Unlocks at skill level 16. Second on the PvP list."],
        ["Tremor Crush", "8", "–", ["Lv 8: +10 m range (alternatives: restores 300 Stamina, +50 % Multi-Hit)", "Lv 12: adds the Surging Strike chain", "Lv 16: +25 % Stun chance"], [], "Needs a dodge first. AoE for dungeon packs."],
        ["Wave Blow", "–", "–", ["Lv 8: Multi-Hit (or +6 m range, +1 s Knockdown)", "Lv 12: −15 % target PvE Damage Boost and −7.5 % PvP for 10 s", "Lv 16: −5 s cooldown"], [], "Only hits a Stunned target."],
        ["Heat Wave Blow", "–", "–", ["Lv 8: up to +20 % damage vs more targets (or 40 % Stun, +20 % Seal chance)", "Lv 12: ignores Block and Evasion, Multi-Hit", "Lv 16: 25 % chance to reset on Block"], [], "Mostly used through Rushing Smash’s 50 % trigger."],
        ["Gust Rampage", "–", "skip", ["Usable only on a Staggered target; HP absorption optional"], [], "Only for staggered targets; low priority."]
      ],
      passive: [
        ["Attack Preparation", "1st", "mid", "+5.5 % PvE Damage Boost, +2.75 % PvP, +2 % Defense, +100 Accuracy. High priority early."],
        ["Wind’s Promise", "1st", "–", "+5.7 % Critical Damage Boost; 50 % chance for extra damage on a Critical Hit. High priority early."],
        ["Impact Hit", "2nd", "–", "+11.2 % Impact-type chance and +0.3 % Double Chance."],
        ["Inspiring Spell", "next", "–", "+100 Critical Hit and +0.5 % Perfect Chance."],
        ["Earth’s Promise", "next", "high", "Reduces the target’s PvE Damage Tolerance by 5.4 % (PvP 2.7 %) per hit. Zikel’s node is a named early Daevanion goal."],
        ["Protection Circle", "points", "mid", "Gains a stack per hit; at 10 stacks it shields the party. Named in the early Daevanion goal."],
        ["Raging Spell", "points", "–", "Extra damage vs Staggered or Impact-type targets."],
        ["Blessing of Life", "points", "high", "+150 HP, +6.5 % Max HP and Heal Boost."],
        ["Survival Willpower", "points", "high", "+17 % Status Effect Resist; more tolerance under crowd control."],
        ["Crossguard", "–", "mid", "+200 Block; restores HP on Block."]
      ],
      levelOrder: "Leveling (gamerblurb): Dark Crush, Spinning Strike, Onslaught, Impactful Crush, Recuperation; Rushing Smash is useful while questing. Specialty slots open at skill level 8 (three options), 12 and 16. Specializations need their stigma item. Keep separate presets for PvE and PvP.",
      passiveNote: "Passives have no specialties. Attack Preparation and Wind’s Promise first.",
      bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Recuperation with the debuff-removal pick and Impactful Crush’s stun are the picks that matter in a team fight.", "Keep Defiance at 16 or higher: a Chanter caught in a CC chain is out of the fight."]
    },

    /* ---------------- STIGMAS ---------------- */
    stigmas: {
      cost: [[5, 5], [10, 15], [15, 35], [20, 75]],
      effects: {
        "Undefeated Mantra": [["5", "+100 Critical Hit"], ["10", "+100 Accuracy"], ["15", "+5 % Critical Damage Boost"], ["20", "+5 % Double Chance"]],
        "Power of the Storm": [["5", "−30 s cooldown"], ["10", "+200 Accuracy"], ["15", "+200 Critical Hit"], ["20", "+20 % caster Attack, +10 % party Attack"]],
        "Marchutan’s Wrath": [["5", "Up to +20 % damage vs few targets"], ["10", "50 % Stun for 3 s"], ["15", "−70 % incoming heal and potion recovery"], ["20", "+25 % additional Stun chance"]],
        "Sprint Mantra": [["5", "+10 % incoming heal"], ["10", "+30 % natural Stamina regeneration"], ["15", "+50 % restored when HP is 50 % or less"], ["20", "+10 % Restoration"]],
        "Fracturing Blow": [["5", "−15 s cooldown"], ["10", "Inflicts Exposed for 5 s on hit"], ["15", "Critical Hit on hit"], ["20", "+30 % damage vs Impact-type targets"]],
        "Focused Defense": [["5", "+1 consecutive use"], ["10", "Becomes a mobile skill"], ["15", "+20 % Move Speed for 3 s on Block"], ["20", "Restores 5 % HP once on Parry"]],
        "Healing Touch": [["5", "+20 % healed at 50 % HP or less"], ["10", "Restores 1,000 Stamina"], ["15", "Removes debuffs"], ["20", "+5 % HP restored"]],
        "Impeding Authority": [["5", "+15 % Defense"], ["10", "+10 % incoming heal"], ["15", "+10 % PvE / +5 % PvP damage tolerance"], ["20", "Heals 7 % Max HP when the shield expires or breaks"]],
        "Barrier Spell": [["5", "Restores 10 % HP when the effect expires"], ["10", "+10 % PvE / +5 % PvP tolerance for 10 s on expiry"], ["15", "+10 % HP limit"], ["20", "+1 s duration"]],
        "Obliterate": [["5", "Up to +20 % damage vs more targets"], ["10", "+20 % Skill Speed"], ["15", "Critical Hit on hit"], ["20", "+25 % Knockdown chance"]]
      },
      loadouts: {
        pve: [
          { id: "dps", title: "Support DPS · party Mantras", order: ["Undefeated Mantra", "Sprint Mantra", "Power of the Storm", "Marchutan’s Wrath", "Fracturing Blow"], status: "ok", why: "metabot PvE build (slots 1–4 in unlock order) and roonby: Undefeated Mantra to 20 before investing elsewhere, Power of the Storm to 5 first and used at the start of boss fights. Marchutan’s Wrath comes in at the mid-game setup. No other levels are published. Fifth slot (25 Nov patch): Fracturing Blow, Exposed: −30 % Defense before the burst.",
            rows: [row([5, 5, 5, 5, 5]), row([20, 5, 5, 5, 5]), row([20, 10, 5, 10, 10]), row([20, 10, 10, 15, 10])] },
          { id: "cleric", title: "With a Cleric in the party", order: ["Undefeated Mantra", "Power of the Storm", "Marchutan’s Wrath", "Focused Defense", "Sprint Mantra"], status: "ok", why: "gamerblurb. Light of Protection from a Cleric does not stack with Undefeated Mantra, so check the buff bar before you pick. Fifth slot (25 Nov patch): Sprint Mantra, back in for the party.",
            rows: [row([5, 5, 5, 5, 5]), row([20, 5, 5, 5, 5]), row([20, 10, 10, 10, 10])] },
          { id: "def", title: "Defensive PvE", order: ["Undefeated Mantra", "Power of the Storm", "Healing Touch", "Impeding Authority", "Barrier Spell"], status: "ok", why: "gamerblurb defensive PvE bar. Barrier Spell can replace Impeding Authority (another protection stigma). Fifth slot (25 Nov patch): Barrier Spell, the listed swap now fits.",
            rows: [row([5, 5, 5, 5, 5]), row([20, 5, 5, 5, 5]), row([20, 10, 10, 10, 10])] }
        ],
        pvp: [
          { id: "arena", title: "Arena duels", order: ["Undefeated Mantra", "Marchutan’s Wrath", "Fracturing Blow", "Focused Defense", "Impeding Authority"], status: "ok", why: "gamerblurb arena PvP bar. No levels published: Marchutan’s Wrath Lv 15 cuts incoming healing by 70 %, Fracturing Blow Lv 10 inflicts Exposed. Fifth slot (25 Nov patch): Impeding Authority, extra protection.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 15, 10, 10]), row([20, 15, 15, 15, 10])] },
          { id: "group", title: "Group PvP", order: ["Undefeated Mantra", "Sprint Mantra", "Impeding Authority", "Barrier Spell", "Obliterate"], status: "ok", why: "gamerblurb group PvP bar. Barrier Spell keeps the party above 10 % HP for 3 s; Obliterate is the metabot PvP swap for a damage slot. Fifth slot (25 Nov patch): Obliterate, metabot’s damage swap.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([20, 10, 15, 10, 10])] }
        ],
        bf: [
          { id: "bf", title: "10v10 group support", order: ["Undefeated Mantra", "Sprint Mantra", "Impeding Authority", "Barrier Spell", "Obliterate"], status: "unv", why: "Derived from the group-PvP bar. Gear is equalized, so stigma levels matter more. Fifth slot (25 Nov patch): Obliterate, damage on top of the support bar.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 10, 15, 10, 10])] },
          { id: "bf2", title: "Alternative · control", order: ["Undefeated Mantra", "Marchutan’s Wrath", "Fracturing Blow", "Impeding Authority", "Focused Defense"], status: "unv", why: "Arena bar with a shield instead of Focused Defense. Unproven in Battlefield. Fifth slot (25 Nov patch): Focused Defense, guaranteed Block, MP and Stamina.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 15, 10, 10])] }
        ]
      },
      shardNotes: ["25 Nov patch: five slots. New Stigma Shard sources add 50 shards; Nightmare and Shugo Festival shop limits rise from 35 to 50 per character; Wind Breeze Merchants (Special tab) sell 20 more at 250,000 Kina each. The fifth slot’s unlock level is not given in the patch notes.", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375.", "Slots unlock at Lv 22, 27, 32 and 37 (metabot notes the Lv 22 stigma unlock differs from the slot levels: check in game).", "Stigma shards come from Abyss, Nightmare and Shugo shops plus a few from levels and story."],
      later: ["Slot 6 (KR/TW only so far; Global got slot 5 on 25 Nov 2026)", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW only so far): e.g. Power of the Storm +5 % Weapon Damage Boost, Marchutan’s Wrath ignores Block and Evasion at 25", "Assault Shock, Guardian Blessing and Ensnaring Mark are in no published bar"]
    },

    /* ---------------- GEAR ---------------- */
    gear: {
      intro: "The Chanter wields a Staff with a Guard. No Global top-player gear table exists for this class in the sources we could load, so item names are not listed; the stat lines come from gamerblurb and metabot. Treat every line here as unverified until a Chanter gear sample is published.",
      pvpLabel: "PvP",
      // [slot, item, pve, pvp, extras]
      rows: [
        ["Staff", "Ludra’s Heavenbound Staff (item level 102, Lv 45, Attack 420–578, Accuracy +75) per metabot; pair it with an AoE Theostone", "Accuracy, Attack, Combat Speed, Weapon Damage Boost or Damage Boost", "HP, PvP Damage Tolerance, PvP Accuracy", "Attack, Critical Hit, HP, Weapon Damage Boost"],
        ["Guard (off-hand)", "End-game guard (unverified)", "Accuracy, Attack, Weapon Damage Boost", "HP, PvP Damage Tolerance", "Attack, Critical Hit, Accuracy Bonus, HP"],
        ["Armor pieces and Cloak", "End-game set (unverified)", "Accuracy, Attack, Combat Speed, Critical Damage", "HP, PvP Damage Tolerance, Status Effect Resist", "Attack, Critical Hit, HP, MP"],
        ["Necklace, Earrings, Rings", "End-game set (unverified)", "Accuracy, Attack, Combat Speed; skill levels for Dark Crush and Spinning Strike", "HP, PvP Accuracy", "Attack, Critical Hit, HP, Accuracy Bonus"],
        ["Bracelets, Amulet, Belt, Runes", "End-game accessories (unverified)", "Attack, Damage Boost", "HP and PvP Damage Tolerance", "–"]
      ],
      misc: {
        pve: ["Support DPS (gamerblurb): Accuracy, Attack, Combat Speed, Weapon Damage or Damage Boost, Critical Damage, then survivability.", "Defensive PvE: attack and healing effectiveness, HP, Damage Tolerance, Cooldown Reduction, Combat Speed.", "metabot order: HP, Attack, Defense, Critical Hit (cap 50 %), then Accuracy Bonus if Impactful Crush’s Stun misses bosses."],
        pvp: ["PvP stat order (gamerblurb): HP, PvP Damage Tolerance, PvP Accuracy, Status Effect Resist, Combat Speed, then offensive stats."]
      },
      stats: ["Leveling stat order: Accuracy as needed, then Attack, Combat Speed, Damage Boost, Critical Damage", "Critical Hit cap: 50 % on Global", "Base stats at level 100 (metabot, before gear): 11,000 HP, 1,000 Defense Bonus, 130 Attack Bonus"],
      ludra: ["25 Nov update (Global): fifth stigma slot; 50 new Stigma Shards (Bound) across new sources; Nightmare and Shugo Festival shop shard limits 35 → 50; Wind Breeze Merchants sell 20 shards at 250,000 Kina; Sync Stones from Transcendence Season Missions 3 → 12 per week (4 per ‘Way of the Transcended’ step); new daily dungeon Crobakhi’s Secret Depository (Kina, shares entries with the other daily dungeons); World Market and World Exchange (20 % fee); Abyss Corridor portal for the losing faction (−30 % Abyss Points); event Corroded Decontamination Facility (boss Bargott, item level 2,100, 7 runs a week, until 16 Dec).", "11 Nov update (Global): Ludra now gives 2 hours per run (Normal and Hard) and a weaker Fusion Reactor; Fire Temple and Ferocious Horn Den get Hard mode at item level 2,800; consumables last 10 minutes and survive death. No class changes were found in the Global notes of 4 or 11 Nov.", "Sanctuary Raid: Ludra (Global, 4 Nov 2026): Normal needs item level 2,800, Hard needs 3,000. Both open from day one.", "Early-access Ludra gear returns on 4 Nov with upgrade materials refunded.", "Global gear carries one line fewer than KR/TW and can roll Might, Precision and Combat Speed."],
      open: "Everything on this tab except the stat priorities and the Staff line is unverified: the sources list no item names, shares or numeric targets for the Chanter. The stat priorities come from gamerblurb and metabot (neither gives numbers beyond the base stats).",
      bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits. Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: it is not documented."
    },

    /* ---------------- ARCANA ---------------- */
    arcana: {
      // [card, pveGod, pvpGod, actives, passives, note]
      cards: [
        ["Chalice (Grail)", "Not published", "–", "Dark Crush", "–", "Pick the card that lifts a skill over its next breakpoint (gamerblurb)."],
        ["Parchment", "Not published", "–", "Spinning Strike, Onslaught", "–", "Skill priority from gamerblurb, card assignment is our guess."],
        ["Compass", "Not published", "–", "Recuperation, Impactful Crush", "–", "Skill priority from gamerblurb, card assignment is our guess."],
        ["Bell", "Not published", "–", "–", "Attack Preparation", "Passive line; card assignment is our guess."],
        ["Mirror", "Not published", "–", "–", "Wind’s Promise", "Passive line; card assignment is our guess."]
      ],
      sets: [["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Chalice and Parchment on Global"], ["Magic Armor", "Restores 1,500 MP at MP ≤ 20 % (30 s)", "+1,000 PvE Defense at MP ≥ 50 %", "The KR Magic cards (Bell, Compass, Mirror)"]],
      advice: "gamerblurb describes arcana and Daevanion only in general terms: start with Combat Speed and Cooldown Reduction, then offensive or defensive routes by content, with useful skill levels first. No god stats or card-to-slot assignment is published for this class. Arcana come from Transcendence stage 4 and are RNG-based. Item level per card: Common 20, Rare 40, Epic 60, Unique 80.",
      globalNote: "No Chanter-specific arcana usage sample was found. The set bonuses are the general Primal Vigor and Magic Armor ones. All cards are replaced in Season 2."
    },

    /* ---------------- PETS ---------------- */
    pets: {
      wheels: [
        ["Cogni", "Crit and Might scale Dark Crush and Spinning Strike.", "PvE Damage Boost 2–4 %", "PvE Tolerance", "Max-level bonus: HP +30, Crit +2, Might +1"],
        ["Natura", "Precision and Crit Resist; helps hold the 50 % Crit cap.", "PvE Damage Boost 2–4 %", "Endurance", "Max-level bonus: Stamina +9, Crit Resist +2, Precision +1"],
        ["Fera", "Accuracy: the first stat for support DPS and a PvP stat.", "Weapon Damage Boost 1.5–3 %", "PvE Tolerance", "Max-level bonus: Accuracy +2, Dexterity +1, mount speed +3"],
        ["Varian", "HP and Evasion for the bruiser PvP build.", "Front Attack Damage Boost 1.5–3 %", "Endurance", "Max-level bonus: Evasion +2, Constitution +1"],
        ["Special", "Only wheel with Double Chance in slot 4 (Impact Hit and Undefeated Mantra add more).", "Double Chance 1.5–3 %", "Damage Tolerance", "No owned effect"]
      ],
      slots: [["1 and 5", "Attack Bonus 8–16 (or Max Attack)", "Attack Bonus"], ["2 and 8", "HP Increase 0.8–1.6 %", "HP Increase"], ["3, 6 and 9", "Critical Hit or Accuracy Bonus 20–40", "Critical Hit and Accuracy Bonus"], ["4", "Wheel line (see the cards)", "Wheel line"], ["7", "PvE Damage Tolerance 2–4 %", "Damage Tolerance"]],
      rolling: T.pets.rolling || ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8"],
      ranges: T.pets.ranges || [],
      conflict: "No Chanter source covers Genus pets (the gamerblurb page says so explicitly). The slot values hold for damage classes in general (Aragon, aion2-guides.info), and the wheel notes follow the class’s stat priority: that is our derivation. Pet levels and Genus Insight apply to all characters on the server."
    },

    /* ---------------- PANTHEON ---------------- */
    pantheon: {
      pvpTitle: "PvP",
      unlock: T.pantheon.unlock || [],
      sources: T.pantheon.sources || [],
      items: T.pantheon.items || [],
      god: [
        ["Freedom", "Accuracy", "1", "3", ""],
        ["Time", "Combat Speed", "2", "–", ""],
        ["Destruction", "Attack", "3", "–", ""],
        ["Life", "HP", "4", "1", ""],
        ["Illusion", "Cooldown Reduction", "–", "4", ""],
        ["Wisdom", "Double Chance", "–", "2", ""]
      ],
      conflict: "No Chanter source covers the Pantheon. The PvE order follows the support-DPS stat priority (Accuracy, Attack, Combat Speed) plus HP; the PvP order follows the HP-first priority. Both are derived. The item lists above are the general placements, not Chanter-specific. Statues are replaced, not upgraded.",
      later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
    },

    /* ---------------- DAEVANION ---------------- */
    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "metabot: take Nezekan’s Attack Preparation and Protection Circle node pairs first, then Zikel’s Earth’s Promise. The board names Rushing Smash “Charging Smash”. Stage totals here are computed from the real layout.",
      plans: {
        pve: [
          { t: "Core skill levels", d: "Dark Crush, Onslaught, Spinning Strike, Recuperation, Impactful Crush on every board (gamerblurb PvE order).", targets: ["Dark Crush", "Onslaught", "Spinning Strike", "Recuperation", "Impactful Crush"] },
          { t: "Early passives", d: "Attack Preparation, Protection Circle, Earth’s Promise, Wind’s Promise (metabot order).", targets: ["Attack Preparation", "Protection Circle", "Earth's Promise", "Wind's Promise"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Damage Boost, Crit Damage Boost, Multi-Hit Chance.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2], ["Multi-Hit Chance@U", 3]] },
          { t: "Utility and filler", d: "Impact Hit, Inspiring Spell, Incandescent Blow, Charging Smash.", targets: ["Impact Hit", "Inspiring Spell", "Incandescent Blow", "Charging Smash"] }
        ],
        pvp: [
          { t: "Core skill levels", d: "Recuperation, Defiance, Impactful Crush, Dark Crush, Spinning Strike (gamerblurb PvP order).", targets: ["Recuperation", "Defiance", "Impactful Crush", "Dark Crush", "Spinning Strike"] },
          { t: "Survival passives", d: "Blessing of Life, Survival Willpower, Crossguard, Protection Circle.", targets: ["Blessing of Life", "Survival Willpower", "Crossguard", "Protection Circle"] },
          { t: "Corners both ways", d: "Offensive and defensive corners: Damage Tolerance, Crit Damage Tolerance, Multi-Hit Resist next to Combat Speed, Cooldown Reduction, Damage Boost.", targets: [["Damage Tolerance@U", 2], ["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Critical Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Attack Preparation, Earth’s Promise, Wave Blow.", targets: ["Attack Preparation", "Earth's Promise", "Wave Blow"] }
        ],
        bf: [
          { t: "Core skill levels", d: "Recuperation, Defiance, Impactful Crush, Spinning Strike.", targets: ["Recuperation", "Defiance", "Impactful Crush", "Spinning Strike"] },
          { t: "Team-fight passives", d: "Protection Circle, Survival Willpower, Blessing of Life, Crossguard.", targets: ["Protection Circle", "Survival Willpower", "Blessing of Life", "Crossguard"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Damage Tolerance@U", 2], ["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Critical Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Dark Crush, Attack Preparation, Earth’s Promise.", targets: ["Dark Crush", "Attack Preparation", "Earth's Promise"] }
        ]
      },
      azphel: {
        pvp: [
          { t: "Tolerance first", d: "Azphel adds PvP Damage Boost and Tolerance on the 4-point corners and Status Effect Chance / Resist on the 3-point nodes. The bruiser build leads with HP and PvP Damage Tolerance, then Status Effect Resist.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Resist", 3]] },
          { t: "Damage and chance", d: "PvP Damage Boost corners, then Status Effect Chance (Seal and Stun procs).", targets: [["PvP Damage Boost@U", 4], ["Status Effect Chance", 3]] }
        ]
      },
      skip: { pve: ["Defiance", "Gust Rampage", "Wave Blow", "Heat Wave Blow", "Crossguard", "Blessing of Life", "Max MP"], pvp: ["Gust Rampage", "Heat Wave Blow", "Max MP"], bf: ["Gust Rampage", "Heat Wave Blow", "Wave Blow", "Max MP"] },
      ariel: Object.assign({}, T.daevanion.ariel, {
        order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content", "Critical Hit nodes: take them only while below the 50 % cap", "PvE Attack and Boss Attack pairs", "Damage Tolerance corners only for hard bosses; Max MP nodes only when a path forces you through them"]
      }),
      later: ["Marchutan board: orange Weapon Damage Boost/Tolerance (KR; not on the Global board list)", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
    },

    /* ---------------- SOURCES ---------------- */
    sources: [
      ["Global", "metabot.gg · Chanter skills, builds and priorities (35 skills, level-1 data, stigma slot order, Daevanion goals)", "https://metabot.gg/en/aion-2/classes/chanter"],
      ["Global", "metabot.gg · skill pages (specializations of Dark Crush, Spinning Strike, Impactful Crush, Recuperation and the stigmas)", "https://metabot.gg/en/aion-2/skills/onslaught"],
      ["Global", "gamerblurb · Chanter build guide: PvE, PvP, leveling (priorities, stigma bars, stat order)", "https://gamerblurb.com/guides/aion-2-chanter-build-guide-pve-pvp-leveling-global"],
      ["Global", "roonby · Chanter PvE guide: build, skills, macro and rotation (2026-10-07)", "https://roonby.com/2026/10/07/aion-2-chanter-pve-guide-best-build-skills-macro-and-rotation/amp/"],
      ["Global", "aion2hub.com · Chanter skill list (Global client)", "https://aion2hub.com/classes/chanter"],
      ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
      ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
      ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
      ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
      ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
      ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
      ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
      ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
    ],
    sourceNotes: ["Thinner than the first classes: the aion2-guides.info and aion2-meta Chanter pages could not be loaded, so there are no KR usage percentages and no gear table. Those parts are marked unverified or derived.", "A fifth PvE guide (pixelnitro) used skill names that do not exist in the Global client and was left out. Defiance’s specializations come from the general description, not a skill page.", "No Chanter source covers Battlefield, Genus pets, Arcana god stats or the Pantheon: Battlefield is derived from the group-PvP build, the rest is marked derived.", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
  };
})();
