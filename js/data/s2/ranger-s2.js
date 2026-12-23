/* Ranger · Season 2 (Global patch 16 Dec 2026). Official changes from the NC notes; bar, macros and routes derived. */
(function () {
  var c = window.AION_CLASSES.ranger; if (!c) return;
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";
  c.season2 = {
    barSource: "derived from the Season 2 notes and Season 1 macro setups (mobalytics, aion2-guides)",
    changes: [
      ["Marking Shot", "Precision now on use (not on hit) and fires Burst Arrow at once. Precision: +300 Critical Hit and +5 % All Element Damage Boost.", "The burst button: Marking Shot opens every damage window."],
      ["Burst Arrow", "PvE +100 %, PvP +30 %, cooldown 20 → 15 s. Activates with Precision (was: Root or Slow on the target). Grants Resonance: +20 % All Element Damage Boost for 5 s. Specialty 4: +20 % vs few targets → extra damage on hit. Specialty 5: 25 % reset → Resonance +2 s.", "No more Snare Shot setup. Burst Arrow + Resonance is the core."],
      ["Explosive Arrow", "PvE +80 %. During Resonance: +50 % damage and fires Arrow Scattershot for 3 s. Specialty 1: −15 → −20 s. Specialty 2: +10 % vs Slow/Root → +50 % during Resonance. Specialty 4: +20 % vs Slow/Root → −50 % cooldown on hit during Resonance.", "Only cast it inside Resonance."],
      ["Deadshot", "PvE +30 %.", "Still the biggest hit: charge it inside Resonance."],
      ["Drill Dart", "PvE +30 %, cooldown 5 → 4 s, heal cut 60 → 75 % plus 37.5 % absorb cut.", "Top of the filler priority."],
      ["Tempest Shot", "PvE −25 %, MP 120 → 70.", "Last in the filler column."],
      ["Arrow Scattershot", "PvP −30 %. New Barrage: +1 % All Element Damage Boost for 5 s per hit, 10 stacks. Specialty 1: absorb 5 → 1.5 %.", "Comes for free from Explosive Arrow in Resonance."],
      ["Vaizel’s Authority", "Specialty 3: Hunter’s Soul ×1.5 → Hunter’s Resolve ×1.5. Specialty 4: −1 s on all cooldowns → only on itself.", "Hunter’s Resolve moves up on the passive list."],
      ["Bow of Blessing", "Cooldown 2 min → 1 min.", "Twice the uptime."],
      ["Supporting Fire", "PvE +15 %, adds a 30 % HP shield for 30 s.", ""],
      ["Snare Shot", "Slow 5 → 3 s.", "No longer needed for Burst Arrow."],
      ["Explosion Trap", "Placed faster without moving. Specialty 3: extra damage after 3 s → removes Protective Shields.", "PvP pick."],
      ["Ambush Kick", "Specialty 2: 10 % HP shield → Stealth 1 s. Specialty 5: 20 % HP shield → Stealth 2 s.", "Escape tool in PvP."],
      ["Mother Nature’s Breath", "Duration 6 → 10 s, recovery 25 → 35 %.", ""],
      ["Griffon Arrow", "Specialty 2: DoT +5 s → +10 s.", ""],
      ["Assault Smite", "Up to +80 % Defense and All Element Tolerance, +50 % skill speed, cooldown reduction no longer applies.", ""]
    ],
    changelog: { skills: ["Burst Arrow no longer needs Snare Shot: Marking Shot gives Precision and fires it. Season 1 Snare-into-Burst setups are removed."], stigmas: ["Bow of Blessing 1 min, Explosive Arrow reworked around Resonance, Vaizel’s Authority 15 multiplies Hunter’s Resolve."], gear: ["All Element Damage Boost (Precision, Resonance, Barrage) is a real stat for Rangers now."] },
    levels: { pve: "Burst Arrow 20, Deadshot 20, Drill Dart 16–20, Gale Arrow 16, Marking Shot 16, Snipe 16, Tempest Shot 12.", pvp: "Deadshot 20, Burst Arrow 20, Marking Shot 16, Drill Dart 16, Snare Shot 12, Defiance 20." },
    bar: {
      pve: [
        ["1", ["Burst Arrow", "Drill Dart", "Gale Arrow", "Tempest Shot"], "line", "Damage line: Burst Arrow whenever Precision is up, then Drill Dart (4 s), Gale Arrow, Tempest Shot."],
        ["2", ["Griffon Arrow"], "line", "DoT refresh."],
        ["3", ["Marking Shot"], "manual", "Precision + instant Burst Arrow. Recast about 1 s before Precision ends."],
        ["4", ["Deadshot"], "manual", "Charge fully, inside Resonance."],
        ["Q", ["Explosive Arrow"], "manual", "Only inside Resonance (+50 %, Arrow Scattershot for 3 s)."],
        ["E", ["Snare Shot"], "manual", "Utility only now."],
        ["R", ["Explosion Trap"], "manual", "Packs."],
        ["C", ["Suppressing Arrow"], "manual", "Stagger."],
        ["5", ["Vaizel’s Authority", "Bow of Blessing", "Supporting Fire"], "manual", "Buff column: tap three times (Bow of Blessing is 1 min now)."],
        ["6", ["Mother Nature’s Breath"], "manual", "Heal / DoT cleanse."],
        ["RMB", ["Snipe"], "hold", "Basic attack and MP."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      pvp: [
        ["1", ["Burst Arrow", "Drill Dart", "Gale Arrow"], "line", "Burst Arrow (with Precision), Drill Dart (heal cut 75 %), Gale Arrow."],
        ["2", ["Snare Shot"], "manual", "Slow 3 s, root chain."],
        ["3", ["Marking Shot"], "manual", "Precision + Burst Arrow."],
        ["4", ["Deadshot"], "manual", "Finisher inside Resonance."],
        ["Q", ["Ambush Kick"], "manual", "Stealth 1–2 s escape (specialty 2 / 5)."],
        ["E", ["Stealth"], "manual", "Reset the fight."],
        ["R", ["Explosion Trap"], "manual", "Removes shields (specialty 3)."],
        ["C", ["Arrow Scattershot"], "manual", "Barrage stacks."],
        ["5", ["Vaizel’s Authority", "Bow of Blessing"], "manual", "Before the burst."],
        ["6", ["Mother Nature’s Breath"], "manual", "10 s, 35 %."],
        ["RMB", ["Snipe"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      bf: [
        ["1", ["Burst Arrow", "Drill Dart", "Gale Arrow"], "line", "Same damage line as PvP."],
        ["2", ["Snare Shot"], "manual", "Slow / root the enemy carrier."],
        ["3", ["Marking Shot"], "manual", "Burst on the carrier."],
        ["4", ["Deadshot"], "manual", "Finisher."],
        ["Q", ["Ambush Kick"], "manual", "Knock back + Stealth."],
        ["E", ["Stealth"], "manual", "Sneak to the enemy flag."],
        ["R", ["Explosion Trap"], "manual", "On your own flag."],
        ["C", ["Arrow Scattershot"], "manual", "Area pressure."],
        ["5", ["Vaizel’s Authority", "Bow of Blessing"], "manual", "Before a fight."],
        ["6", ["Mother Nature’s Breath"], "manual", "Sustain."],
        ["RMB", ["Snipe"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ]
    },
    macros: {
      pve: [{ bind: "Mouse 4 (side button)", name: "Damage loop", entries: [["1", 10], ["2", 10]], note: "Column 1 does the priority; Griffon Arrow refreshes its DoT. Marking Shot, Deadshot and Explosive Arrow stay manual because they belong inside the Resonance window." }],
      pvp: [{ bind: "Mouse 4 (side button)", name: "Damage line", entries: [["1", 10]], note: "Burst Arrow only fires with Precision, so the line is safe to hold." }]
    },
    manual: {
      pve: [["Marking Shot", "Opens every window: Precision + Burst Arrow + Resonance."], ["Deadshot", "Full charge, inside Resonance."], ["Explosive Arrow", "Only inside Resonance (+50 % and the Scattershot proc)."], ["Buff column 5", "Three taps at the pull, then on cooldown."], ["Snare Shot, Explosion Trap", "Utility."]],
      pvp: [["Marking Shot", "Burst timing."], ["Snare Shot", "Kiting."], ["Ambush Kick, Stealth", "Escape."], ["Explosion Trap", "Shield removal."], ["Defiance", "Reactive."]]
    },
    rotation: {
      pve: ["Buff column 5 three times, then Marking Shot: Precision + Burst Arrow + Resonance (5–7 s)", "Inside Resonance: Explosive Arrow, then a fully charged Deadshot", "Hold the macro: Burst Arrow every 15 s while Precision lasts, Drill Dart every 4 s", "Recast Marking Shot about 1 s before Precision ends; line up Explosive Arrow and Deadshot with the next Resonance", "Snipe on hold refills MP"],
      pvp: ["Snare Shot to set the range", "Marking Shot → Burst Arrow → Deadshot inside Resonance", "Drill Dart on healers (75 % heal cut)", "Ambush Kick into Stealth when you get caught"],
      bf: ["Role: flag defender and carrier hunter", "Explosion Trap on your flag, Snare Shot on the enemy carrier", "Marking Shot burst on the carrier", "Stealth to reach the enemy flag when the lanes are open"]
    },
    razer: {
      intro: "The Ranger’s burst is a fixed order inside a 5–7 s window, which a mouse macro does well.",
      keys: { pve: [], pvp: [] },
      buttons: { pve: [["M4", "In-game macro · Damage loop", "Unchanged."], ["M5", "Mouse macro · Resonance burst", "When Marking Shot is ready."]], pvp: [["M4", "In-game macro · Damage line", "Unchanged."], ["M5", "Mouse macro · Burst", "On a rooted target."]] },
      macros: {
        pve: [{ btn: "M5", name: "Resonance burst", steps: [["3", "Marking Shot", 650], ["Q", "Explosive Arrow", 700], ["4", "Deadshot", 1600], ["1", "Drill Dart", 0]], note: "Deadshot needs a full charge: hold time depends on your Combat Speed, adjust the 1,600 ms on the dummy. A mouse macro cannot hold a key for a variable time." }],
        pvp: [{ btn: "M5", name: "Burst", steps: [["3", "Marking Shot", 650], ["1", "Drill Dart", 650], ["4", "Deadshot", 1600]], note: "Only on a rooted or slowed target." }]
      },
      gain: "About 1–3 % (estimate): no missed Explosive Arrow or Deadshot inside Resonance."
    },
    arcana: {
      pve: { title: "4× Punishing Overture + 2× Primal Vigor", cards: [["Compass", "Punishing Overture", "Deadshot, Burst Arrow, Gale Arrow"], ["Bell", "Punishing Overture", "Hunter’s Resolve, Focused Eye"], ["Mirror", "Punishing Overture", "Focused Eye, Hunter’s Soul"], ["Scales (new)", "Punishing Overture", "Burst Arrow, Drill Dart, Deadshot"], ["Chalice", "keep Primal Vigor", "Deadshot, Gale Arrow"], ["Parchment", "keep Primal Vigor", "Snipe, Drill Dart"]], why: "Burst Arrow is the new core line next to Deadshot. Tempest Shot lost 25 % and drops off the cards." },
      pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", cards: [["Chalice", "Protected Soul", "Deadshot, Burst Arrow"], ["Parchment", "Protected Soul", "Drill Dart, Snare Shot"], ["Compass", "Protected Soul", "Marking Shot, Gale Arrow"], ["Bell", "Protected Soul", "Unyielding Resolve, Revitalization Contract"], ["Mirror", "Indomitable Dedication", "Vigilant Eye, Revitalization Contract"], ["Scales (new)", "Indomitable Dedication", "Defiance, Deadshot"]], why: "Rangers die to CC: Status Effect Resist and the Indomitable proc on stun keep you kiting." },
      godStats: "God stats as before (Accuracy, Critical Hit, Combat Speed). The Global values per card are in the table at the bottom of this tab."
    },
    sixth: { pve: "All Element Damage Boost / Critical Hit", pvp: "Damage Tolerance" },
    gearStats: ["Critical Hit and Accuracy stay first", "All Element Damage Boost now stacks with Precision (+5 %), Resonance (+20 %) and Barrage (+10 %)", "Combat Speed for Deadshot charge time", "Weapon Damage Boost on weapon and guard"],
    patch: {
      tagline: "Bow damage dealer built around Resonance: Marking Shot gives Precision and fires Burst Arrow, Burst Arrow opens a 5–7 s window of +20 % All Element Damage for Explosive Arrow and Deadshot.",
      sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global): Ranger class changes", NOTES]],
      modes: {
        pve: { intro: "Season 2 turns the Ranger into a window class. Marking Shot gives Precision on use and fires Burst Arrow at once; Burst Arrow (15 s, PvE +100 %) now needs Precision instead of a rooted target and grants Resonance, +20 % All Element Damage Boost for 5 s (7 s with specialty 5). Put Explosive Arrow (+50 % in Resonance) and a fully charged Deadshot inside every window.",
          facts: [["+20 %", "All Element Damage Boost in Resonance"], ["15 s", "Burst Arrow cooldown (was 20 s)"], ["4 s", "Drill Dart cooldown (was 5 s)"], ["1 min", "Bow of Blessing cooldown (was 2 min)"]],
          loop: ["Buff column, then Marking Shot: Precision, Burst Arrow and Resonance in one press", "Explosive Arrow and a full Deadshot inside Resonance", "Hold the macro between windows: Burst Arrow, Drill Dart, Gale Arrow, Tempest Shot", "Recast Marking Shot about 1 s before Precision ends"] },
        pvp: { intro: "Kiting stays the core, but the burst is simpler: Marking Shot → Burst Arrow → Deadshot without needing a root. Drill Dart cuts healing by 75 %, Explosion Trap can strip shields, and Ambush Kick now ends in Stealth.",
          facts: [["+30 %", "Burst Arrow PvP damage"], ["75 %", "Drill Dart heal cut"], ["1–2 s", "Stealth from Ambush Kick"], ["3 s", "Snare Shot slow (was 5 s)"]],
          loop: ["Snare Shot and range", "Marking Shot → Burst Arrow → Deadshot", "Drill Dart on healers", "Ambush Kick → Stealth when caught"] },
        bf: { intro: "Season 2 Battlefield is capture the flag (Stormslumber Snowfield), gear equalized. The Ranger defends the flag with traps and stops the enemy carrier with Snare Shot. Derived from the PvP build.",
          facts: [["Flags", "Capture and defend"], ["Defender", "Traps on your flag"], ["3 s", "Snare Shot slow"], ["Equal", "Gear equalized"]],
          loop: ["Explosion Trap on your flag", "Snare Shot the carrier, Marking Shot burst", "Stealth to reach the enemy flag", "Defiance and Mother Nature’s Breath to survive"] }
      },
      active: {
        "Burst Arrow": { lv: ["20", "20"], pve: ["Lv 8: mobile skill", "Lv 12: extra damage on hit (S2)", "Lv 16: Resonance +2 s (S2, was 25 % reset)"], pvp: ["Lv 8: mobile skill", "Lv 12: extra damage on hit (S2)", "Lv 16: Resonance +2 s (S2)"], note: "S2 core: needs Precision (Marking Shot fires it), 15 s cooldown, PvE +100 %, PvP +30 %, grants Resonance (+20 % All Element Damage Boost, 5 s)." },
        "Marking Shot": { lv: ["16", "16"], note: "S2: Precision on use, fires Burst Arrow at once; Precision also gives +5 % All Element Damage Boost." },
        "Deadshot": { note: "Main hit, PvE +30 % in S2. Charge it fully inside Resonance." },
        "Drill Dart": { lv: ["20", "16–20"], note: "S2: PvE +30 %, cooldown 4 s, heal cut 75 % + 37.5 % absorb cut." },
        "Tempest Shot": { lv: ["12", "skip"], note: "S2: PvE −25 %, MP 70. Last in the filler column." },
        "Snare Shot": { note: "S2: slow 3 s; no longer needed for Burst Arrow." },
        "Explosion Trap": { lv: ["12", "12"], pvp: ["Lv 8: removes Protective Shields (S2)", "Lv 12: +20 % stun chance"], note: "S2: placed faster without moving. Specialty 3 removes shields." },
        "Arrow Scattershot": { note: "S2: fired for 3 s by Explosive Arrow in Resonance; Barrage +1 % All Element Damage per hit (10 stacks). PvP −30 %." }
      },
      passive: { "Hunter’s Resolve": ["1st", "2nd", "Vaizel’s Authority at 15 now multiplies it ×1.5 (S2)."] },
      levelOrder: "Skill points to 10, Daevanion to 14, rings and Arcana for the rest. Burst Arrow and Deadshot first, then Drill Dart and Marking Shot.",
      bfNotes: ["Battlefield is capture the flag now (Stormslumber Snowfield).", "Snare Shot and Explosion Trap are the flag tools; Stealth reaches the enemy flag."],
      effects: {
        "Vaizel’s Authority": [["5", "+10 % Perfect Chance"], ["10", "Focused Eye ×1.5"], ["15", "Hunter’s Resolve ×1.5 (S2, was Hunter’s Soul)"], ["20", "50 % chance of −1 s on its own cooldown on crit (S2, was all cooldowns)"]],
        "Bow of Blessing": [["base", "Cooldown 1 min (S2, was 2 min)"], ["5", "+50 % Multi-Hit (during the buff)"], ["10", "Attack scales with Crit"], ["15", "+20 % Crit Damage Boost"], ["20", "+7 % Double Chance"]],
        "Supporting Fire": [["base", "PvE +15 %, 30 % HP shield for 30 s (S2)"], ["5", "+25 % activation chance"], ["10", "+15 s duration"], ["15", "−30 s cooldown"], ["20", "Crit on hit"]],
        "Griffon Arrow": [["5", "Becomes a mobile skill"], ["10", "+10 s DoT duration (S2, was +5 s)"], ["15", "Extra damage vs Crimson Flames targets"], ["20", "−50 % DoT intervals"]],
        "Explosive Arrow": [["base", "PvE +80 %; in Resonance +50 % damage and Arrow Scattershot for 3 s (S2)"], ["5", "−20 s cooldown (S2, was −15 s)"], ["10", "+50 % damage during Resonance (S2)"], ["15", "Crit on hit"], ["20", "−50 % cooldown on hit during Resonance (S2)"]],
        "Mother Nature’s Breath": [["base", "10 s, 35 % recovery (S2, was 6 s / 25 %)"], ["5", "Removes DoTs and grants immunity to them"], ["10", "Vigilant Eye ×1.5"], ["15", "Unyielding Resolve ×1.5"], ["20", "+20 % PvE and +10 % PvP Damage Tolerance"]],
        "Ambush Kick": [["5", "+5 m range"], ["10", "Stealth for 1 s (S2, was 10 % HP shield)"], ["15", "50 % stun for 3 s"], ["20", "+50 % stun chance; specialty 5: Stealth 2 s (S2)"]]
      },
      loadoutWhy: {
        dps: "Season 2: Explosive Arrow gains +50 % in Resonance and halves its own cooldown on hit there (Lv 20), Bow of Blessing is on a 1 min cooldown. Vaizel’s Authority 15 now multiplies Hunter’s Resolve; its Lv 20 only shortens itself.",
        alt: "Mother Nature’s Breath lasts 10 s and heals 35 % now: the safe bar for progression."
      }
    },
    unconfirmed: ["Whether Resonance refreshes or stacks when Burst Arrow is cast again inside it.", "No Global Season 2 Ranger guide yet: bar, macros and Arcana picks are derived."],
    sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global)", NOTES]]
  };
})();
