/* Chanter · Season 2 (Global patch 16 Dec 2026). Official changes from the NC notes; bar, macros and routes derived. */
(function () {
  var c = window.AION_CLASSES.chanter; if (!c) return;
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";
  c.season2 = {
    barSource: "derived from the Season 2 notes and the Season 1 Dark Crush macro (gamerblurb, metabot, roonby)",
    changes: [
      ["Sprint Mantra → Tempest’s Call (stigma)", "Sprint Mantra is removed. New Tempest’s Call: +10 % Attack for 10 s (+0.5 s per level); Heal Boost becomes 0 % for that time. Specialties: +100 Accuracy / +10 % Perfect Chance / +10 % Weapon Damage Boost / +10 % Attack.", "A damage stigma for the burst; do not use it while you need to heal."],
      ["Undefeated Mantra (stigma)", "Values halved: PvE 10.5 → 5.5 % (+0.5 % per level), PvP 5.25 → 2.75 %. Specialty 2: +5 % Critical Damage; specialty 3: +15 % Move Speed; specialty 4: +10 % Perfect Chance.", "Still the first stigma, but much less dominant."],
      ["Dark Crush · Piercing Strike", "PvE +20 %. Specialty 3 changes from guaranteed Critical Hit to +200 Skill Critical Hit.", ""],
      ["Incandescent Blow · Bursting Blow", "PvE +10 %. Specialty 2 changes from Block to Accuracy +200.", ""],
      ["Spinning Strike", "PvE +20 %.", ""],
      ["Wind’s Promise", "PvE +20 %.", ""],
      ["Recuperation", "Can be cancelled instantly. Specialty 5 cooldown reduction 3 → 4 s.", ""],
      ["Blessing of Life", "Heal Boost 15.3 → 10.4 %.", ""],
      ["Focused Defense (stigma)", "−0.1 s cooldown per successful Block.", ""],
      ["Marchutan’s Wrath (stigma)", "Specialty 3 heal cut becomes 100 % plus 50 % absorb cut.", "Strongest heal cut in PvP."],
      ["Power of the Storm (stigma)", "Party Combat Speed 20 → 10 %.", ""],
      ["Barrier Spell (stigma)", "HP cannot drop to 50 % or below while it is active.", ""],
      ["Assault Shock", "Up to +80 % Defense and All Element Tolerance, +50 % skill speed, cooldown reduction no longer applies.", ""]
    ],
    changelog: { skills: ["Dark Crush, Spinning Strike and Wind’s Promise gained 20 % PvE damage; Dark Crush specialty 3 no longer guarantees a crit."], stigmas: ["Sprint Mantra is gone; Tempest’s Call takes its slot in every damage loadout. Undefeated Mantra values halved."], gear: ["Undefeated Mantra no longer carries the build: Critical Hit and Accuracy from gear matter more."] },
    levels: { pve: "Dark Crush 16–20, Spinning Strike 16, Incandescent Blow 12, Onslaught 12–16, Impactful Crush 12, Recuperation 12–16.", pvp: "Recuperation 16, Defiance 16–20, Impactful Crush 16, Dark Crush 16, Spinning Strike 12–16." },
    bar: {
      pve: [
        ["1", ["Dark Crush", "Spinning Strike", "Impactful Crush", "Incandescent Blow"], "line", "Damage line: Dark Crush whenever it is triggered, Spinning Strike (triggers Dark Crush), Impactful Crush, Incandescent Blow as MP filler."],
        ["2", ["Onslaught"], "line", "No cooldown filler; restores MP."],
        ["3", ["Tempest’s Call"], "manual", "Burst window; Heal Boost is 0 % for 10 s."],
        ["4", ["Marchutan’s Wrath"], "manual", "Damage stigma."],
        ["Q", ["Recuperation"], "manual", "Party heal; cancel instantly if not needed (S2)."],
        ["E", ["Fracturing Blow"], "manual", "Exposed before the burst."],
        ["R", ["Rushing Smash"], "manual", "Gap-closer."],
        ["C", ["Tremor Crush"], "manual", "After a dodge, for packs."],
        ["5", ["Undefeated Mantra", "Power of the Storm"], "manual", "Mantras at the pull."],
        ["6", [], "empty", "Free."],
        ["RMB", ["Onslaught"], "hold", "Basic filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      pvp: [
        ["1", ["Dark Crush", "Spinning Strike", "Incandescent Blow"], "line", "Damage line."],
        ["2", ["Impactful Crush"], "manual", "Ranged stun opener."],
        ["3", ["Marchutan’s Wrath"], "manual", "100 % heal cut (specialty 3)."],
        ["4", ["Fracturing Blow"], "manual", "−30 % Defense before the burst."],
        ["Q", ["Recuperation"], "manual", "Heal and cleanse."],
        ["E", ["Focused Defense"], "manual", "Block; −0.1 s per block."],
        ["R", ["Rushing Smash"], "manual", "Gap-closer."],
        ["C", ["Impeding Authority"], "manual", "Shield."],
        ["5", ["Undefeated Mantra", "Tempest’s Call"], "manual", "Before the burst."],
        ["6", ["Barrier Spell"], "manual", "HP cannot drop below 50 %."],
        ["RMB", ["Onslaught"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ]
    },
    macros: {
      pve: [{ bind: "Mouse 4 (side button)", name: "Dark Crush loop", entries: [["1", 10], ["1", 10], ["2", 10]], note: "Column 1 twice per pass so Dark Crush fires as soon as Spinning Strike or Impactful Crush triggers it; Onslaught fills." }],
      pvp: [{ bind: "Mouse 4 (side button)", name: "Damage line", entries: [["1", 10]], note: "Stun, heal cut and defensives are manual." }]
    },
    manual: {
      pve: [["Mantras (5)", "At the pull."], ["Tempest’s Call", "Burst window; not while the party needs your heals."], ["Marchutan’s Wrath, Fracturing Blow", "Burst."], ["Recuperation", "When the party takes damage."], ["Defiance", "Reactive."]],
      pvp: [["Impactful Crush", "Opener."], ["Fracturing Blow → Marchutan’s Wrath", "Burst with heal cut."], ["Focused Defense, Barrier Spell, Impeding Authority", "Defensive."], ["Recuperation, Defiance", "Reactive."]]
    },
    rotation: {
      pve: ["Undefeated Mantra and Power of the Storm before the pull; Rushing Smash in", "Fracturing Blow → Tempest’s Call → Marchutan’s Wrath", "Hold the macro: Dark Crush on every trigger, Spinning Strike, Impactful Crush, Incandescent Blow, Onslaught", "Recuperation when needed (cancel instantly if the party tops off)"],
      pvp: ["Impactful Crush (ranged stun) → Dark Crush", "Fracturing Blow → Marchutan’s Wrath (100 % heal cut) → Spinning Strike", "Focused Defense and Barrier Spell when focused", "Defiance on the first hard CC"],
      bf: ["Role: frontline support at the flag", "Marchutan’s Wrath on the enemy carrier (heal cut)", "Barrier Spell and Impeding Authority while holding the flag", "Recuperation for the group"]
    },
    razer: {
      intro: "The Dark Crush loop is proc-driven, which an in-game macro handles well. A mouse macro only helps with the fixed burst sequence.",
      keys: { pve: [], pvp: [] },
      buttons: { pve: [["M4", "In-game macro · Dark Crush loop", "Unchanged."], ["M5", "Mouse macro · Burst", "On cooldown."]], pvp: [["M4", "In-game macro · Damage line", "Unchanged."], ["M5", "Mouse macro · Stun burst", "When in range."]] },
      macros: {
        pve: [{ btn: "M5", name: "Burst", steps: [["E", "Fracturing Blow", 600], ["3", "Tempest’s Call", 300], ["4", "Marchutan’s Wrath", 0]], note: "Tempest’s Call sets Heal Boost to 0 % for 10 s." }],
        pvp: [{ btn: "M5", name: "Stun burst", steps: [["2", "Impactful Crush", 600], ["4", "Fracturing Blow", 600], ["3", "Marchutan’s Wrath", 0]], note: "" }]
      },
      gain: "Small, about 1 % (estimate)."
    },
    arcana: {
      pve: { title: "4× Punishing Overture + 2× Primal Vigor", cards: [["Compass", "Punishing Overture", "Dark Crush, Spinning Strike"], ["Bell", "Punishing Overture", "Wind’s Promise, Attack Preparation"], ["Mirror", "Punishing Overture", "Impact Hit, Raging Spell"], ["Scales (new)", "Punishing Overture", "Incandescent Blow, Onslaught"], ["Chalice", "keep Primal Vigor", "Dark Crush"], ["Parchment", "keep Primal Vigor", "Spinning Strike, Impactful Crush"]], why: "Dark Crush and Wind’s Promise gained 20 % each." },
      pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", cards: [["Chalice", "Protected Soul", "Recuperation, Defiance"], ["Parchment", "Protected Soul", "Impactful Crush, Dark Crush"], ["Compass", "Protected Soul", "Spinning Strike, Rushing Smash"], ["Bell", "Protected Soul", "Survival Willpower, Crossguard"], ["Mirror", "Indomitable Dedication", "Protection Circle, Earth’s Promise"], ["Scales (new)", "Indomitable Dedication", "Defiance, Recuperation"]], why: "Support survives to keep the heal cut and the group up." },
      godStats: "God stats as before. The Global values per card are in the table at the bottom of this tab."
    },
    sixth: { pve: "Critical Hit", pvp: "Damage Tolerance" },
    gearStats: ["Damage Boost and Critical Hit first (Undefeated Mantra gives half as much now)", "Accuracy to the cap", "Combat Speed (party Power of the Storm is down to 10 %)", "Heal Boost only for a healing setup"],
    patch: {
      tagline: "Battle support: Dark Crush loop with more PvE damage, Tempest’s Call replaces Sprint Mantra, Marchutan’s Wrath cuts heals by 100 %.",
      sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global): Chanter class changes", NOTES]],
      modes: {
        pve: { intro: "Season 2 moves the Chanter’s damage from the Mantra to the skills. Dark Crush, Spinning Strike and Wind’s Promise gained 20 % PvE damage and Incandescent Blow 10 %, while Undefeated Mantra was halved. Sprint Mantra is gone: Tempest’s Call (+10 % Attack, no Heal Boost for 10 s) takes the slot. Recuperation can be cancelled instantly.",
          facts: [["+20 %", "Dark Crush, Spinning Strike, Wind’s Promise PvE"], ["5.5 %", "Undefeated Mantra PvE (was 10.5 %)"], ["+10 %", "Attack from Tempest’s Call"], ["10 %", "Party Combat Speed (Power of the Storm, was 20 %)"]],
          loop: ["Mantras before the pull, Rushing Smash in", "Fracturing Blow → Tempest’s Call → Marchutan’s Wrath", "Hold the macro: Dark Crush on every trigger, Spinning Strike, Impactful Crush, fillers", "Recuperation when needed"] },
        pvp: { intro: "Marchutan’s Wrath specialty 3 now cuts heals by 100 % and absorbs by 50 %. Barrier Spell keeps HP above 50 % while active, Focused Defense comes back faster on blocks. Undefeated Mantra PvP was halved to 2.75 %.",
          facts: [["100 %", "Marchutan’s Wrath heal cut"], ["50 %", "HP floor during Barrier Spell"], ["−0.1 s", "Focused Defense per block"], ["2.75 %", "Undefeated Mantra PvP"]],
          loop: ["Impactful Crush → Dark Crush", "Fracturing Blow → Marchutan’s Wrath", "Focused Defense and Barrier Spell when focused", "Defiance and Recuperation"] },
        bf: { intro: "Season 2 Battlefield is capture the flag (Stormslumber Snowfield), gear equalized. The Chanter holds the flag point with Barrier Spell and cuts the enemy carrier’s heals. Derived from the PvP build.",
          facts: [["Flags", "Capture and defend"], ["100 %", "Heal cut on the carrier"], ["50 %", "Barrier Spell HP floor"], ["Equal", "Gear equalized"]],
          loop: ["Marchutan’s Wrath on the carrier", "Barrier Spell and Impeding Authority on the point", "Recuperation for the group", "Defiance on the first hard CC"] }
      },
      active: {
        "Dark Crush": { lv: ["16–20", "16"], note: "S2: PvE +20 %; specialty 3 is now +200 Skill Critical Hit (no guaranteed crit). Needs a trigger first. First on the PvE list." },
        "Spinning Strike": { note: "S2: PvE +20 %. Stacks +15 % Critical Damage Boost twice and triggers Dark Crush." },
        "Incandescent Blow": { lv: ["12", "–"], note: "S2: PvE +10 %; specialty 2 is now +200 Accuracy (was Block). MP filler." },
        "Recuperation": { note: "S2: can be cancelled instantly; specialty 5 cooldown reduction 4 s. Party heal and cleanse within 40 m." }
      },
      passive: { "Wind’s Promise": ["1st", "–", "S2: PvE +20 %. +5.7 % Critical Damage Boost; 50 % chance for extra damage on a Critical Hit."], "Blessing of Life": ["points", "–", "S2: Heal Boost 15.3 → 10.4 %."] },
      levelOrder: "Skill points to 10, Daevanion to 14, rings and Arcana for the rest. Dark Crush and Spinning Strike first.",
      bfNotes: ["Battlefield is capture the flag now (Stormslumber Snowfield).", "Barrier Spell keeps you above 50 % HP on the flag point."],
      renameStigma: { "Sprint Mantra": "Tempest’s Call" },
      effects: {
        "Tempest’s Call": [["base", "+10 % Attack for 10 s (+0.5 s per level); Heal Boost 0 % during it (S2, replaces Sprint Mantra)"], ["5", "+100 Accuracy"], ["10", "+10 % Perfect Chance"], ["15", "+10 % Weapon Damage Boost"], ["20", "+10 % Attack"]],
        "Undefeated Mantra": [["base", "PvE 5.5 % (+0.5 % per level), PvP 2.75 % (S2, halved)"], ["5", "+100 Critical Hit"], ["10", "+5 % Critical Damage (S2)"], ["15", "+15 % Move Speed (S2)"], ["20", "+10 % Perfect Chance (S2)"]],
        "Marchutan’s Wrath": [["5", "Up to +20 % damage vs few targets"], ["10", "50 % Stun for 3 s"], ["15", "−100 % incoming heal, −50 % absorb (S2)"], ["20", "+25 % additional Stun chance"]],
        "Power of the Storm": [["base", "Party Combat Speed 10 % (S2, was 20 %)"], ["5", "−30 s cooldown"], ["10", "+200 Accuracy"], ["15", "+200 Critical Hit"], ["20", "+20 % caster Attack, +10 % party Attack"]],
        "Focused Defense": [["base", "−0.1 s cooldown per Block (S2)"], ["5", "+1 consecutive use"], ["10", "Becomes a mobile skill"], ["15", "+20 % Move Speed for 3 s on Block"], ["20", "Restores 5 % HP once on Parry"]],
        "Barrier Spell": [["base", "HP cannot drop to 50 % or below while active (S2)"], ["5", "Restores 10 % HP when the effect expires"], ["10", "+10 % PvE / +5 % PvP tolerance for 10 s on expiry"], ["15", "+10 % HP limit"], ["20", "+1 s duration"]]
      },
      loadoutWhy: {
        dps: "Season 2: Tempest’s Call replaces Sprint Mantra (+10 % Attack in the burst). Undefeated Mantra is still first but gives half as much, so Power of the Storm and Marchutan’s Wrath come up earlier.",
        cleric: "Season 2: Tempest’s Call replaces Sprint Mantra in the fifth slot; with a Cleric healing you can afford its 0 % Heal Boost window.",
        group: "Season 2: Tempest’s Call replaces Sprint Mantra; Barrier Spell now keeps you above 50 % HP.",
        bf: "Season 2: Tempest’s Call replaces Sprint Mantra; Barrier Spell holds the flag point (HP floor 50 %)."
      }
    },
    unconfirmed: ["Specialty numbering of Undefeated Mantra and Tempest’s Call is read as Lv 5 / 10 / 15 / 20. Check in game.", "No Global Season 2 Chanter guide yet: bar, macros and Arcana picks are derived."],
    sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global)", NOTES]]
  };
})();
