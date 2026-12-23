/* Sorcerer · Season 2 (Global patch 16 Dec 2026). Official changes from the NC notes; bar, macros and routes derived. */
(function () {
  var c = window.AION_CLASSES.sorcerer; if (!c) return;
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";
  c.season2 = {
    barSource: "derived from the Season 2 notes and Season 1 macro setups (mobalytics, aion2-guides)",
    changes: [
      ["Winter’s Shackles · Winter’s Illusion", "PvE +250 %, PvP +5 %. Winter’s Illusion deals +150 % to targets affected by Frost. Specialty 3 becomes Winter’s Fragment: +7 % PvE / +3.5 % PvP Damage Boost and +7 % Water Element Boost. Cooldown 40 → 45 s.", "The biggest single change: Winter’s Shackles is a top damage skill now. Level 20."],
      ["Hellfire", "Grants Heat for 7 s on use; hits while Heat is active deal +150 %. Using Hellfire while Heat is active removes Heat.", "Do not recast Hellfire inside its own 7 s Heat window."],
      ["Bittercold Wind", "Summon hits no longer scale with Combat Speed or cooldown reduction: fixed 20 hits, half the duration, same damage. Specialty 1: −20 s Frost → up to +20 % vs few targets. Specialty 5: −20 s Winter’s Shackles → −20 s Frost.", "Same damage, delivered twice as fast. Specialty 1 for bosses."],
      ["Cold Snap", "Also triggers on Frostbite; applies Chill (−3 % Frost Resist, 5 stacks).", "Cold Storm (Frostbite) now feeds Water damage."],
      ["Glacial Smite", "+150 % damage to frozen targets.", "PvP finisher after Frost."],
      ["Firestorm", "PvE +20 %. Specialty 3 heal cut 60 → 75 %, plus 37.5 % absorb cut.", ""],
      ["Blaze", "PvE +20 %.", ""],
      ["Frost Burst", "PvP +15 %.", ""],
      ["Grace of Enhancement", "Additional damage +50 %.", "Element Enhancement 15 (×1.5) is worth more."],
      ["Arctic Armor", "Duration fixed at 6 s, cooldown −1 s per level. Magic Conversion HP/MP 40 % / 10 %.", ""],
      ["Cold Storm", "Usable while moving. Summon no longer scales with Combat Speed or cooldown reduction.", ""],
      ["Fire Wall", "Usable while moving. Embers deal Fire damage. +20 % PvE damage to targets with Embers. Summon no longer scales with Combat Speed or cooldown reduction.", ""],
      ["Elemental damage", "Fire: Lumiel’s Space, The Depths, Grace of Enhancement, Vitality Evaporation. Water: Soul Freeze, Cold Snap.", "Fire / Water Element Boost lines matter."],
      ["Assault Bombardment", "Up to +80 % Defense and All Element Tolerance, +50 % skill speed, cooldown reduction no longer applies.", ""]
    ],
    changelog: { skills: ["Winter’s Shackles moves from utility to main damage (PvE +250 %). The Season 1 Fire-only priority is replaced by a Fire + Water rotation."], stigmas: ["Cold Storm and Fire Wall are castable while moving and no longer scale with Combat Speed; Glacial Smite +150 % vs frozen targets."], gear: ["Combat Speed no longer speeds up Bittercold Wind, Cold Storm and Fire Wall: Cooldown Reduction and Damage Boost gain relative value."] },
    levels: { pve: "Winter’s Shackles 20, Hellfire 20, Firestorm 16–20, Blaze 16–20, Bittercold Wind 16, Flame Arrow 16, Wish of Concentration 16.", pvp: "Winter’s Shackles 16, Hellfire 16, Firestorm 16, Frost 12–16, Frost Burst 12–16, Ice Chain 12–16." },
    bar: {
      pve: [
        ["1", ["Winter’s Shackles", "Firestorm", "Blaze", "Bittercold Wind"], "line", "Damage line: Winter’s Shackles (and its Illusion chain) first, then Firestorm, Blaze, Bittercold Wind."],
        ["2", ["Fire Wall", "Cold Storm"], "line", "Summons, now castable while moving."],
        ["3", ["Hellfire"], "manual", "Full charge by hand; not again inside its own 7 s Heat window."],
        ["4", ["Ice Chain"], "manual", "−1 s Winter’s Shackles per hit (specialty)."],
        ["Q", ["Frost"], "manual", "Adds and PvE freeze checks."],
        ["E", ["Steel Barrier"], "manual", "Defensive."],
        ["R", ["Glacial Smite"], "manual", "On frozen targets (+150 %)."],
        ["C", ["Flame Scattershot"], "manual", "Stagger only."],
        ["5", ["Element Enhancement", "Delayed Explosion", "Wish of Concentration"], "manual", "Buff column: three taps at the pull; Wish of Concentration last once it is level 16."],
        ["6", [], "empty", "Free."],
        ["RMB", ["Flame Arrow"], "hold", "Basic attack and MP (lock the target)."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      pvp: [
        ["1", ["Winter’s Shackles", "Firestorm", "Blaze"], "line", "Damage line."],
        ["2", ["Frost"], "manual", "The freeze that sets up the burst."],
        ["3", ["Hellfire"], "manual", "Charged burst."],
        ["4", ["Glacial Smite", "Frost Burst"], "manual", "On a frozen target: Glacial Smite (+150 %), otherwise Frost Burst."],
        ["Q", ["Ice Chain"], "manual", "Slow and Shackles cooldown."],
        ["E", ["Bittercold Wind"], "manual", "Pull specialty in PvP."],
        ["R", ["Steel Barrier"], "manual", "Defensive."],
        ["C", ["Cold Storm"], "manual", "Root chance (Lv 10), cast while moving."],
        ["5", ["Element Enhancement", "Delayed Explosion"], "manual", "Before the burst."],
        ["6", ["Arctic Armor"], "manual", "6 s, HP/MP conversion."],
        ["RMB", ["Flame Arrow"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ]
    },
    macros: {
      pve: [{ bind: "Mouse 4 (side button)", name: "Damage loop", entries: [["2", 10], ["1", 10]], note: "Summons first (they no longer scale with Combat Speed, so cast them on cooldown), then the damage column. Hellfire stays manual." }],
      pvp: [{ bind: "Mouse 4 (side button)", name: "Damage line", entries: [["1", 10]], note: "Frost, Glacial Smite and Hellfire are timing decisions." }]
    },
    manual: {
      pve: [["Hellfire", "Charged; mind the 7 s Heat window."], ["Buff column 5", "Three taps at the pull."], ["Ice Chain", "Feeds Winter’s Shackles."], ["Glacial Smite, Frost", "Only when the target can freeze."], ["Steel Barrier, Defiance", "Reactive."]],
      pvp: [["Frost", "Sets up everything."], ["Glacial Smite / Frost Burst", "Only on a frozen target."], ["Hellfire", "Charged burst."], ["Arctic Armor, Steel Barrier", "Defensive."], ["Defiance", "Reactive."]]
    },
    rotation: {
      pve: ["Buff column 5: Element Enhancement → Delayed Explosion → (Wish of Concentration)", "Winter’s Shackles → Winter’s Illusion (PvE +250 %)", "Fully charged Hellfire (Heat +150 %)", "Hold the macro: Fire Wall and Cold Storm on cooldown, then Firestorm, Blaze, Bittercold Wind", "Ice Chain between Shackles casts; Flame Arrow when everything is on cooldown"],
      pvp: ["Frost → Glacial Smite (+150 % on frozen) or Frost Burst", "Winter’s Shackles → Illusion (+150 % vs Frost targets)", "Hellfire for the burst", "Arctic Armor and Steel Barrier when focused"],
      bf: ["Role: area control around the flag", "Cold Storm (cast while moving) and Fire Wall on the flag carrier’s path", "Frost the carrier, Glacial Smite", "Stay behind your melee; Arctic Armor when dived"]
    },
    razer: {
      intro: "Sorcerer bursts are fixed sequences, but Hellfire needs a full charge, which a fixed-delay mouse macro only gets right at one Combat Speed.",
      keys: { pve: [], pvp: [] },
      buttons: { pve: [["M4", "In-game macro · Damage loop", "Unchanged."], ["M5", "Mouse macro · Opener", "At the pull."]], pvp: [["M4", "In-game macro · Damage line", "Unchanged."], ["M5", "Mouse macro · Freeze burst", "When Frost will land."]] },
      macros: {
        pve: [{ btn: "M5", name: "Opener", steps: [["5", "Element Enhancement", 400], ["5", "Delayed Explosion", 700], ["1", "Winter’s Shackles", 800], ["1", "Winter’s Illusion", 800], ["3", "Hellfire", 2000]], note: "The 2,000 ms on Hellfire is a placeholder for the full charge: adjust it on the dummy." }],
        pvp: [{ btn: "M5", name: "Freeze burst", steps: [["2", "Frost", 650], ["4", "Glacial Smite", 700], ["1", "Winter’s Shackles", 0]], note: "If Frost misses, Glacial Smite has no bonus; only press it when Frost will land." }]
      },
      gain: "Small, about 1–2 % (estimate)."
    },
    arcana: {
      pve: { title: "4× Punishing Overture + 2× Primal Vigor", cards: [["Compass", "Punishing Overture", "Winter’s Shackles, Hellfire, Firestorm"], ["Bell", "Punishing Overture", "Robe of Flame, Fire Mark, Grace of Enhancement"], ["Mirror", "Punishing Overture", "Robe of Cold, Cold Snap"], ["Scales (new)", "Punishing Overture", "Winter’s Shackles, Blaze, Bittercold Wind"], ["Chalice", "keep Primal Vigor", "Hellfire, Firestorm"], ["Parchment", "keep Primal Vigor", "Blaze, Flame Arrow"]], why: "Winter’s Shackles is the new must-have line (PvE +250 %). Keep your Season 1 Vigor Chalice and Parchment as the 2-piece." },
      pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", cards: [["Chalice", "Protected Soul", "Frost, Hellfire"], ["Parchment", "Protected Soul", "Winter’s Shackles, Frost Burst"], ["Compass", "Protected Soul", "Ice Chain, Firestorm"], ["Bell", "Protected Soul", "Revitalization Contract, Absorb Essence"], ["Mirror", "Indomitable Dedication", "Robe of Earth, Revitalization Contract"], ["Scales (new)", "Indomitable Dedication", "Defiance, Glacial Smite"]], why: "Casters die to CC: Status Effect Resist and the Indomitable proc keep you casting." },
      godStats: "God stats as before (Accuracy, Critical Hit, Combat Speed, Cooldown Reduction). The Global values per card are in the table at the bottom of this tab."
    },
    sixth: { pve: "Fire / Water Element Boost or Critical Hit", pvp: "Damage Tolerance" },
    gearStats: ["Damage Boost and Critical Hit first", "Element Boost lines (Fire and Water) matter now that Sorcerer skills deal elemental damage", "Combat Speed lost value for the summons (fixed hits); keep it for casts", "Cooldown Reduction for Winter’s Shackles (45 s) and Hellfire"],
    patch: {
      tagline: "Elemental caster: Winter’s Shackles (PvE +250 %) and a Heat-boosted Hellfire carry the damage, Fire Wall and Cold Storm are cast on the move.",
      sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global): Sorcerer class changes", NOTES]],
      modes: {
        pve: { intro: "Season 2 makes the Sorcerer a Fire + Water caster. Winter’s Shackles gained +250 % PvE damage and its Winter’s Illusion chain hits Frost-affected targets for +150 %. Hellfire gives itself Heat (+150 %) on use. Summons (Bittercold Wind, Cold Storm, Fire Wall) no longer scale with Combat Speed or cooldown reduction but deliver the same damage in half the time, and the walls can be cast while moving.",
          facts: [["+250 %", "Winter’s Shackles PvE damage"], ["+150 %", "Hellfire during Heat (7 s)"], ["20", "Fixed Bittercold Wind hits"], ["45 s", "Winter’s Shackles cooldown (was 40 s)"]],
          loop: ["Buff column, then Winter’s Shackles → Winter’s Illusion", "Fully charged Hellfire (by hand)", "Hold the macro: Fire Wall, Cold Storm, then Firestorm, Blaze, Bittercold Wind", "Ice Chain to shorten Shackles; Flame Arrow as filler"] },
        pvp: { intro: "Freeze-and-burst got stronger: Glacial Smite deals +150 % to frozen targets, Frost Burst +15 % PvP, Winter’s Illusion +150 % vs Frost targets, and Firestorm cuts healing by 75 %. Cold Storm can be cast while kiting.",
          facts: [["+150 %", "Glacial Smite vs frozen"], ["+15 %", "Frost Burst PvP"], ["75 %", "Firestorm heal cut (specialty 3)"], ["6 s", "Arctic Armor (fixed)"]],
          loop: ["Frost → Glacial Smite or Frost Burst", "Winter’s Shackles → Illusion", "Hellfire burst", "Arctic Armor and Steel Barrier when focused"] },
        bf: { intro: "Season 2 Battlefield is capture the flag (Stormslumber Snowfield), gear equalized. The Sorcerer controls the carrier’s path with Cold Storm and Fire Wall (castable while moving) and freezes the carrier. Derived from the PvP build.",
          facts: [["Flags", "Capture and defend"], ["Control", "Walls on the carrier’s path"], ["Mobile", "Walls cast while moving"], ["Equal", "Gear equalized"]],
          loop: ["Cold Storm and Fire Wall across the route", "Frost the carrier → Glacial Smite", "Stay behind your melee", "Arctic Armor when dived"] }
      },
      active: {
        "Winter’s Shackles": { lv: ["20", "16"], pve: ["Lv 8: Winter’s Fragment: +7 % PvE Damage Boost, +7 % Water Element Boost (S2)", "Lv 12: Winter’s Illusion chain (+150 % vs Frost targets)", "Lv 16: −15 s cooldown"], pvp: ["Lv 8: Winter’s Fragment: +3.5 % PvP Damage Boost (S2)", "Lv 12: Winter’s Illusion chain", "Alternative: 30 % Frost for 3 s"], note: "S2: PvE +250 %, PvP +5 %, cooldown 45 s. Now a main damage skill." },
        "Hellfire": { lv: ["20", "16"], note: "S2: grants Heat 7 s on use, +150 % damage while Heat is active; recasting inside Heat removes it. Charge fully, by hand." },
        "Bittercold Wind": { pve: ["Lv 8: up to +20 % damage vs few targets (S2 specialty 1)", "Lv 12: ignores Block and Evasion, Critical Hit", "Lv 16: −20 s Frost cooldown on cast (S2 specialty 5)"], note: "S2: fixed 20 hits, half the duration, no longer affected by Combat Speed or cooldown reduction." },
        "Firestorm": { pvp: ["Lv 8: +20 % skill speed", "Heal cut −75 % + 37.5 % absorb cut (S2)", "Lv 16: +15 % damage per fireball"], note: "S2: PvE +20 %." },
        "Blaze": { note: "S2: PvE +20 %. Needs Fire Mark." },
        "Frost Burst": { note: "Only on frozen targets. S2: PvP +15 %." }
      },
      passive: { "Cold Snap": ["4th", "3rd", "S2: also triggers on Frostbite and applies Chill (−3 % Frost Resist, 5 stacks)."], "Grace of Enhancement": ["2nd", "–", "S2: additional damage +50 %; Element Enhancement 15 multiplies it."] },
      levelOrder: "Skill points to 10, Daevanion to 14, rings and Arcana for the rest. Winter’s Shackles and Hellfire first, then Firestorm and Blaze.",
      bfNotes: ["Battlefield is capture the flag now (Stormslumber Snowfield).", "Cold Storm and Fire Wall can be cast while moving: lay them on the carrier’s route."],
      effects: {
        "Cold Storm": [["base", "Castable while moving; not affected by Combat Speed or cooldown reduction (S2)"], ["5", "Enhanced Frostbite"], ["10", "30 % Root for 2 s"], ["15", "+3 s summon duration"], ["20", "+10 s Frostbite duration"]],
        "Fire Wall": [["base", "Castable while moving; Embers deal Fire damage; +20 % PvE vs Embers targets (S2)"], ["5", "Enhanced Embers"], ["10", "+2 m width"], ["15", "+2 s summon duration"], ["20", "+10 s Embers duration"]],
        "Glacial Smite": [["base", "+150 % damage to frozen targets (S2)"], ["5", "Up to +20 % damage on multiple targets"], ["10", "−30 s cooldown"], ["15", "50 % Frost for 3 s"], ["20", "Multi-Hit, ignores Block and Evasion"]],
        "Arctic Armor": [["base", "Duration fixed at 6 s, −1 s cooldown per level; Magic Conversion HP/MP 40 % / 10 % (S2)"]]
      },
      loadoutWhy: {
        dps: "Season 2: Fire Wall (+20 % vs Embers) and Cold Storm (Frostbite → Cold Snap → Chill) are cast on the move now, and Element Enhancement 15 multiplies a Grace of Enhancement that gained +50 %."
      }
    },
    unconfirmed: ["Hellfire Heat: the notes do not say whether the +150 % applies to the cast that grants Heat. We read it as yes and recommend no recast inside 7 s.", "“Targets affected by Frost” for Winter’s Illusion: unclear whether Frostbite counts. Check the damage on the dummy.", "No Global Season 2 Sorcerer guide yet: bar, macros and Arcana picks are derived."],
    sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global)", NOTES]]
  };
})();
