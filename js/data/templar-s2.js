/* Templar · Season 2 (Global patch 16 Dec 2026).
   Official changes: NC Global patch notes 16 Dec 2026. Play patterns: Korean client, where the same rework went live on 11–18 Nov 2026
   (Inven Templar board, aion2tool.com top-200 statistics). Status: ok = official / dataset, derived = our merge, unv = early or unconfirmed. */
window.AION_CLASSES = window.AION_CLASSES || {};
window.AION_CLASSES.templar = window.AION_CLASSES.templar || {};
window.AION_CLASSES.templar.season2 = {
  summary: "Judgment is no longer a “press after any shield skill, no cooldown” button. It now has 3 charges on a 7 s recharge and is only usable for 5 s after Shield Smite, Doom Shield or a Block with Shield of Protection (Lv 15). Chaining it inside 3 s adds +25–100 % damage, and three chained casts give Power of Judgment (+20 % Attack, +10 % Front Attack Damage Boost, 10 s). Shield Smite (7 s, resets Judgment) becomes the engine of the class; Warding Strike and Shield Rush no longer open Judgment; Punishment is instant.",
  facts: [["+30 %", "Judgment PvE damage (+10 % PvP)"], ["3 (+2)", "Judgment charges, +2 with specialty 5"], ["7 s", "Shield Smite cooldown, resets Judgment"], ["10 s", "Power of Judgment after 3 chained casts"]],

  // [skill, official change, what it means for you]
  changes: [
    ["Judgment", "PvE damage ~+30 %, PvP ~+10 %. Cooldown 5 → 7 s, up to 3 uses. Specialty 3: +25–100 % damage when cast consecutively (3 s window). Specialty 4: +30 % Skill Crit (was guaranteed crit). Specialty 5: +2 consecutive uses and Power of Judgment for 10 s after 3 consecutive casts (+20 % Attack, +10 % Front Attack Damage Boost).", "Keep all three specialties. Fire the charges back to back, never one at a time. Crit from stats matters again because the guaranteed crit is gone."],
    ["Shield Smite", "Cooldown 10 → 7 s. Now resets Judgment’s cooldown. Judgment window 2 → 5 s. Specialty 4: +20 % stun chance (was −2 s cooldown).", "Your main button. With enough cooldown reduction Shield Smite alone keeps the 5-cast Judgment chain going (KR test, Inven 1 Dec)."],
    ["Doom Shield (stigma)", "Now resets Judgment’s cooldown. Cooldown 30 → 45 s. Judgment window 3 → 5 s.", "Second reset for when Shield Smite is on cooldown, and the gap closer. Press it by hand."],
    ["Shield of Protection (stigma)", "−0.1 s cooldown per Block. Specialty 3 (Lv 15): resets Judgment and opens it for 5 s on a successful Block. Specialty 4 (Lv 20): +1 consecutive cast.", "Becomes a damage stigma, not just a defensive one. Get it to 15 early. Press it before a blockable boss hit."],
    ["Warding Strike", "Cooldown 30 → 45 s. No longer opens Judgment.", "Pure defensive/heal cooldown now. Lower priority for levels."],
    ["Shield Rush", "No longer opens Judgment.", "Gap closer only; keep at 12."],
    ["Punishment", "Charging skill → instant cast. Specialty 3: +50 % Multi-Hit on hit (was +30 % skill speed).", "Goes into a macro now. Whether the old full-charge Executor buff survives is not stated in the notes (unconfirmed)."],
    ["Vicious Strike line", "Specialty 4: −1 s Warding Strike cooldown (was −2 s on hit).", "Smaller value; still your left-click filler and MP source."],
    ["Punishing Strike", "PvE damage ~−10 %.", "Pummel’s follow-up hits less; Pummel stays a filler."],
    ["Debilitating Smash", "Specialty 3 heal reduction 60 → 75 %, plus −37.5 % HP absorb.", "Even more mandatory in PvP."],
    ["Fury (passive)", "Lv 1 PvE Damage Boost 5.5 % → 0.5 %, then +0.5 % per level (PvP 0.25 % per level).", "Fury now scales almost only with its level: every +1 from Arcana, gear and Daevanion counts. KR top players have Fury on 90–100 % of Chalice, Bell and Scales cards."],
    ["Assault Fury", "Up to +80 % Defense and All Element Tolerance for 5 s by targets hit, +50 % skill speed, no cooldown reduction.", "Good on big pulls; not part of the boss rotation."]
  ],

  levels: {
    pve: "Judgment 20 · Vicious Strike 20 · Punishment 20 · Shield Smite 16–20 (now a core skill) · Pummel 16–20 · Annihilate 16 · Warding Strike 12–16 · rest 12. Passives: Fury as high as possible, then Insulting Roar, Impact Hit, Punishing Benediction, Ironclad Defense.",
    pvp: "Judgment 20 · Shield Smite 16–20 (stun) · Debilitating Smash 16–20 · Punishment 16–20 · Vicious Strike 16 · Annihilate 16 · Shield Rush 12–16 · Defiance 12–16. Passives: Survival Willpower 20, Impact Hit, Ironclad Defense, Enhance Health, Block Pain."
  },

  /* ---------- Skill bar ---------- */
  // In-game quick bar: 12 hotkey columns, each holds up to 4 skills (row 0 = bottom = checked first; if it is on cooldown or
  // its condition is not met the key fires row 1, then row 2, then row 3). [key, [row 0, row 1, row 2, row 3], kind, note]
  // kind: line = column used by an in-game macro, manual = pressed by hand, hold = held, empty = free slot.
  bar: {
    pve: [
      ["1", ["Judgment", "Shield Smite", "Punishment", "Pummel"], "line", "Judgment line. Judgment fires whenever a charge and the 5 s window are there; if not, Shield Smite opens the next window; if that is on cooldown too, Punishment, then Pummel. Used by the Judgment macro."],
      ["2", ["Doom Shield"], "manual", "Bridge: when the charges are empty and Shield Smite is still 1 s+ away (45 s cooldown)."],
      ["3", ["Shield of Protection"], "manual", "Before a blockable hit; a Block reopens Judgment (Lv 15)."],
      ["4", ["Annihilate"], "manual", "Right after Shield Smite stuns."],
      ["Q", ["Poach"], "manual", "Pull."],
      ["E", ["Shield Rush"], "manual", "Gap closer only (no longer opens Judgment)."],
      ["R", ["Taunt"], "manual", "Threat / tank swap."],
      ["C", ["Warding Strike"], "manual", "Heal cooldown (45 s)."],
      ["5", ["Battlefield Banner", "Noble Armor", "Empyrean Lord’s Punishment"], "manual", "Buff column: every tap fires the next buff that is ready, one animation per tap. Tap it in the gap after the last Judgment, never inside a chain."],
      ["6", [], "empty", "Free."],
      ["RMB", ["Vicious Strike"], "hold", "Basic attack: MP and −1 s Warding Strike per hit."],
      ["T", ["Defiance"], "manual", "CC break."]
    ],
    pvp: [
      ["1", ["Judgment", "Punishment", "Pummel"], "line", "Judgment line without Shield Smite: in PvP you time the stun yourself. Used by the Judgment macro."],
      ["2", ["Shield Smite"], "manual", "The stun is the trade."],
      ["3", ["Debilitating Smash"], "manual", "−75 % heal, −37.5 % absorb."],
      ["4", ["Annihilate", "Executing Blade"], "manual", "Annihilate if the target is CC’d; if it is not, the same key fires Executing Blade."],
      ["Q", ["Doom Shield"], "manual", "Gap close + Judgment reset."],
      ["E", ["Shield Rush"], "manual", "Second gap closer."],
      ["R", ["Grapple"], "manual", "Pull the healer or clump a group."],
      ["C", ["Poach"], "manual", "Single pull."],
      ["5", ["Battlefield Banner"], "manual", "Before the burst."],
      ["6", ["Shield of Protection"], "manual", "Into the burst: a Block reopens Judgment."],
      ["RMB", ["Vicious Strike"], "hold", "Filler, MP."],
      ["T", ["Defiance"], "manual", "Break the CC that would kill you."]
    ]
  },
  // In-game macro window: numbered entries, each one a hotkey column, with its own delay. Held key, loops while held.
  macros: {
    pve: [
      { bind: "Mouse 4 (side button)", name: "Judgment loop", entries: [["1", 10]], note: "Hold for the whole fight. One entry is enough, because column 1 already does the priority (Judgment › Shield Smite › Punishment › Pummel). The macro weaves basic attacks in by itself. Doom Shield, buffs and Annihilate stay on their own keys: manual input always wins over a running macro." }
    ],
    pvp: [
      { bind: "Mouse 4 (side button)", name: "Judgment loop", entries: [["1", 10]], note: "Same logic as PvE without Shield Smite in the column. Let go of the button to keep charges for after your stun." }
    ]
  },
  manual: {
    pve: [["Doom Shield", "The bridge when Shield Smite is not ready yet; 45 s, so not in a macro."], ["Shield of Protection", "Only useful when a Block happens: press it before a blockable hit."], ["Buff column 5", "One tap per buff in the gap after the last charge; one animation never breaks a chain, three in a row do."], ["Annihilate", "Needs a stunned target, right after Shield Smite."], ["Taunt", "Tank control."], ["Poach, Shield Rush", "Positioning."], ["Defiance", "Reactive."], ["Release trick", "Until you reach the cooldown target below: let go of the macro button after the 4th Judgment, wait ~1 s, press again for the 5th (KR, Inven 3 Dec)."]],
    pvp: [["Shield Smite", "The stun is the trade."], ["Debilitating Smash", "Heal cut on the right target."], ["Doom Shield, Shield Rush", "Gap closers."], ["Annihilate", "Only into CC."], ["Shield of Protection", "Into the enemy burst."], ["Defiance", "Break the CC that would kill you."], ["Grapple / Poach", "Pick the target."]]
  },
  rotation: {
    pve: ["Pull with Poach, then tap the buff column 5 three times (Banner, Noble Armor, Empyrean Lord’s Punishment)", "Shield Smite → Judgment ×3 (×5 with specialty 5) inside 3 s: the third cast gives Power of Judgment for 10 s", "Punishment (instant) and Pummel while Judgment recharges; Vicious Strike on left click in every gap", "Shield Smite again after 7 s: it resets Judgment, so the next chain starts at full charges", "If Shield Smite is not ready: Doom Shield, or Shield of Protection before a blockable hit, to reopen the window", "Annihilate whenever the boss is stunned or downed (Shield Smite stuns NPCs)", "Cooldown reduction decides whether the in-game macro can keep the chain alone (see the Judgment loop section): KR top Templars run Kaisinel’s Wings (Cooldown Reduction) at 61 %"],
    pvp: ["Close the gap with Doom Shield (opens Judgment) or Shield Rush", "Shield Smite stun → Judgment chain → Annihilate", "Debilitating Smash on healers and lifesteal classes", "Shield of Protection into the burst; a Block reopens Judgment", "Keep Defiance for the stun that leads to a kill"]
  },

  /* ---------- Stigmas ---------- */
  stigmas: {
    pve: { order: ["Shield of Protection", "Doom Shield", "Battlefield Banner", "Empyrean Lord’s Punishment", "Noble Armor"], levels: [[75, [10, 5, 5, 5, 5]], [115, [15, 10, 5, 5, 5]], [175, [15, 15, 10, 10, 5]], [255, [20, 15, 15, 15, 10]], [375, [20, 20, 20, 20, 20]]], why: "Shield of Protection to 15 first (Judgment reset on Block), Doom Shield next (reset + gap close). Banner and Empyrean stay for party damage. Noble Armor (Fury ×1.5) gains value because Fury now scales with level. Swap Noble Armor for Taunt if you are main tank." },
    pvp: { order: ["Shield of Protection", "Doom Shield", "Grapple", "Comrade in Arms", "Executing Blade"], levels: [[75, [10, 10, 5, 5, 5]], [135, [15, 15, 5, 5, 5]], [215, [20, 15, 10, 10, 5]], [375, [20, 20, 20, 20, 20]]], why: "Both Judgment resets first. Grapple and Comrade in Arms for group fights, Executing Blade for burst in duels (swap for Nezekan’s Shield vs magic)." },
    note: "Stigma Shard limits in the Nightmare and Shugo Festival shops rise from 50 to 70 per character (+40 shards). KR stigma levels 21–25 are still not on Global."
  },

  /* ---------- Arcana ---------- */
  arcana: {
    pve: { title: "4× Punishing Overture + 2× Primal Vigor", status: "derived",
      cards: [["Compass", "Punishing Overture", "Pummel, Warding Strike, Flash Rampage, Shield Smite"], ["Bell", "Punishing Overture", "Fury, Insulting Roar, Enhance Health, Punishing Benediction"], ["Mirror", "Punishing Overture", "Impact Hit, Ironclad Defense, Block Pain, Survival Willpower"], ["Scales (new)", "Punishing Overture", "Fury, Insulting Roar, Impact Hit, Judgment"], ["Chalice", "keep Primal Vigor (or new card later)", "Fury, Insulting Roar, Impact Hit, Judgment"], ["Parchment", "keep Primal Vigor (or new card later)", "Judgment, Vicious Strike, Punishment, Annihilate"]],
      why: "The 4-piece gives +100 PvE Attack and +5 % Boss Damage Boost, the only damage set among the new ones. Your Season 1 Chalice and Parchment already carry the Judgment and Punishment lines, so keep them as the Primal Vigor 2-piece (+60 PvE Attack) instead of 2× Protected Soul (+5 % Restoration). Main tank in progression content: 2× Protected Soul instead." },
    pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", status: "derived",
      cards: [["Chalice", "Protected Soul", "Fury, Impact Hit, Judgment"], ["Parchment", "Protected Soul", "Judgment, Punishment, Debilitating Smash"], ["Compass", "Protected Soul", "Shield Smite, Shield Rush, Defiance"], ["Bell", "Protected Soul", "Enhance Health, Punishing Benediction, Fury"], ["Mirror", "Indomitable Dedication", "Survival Willpower, Impact Hit, Ironclad Defense, Block Pain"], ["Scales (new)", "Indomitable Dedication", "Impact Hit, Fury, Judgment"]],
      why: "Protected Soul 4-piece: +10 % Status Effect Resist and a 10,000 shield at low HP, the two things a PvP tank dies to. Indomitable 2-piece adds +5 % PvP Damage Tolerance. Against CC-heavy teams flip it to 4× Indomitable + 2× Protected Soul. In KR every top-200 Templar runs 4 Protection." },
    kr: [["Chalice", "Fury 90 %, Insulting Roar 84 %, Impact Hit 74 %, Judgment 58.5 %"], ["Parchment", "Judgment 100 %, Vicious Strike 97 %, Punishment 93 %, Annihilate 77.5 %"], ["Compass", "Pummel 99.5 %, Warding Strike 89.5 %, Flash Rampage 60 %, Shield Smite 56 %"], ["Bell", "Fury 100 %, Insulting Roar 97 %, Enhance Health 84 %, Punishing Benediction 73 %"], ["Mirror", "Impact Hit 99 %, Ironclad Defense 91.5 %, Block Pain 81 %, Survival Willpower 75.5 %"], ["Scales", "Fury 90 %, Insulting Roar 85.5 %, Impact Hit 82 %, Judgment 31 %"]],
    krSets: "KR top 200 by Combat Power (aion2tool, read 16 Dec): 4 Protection + 2 Indomitable + 4 Punishment 56 %, 4 Protection + 4 Punishment 33.5 % (10 slots in KR). Wings: Kaisinel’s 61 %, Corroded Golden 32 %.",
    godStats: "God stats as in Season 1 (Time on Chalice, Destiny or Life on Parchment, Destruction on Bell). Mirror: Wisdom (Double Chance) or Illusion (Cooldown Reduction); KR players report about the same Judgment uptime with either and lean to Wisdom when the wings already give Cooldown Reduction (Inven, 3 Dec)."
  },

  /* ---------- Marchutan board ---------- */
  marchutan: {
    pve: ["Weapon Damage Boost corners first: 4 × 2.5 % = +10 %, the biggest single gain on the board", "Attack Bonus and Critical Hit nodes on the way (crit matters again since Judgment lost its guaranteed crit; stop at the 50 % cap)", "Accuracy Bonus next to them", "Main tank only: Block nodes (Block feeds Fury and the Shield of Protection reset) and the Weapon Damage Tolerance corners", "Skip Regeneration, Regeneration Penetration and pure Defense/HP nodes unless a path forces you through them"],
    pvp: ["Weapon Damage Tolerance corners first (+10 % in total)", "Block and Critical Hit Resist on the way", "Then Weapon Damage Boost corners and Endurance Penetration", "HP and Defense nodes last, they are flat and small"],
    note: "Order derived from the stat totals (KR client data) and the KR guidance to take Weapon Damage Boost first (Inven tip post, AI-written, 18 Mar 2026). No Global route has been published yet."
  },

  /* ---------- Gear (best in slot) ---------- */
  gear: {
    // [slot, item path, PvE lines (6 on Heroic), PvP lines]
    rows: [
      ["Sword", "Splendent Noble/Horned Dragon Longsword (126) ← Noble/Horned Dragon (118) ← Ancient Spirit (110)", "Combat Speed, Damage Boost, Weapon Damage Boost, Might, Critical Hit, + Precision · Skill: Judgment", "Combat Speed, Accuracy, Might, Critical Hit, Block, + Attack · Skill: Judgment"],
      ["Guard", "Splendent Noble/Horned Dragon Guard (126)", "Combat Speed, Damage Boost, Weapon Damage Boost, Might, Critical Hit, + Accuracy · Skill: Punishment", "Combat Speed, Damage Boost, Accuracy, Block, + Critical Hit Resist · Skill: Punishment"],
      ["Helm", "Splendent Noble/Horned Dragon Helm", "Double Chance, Attack Increase, Attack, Critical Hit, + Accuracy · Skill: Fury", "Attack Increase, Critical Hit, Block, + Critical Hit Resist · Skill: Fury"],
      ["Shoulders", "Splendent Noble/Horned Dragon Pauldrons", "Critical Damage Boost, Double Chance, Attack, + Critical Hit · Skill: Insulting Roar", "Double Chance, Block, Attack, + Damage Tolerance · Skill: Insulting Roar"],
      ["Chest", "Splendent Noble/Horned Dragon Breastplate", "Damage Boost, Perfect Chance, Attack, + Critical Hit · Skill: Impact Hit", "Damage Boost, Accuracy, Weapon Damage Tolerance, Status Effect Resist · Skill: Impact Hit"],
      ["Legs", "Splendent Noble/Horned Dragon Greaves", "Damage Tolerance, Perfect Chance, Attack Increase, Attack · Skill: Fury", "Block, Defense, Accuracy, + Damage Tolerance · Skill: Enhance Health"],
      ["Gloves", "Splendent Noble/Horned Dragon Gloves", "Combat Speed, Perfect Chance, Attack, + Critical Hit · Skill: Punishing Benediction", "Combat Speed, Accuracy, Defense Increase · Skill: Survival Willpower"],
      ["Boots", "Splendent Noble/Horned Dragon Boots", "Move Speed, Perfect Chance, Attack, + Critical Hit · Skill: Fury", "Block, Move Speed, Attack, + Damage Tolerance"],
      ["Cloak", "Splendent Noble/Horned Dragon Cloak", "Double Chance, Attack Increase, Attack, Critical Hit · Skill: Fury", "Damage Tolerance, Accuracy, Block, Critical Damage Tolerance"],
      ["Necklace", "Splendent Noble/Horned Dragon Necklace", "Combat Speed, Might, Precision, Attack · Skill: Fury, Insulting Roar", "Might, Combat Speed, Attack · Skill: Fury"],
      ["Earrings", "Splendent Noble/Horned Dragon Earrings", "Might, Precision, Attack, Critical Hit · Skill: Fury, Impact Hit", "Might, Accuracy, Block, Attack · Skill: Fury"],
      ["Rings ×2", "Splendent Noble/Horned Dragon Ring", "Might, Precision, Attack, Critical Hit · Skill: Judgment, Shield Smite, Vicious Strike / Punishment", "Might, Accuracy, Attack, Critical Hit · Skill: Judgment, Shield Smite"],
      ["Bracelets ×2", "Ludra’s Bracelet (3 Ludra vouchers + 5 M Kina) ← Abyssal Bracelet", "God stats: Illusion, Time, Wisdom, Destruction", "Time, Illusion, Life, Freedom"],
      ["Belt · Amulet · Runes", "Noble Belt or Fighting Spirit Belt (Abyss shop) · Revelation (PvE) / Fierce Battle (PvP) Amulet · Clash Rune ×2", "Belt choice unconfirmed: the Fighting Spirit Belt stats were not in the notes", "Fighting Spirit Belt is an Abyss reward, likely the PvP pick"]
    ],
    stats: ["Cooldown Reduction moved up: every second shaved off Shield Smite is another Judgment chain (wings, Illusion god stat, Nezekan board corners)", "Critical Hit up to the 50 % cap: Judgment specialty 4 is now +30 % Skill Crit, not a guaranteed crit", "Front Attack Damage Boost: Power of Judgment adds +10 % and Fury is front-attack based", "Block ~1,000 stays the tank target: Block feeds Fury and the Shield of Protection reset", "Combat Speed to the cap (KR: Holy scroll needed to reach it)"],
    note: "Item names and item levels are official. Which Soul Binding line to take on the new 6th slot is our derivation from the stat changes; no Global top-player Heroic gear exists yet on day 1. Noble vs Horned Dragon follows your Wise / Ebony base set (faction)."
  },

  jsim: {
    advice: [
      "<b>Reach the cooldown-reduction threshold first.</b> With an assumed 0.6 s per Judgment cast, the in-game macro holds the 3 s chain by itself from about 23 % Cooldown Reduction (Kaisinel wings, Illusion god stat, Nezekan board corners, titles). Below that, every Shield Smite cycle opens a gap over 3 s and the chain bonus drops.",
      "<b>Until then, use the release trick:</b> hold the Judgment macro for 4 casts, let go for about 1 s, then press again for the 5th. Holding the last charge back closes the gap. KR players use exactly this.",
      "<b>Use Doom Shield and Shield of Protection blocks as bridges.</b> Both reset Judgment and open it for 5 s, so pressing Doom Shield when the chain is about to run out saves it.",
      "<b>Tap buffs one at a time, inside the cooldown gap.</b> Banner, Noble Armor and Empyrean Lord’s Punishment share column 5, so each tap fires one buff. Do not put them into a macro with several entries: a buff macro that fires while the Judgment macro runs is what costs the 5–10 %.",
      "<b>Keep Judgment in row 0 of column 1.</b> The key checks row 0 first, so Judgment always wins when it is ready and Shield Smite (row 1) only fires when it is not.",
      "<b>Do not lower attack speed on purpose.</b> KR players found that slower casts keep the chain going forever, but you lose more damage than the chain saves.",
      "<b>Untested:</b> spacing the Judgment casts with the macro step delay (about {pace} s) could hold the chain without the release trick. Nobody has confirmed this on Global yet."
    ],
    method: [
      "Each chained Judgment cast is counted at +25 % (spec 3, low end). A break costs about 1.25 fully chained casts.",
      "Gap after the charges are used up = Shield Smite cooldown (7 s × (1 − CDR)) + cast time − casts already fired. The chain breaks when the gap is over 3 s.",
      "Judgment share of total damage: 45 % default (KR log estimates 40–50 %). Power of Judgment is assumed mostly kept up.",
      "Result for a typical Global start (10 % CDR): about 9 % loss with the macro alone, matching the KR 5–10 % figure. From about 23 % CDR it falls to 0 %.",
      "This is a calculation, not a combat log. Change the fields to match your own stats."
    ],
    test: "Hit the training dummy for 60 s twice: once holding the macro, once with the release trick. Watch the chain-bonus counter on Judgment and whether the Power of Judgment buff stays up. If the chain never drops with the plain macro, you are above the threshold and can stop doing the trick."
  },

  /* ---------- Razer Synapse variant (optional, risk on your account) ---------- */
  // steps: [key, skill, wait after in ms]; "C" = cast time + 50 ms, "P" = pacing gap (from the calculator)
  razer: {
    intro: "Synapse can do what the in-game macro cannot: wait. It spaces the five Judgment casts over the 5 s window, so the last one lands late and the chain survives the Shield Smite cooldown at almost any Cooldown Reduction. You still press it once per cycle, when Shield Smite is ready. Synapse presses the same hotkey columns as above, so column priority still applies.",
    keys: {
      pve: [["6", "Punishment", "Also put Punishment alone in the free column 6, so Synapse can fire it between two Judgments (in column 1 Judgment would always win)."]],
      pvp: []
    },
    buttons: {
      pve: [["M4", "In-game macro · Judgment loop", "Unchanged, for the time between chains."], ["M5", "Razer · Smite chain", "Press once when Shield Smite is ready."], ["MMB", "Razer · Doom chain", "Press once when the charges are empty and Shield Smite is still 1 s+ away."]],
      pvp: [["M4", "In-game macro · Judgment loop", "Unchanged."], ["M5", "Razer · Stun burst", "Press when the stun will land."], ["MMB", "Razer · Doom engage", "Gap close straight into the chain."]]
    },
    // steps: [hotkey column, skill that fires, wait after in ms]; "C" = cast time + 50 ms, "P" = pacing pause (from the calculator)
    macros: {
      pve: [
        { btn: "M5", name: "Smite chain", calc: true, steps: [["1", "Shield Smite", "C"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", 0]], note: "The first press of column 1 fires Shield Smite because Judgment has no window yet; from then on the same column fires Judgment. Only start it when Shield Smite is ready, otherwise the first press fires Punishment. Punishment is instant, so it sits in the pause at no cost. With 3 charges delete the last two Judgment/Punishment pairs." },
        { btn: "MMB", name: "Doom chain", calc: true, steps: [["2", "Doom Shield", "C"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", "C"], ["6", "Punishment", "P"], ["1", "Judgment", 0]], note: "The bridge. Doom Shield is 45 s, so this is one press every 45 s." }
      ],
      pvp: [
        { btn: "M5", name: "Stun burst", steps: [["2", "Shield Smite", 650], ["1", "Judgment", 650], ["1", "Judgment", 650], ["1", "Judgment", 650], ["4", "Annihilate", 0]], note: "Fast casts, no pacing: in PvP the stun window matters more than the chain bonus. Annihilate last, while the target is still stunned (if the stun missed, column 4 fires Executing Blade instead)." },
        { btn: "MMB", name: "Doom engage", steps: [["Q", "Doom Shield", 650], ["1", "Judgment", 650], ["1", "Judgment", 650], ["1", "Judgment", 0]], note: "Gap close and Judgment in one press." }
      ]
    },
    gain: "Expected gain over the in-game macro: the in-game loss in the calculator above (about 9 % at 10 % Cooldown Reduction) mostly goes away, because the paced chain holds from about 3 % Cooldown Reduction. Above about 23 % Cooldown Reduction the in-game macro holds the chain by itself and Synapse adds almost nothing. Buffs: tap column 5 by hand."
  },

  unconfirmed: ["Whether Punishment still grants the Executor buff (the old full-charge reward) is not stated in the notes.", "KR follow-up patch: KR raised the Judgment chain window from 1.5 to 3 s after release (Inven, 1 Dec). Global starts with 3 s, so Global appears to have the later KR version.", "Global values of the new Arcana god stats and the exact Scales skill pool are not published; the skill lines listed are KR usage.", "Marchutan node positions; Fighting Spirit Belt stats; Ancient Spirit pieces still missing (released with future Expeditions)."],
  sources: [
    ["Data", "allthings.how · How one hotbar key runs four skills; macro entries and delays (Dec 2026)", "https://www.allthings.how/aion-2-skill-priority-how-one-hotbar-key-runs-four-skills/"],
    ["Official", "NC · Patch Notes 16 Dec 2026 (Global): class changes, Arcana, gear, Marchutan", "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2"],
    ["KR", "aion2tool.com · Templar top-200 statistics: Arcana sets and skill lines, wings (read 16 Dec 2026)", "https://aion2tool.com/statistics/jobstats/templar"],
    ["KR", "Inven Templar board · “개병신글 밖에 없어서 내가 씀” (3 Dec 2026): macro lines, manual Doom Shield, rotation", "https://www.inven.co.kr/board/aion2/6438/29757"],
    ["KR", "Inven Templar board · Judgment 3 s window and cooldown-reduction setting (1 Dec 2026)", "https://www.inven.co.kr/board/aion2/6438/29699"],
    ["KR", "Inven Templar board · dummy vs real DPS after the rework (18 Nov 2026)", "https://www.inven.co.kr/board/aion2/6438/29314"],
    ["KR", "Inven Templar board · skill and macro setup, macro slot logic (Apr 2026, pre-rework)", "https://www.inven.co.kr/board/aion2/6438/12803"],
    ["Data", "astralia.gg · Marchutan board, Templar: 153 nodes, 232 points, stat totals (KR client)", "https://astralia.gg/en/games/aion-2/database/daeva/board-27"],
    ["Data", "metabot.gg · How the in-game macro system works (6 Nov 2026)", "https://metabot.gg/en/aion-2/guides/class-macros-guide"],
    ["Data", "timesaver.gg / gamerstogether.cz · Season 2 Arcana slot notes (12 Dec 2026)", "https://timesaver.gg/blog/aion-2-arcana-guide"]
  ]
};
