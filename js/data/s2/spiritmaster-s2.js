/* Spiritmaster · Season 2 (Global patch 16 Dec 2026). Official changes from the NC notes; bar, macros and routes derived. */
(function () {
  var c = window.AION_CLASSES.spiritmaster; if (!c) return;
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";
  c.season2 = {
    barSource: "derived from the Season 2 notes and the Season 1 one-press macro (allthings, gamerblurb)",
    changes: [
      ["Summon: Fire / Water / Earth / Wind Spirit", "Cooldown 15 → 10 s. Water Spirit MP restored 20 → 40.", "Spirit swaps (for Spirit’s Descent) are cheap now."],
      ["Dimensional Control", "No longer needs a summoned spirit. Cooldown 30 s, Slow 10 s. Your spirits gain +100 % Combat Speed for 7 s. Specialty 2: +2 s of that buff; specialty 3: +300 Accuracy; specialty 5: 30 % Seal.", "New PvE burst button: press it before Elemental Fusion."],
      ["Elemental Fusion", "PvE damage −35 % (specialty 2 delayed damage another −10 %), but +100 % during Spirit’s Descent (delayed damage included).", "Only cast Fusion inside Descent."],
      ["Spirit’s Descent", "Now All Element Damage Boost 5.3 % (+0.3 % per level). Triggers for 10 s on any spirit summon.", "Summon a spirit right before the Fusion window."],
      ["Spirit Revitalization", "Now only resets Summon: Ancient Spirit, 21 % chance.", ""],
      ["Element Unification", "Critical Damage ×1.5 during Spirit’s Descent.", ""],
      ["Summon: Ancient Spirit (stigma)", "Specialty 2 (Lv 10) becomes −30 s cooldown. Its Spirit’s Descent is no longer overwritten by other spirits.", ""],
      ["Jointstrike: Curse", "Heal and potion cut 75 % plus 37.5 % absorb cut.", "PvP anti-heal."],
      ["Jointstrike: Corrode (stigma)", "Specialty 3 (Lv 15) heal cut becomes −20 % Status Effect Resist.", "Corrode 15 now sets up Seal / Fear / Root."],
      ["Elemental damage", "Fire, Water, Wind and Earth skills deal their element’s damage.", "All Element Damage Boost lines matter."],
      ["Assault Terror", "Up to +80 % Defense and All Element Tolerance, +50 % skill speed, cooldown reduction no longer applies.", ""]
    ],
    changelog: { skills: ["The Season 1 one-press loop (Benediction, Flame Blessing, Cold Shock, Earth ×2, Fusion) is replaced: Elemental Fusion lost 35 % outside Spirit’s Descent and gained 100 % inside it, so the macro now opens with a summon and Dimensional Control."], stigmas: ["Ancient Spirit Lv 10 changed from Descent ×1.5 to −30 s cooldown; Corrode Lv 15 changed from heal cut to −20 % Status Effect Resist."], gear: ["All Element Damage Boost is a real stat now (Spirit’s Descent and the elemental skill split)."] },
    levels: { pve: "Elemental Fusion 14–16, Dimensional Control 16, Fire Spirit 10–12, Cold Shock 16, Combustion 12, Spirit’s Descent passive high.", pvp: "Defiance 16–20, Cold Shock 16, Jointstrike: Curse 16, Combustion 16, Soul’s Cry 16, Dimensional Control 12 (Seal at 5)." },
    bar: {
      pve: [
        ["1", ["Summon: Water Spirit", "Dimensional Control", "Elemental Fusion", "Combustion"], "line", "Burst line: a summon opens Spirit’s Descent (10 s), Dimensional Control speeds up the spirits, Fusion hits for +100 %, Combustion fills."],
        ["2", ["Cold Shock", "Summon: Earth Spirit"], "line", "MP and Four Elements builders."],
        ["3", ["Enhance: Spirit’s Benediction", "Flame Blessing"], "manual", "Buffs at the pull."],
        ["4", ["Summon: Ancient Spirit"], "manual", "On cooldown; its Descent is not overwritten (S2)."],
        ["Q", ["Summon: Fire Spirit"], "manual", "Main spirit; resummon if it dies."],
        ["E", ["Jointstrike: Corrode"], "manual", "Debuff on bosses."],
        ["R", ["Jointstrike: Destructive Attack"], "manual", "Charge burst (alternative loadout)."],
        ["C", ["Summon: Wind Spirit"], "manual", "Extra Descent refresh while Ancient Spirit is below 15."],
        ["5", ["Rapid Scattershot"], "manual", "World boss only."],
        ["6", [], "empty", "Free."],
        ["RMB", ["Spirit Strike"], "hold", "Basic attack (keep spirits attacking)."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      pvp: [
        ["1", ["Cold Shock", "Jointstrike: Curse", "Combustion"], "line", "Damage line; Curse cuts heals by 75 %."],
        ["2", ["Dimensional Control"], "manual", "Slow, Seal (specialty 5), spirit speed."],
        ["3", ["Seize Magic"], "manual", "Strip buffs before the burst."],
        ["4", ["Soul’s Cry"], "manual", "Fear."],
        ["Q", ["Jointstrike: Corrode"], "manual", "−20 % Status Effect Resist at 15 (S2)."],
        ["E", ["Command: Proxy"], "manual", "Swap with the spirit."],
        ["R", ["Summon: Earth Spirit"], "manual", "Tank spirit."],
        ["C", ["Summon: Ancient Spirit"], "manual", "On cooldown."],
        ["5", ["Enhance: Spirit’s Benediction"], "manual", "Heal and boost."],
        ["6", [], "empty", "Free."],
        ["RMB", ["Spirit Strike"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ]
    },
    macros: {
      pve: [{ bind: "Mouse 4 (side button)", name: "Descent burst", entries: [["1", 10], ["2", 10]], note: "Column 1 fires the summon first (Spirit’s Descent 10 s), then Dimensional Control and Fusion while Descent runs. Column 2 refills MP and Four Elements in between." }],
      pvp: [{ bind: "Mouse 4 (side button)", name: "Damage line", entries: [["1", 10]], note: "Control skills stay manual." }]
    },
    manual: {
      pve: [["Buffs (3)", "At the pull."], ["Ancient Spirit", "On cooldown."], ["Fire Spirit", "Resummon when it dies."], ["Corrode", "At the start of the boss."], ["Defiance", "Reactive."]],
      pvp: [["Dimensional Control, Soul’s Cry", "CC timing."], ["Seize Magic", "Before your burst."], ["Corrode", "Before the CC chain."], ["Command: Proxy", "Escape."], ["Defiance", "Reactive."]]
    },
    rotation: {
      pve: ["Buffs: Spirit’s Benediction, Flame Blessing; Ancient Spirit on cooldown", "Summon a spirit (Spirit’s Descent 10 s, All Element Damage Boost)", "Dimensional Control (spirits +100 % Combat Speed for 7 s)", "Elemental Fusion inside Descent (+100 %)", "Cold Shock and Earth Spirit to rebuild Four Elements; Spirit Strike as filler"],
      pvp: ["Corrode (−20 % Status Effect Resist)", "Seize Magic, then Dimensional Control (Seal) or Soul’s Cry", "Cold Shock, Jointstrike: Curse (−75 % heals), Combustion", "Command: Proxy and Defiance to escape"],
      bf: ["Role: control and anti-heal around the flag", "Curse the carrier’s healer target, Soul’s Cry on the carrier", "Earth Spirit to body-block the route", "Stay at range; Proxy out when dived"]
    },
    razer: {
      intro: "The Descent window is fixed (10 s), so a mouse macro can time summon → Dimensional Control → Fusion exactly.",
      keys: { pve: [], pvp: [] },
      buttons: { pve: [["M4", "In-game macro · Descent burst", "Unchanged."], ["M5", "Mouse macro · Descent opener", "Every 10 s summon cycle."]], pvp: [["M4", "In-game macro · Damage line", "Unchanged."], ["M5", "Mouse macro · Strip and seal", "When the target is in range."]] },
      macros: {
        pve: [{ btn: "M5", name: "Descent opener", steps: [["1", "Summon: Water Spirit", 600], ["1", "Dimensional Control", 600], ["1", "Elemental Fusion", 0]], note: "Same column three times: each press fires the first ready skill." }],
        pvp: [{ btn: "M5", name: "Strip and seal", steps: [["Q", "Jointstrike: Corrode", 600], ["3", "Seize Magic", 600], ["2", "Dimensional Control", 0]], note: "Seal needs Dimensional Control specialty 5." }]
      },
      gain: "Small, about 1–3 % (estimate)."
    },
    arcana: {
      pve: { title: "4× Punishing Overture + 2× Primal Vigor", cards: [["Compass", "Punishing Overture", "Elemental Fusion, Dimensional Control"], ["Bell", "Punishing Overture", "Spirit’s Descent, Element Unification"], ["Mirror", "Punishing Overture", "Spirit Strike, Mental Focus"], ["Scales (new)", "Punishing Overture", "Combustion, Cold Shock"], ["Chalice", "keep Primal Vigor", "Elemental Fusion"], ["Parchment", "keep Primal Vigor", "Fire Spirit, Combustion"]], why: "Spirit’s Descent is the new core passive: it carries the All Element boost and doubles Fusion." },
      pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", cards: [["Chalice", "Protected Soul", "Cold Shock, Jointstrike: Curse"], ["Parchment", "Protected Soul", "Combustion, Soul’s Cry"], ["Compass", "Protected Soul", "Dimensional Control, Defiance"], ["Bell", "Protected Soul", "Spirit Protection, Revitalization Contract"], ["Mirror", "Indomitable Dedication", "Spirit Protection, Mental Focus"], ["Scales (new)", "Indomitable Dedication", "Defiance, Cold Shock"]], why: "Status Effect Resist keeps the caster alive; the spirits do the rest." },
      godStats: "God stats as before (Accuracy, Critical Hit, Combat Speed). The Global values per card are in the table at the bottom of this tab."
    },
    sixth: { pve: "All Element Damage Boost or Critical Hit", pvp: "Damage Tolerance" },
    gearStats: ["Damage Boost and Critical Hit first", "All Element Damage Boost (Spirit’s Descent and elemental skills)", "Accuracy to the cap (Dimensional Control specialty 3 gives +300)", "Cooldown Reduction for Ancient Spirit"],
    patch: {
      tagline: "Spirit caster: summon a spirit for Spirit’s Descent, speed the spirits up with Dimensional Control and fire Elemental Fusion inside the window (+100 %).",
      sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global): Spiritmaster class changes", NOTES]],
      modes: {
        pve: { intro: "Season 2 ties the Spiritmaster’s damage to Spirit’s Descent. Every spirit summon now opens a 10 s Descent window with an All Element Damage Boost, and Elemental Fusion deals +100 % inside it (but −35 % outside). Summons cost only 10 s cooldown, and Dimensional Control no longer needs a spirit: it gives your spirits +100 % Combat Speed for 7 s.",
          facts: [["+100 %", "Elemental Fusion in Spirit’s Descent"], ["−35 %", "Elemental Fusion outside Descent"], ["10 s", "Spirit summon cooldown (was 15 s)"], ["+100 %", "Spirit Combat Speed (Dimensional Control, 7 s)"]],
          loop: ["Buff, Ancient Spirit on cooldown", "Summon a spirit → Spirit’s Descent (10 s)", "Dimensional Control → Elemental Fusion inside the window", "Cold Shock and Earth Spirit to rebuild Four Elements; repeat each summon cycle"] },
        pvp: { intro: "Jointstrike: Curse now cuts heals by 75 % and absorbs by 37.5 %. Corrode 15 lowers Status Effect Resist by 20 % instead of cutting heals, and Dimensional Control (Seal at specialty 5) no longer needs a spirit.",
          facts: [["75 %", "Curse heal cut"], ["−20 %", "Status Effect Resist (Corrode 15)"], ["30 %", "Seal chance (Dimensional Control spec 5)"], ["30 s", "Dimensional Control cooldown"]],
          loop: ["Corrode → Seize Magic", "Dimensional Control (Seal) or Soul’s Cry", "Cold Shock, Curse, Combustion", "Proxy and Defiance to escape"] },
        bf: { intro: "Season 2 Battlefield is capture the flag (Stormslumber Snowfield), gear equalized. The Spiritmaster controls and cuts heals on the flag carrier. Derived from the PvP build.",
          facts: [["Flags", "Capture and defend"], ["75 %", "Curse heal cut on the carrier"], ["Fear", "Soul’s Cry on the carrier"], ["Equal", "Gear equalized"]],
          loop: ["Curse and Corrode on the carrier", "Soul’s Cry or Dimensional Control to stop the run", "Earth Spirit to body-block", "Proxy out when dived"] }
      },
      active: {
        "Elemental Fusion": { lv: ["14–16", "–"], note: "S2: PvE −35 % (specialty 2 delayed damage another −10 %), but +100 % during Spirit’s Descent. Only cast it inside Descent." },
        "Dimensional Control": { lv: ["16", "12"], pve: ["Lv 8: +2 s spirit Combat Speed buff (S2 specialty 2)", "Lv 12: +300 Accuracy (S2 specialty 3)", "Lv 16: 30 % Seal (S2 specialty 5)"], pvp: ["Lv 8: +300 Accuracy", "Lv 12: 30 % Seal (S2)"], note: "S2: no spirit needed, cooldown 30 s, Slow 10 s, spirits +100 % Combat Speed for 7 s." },
        "Summon: Fire Spirit": { note: "S2: cooldown 15 → 10 s; every summon starts Spirit’s Descent (10 s)." },
        "Summon: Water Spirit": { note: "S2: cooldown 10 s, MP restored 20 → 40. Good Descent opener." },
        "Summon: Earth Spirit": { note: "S2: cooldown 10 s. Durability and Four Elements." },
        "Summon: Wind Spirit": { note: "S2: cooldown 10 s. Extra Descent refresh until Ancient Spirit reaches 15." },
        "Jointstrike: Curse": { note: "S2: heal and potion cut 75 % plus 37.5 % absorb cut. Third on the PvP list." }
      },
      passive: { "Spirit’s Descent": ["1st", "–", "S2: All Element Damage Boost 5.3 % (+0.3 % per level) for 10 s on any summon; Elemental Fusion +100 % inside it. Now a top passive."], "Spirit Revitalization": ["points", "–", "S2: only resets Summon: Ancient Spirit (21 %)."], "Element Unification": ["next", "–", "S2: Critical Damage ×1.5 during Spirit’s Descent."] },
      levelOrder: "Skill points to 10, Daevanion to 14, rings and Arcana for the rest. Elemental Fusion and Dimensional Control first, Spirit’s Descent passive high.",
      bfNotes: ["Battlefield is capture the flag now (Stormslumber Snowfield).", "Curse cuts the carrier’s heals by 75 %."],
      effects: {
        "Summon: Ancient Spirit": [["5", "+10 % Attack"], ["10", "−30 s cooldown (S2, was Descent ×1.5)"], ["15", "Uses its skill after 5 basic attacks"], ["20", "+20 % stats"], ["base", "S2: its Spirit’s Descent is not overwritten by other spirits"]],
        "Jointstrike: Corrode": [["5", "+15 % spirit damage taken during Corrode"], ["10", "−20 % Combat Speed (10 s)"], ["15", "−20 % Status Effect Resist (S2, was heal cut)"], ["20", "+10 s Corrode duration"]]
      },
      loadoutWhy: {
        dps: "Season 2: Ancient Spirit 10 now gives −30 s cooldown (more Descent windows from a spirit that is never overwritten). Corrode 15 lost its heal cut; in PvE take it to 10 and spend the rest on Flame Blessing.",
        duel: "Season 2: Corrode 15 lowers Status Effect Resist by 20 %, which makes Seize Magic’s Seal and Soul’s Cry land more often. Curse covers the heal cut now."
      }
    },
    unconfirmed: ["Whether a summon that replaces a living spirit still triggers Spirit’s Descent: the notes say “any spirit summon”. We read it as yes.", "No Global Season 2 Spiritmaster guide yet: bar, macros and Arcana picks are derived."],
    sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global)", NOTES]]
  };
})();
