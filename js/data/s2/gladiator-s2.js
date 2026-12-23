/* Gladiator · Season 2 (Global patch 16 Dec 2026). Official changes from the NC notes; bar, macros and routes derived (no Global Season 2 guide yet). */
(function () {
  var c = window.AION_CLASSES.gladiator; if (!c) return;
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";
  c.season2 = {
    barSource: "derived from the Season 2 notes and Season 1 macro setups",
    changes: [
      ["Ruinous Blow", "PvE +20 %, MP 250 → 100, grants Frenzy 10 s (Prepare for Battle removed). Specialty 3: +30 % Skill Crit → +1 consecutive use (charge 40 s / 20 s). Cancels the current skill on input.", "The Frenzy engine: two charges, use both on cooldown."],
      ["Overhead Slam · Upward Strike", "Base damage −50 %, enmity +50 %, base cooldown removed. Now usable while Frenzy is active (the 7 % proc vs immune targets removed). Specialty 4: guaranteed crit → +30 % Skill Crit. Specialty 5: removes cooldown → extra damage at 2 Frenzy stacks.", "No knockdown or Rage Burst needed any more: keep Frenzy up and Overhead Slam becomes the spammable main hit."],
      ["Frenzy (new)", "PvE Damage Boost +20 %, PvP +10 %, Front Attack Damage Boost +3 %, enables Overhead Slam, stacks 2×. Sources: Ruinous Blow (10 s), Rush Strike, Mocking Blade, Rage Burst (5 s), Focused Block specialty 3 (10 s).", "Two stacks = +40 % PvE damage: the whole build is about uptime."],
      ["Rending Blow · Smashing Blow", "PvE +20 %, MP 120 → 50. Specialty 5: 50 MP on crit → −1 s Ruinous Blow cooldown on hit.", "Filler that feeds Ruinous Blow charges."],
      ["Keen Strike · Rupture · Wrathful · Reckless Strike", "PvE +30 %. Specialty 4: −1 s Ruinous Blow → −1 s Aerial Snare on hit.", "Basic attack is worth more; keep it on hold."],
      ["Rush Strike", "PvE +100 %, Frenzy 5 s on hit.", "Now a PvE skill, not only a gap closer."],
      ["Mocking Blade", "Frenzy 5 s on hit; restores 100 MP instead of costing 200.", "MP no longer a problem in PvP."],
      ["Aerial Snare", "Restores 150 MP instead of costing 150.", ""],
      ["Leaping Slam", "Specialty 1: Prepare for Battle → −20 % Impact Resist on targets for 5 s.", "Better knockdown setup in PvP."],
      ["Rage Burst", "Frenzy 5 s; Wounded 10 → 20 s. Specialty 4: +10 % / +5 % Damage Boost → Wounded also cuts PvE Damage Tolerance −10 % / PvP −5 % (does not stack with Templar Taunt’s Shrink).", "Party debuff: take specialty 4 in PvE."],
      ["Experienced Counterstrike", "PvE Damage Boost 5.4 % at Lv 1 → 0.4 % per level (PvP 0.2 % per level).", "Only worth it at high levels now; lower on the passive list."],
      ["Lunge Stance", "Specialty 4: −1 s on all cooldowns → −1 s on Lunge Stance only.", "The Lv 20 pick lost most of its value."],
      ["Zikel’s Blessing", "Cooldown 2 min → 1 min.", "Twice the uptime: a real damage stigma now."],
      ["Focused Block", "−0.1 s cooldown per block. Specialty 3: +20 % Move Speed → Frenzy 10 s on block.", "A Frenzy source against bosses with blockable hits."],
      ["Blade Toss", "Heal cut 70 → 75 % plus 37.5 % HP-absorb cut; specialty 1 adds 25 % / 12.5 %.", ""],
      ["Lifestealing Blade", "Predation 20 → 30 s.", ""],
      ["Wave Armor", "Cooldown 60 → 30 s.", ""],
      ["Fracturing · Destructive · Unsheathing Rush", "Targets 4 → 6. Specialty 1: +2 targets → absorbs 1 % HP per target.", ""],
      ["Assault Strike", "Up to +80 % Defense and All Element Tolerance, +50 % skill speed, cooldown reduction no longer applies.", ""]
    ],
    changelog: {
      skills: ["The knockdown-and-punish build is replaced by Frenzy uptime: Overhead Slam is usable whenever Frenzy is active.", "Season 1 macro lines (Overhead Slam over Rage Burst, separate Ruinous line) are outdated and removed."],
      stigmas: ["Zikel’s Blessing 1 min cooldown, Wave Armor 30 s, Lifestealing Blade Predation 30 s, Focused Block gives Frenzy (specialty 3), Lunge Stance specialty 4 only shortens itself."],
      arcana: ["Ruinous Blow joins Overhead Slam and Rending Blow on the skill lines (Frenzy engine)."],
      gear: ["Front Attack Damage Boost gained value: Frenzy adds +3 % per stack."]
    },
    levels: { pve: "Overhead Slam 20, Ruinous Blow 20, Rending Blow 16–20, Rush Strike 16, Keen Strike 12, Rage Burst 15 (stigma).", pvp: "Overhead Slam 20, Mocking Blade 16, Aerial Snare 16, Ruinous Blow 16, Rush Strike 16, Defiance 16." },
    bar: {
      pve: [
        ["1", ["Overhead Slam", "Rending Blow"], "line", "Main line: Overhead Slam whenever Frenzy is active, otherwise Rending Blow (specialty 5 shortens Ruinous Blow)."],
        ["2", ["Ruinous Blow"], "line", "Frenzy 10 s, 2 charges with specialty 3. In the macro before column 1, so it fires the moment a charge is back."],
        ["3", ["Rage Burst"], "manual", "Frenzy 5 s + Wounded (−10 % PvE Damage Tolerance on the boss with specialty 4). Keep it up for the party."],
        ["4", ["Mocking Blade", "Aerial Snare"], "manual", "Knockdown + Frenzy; the same key fires Aerial Snare on the knocked-down target."],
        ["Q", ["Rush Strike"], "manual", "PvE +100 % and Frenzy 5 s: use it on cooldown when you can stay in melee."],
        ["E", ["Leaping Slam"], "manual", "Gap closer."],
        ["R", ["Focused Block"], "manual", "Before a blockable hit: Frenzy 10 s (specialty 3)."],
        ["C", ["Sword Aura Rampage"], "manual", "Stagger window only."],
        ["5", ["Lunge Stance", "Zikel’s Blessing"], "manual", "Buff column: tap twice at the pull and every minute (Zikel’s Blessing is 1 min now)."],
        ["6", ["Lifestealing Blade"], "manual", "Party: Predation 30 s."],
        ["RMB", ["Keen Strike"], "hold", "Basic attack, PvE +30 %."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      pvp: [
        ["1", ["Overhead Slam", "Rending Blow"], "line", "Overhead Slam while you have Frenzy or the target is knocked down, else Rending Blow."],
        ["2", ["Mocking Blade"], "manual", "Knockdown + Frenzy, restores 100 MP."],
        ["3", ["Aerial Snare"], "manual", "On the knocked-down target, restores MP."],
        ["4", ["Ruinous Blow"], "manual", "Frenzy 10 s; cancels your current skill, so it is also a burst finisher."],
        ["Q", ["Blade Toss"], "manual", "Heal cut 75 % + absorb cut."],
        ["E", ["Rush Strike"], "manual", "Gap close + Frenzy."],
        ["R", ["Leaping Slam"], "manual", "−20 % Impact Resist (specialty 1) before the knockdown."],
        ["C", ["Ankle Slice"], "manual", "Ranged knockdown."],
        ["5", ["Lunge Stance"], "manual", "Before the fight."],
        ["6", ["Tenaciousness", "Armor of Balance"], "manual", "Defensive column: tap for whichever is ready."],
        ["RMB", ["Keen Strike"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      bf: [
        ["1", ["Overhead Slam", "Rending Blow"], "line", "Same main line as PvP."],
        ["2", ["Mocking Blade"], "manual", "Knock the flag carrier down."],
        ["3", ["Aerial Snare"], "manual", "Keeps the carrier in place."],
        ["4", ["Ruinous Blow"], "manual", "Frenzy."],
        ["Q", ["Blade Toss"], "manual", "Slow (Lv 10) and heal cut on the carrier."],
        ["E", ["Rush Strike"], "manual", "Catch the carrier."],
        ["R", ["Leaping Slam"], "manual", "AoE pull at 16: peel enemies off your own carrier."],
        ["C", ["Ankle Slice"], "manual", "Ranged knockdown on a fleeing carrier."],
        ["5", ["Lunge Stance"], "manual", "Move speed (Lv 10) for the chase."],
        ["6", ["Armor of Balance", "Tenaciousness"], "manual", "Survive while escorting or carrying."],
        ["RMB", ["Keen Strike"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "Never get stuck while carrying."]
      ]
    },
    macros: {
      pve: [{ bind: "Mouse 4 (side button)", name: "Frenzy loop", entries: [["2", 10], ["1", 10]], note: "Ruinous Blow first so a returning charge refreshes Frenzy at once; column 1 then fires Overhead Slam (needs Frenzy) or Rending Blow. Basic attacks are woven in by the macro." }],
      pvp: [{ bind: "Mouse 4 (side button)", name: "Punish line", entries: [["1", 10]], note: "Only the main line: knockdowns, Ruinous Blow and Blade Toss are timing decisions." }]
    },
    manual: {
      pve: [["Rush Strike", "PvE +100 % + Frenzy, but it moves you: by hand."], ["Rage Burst", "Keep Wounded on the boss (20 s)."], ["Focused Block", "Only useful before a blockable hit."], ["Lunge Stance, Zikel’s Blessing", "Buff column 5, tap twice every minute."], ["Mocking Blade", "Adds and elites; on bosses only as a Frenzy source."]],
      pvp: [["Mocking Blade", "The knockdown decides the fight."], ["Ruinous Blow", "Cancels your current skill: use it as the finisher."], ["Blade Toss", "Healers and lifesteal targets."], ["Leaping Slam", "−20 % Impact Resist right before the knockdown."], ["Defiance", "Reactive."]]
    },
    rotation: {
      pve: ["Pull: tap column 5 twice (Lunge Stance, Zikel’s Blessing), Rush Strike in", "Ruinous Blow ×2: two Frenzy stacks (+40 % PvE damage) for 10 s", "Hold the Frenzy macro: Overhead Slam has no cooldown while Frenzy is up", "Rage Burst every 20 s for Wounded, Rush Strike on cooldown, both refresh Frenzy", "Focused Block before blockable hits (Frenzy 10 s)", "Rending Blow hits shorten Ruinous Blow; refresh Zikel’s Blessing every minute"],
      pvp: ["Close in with Rush Strike (Frenzy) or Leaping Slam (−20 % Impact Resist)", "Mocking Blade knockdown → Overhead Slam × n → Aerial Snare", "Ruinous Blow as the finisher, it cancels whatever you are casting", "Blade Toss on healers, Defiance on the CC that would kill you"],
      bf: ["Role: chaser. Stay near the enemy flag route, not in the middle", "Blade Toss (slow) → Rush Strike → Mocking Blade on the carrier", "Leaping Slam (AoE pull) to peel off your own carrier", "Lunge Stance move speed for the chase; Defiance and Armor of Balance when you carry"]
    },
    razer: {
      intro: "Gladiator has no chain window to protect, so mouse macros mainly save keystrokes: the Frenzy opener and the knockdown punish in one press each.",
      keys: { pve: [], pvp: [] },
      buttons: { pve: [["M4", "In-game macro · Frenzy loop", "Unchanged."], ["M5", "Mouse macro · Frenzy opener", "At the pull."], ["MMB", "Mouse macro · Frenzy refresh", "When Frenzy is about to run out."]], pvp: [["M4", "In-game macro · Punish line", "Unchanged."], ["M5", "Mouse macro · Knockdown punish", "When the knockdown will land."]] },
      macros: {
        pve: [{ btn: "M5", name: "Frenzy opener", steps: [["5", "Lunge Stance", 300], ["5", "Zikel’s Blessing", 300], ["Q", "Rush Strike", 700], ["2", "Ruinous Blow", 700], ["2", "Ruinous Blow", 700], ["1", "Overhead Slam", 0]], note: "Two Frenzy stacks in about 2.5 s." },
              { btn: "MMB", name: "Frenzy refresh", steps: [["3", "Rage Burst", 650], ["1", "Overhead Slam", 600], ["1", "Overhead Slam", 0]], note: "Short, so you can still react." }],
        pvp: [{ btn: "M5", name: "Knockdown punish", steps: [["2", "Mocking Blade", 650], ["1", "Overhead Slam", 600], ["1", "Overhead Slam", 600], ["3", "Aerial Snare", 0]], note: "If Mocking Blade misses, the rest still fires: only press it when the knockdown will land." }]
      },
      gain: "Small, about 1–2 % (estimate): fewer Frenzy gaps at the pull."
    },
    arcana: {
      pve: { title: "4× Punishing Overture + 2× Primal Vigor", cards: [["Compass", "Punishing Overture", "Overhead Slam, Ruinous Blow, Rending Blow"], ["Bell", "Punishing Overture", "Attack Preparation, Murderous Burst, Impact Hit"], ["Mirror", "Punishing Overture", "Attack Preparation, Identify Weakness, Impact Hit"], ["Scales (new)", "Punishing Overture", "Overhead Slam, Ruinous Blow, Rush Strike"], ["Chalice", "keep Primal Vigor", "Overhead Slam, Rending Blow"], ["Parchment", "keep Primal Vigor", "Overhead Slam, Ruinous Blow"]], why: "The 4-piece gives +100 PvE Attack and +5 % Boss Damage Boost. Your Season 1 Vigor Chalice and Parchment already carry Overhead Slam lines: keep them as the 2-piece. Ruinous Blow is the new must-have line (level 20 for Frenzy uptime)." },
      pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", cards: [["Chalice", "Protected Soul", "Overhead Slam, Mocking Blade"], ["Parchment", "Protected Soul", "Overhead Slam, Aerial Snare"], ["Compass", "Protected Soul", "Ruinous Blow, Rush Strike"], ["Bell", "Protected Soul", "Survival Willpower, Survival Stance"], ["Mirror", "Indomitable Dedication", "Survival Willpower, Impact Hit"], ["Scales (new)", "Indomitable Dedication", "Defiance, Mocking Blade"]], why: "Status Effect Resist and the emergency shield keep a melee diver alive; the Indomitable 2-piece adds PvP Damage Tolerance." },
      godStats: "God stats as before: Wisdom (Double Chance), Time (Combat Speed), Destruction (Attack); Freedom (Accuracy) for PvP. The Global values per card are in the table at the bottom of this tab."
    },
    sixth: { pve: "Front Attack Damage Boost", pvp: "Damage Tolerance" },
    gearStats: ["Frenzy is front-attack based: Front Attack Damage Boost moved up", "Critical Hit to the cap: Overhead Slam specialty 4 is +30 % Skill Crit, not a guaranteed crit", "Combat Speed and Double Chance stay core (Wisdom, Time god stats)", "MP is no longer a problem (Mocking Blade and Aerial Snare restore MP, Ruinous Blow costs 100): drop Max MP lines"],
    patch: {
      tagline: "Greatsword bruiser built around Frenzy: Ruinous Blow, Rush Strike, Mocking Blade and Rage Burst stack Frenzy (+20 % PvE damage each, 2 stacks), and Overhead Slam can be spammed while it lasts.",
      sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global): Gladiator class changes", NOTES]],
      modes: {
        pve: { intro: "Frenzy is the new core. Ruinous Blow (10 s, two charges with specialty 3), Rush Strike, Mocking Blade and Rage Burst (5 s) give Frenzy: +20 % PvE Damage Boost per stack, two stacks, and Overhead Slam is usable while it lasts, with no cooldown and no knockdown needed. Keep two stacks, hold the macro, and let Rending Blow shorten Ruinous Blow.",
          facts: [["+40 %", "PvE Damage Boost at 2 Frenzy stacks"], ["2", "Ruinous Blow charges (specialty 3, 40 s / 20 s)"], ["0 s", "Overhead Slam cooldown (base cooldown removed)"], ["1 min", "Zikel’s Blessing cooldown (was 2 min)"]],
          loop: ["Opener: Lunge Stance and Zikel’s Blessing, Rush Strike in, Ruinous Blow twice", "Hold the macro: Ruinous Blow whenever a charge is back, Overhead Slam during Frenzy, Rending Blow in between", "Rage Burst every 20 s (Wounded on the boss) and Rush Strike on cooldown keep Frenzy up", "Focused Block before blockable hits gives Frenzy for 10 s"] },
        pvp: { intro: "Knockdown-and-punish still works, but Overhead Slam no longer needs the knockdown: any Frenzy stack enables it. Mocking Blade and Aerial Snare restore MP now, Blade Toss cuts healing by 75 % and absorption by 37.5 %, and Ruinous Blow cancels your current skill.",
          facts: [["+10 %", "PvP Damage Boost per Frenzy stack"], ["75 %", "Blade Toss heal cut (+37.5 % absorb cut)"], ["+100 MP", "Mocking Blade (was −200)"], ["−20 %", "Impact Resist from Leaping Slam specialty 1"]],
          loop: ["Engage: Rush Strike (Frenzy) or Leaping Slam (−20 % Impact Resist)", "Mocking Blade → Overhead Slam (repeat) → Aerial Snare → Forced Fall", "Ruinous Blow as the finisher (cancels the current skill)", "Defiance breaks the first hard CC"] },
        bf: { intro: "Season 2 Battlefield is Stormslumber Snowfield, capture the flag. Gear stays equalized. The Gladiator is a chaser: slow and knock down the enemy carrier, and peel for your own with Leaping Slam’s pull. Derived from the PvP build.",
          facts: [["Flags", "Capture and defend"], ["Chaser", "Role: stop the enemy carrier"], ["Slow", "Blade Toss Lv 10"], ["Equal", "Gear equalized"]],
          loop: ["Blade Toss (slow) → Rush Strike → Mocking Blade on the carrier", "Leaping Slam AoE pull to peel off your carrier", "Lunge Stance move speed for the chase", "Carry yourself only with Defiance and Armor of Balance ready"] }
      },
      active: {
        "Overhead Slam": { lv: ["20", "20"], pve: ["Lv 8: Upward Strike chain", "Lv 12: Critical Hit on hit", "Lv 16: extra damage at 2 Frenzy stacks (S2)", "Lv 20: +30 % Skill Critical Hit (S2, was guaranteed crit)"], pvp: ["Lv 8: Upward Strike chain", "Lv 12: Critical Hit on hit", "Lv 16: extra damage at 2 Frenzy stacks (S2)"], note: "Core damage. S2: usable whenever Frenzy is active, no base cooldown, base damage −50 %, enmity +50 %." },
        "Rending Blow": { lv: ["16–20", "16"], pve: ["Lv 8: mobile skill (must-have)", "Lv 12: up to +12 % damage vs few targets", "Lv 16: −1 s Ruinous Blow cooldown on hit (S2)"], pvp: ["Lv 8: mobile skill", "Lv 12: up to +12 % damage vs few targets", "Lv 16: −1 s Ruinous Blow cooldown on hit (S2)"], note: "Filler in column 1. S2: PvE +20 %, MP 120 → 50." },
        "Ruinous Blow": { lv: ["20", "16"], pve: ["Lv 8: +1 consecutive use (S2: 2 charges, 40 s / 20 s)", "Lv 12: extra damage on hit", "Lv 16: ignores Block and Evasion, Multi-Hit"], pvp: ["Lv 8: +12.5 m range", "Lv 12: +1 consecutive use (S2)", "Lv 16: ignores Block and Evasion"], note: "The Frenzy engine (10 s). S2: PvE +20 %, MP 250 → 100, cancels the current skill on input." },
        "Mocking Blade": { note: "Knockdown opener. S2: Frenzy 5 s on hit and restores 100 MP (was −200 MP)." },
        "Aerial Snare": { note: "Only hits knocked-down targets. S2: restores 150 MP instead of costing 150." },
        "Leaping Slam": { pve: ["Lv 8: −20 % Impact Resist on targets for 5 s (S2) or cooldown reset on kill", "Lv 12: +20 % PvE / +10 % PvP Damage Tolerance for 3 s", "Lv 16: AoE and pulls in enemies"], pvp: ["Lv 8: −20 % Impact Resist for 5 s (S2)", "Lv 12: +10 % PvP Damage Tolerance for 3 s", "Lv 16: AoE and pulls in enemies"], note: "Gap closer; specialty 1 replaced Prepare for Battle in S2." },
        "Rush Strike": { lv: ["16", "12–16"], note: "S2: PvE +100 % and Frenzy 5 s on hit: a PvE rotation skill now." },
        "Keen Strike": { lv: ["12", "skip"], pve: ["+20 % MP restored", "Lv 12: −1 s Aerial Snare cooldown per hit (S2, was Ruinous Blow)"], note: "Basic attack on hold, PvE +30 % in S2." },
        "Sword Aura Rampage": { pve: ["Only hits staggered targets", "Lv 16: −0.5 s on Mastery Skill cooldowns (S2, was −1 s on all)"] }
      },
      passive: { "Experienced Counterstrike": ["4th", "–", "S2: 0.4 % PvE Damage Boost per level (was 5.4 % at Lv 1). Only worth it at high levels."] },
      levelOrder: "Skill points reach Lv 10, Daevanion adds up to 14, rings and Arcana lift the rest. Get Overhead Slam, Ruinous Blow and Rending Blow to 10 first. Ruinous Blow needs specialty 3 (+1 use) as early as possible: two charges mean two Frenzy stacks.",
      bfNotes: ["Battlefield is now capture the flag (Stormslumber Snowfield). Skill power is equalized; specialties and stigmas are not.", "Blade Toss Lv 10 (slow) and Lunge Stance Lv 10 (move speed) are the flag tools.", "Leaping Slam at 16 (AoE pull) peels for your carrier."],
      effects: {
        "Lunge Stance": [["5", "+5 % Double Chance"], ["10", "+20 % Move Speed"], ["15", "Identify Weakness ×1.5"], ["20", "50 % chance of −1 s on Lunge Stance’s own cooldown on crit (S2, was all cooldowns)"]],
        "Focused Block": [["base", "−0.1 s cooldown per block (S2)"], ["5", "+1 consecutive use"], ["10", "Becomes a mobile skill"], ["15", "Frenzy for 10 s on a successful block (S2, was +20 % Move Speed)"], ["20", "Restores 10 % HP once on Parry"]],
        "Rage Burst": [["base", "Frenzy 5 s, Wounded 20 s (S2)"], ["5", "−5 to 15 s cooldown"], ["10", "+10 % Attack reduction"], ["15", "Critical Hit on hit"], ["20", "Wounded also lowers PvE Damage Tolerance −10 % / PvP −5 % (S2)"]],
        "Zikel’s Blessing": [["base", "Cooldown 1 min (S2, was 2 min)"], ["5", "+50 % Stagger Gauge Damage"], ["10", "+10 % PvE and +5 % PvP Damage Boost"], ["15", "+50 % Multi-Hit chance"], ["20", "+20 % Status Effect Chance"]],
        "Lifestealing Blade": [["5", "Up to +20 % damage with more targets"], ["10", "Predation on the party for 30 s (S2, was 20 s)"], ["15", "30 s cooldown"], ["20", "+5 % HP absorbed"]],
        "Blade Toss": [["base", "−75 % incoming heal, −37.5 % HP absorbed (S2)"], ["5", "−25 % incoming heal, −12.5 % absorbed (S2)"], ["10", "Slow for 5 s"], ["15", "Breaks protective shields"], ["20", "30 % knockdown chance via Blade Dance"]],
        "Wave Armor": [["base", "Cooldown 30 s (S2, was 60 s)"], ["5", "Absorbs 2 % HP"], ["10", "Experienced Counterstrike ×1.5"], ["15", "Murderous Burst ×1.5"], ["20", "Reflects 10 % of damage taken"]]
      },
      loadoutWhy: {
        dps: "Season 2: Zikel’s Blessing is on a 1 min cooldown (twice the uptime) and Focused Block at 15 gives Frenzy for 10 s on a block, so both rise. Lunge Stance 20 lost its all-cooldowns proc; 15 (Identify Weakness ×1.5) is enough until shards are spare.",
        party: "Organized party: Lifestealing Blade (Predation now 30 s) replaces Focused Block. Rage Burst 20 adds −10 % PvE Damage Tolerance to Wounded for the whole party.",
        wave: "Wave Armor is on a 30 s cooldown now. Experienced Counterstrike lost most of its value (0.4 % per level), so this bar is weaker than in Season 1; take it only without a Templar."
      }
    },
    unconfirmed: ["Exact Frenzy duration refresh rules with two sources at once are not in the notes.", "No Global Season 2 Gladiator guide or play data yet: bar, macros and Arcana picks are derived."],
    sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global)", NOTES]]
  };
})();
