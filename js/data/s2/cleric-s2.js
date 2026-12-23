/* Cleric · Season 2 (Global patch 16 Dec 2026). Official changes from the NC notes; bar, macros and routes derived. */
(function () {
  var c = window.AION_CLASSES.cleric; if (!c) return;
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";
  c.season2 = {
    barSource: "derived from the Season 2 notes and the Season 1 Condemnation macro (thegameswiki, gamerblurb)",
    changes: [
      ["Condemnation", "Damage +50 %. Now becomes usable for 2 s after Debilitating Mark or 3 s after Chain of Torment. Specialty 4: +300 Skill Critical Hit; specialty 5: removes the cooldown.", "Two triggers instead of one: put Debilitating Mark and Chain of Torment in the same column as Condemnation."],
      ["Earth’s Retribution · Thunder and Lightning · Discharge", "PvE +50 %.", ""],
      ["Judgment Thunder · Divine Punishment", "+20 %.", ""],
      ["Divine Aura", "+60 %.", ""],
      ["Bolt", "+30 %.", ""],
      ["Debilitating Mark", "Animation 30 % faster.", "Now also a Condemnation trigger."],
      ["Empyrean Lords’ Grace", "+50 %.", ""],
      ["Healing Light · Radiant Recovery", "Can be cancelled instantly. Radiant Recovery specialty 3 cooldown reduction 3 → 4 s.", ""],
      ["Healing Enhancement", "22.4 → 15.4 %.", ""],
      ["Heal Block", "Heal cut 32 → 52 % plus 26 % absorb cut.", ""],
      ["Radiant Benediction", "All Element Damage Boost 0.3 % per level for 10 s.", ""],
      ["Earth Punishment (stigma)", "Specialty 1: a Condemnation Critical Hit halves the DoT interval.", ""],
      ["Salvation (stigma)", "Specialty 1 incoming heal 100 → 20 %.", ""],
      ["Light of Protection (stigma)", "10.5 → 5.5 % (PvP 2.75 %).", ""],
      ["Voice of Doom (stigma)", "Heal cut 100 % plus 50 % absorb cut.", ""],
      ["Noble Aura (stigma)", "+10 %.", ""],
      ["Elemental damage", "Wind: Lightning Strike Scattershot. Earth: Noble Aura, Empyrean Lords’ Grace.", ""],
      ["Nightmare (solo)", "Cleric gets +15 % PvE Damage Boost in solo Nightmare.", ""],
      ["Assault Mark", "Up to +80 % Defense and All Element Tolerance, +50 % skill speed, cooldown reduction no longer applies.", ""]
    ],
    changelog: { skills: ["Most Cleric damage skills gained 20–60 % in PvE, and Condemnation can now be triggered by Debilitating Mark as well as Chain of Torment. The Season 1 3 : 1 two-line macro is replaced by one trigger column."], stigmas: ["Light of Protection halved, Salvation specialty 1 heal 100 → 20 %, Voice of Doom heal cut 100 %, Noble Aura +10 %."], gear: ["Healing Enhancement dropped to 15.4 %: damage lines beat Heal Boost unless you are the only healer."] },
    levels: { pve: "Condemnation 20, Chain of Torment 16–20, Debilitating Mark 12–16, Earth’s Retribution 14–16, Divine Aura 12–16, Judgment Thunder 14.", pvp: "Radiant Recovery 16–20, Healing Light 16–20, Defiance 16–20, Debilitating Mark 16–20, Chain of Torment 16." },
    bar: {
      pve: [
        ["1", ["Condemnation", "Debilitating Mark", "Chain of Torment", "Earth’s Retribution"], "line", "Trigger column: Condemnation whenever it is active, otherwise one of its two triggers, Earth’s Retribution for MP."],
        ["2", ["Divine Aura", "Judgment Thunder"], "line", "Between Condemnation casts."],
        ["3", ["Bolt"], "manual", "Charged; +30 %."],
        ["4", ["Prayer of Amplification", "Earth Punishment"], "manual", "Buff column at the pull."],
        ["Q", ["Healing Light"], "manual", "Small heal; cancel instantly if not needed."],
        ["E", ["Radiant Recovery"], "manual", "Big party heal and cleanse."],
        ["R", ["Light of Regeneration"], "manual", "Party HoT."],
        ["C", ["Noble Aura"], "manual", "Summon at the pull."],
        ["5", ["Light of Protection"], "manual", "Keep up."],
        ["6", ["Lightning Strike Scattershot"], "manual", "Stagger only."],
        ["RMB", ["Earth’s Retribution"], "hold", "Basic filler and MP."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      pvp: [
        ["1", ["Debilitating Mark", "Condemnation", "Chain of Torment"], "line", "Mark first (faster animation), Condemnation in its 2 s window."],
        ["2", ["Judgment Thunder"], "manual", "Damage."],
        ["3", ["Healing Light"], "manual", "Self and lowest ally."],
        ["4", ["Radiant Recovery"], "manual", "Heal and cleanse."],
        ["Q", ["Voice of Doom"], "manual", "100 % heal cut."],
        ["E", ["Salvation"], "manual", "3 s immunity."],
        ["R", ["Absolution"], "manual", "Cleanse."],
        ["C", ["Yustiel’s Power"], "manual", "Shield."],
        ["5", ["Summon Resurrection"], "manual", "Group fights."],
        ["6", [], "empty", "Free."],
        ["RMB", ["Earth’s Retribution"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ]
    },
    macros: {
      pve: [{ bind: "Mouse 4 (side button)", name: "Condemnation loop", entries: [["1", 10], ["1", 10], ["2", 10]], note: "Column 1 twice per pass: the first press lays a trigger, the second fires Condemnation inside its 2–3 s window." }],
      pvp: [{ bind: "Mouse 4 (side button)", name: "Mark and Condemn", entries: [["1", 10], ["1", 10]], note: "Heals and immunities stay manual." }]
    },
    manual: {
      pve: [["Buffs (4, C, 5)", "At the pull."], ["Bolt", "Charged."], ["Heals", "Healing Light / Radiant Recovery / Light of Regeneration when needed; cancel instantly if overhealing."], ["Defiance", "Reactive."]],
      pvp: [["Heals", "First priority."], ["Voice of Doom", "On the enemy healer’s target."], ["Salvation, Yustiel’s Power, Absolution", "Defensive."], ["Defiance", "Reactive."]]
    },
    rotation: {
      pve: ["Light of Protection, Noble Aura, Prayer of Amplification, Earth Punishment", "Debilitating Mark or Chain of Torment → Condemnation (+50 %) inside the window", "Divine Aura and Judgment Thunder between Condemnations; Bolt charged", "Heal when needed, cancel heals the moment the party is safe"],
      pvp: ["Debilitating Mark → Condemnation", "Voice of Doom on the target (100 % heal cut)", "Healing Light and Radiant Recovery to stay up", "Salvation for 3 s immunity; Defiance on the first hard CC"],
      bf: ["Role: healer at the flag", "Keep the carrier alive (Radiant Recovery, Healing Light)", "Voice of Doom on the enemy carrier", "Summon Resurrection in long fights"]
    },
    razer: {
      intro: "The trigger → Condemnation window is fixed (2 s after Mark), so a mouse macro times it exactly.",
      keys: { pve: [], pvp: [] },
      buttons: { pve: [["M4", "In-game macro · Condemnation loop", "Unchanged."], ["M5", "Mouse macro · Mark burst", "On cooldown."]], pvp: [["M4", "In-game macro · Mark and Condemn", "Unchanged."], ["M5", "Mouse macro · Heal cut burst", "When in range."]] },
      macros: {
        pve: [{ btn: "M5", name: "Mark burst", steps: [["1", "Debilitating Mark", 500], ["1", "Condemnation", 600], ["2", "Divine Aura", 0]], note: "" }],
        pvp: [{ btn: "M5", name: "Heal cut burst", steps: [["Q", "Voice of Doom", 600], ["1", "Debilitating Mark", 500], ["1", "Condemnation", 0]], note: "" }]
      },
      gain: "Small, about 1–2 % (estimate)."
    },
    arcana: {
      pve: { title: "4× Punishing Overture + 2× Primal Vigor", cards: [["Compass", "Punishing Overture", "Condemnation, Chain of Torment"], ["Bell", "Punishing Overture", "Empyrean Lords’ Grace, Earth’s Grace"], ["Mirror", "Punishing Overture", "Radiant Benediction, Prayer of Concentration"], ["Scales (new)", "Punishing Overture", "Divine Aura, Judgment Thunder"], ["Chalice", "keep Primal Vigor", "Condemnation"], ["Parchment", "keep Primal Vigor", "Earth’s Retribution, Debilitating Mark"]], why: "Condemnation +50 % and Empyrean Lords’ Grace +50 % are the biggest gains." },
      pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", cards: [["Chalice", "Protected Soul", "Radiant Recovery, Healing Light"], ["Parchment", "Protected Soul", "Debilitating Mark, Chain of Torment"], ["Compass", "Protected Soul", "Defiance, Condemnation"], ["Bell", "Protected Soul", "Immortal Veil, Survival Willpower"], ["Mirror", "Indomitable Dedication", "Heal Block, Warm Benediction"], ["Scales (new)", "Indomitable Dedication", "Defiance, Radiant Recovery"]], why: "Heal Block got stronger (52 % + 26 % absorb)." },
      godStats: "God stats as before. The Global values per card are in the table at the bottom of this tab."
    },
    sixth: { pve: "Critical Hit or Earth / Wind Element Boost", pvp: "Damage Tolerance" },
    gearStats: ["Damage Boost and Critical Hit first", "Accuracy to the cap", "Heal Boost only as the only healer (Healing Enhancement dropped to 15.4 %)", "Earth and Wind Element Boost lines for Noble Aura and Empyrean Lords’ Grace"],
    patch: {
      tagline: "Battle healer with real damage: Condemnation +50 % and triggered by Debilitating Mark or Chain of Torment, most damage skills +20–60 % in PvE.",
      sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global): Cleric class changes", NOTES]],
      modes: {
        pve: { intro: "Season 2 is a big damage buff for the Cleric: Condemnation +50 % and usable 2 s after Debilitating Mark or 3 s after Chain of Torment, Earth’s Retribution +50 %, Divine Aura +60 %, Empyrean Lords’ Grace +50 %, Bolt +30 %. Healing Enhancement and Light of Protection were cut. In solo Nightmare the Cleric gets +15 % PvE Damage Boost.",
          facts: [["+50 %", "Condemnation"], ["2 triggers", "Debilitating Mark (2 s) or Chain of Torment (3 s)"], ["+60 %", "Divine Aura"], ["+15 %", "Solo Nightmare PvE Damage Boost"]],
          loop: ["Buffs and Noble Aura at the pull", "Debilitating Mark or Chain of Torment → Condemnation", "Divine Aura and Judgment Thunder between; Bolt charged", "Heals when needed, cancel instantly when safe"] },
        pvp: { intro: "Voice of Doom cuts heals by 100 % and absorbs by 50 %, Heal Block by 52 % (+26 % absorb). Healing Light and Radiant Recovery can be cancelled instantly. Light of Protection was halved to 2.75 % in PvP and Salvation specialty 1 heals far less (20 %).",
          facts: [["100 %", "Voice of Doom heal cut"], ["52 %", "Heal Block (was 32 %)"], ["30 %", "Faster Debilitating Mark"], ["2.75 %", "Light of Protection PvP"]],
          loop: ["Heal first", "Debilitating Mark → Condemnation", "Voice of Doom on the target", "Salvation and Defiance reactive"] },
        bf: { intro: "Season 2 Battlefield is capture the flag (Stormslumber Snowfield), gear equalized. The Cleric keeps the carrier alive and cuts the enemy carrier’s heals. Derived from the PvP build.",
          facts: [["Flags", "Capture and defend"], ["Heal", "Keep the carrier up"], ["100 %", "Voice of Doom heal cut"], ["Equal", "Gear equalized"]],
          loop: ["Radiant Recovery and Healing Light on the carrier", "Voice of Doom on the enemy carrier", "Summon Resurrection in long fights", "Defiance on the first hard CC"] }
      },
      active: {
        "Condemnation": { lv: ["20", "16"], note: "S2: +50 %; usable 2 s after Debilitating Mark or 3 s after Chain of Torment. Specialty 4: +300 Skill Critical Hit; specialty 5: no cooldown." },
        "Chain of Torment": { note: "One of two Condemnation triggers (3 s window)." },
        "Debilitating Mark": { lv: ["12–16", "16–20"], note: "S2: animation 30 % faster; now a Condemnation trigger (2 s window)." },
        "Earth’s Retribution": { note: "S2: PvE +50 % (with Thunder and Lightning and Discharge). Restores MP." },
        "Judgment Thunder": { note: "S2: +20 % (with Divine Punishment)." },
        "Divine Aura": { note: "S2: +60 %. Stationary aura." },
        "Bolt": { note: "S2: +30 %. Charged, manual." },
        "Radiant Recovery": { note: "S2: can be cancelled instantly; specialty 3 cooldown reduction 4 s." },
        "Healing Light": { note: "S2: can be cancelled instantly." }
      },
      passive: { "Empyrean Lords’ Grace": ["1st", "–", "S2: +50 %, Earth damage."], "Healing Enhancement": ["points", "high", "S2: 22.4 → 15.4 %."], "Heal Block": ["points", "high", "S2: heal cut 52 % + 26 % absorb cut (was 32 %)."], "Radiant Benediction": ["next", "–", "S2: All Element Damage Boost 0.3 % per level for 10 s."] },
      levelOrder: "Skill points to 10, Daevanion to 14, rings and Arcana for the rest. Condemnation and Chain of Torment first, then Debilitating Mark.",
      bfNotes: ["Battlefield is capture the flag now (Stormslumber Snowfield).", "Voice of Doom cuts the enemy carrier’s heals by 100 %."],
      effects: {
        "Earth Punishment": [["5", "Condemnation Critical Hit halves the DoT interval (S2)"], ["10", "+10 % Double Chance (you), +5 % (party)"], ["15", "+10 % Attack and Defense (you), +5 % (party)"], ["20", "+10 s durations"]],
        "Light of Protection": [["base", "10.5 → 5.5 % (PvP 2.75 %) (S2)"], ["5", "+10 % incoming heal"], ["10", "+100 Accuracy"], ["15", "+10 % Max HP"], ["20", "+10 % Perfect Chance"]],
        "Salvation": [["5", "+20 % incoming heal (S2, was 100 %)"], ["10", "Restores 20 % Max HP at the end"], ["15", "Base effect also on the lowest-HP ally"], ["20", "Triggers on Impact-type status"]],
        "Voice of Doom": [["base", "Heal cut 100 % + 50 % absorb cut (S2)"], ["5", "Up to +20 % damage with more targets"], ["10", "Removes Protective Shields on hit"], ["15", "−200 Critical Hit Resist"], ["20", "−50 % DoT intervals"]],
        "Noble Aura": [["base", "+10 % damage, Earth element (S2)"], ["5", "+200 Aura Critical Hit"], ["10", "+20 damage vs Debilitating Mark targets"], ["15", "+30 % damage vs incapacitation-immune targets"], ["20", "−1 s Aura attack cooldown"]]
      },
      loadoutWhy: {
        dps: "Season 2: Earth Punishment 5 now halves the DoT interval on a Condemnation crit, Noble Aura +10 %. Light of Protection gives half as much, but stays for the party buff.",
        duel: "Season 2: Voice of Doom cuts heals by 100 % now; Salvation 5 only adds 20 % incoming heal."
      }
    },
    unconfirmed: ["Whether the Condemnation specialty 5 (no cooldown) still needs a trigger each cast: we read it as yes.", "No Global Season 2 Cleric guide yet: bar, macros and Arcana picks are derived."],
    sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global)", NOTES]]
  };
})();
