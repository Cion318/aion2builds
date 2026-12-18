/* Brawler content (new class in Season 2, Global 16 Dec 2026). Same structure as gladiator.js.
   Skill and stigma names from the astralia database (KR client data); levels and macro order from the KR guide by U4N (14–17 Dec 2026).
   Status flags: ok = published, derived = our own merge, unv = not verified. */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var GL = window.AION_CLASSES.gladiator || {}, T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {}, pantheon: {} };
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";

  window.AION_CLASSES.brawler = {
    name: "Brawler",
    tagline: "Fist melee, new in Season 2. Ground Smash opens a 2 s Martial Spirit window in which Ascending Blow and Exploding Fist hit for +150 %; Rage and AP drive the rest.",
    updated: "2026-12-17",
    modes: {
      pve: { label: "PvE", intro: "The Brawler fights with Fists and two resources, Rage and AP. Its damage comes in short windows: Ground Smash gives Martial Spirit for 2 s, and in that window Ascending Blow and Exploding Fist deal +150 %. Between windows a filler column (Typhoon Flurry, Chain Fist, Roundhouse) builds resources. The class is new on Global; everything here comes from the Korean client and the first KR guide.",
        facts: [["+150 %", "Ascending Blow and Exploding Fist in Martial Spirit (2 s)"], ["2", "Resources: Rage and AP"], ["5", "Free character slots for the new class"], ["KR", "Data source (Global guides not out yet)"]],
        loop: ["Ferocity and Rampage at the pull (manual)", "Ground Smash → Martial Spirit 2 s", "Main column inside the window: Sweeping Kick, Ascending Blow, Exploding Fist, Full Force", "Filler column between windows: Typhoon Flurry, Chain Fist, Roundhouse; Flurry as basic attack", "Focused Block by hand against telegraphed hits"] },
      pvp: { label: "PvP", intro: "In PvP the Brawler is a close-range bruiser: Shoulder Tackle and Flash Step close the gap, Sweeping Kick and Ground Smash set up the Martial Spirit burst, Unstoppable and Defiance get through crowd control. Derived from the KR skill data; no Global PvP guide yet.",
        facts: [["2 s", "Martial Spirit burst window"], ["Gap", "Shoulder Tackle, Flash Step"], ["CC", "Sweeping Kick"], ["KR", "Derived from KR data"]],
        loop: ["Shoulder Tackle or Flash Step in", "Sweeping Kick → Ground Smash → Ascending Blow, Exploding Fist", "Unstoppable or Defiance on the first hard CC", "Focused Block against the enemy burst"] },
      bf: { label: "Battlefield", intro: "Season 2 Battlefield is capture the flag (Stormslumber Snowfield), gear equalized. The Brawler is a flag runner and diver: high mobility, Unstoppable against CC. Derived from the PvP build.",
        facts: [["Flags", "Capture and defend"], ["Mobile", "Shoulder Tackle, Flash Step"], ["Unstoppable", "Through CC on the run"], ["Equal", "Gear equalized"]],
        loop: ["Carry or intercept the flag", "Shoulder Tackle onto the enemy carrier, Sweeping Kick", "Ground Smash burst on the carrier", "Unstoppable to keep running"] }
    },

    skills: {
      active: [
        ["Ascending Blow", "20", "16–20", ["Specialty picks from the KR guide: damage first", "Critical Hit", "Cooldown"], ["Damage", "Critical Hit"], "Main damage skill; +150 % during Martial Spirit. Main macro column."],
        ["Exploding Fist", "20", "16–20", ["Damage", "Critical Hit", "Cooldown"], ["Damage", "Critical Hit"], "Second Martial Spirit skill; main macro column."],
        ["Ground Smash", "16", "16", ["Martial Spirit: Ascending Blow and Exploding Fist +150 % for 2 s (U4N)"], ["Martial Spirit"], "Opens the burst window. Press it right before the main column."],
        ["Sweeping Kick", "16", "16", ["Damage", "Knockdown"], ["Knockdown", "Cooldown"], "First skill of the main column; CC in PvP."],
        ["Rampage", "20", "12", ["Lv 20 specialty from the U4N guide (KR names not localized yet)"], ["Duration"], "Self buff; pressed by hand."],
        ["Typhoon Flurry", "12", "12", ["Damage"], ["Damage"], "Filler column, first."],
        ["Chain Fist", "12", "12", ["Damage"], ["Damage"], "Filler column, second."],
        ["Roundhouse", "12", "12", ["Damage"], ["Damage"], "Filler column, third."],
        ["Flurry", "1", "1", ["No specialty needed"], ["No specialty needed"], "Basic attack (hold)."],
        ["Whirlwind", "8", "–", ["AoE damage"], [], "Packs only."],
        ["Shoulder Tackle", "8", "16", ["Range"], ["Stun chance", "Range"], "Gap-closer."],
        ["Defiance", "–", "16–20", ["–"], ["Restores HP", "Tenacity duration"], "CC break."]
      ],
      passive: [
        ["Rampage Boost", "1st", "mid", "Boosts Rampage; first passive in the KR guide."],
        ["Massive Rage", "1st", "mid", "Rage generation and damage."],
        ["Impact Hit", "2nd", "–", "Impact-type chance (shared with other classes)."],
        ["Impact Blow", "2nd", "–", "Damage vs Impact-type targets."],
        ["Dominance", "next", "mid", "Offensive passive."],
        ["Mental Conversion", "next", "–", "Resource conversion."],
        ["Shatter Frontline", "points", "–", "Frontline damage."],
        ["Hold the Line", "points", "high", "Defensive."],
        ["Revitalization Contract", "points", "high", "Sustain (PvP)."],
        ["Lightweight", "points", "high", "Mobility (PvP)."]
      ],
      levelOrder: "Skill points to 10 in this order (Atreia Lens): Flurry, Roundhouse, Whirlwind, Ground Smash, Rampage, Ascending Blow, Sweeping Kick, Exploding Fist, Shoulder Tackle, Typhoon Flurry, Chain Fist. Then Daevanion, rings and Arcana: Exploding Fist, Ascending Blow and Chain Fist to 20 first, then Ground Smash 18, Rampage 17, Typhoon Flurry 17.",
      bfNotes: ["Battlefield is capture the flag (Stormslumber Snowfield).", "Shoulder Tackle and Flash Step to catch the enemy carrier."],
      passiveNote: "Passive priorities are derived from the KR skill descriptions; no Global ranking exists yet.",
      later: []
    },

    stigmas: {
      effects: {
        "Focused Block": [["base", "Guaranteed Block for a short time; Season 2: −0.1 s cooldown per successful Block (common change)"]],
        "Full Force": [["base", "Strong single hit; fourth skill of the main macro column (U4N)"]],
        "Phantom": [["base", "Damage stigma, Lv 20 in the KR guide"]],
        "Ferocity": [["base", "Self buff, Lv 20 in the KR guide; pressed by hand"]],
        "Pulverize": [["base", "Fifth slot damage stigma (KR guide)"]],
        "Flash Step": [["base", "Gap-closer / dodge"]],
        "Unstoppable": [["base", "Ignores crowd control for a short time"]],
        "Sever Bloodstream": [["base", "Bleed; heal-cut type in PvP (Season 2 heal-cut skills got stronger cuts)"]],
        "Quake": [["base", "AoE knockdown"]]
      },
      loadouts: {
        pve: [{ id: "dps", title: "Damage · Martial Spirit", status: "ok", order: ["Focused Block", "Full Force", "Phantom", "Ferocity", "Pulverize"], why: "Same five stigmas in U4N (KR, 14–17 Dec 2026) and Atreia Lens (Global data, 16 Dec 2026). Atreia Lens takes all five to 20; alternates Unstoppable and Surging Cleave (GamersTogether lists Surging Cleave as the KR fifth pick). Full Force spends all Rage: use it at full Rage outside Rampage.", rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 15, 15, 5]), row([15, 15, 20, 20, 5]), row([20, 20, 20, 20, 20])] }],
        pvp: [{ id: "duel", title: "Dive and burst", status: "derived", order: ["Focused Block", "Flash Step", "Unstoppable", "Sever Bloodstream", "Phantom"], why: "Derived from the KR skill data: mobility, CC immunity and a heal cut for duels. No Global PvP build yet.", rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 5, 5]), row([15, 15, 15, 10, 5])] }],
        bf: [{ id: "bf", title: "Flag runner", status: "derived", order: ["Unstoppable", "Flash Step", "Focused Block", "Quake", "Sever Bloodstream"], why: "Derived: CC immunity and mobility for the flag, Quake for groups at the point.", rows: [row([5, 5, 5, 5, 5]), row([15, 10, 10, 5, 5])] }]
      },
      shardNotes: ["Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375."],
      later: []
    },

    gear: {
      rows: [],
      misc: { pve: ["Manastones: Critical Hit and Accuracy until the cap, then Attack", "Wings and titles: same choices as the Gladiator (Attack and PvE Damage Boost)"], pvp: ["Manastones: Accuracy, then Critical Hit Resist", "Titles: PvP Damage Tolerance"] },
      stats: [],
      bfNote: "Everything on this tab is equalized in Battlefield."
    },

    arcana: {},
    pets: Object.assign({}, GL.pets || T.pets, { conflict: "No Brawler pet guide exists yet. The Brawler is a melee damage class like the Gladiator, so the Gladiator wheel order and slot lines are used (derived)." }),
    pantheon: Object.assign({}, GL.pantheon || T.pantheon, { conflict: "No Brawler Pantheon guide exists yet. The god-stat order follows the Gladiator (melee damage, Double Chance and Combat Speed first). Statues are replaced, not upgraded.", later: [] }),

    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool and add Skill Levels; Azphel (PvP), Ariel (PvE) and Marchutan (Season 2) have their own pools. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "Brawler layout from the KR client (astralia.gg planner): 153 nodes per white board instead of the 89 of the Global boards of the other classes. If your Global board is smaller, the costs here are too high; the order stays valid.",
      plans: {
        pve: [
          { t: "Core skill levels", d: "Ascending Blow, Exploding Fist and Ground Smash on every board.", targets: ["Ascending Blow", "Exploding Fist", "Ground Smash"] },
          { t: "Passives", d: "Rampage Boost, Massive Rage, Impact Hit, Impact Blow, Rampage.", targets: ["Rampage Boost", "Massive Rage", "Impact Hit", "Impact Blow", "Rampage"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Attack Bonus, Damage Boost, Critical Damage Boost, Multi-Hit Chance.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Attack Bonus@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2], ["Multi-Hit Chance@U", 2]] },
          { t: "Utility", d: "Sweeping Kick, Typhoon Flurry, Chain Fist, Roundhouse, Dominance.", targets: ["Sweeping Kick", "Typhoon Flurry", "Chain Fist", "Roundhouse", "Dominance"] }
        ],
        pvp: [
          { t: "Core skill levels", d: "Ascending Blow, Exploding Fist, Defiance, Shoulder Tackle.", targets: ["Ascending Blow", "Exploding Fist", "Defiance", "Shoulder Tackle"] },
          { t: "Survival", d: "Hold the Line, Revitalization Contract, Lightweight, Sweeping Kick.", targets: ["Hold the Line", "Revitalization Contract", "Lightweight", "Sweeping Kick"] },
          { t: "Corners both ways", d: "Damage Tolerance, Critical Damage Tolerance and Multi-Hit Resist next to Combat Speed, Damage Boost and Cooldown Reduction.", targets: [["Damage Tolerance@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 2], ["Combat Speed@U", 2], ["Damage Boost@U", 2], ["Cooldown Reduction@U", 2]] },
          { t: "Fillers", d: "Ground Smash, Impact Hit, Dominance.", targets: ["Ground Smash", "Impact Hit", "Dominance"] }
        ],
        bf: [
          { t: "Core skill levels", d: "Shoulder Tackle, Defiance, Ascending Blow, Exploding Fist.", targets: ["Shoulder Tackle", "Defiance", "Ascending Blow", "Exploding Fist"] },
          { t: "Mobility and survival", d: "Lightweight, Hold the Line, Revitalization Contract, Sweeping Kick.", targets: ["Lightweight", "Hold the Line", "Revitalization Contract", "Sweeping Kick"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Damage Tolerance@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 2], ["Combat Speed@U", 2], ["Damage Boost@U", 2], ["Cooldown Reduction@U", 2]] },
          { t: "Fillers", d: "Ground Smash, Impact Hit.", targets: ["Ground Smash", "Impact Hit"] }
        ]
      },
      azphel: { pvp: [{ t: "Tolerance first", d: "PvP Damage Tolerance corners and Status Effect Resist.", targets: [] }, { t: "Damage", d: "PvP Damage Boost corners, then Status Effect Chance.", targets: [] }] },
      skip: { pve: ["Defiance", "Shoulder Tackle", "Lightweight", "Max MP"], pvp: ["Whirlwind", "Typhoon Flurry", "Max MP"], bf: ["Whirlwind", "Typhoon Flurry", "Max MP"] },
      ariel: Object.assign({}, T.daevanion.ariel),
      later: []
    },

    sources: [
      ["Official", "NC · Patch Notes 16 Dec 2026 (Global): new class Brawler", NOTES],
      ["Data", "astralia.gg · Aion 2 skill database (Brawler skill, passive and stigma names, icons)", "https://astralia.gg/en/games/aion-2/database"],
      ["KR", "aion2.run · Brawler (KR since Jul 2026): board skill-level counts", "https://aion2.run"],
      ["KR", "U4N · Brawler guide (KR, 14–17 Dec 2026): skill levels, stigmas, macro groups", "https://www.youtube.com/results?search_query=U4N+Aion+2+Brawler"],
      ["Guide", "Atreia Lens · Brawler build (Global data + S2 patch notes, 16 Dec 2026): skill order, final levels, stigmas, macro", "https://atreialens.com/en/brawler"],
      ["Guide", "GamersTogether · Fifth stigma per class (updated 16 Dec 2026)", "https://gamerstogether.cz/en/aion-2-fifth-stigma-slot/"]
    ],
    sourceNotes: ["The Brawler is new on Global: skill names are the Global names from the database, levels and macro groups come from one Korean guide. Specialty picks and Battlefield / PvP builds are derived.", "Cross-checked 17 Dec 2026 against the first Global guide (Atreia Lens): same stigmas and core skills. Its macro differs (Flurry held on the left button, Exploding Fist and Ascending Blow pressed by hand); the U4N column macro stays here because it fits the in-game macro rules. Seller-site builds (aoeah) were not used."]
  };
})();
