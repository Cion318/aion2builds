/* Brawler · Season 2 (new class, Global 16 Dec 2026). Bar and macro groups from the KR guide by U4N; PvP / BF derived. */
(function () {
  var c = window.AION_CLASSES.brawler; if (!c) return;
  var NOTES = "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2";
  c.season2 = {
    barSource: "main and filler groups from the KR guide by U4N (14–17 Dec 2026); column layout and PvP / BF bars derived",
    changes: [],
    changelog: { skills: ["New class in Season 2: there is no Season 1 Brawler on Global, so nothing was replaced."], stigmas: ["New class: Ferocity, Full Force, Pulverize, Phantom, Focused Block in both the KR guide (U4N) and the first Global guide (Atreia Lens)."], gear: ["The Brawler uses Fists. Five free character slots for the new class (official)."], daevanion: ["New class: the boards come from the official character info, like every other class."] },
    levels: { pve: "Exploding Fist 20, Ascending Blow 20, Chain Fist 20, Ground Smash 18, Rampage 17, Typhoon Flurry 17, Flurry / Roundhouse / Whirlwind 15, Shoulder Tackle 14, Sweeping Kick 12 (Atreia Lens, Global, 16 Dec; U4N KR agrees on the top two).", pvp: "Defiance 16–20, Ascending Blow 16–20, Exploding Fist 16–20, Shoulder Tackle 16, Sweeping Kick 16." },
    bar: {
      pve: [
        ["1", ["Sweeping Kick", "Ascending Blow", "Exploding Fist", "Full Force"], "line", "Main group (U4N). Fire it right after Ground Smash so Ascending Blow and Exploding Fist land in Martial Spirit."],
        ["2", ["Typhoon Flurry", "Chain Fist", "Roundhouse"], "line", "Filler group (U4N): resources between windows."],
        ["3", ["Ground Smash"], "manual", "Opens Martial Spirit (2 s). In the macro as the first entry, see below."],
        ["4", ["Ferocity"], "manual", "Buff, by hand (U4N)."],
        ["Q", ["Rampage"], "manual", "Buff, by hand (U4N)."],
        ["E", ["Focused Block"], "manual", "By hand against telegraphed hits (U4N)."],
        ["R", ["Phantom"], "manual", "Damage stigma."],
        ["C", ["Pulverize"], "manual", "Fifth stigma."],
        ["5", ["Shoulder Tackle"], "manual", "Gap-closer."],
        ["6", ["Whirlwind"], "manual", "Packs."],
        ["RMB", ["Flurry"], "hold", "Basic attack (U4N)."],
        ["T", ["Defiance"], "manual", "CC break."]
      ],
      pvp: [
        ["1", ["Sweeping Kick", "Ascending Blow", "Exploding Fist"], "line", "Burst column after Ground Smash."],
        ["2", ["Typhoon Flurry", "Chain Fist", "Roundhouse"], "line", "Fillers."],
        ["3", ["Ground Smash"], "manual", "Martial Spirit."],
        ["4", ["Shoulder Tackle"], "manual", "Gap-closer."],
        ["Q", ["Flash Step"], "manual", "Gap-closer / dodge."],
        ["E", ["Focused Block"], "manual", "Against the enemy burst."],
        ["R", ["Unstoppable"], "manual", "Through CC."],
        ["C", ["Sever Bloodstream"], "manual", "Heal cut."],
        ["5", ["Ferocity", "Rampage"], "manual", "Buffs before the engage."],
        ["6", ["Phantom"], "manual", "Damage stigma."],
        ["RMB", ["Flurry"], "hold", "Filler."],
        ["T", ["Defiance"], "manual", "CC break."]
      ]
    },
    macros: {
      pve: [{ bind: "Mouse 4 (side button)", name: "Martial Spirit loop", entries: [["3", 10], ["1", 10], ["1", 10], ["2", 10]], note: "Ground Smash first, then the main column twice (Martial Spirit lasts only 2 s), then the filler column. If Ground Smash is on cooldown the macro skips it and keeps the fillers running. Ferocity, Rampage and Focused Block stay manual." }],
      pvp: [{ bind: "Mouse 4 (side button)", name: "Burst line", entries: [["3", 10], ["1", 10], ["1", 10]], note: "Gap-closers and defensives stay manual." }]
    },
    manual: {
      pve: [["Ferocity, Rampage", "At the pull and on cooldown (U4N)."], ["Focused Block", "Against telegraphed hits (U4N)."], ["Phantom, Pulverize", "On cooldown."], ["Defiance", "Reactive."]],
      pvp: [["Shoulder Tackle, Flash Step", "Engage."], ["Unstoppable, Focused Block, Defiance", "Defensive timing."], ["Sever Bloodstream", "On healers or self-healers."]]
    },
    rotation: {
      pve: ["Ferocity and Rampage", "Ground Smash → Martial Spirit (2 s)", "Sweeping Kick → Ascending Blow → Exploding Fist → Full Force inside the window", "Typhoon Flurry, Chain Fist, Roundhouse between windows; Flurry as basic attack"],
      pvp: ["Shoulder Tackle or Flash Step in", "Sweeping Kick (knockdown) → Ground Smash → Ascending Blow, Exploding Fist", "Sever Bloodstream on self-healers", "Unstoppable or Defiance on CC"],
      bf: ["Role: flag runner and carrier hunter", "Shoulder Tackle onto the carrier, Sweeping Kick", "Ground Smash burst", "Unstoppable to keep running with the flag"]
    },
    razer: {
      intro: "Martial Spirit is only 2 s long, so a mouse macro that fires Ground Smash and both burst skills with fixed delays wastes less of it than the in-game macro’s column checks.",
      keys: { pve: [], pvp: [] },
      buttons: { pve: [["M4", "In-game macro · Martial Spirit loop", "Unchanged."], ["M5", "Mouse macro · Martial Spirit burst", "When Ground Smash is ready."]], pvp: [["M4", "In-game macro · Burst line", "Unchanged."], ["M5", "Mouse macro · Engage", "When in range."]] },
      macros: {
        pve: [{ btn: "M5", name: "Martial Spirit burst", steps: [["3", "Ground Smash", 450], ["1", "Ascending Blow", 550], ["1", "Exploding Fist", 0]], note: "Delays are placeholders: cast times at Global Combat Speed are not published. Tune on the dummy until both hits land inside 2 s." }],
        pvp: [{ btn: "M5", name: "Engage", steps: [["4", "Shoulder Tackle", 500], ["1", "Sweeping Kick", 500], ["3", "Ground Smash", 450], ["1", "Ascending Blow", 0]], note: "" }]
      },
      gain: "Possibly larger than for other classes because of the 2 s window, but not measured (estimate 2–4 %)."
    },
    arcana: {
      pve: { title: "4× Punishing Overture + 2× Primal Vigor", cards: [["Chalice", "Punishing Overture", "Ascending Blow, Exploding Fist"], ["Parchment", "Punishing Overture", "Ground Smash, Sweeping Kick"], ["Compass", "Punishing Overture", "Rampage, Typhoon Flurry"], ["Bell", "Punishing Overture", "Rampage Boost, Massive Rage"], ["Mirror", "Primal Vigor", "Impact Hit, Impact Blow"], ["Scales (new)", "Primal Vigor", "Exploding Fist, Ascending Blow"]], why: "New character: no Season 1 cards to keep, so build the 4-piece first. Ascending Blow and Exploding Fist are the lines to stack." },
      pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", cards: [["Chalice", "Protected Soul", "Ascending Blow, Defiance"], ["Parchment", "Protected Soul", "Exploding Fist, Shoulder Tackle"], ["Compass", "Protected Soul", "Sweeping Kick, Ground Smash"], ["Bell", "Protected Soul", "Hold the Line, Revitalization Contract"], ["Mirror", "Indomitable Dedication", "Lightweight, Dominance"], ["Scales (new)", "Indomitable Dedication", "Defiance, Ascending Blow"]], why: "Melee divers need Status Effect Resist to finish the combo." },
      godStats: "God stats like the Gladiator (Double Chance, Combat Speed, Attack, Accuracy). The Global values per card are in the table at the bottom of this tab."
    },
    gear: {
      rows: [
        ["Weapon (Fist)", "Splendent Noble/Horned Dragon Fist ← Noble/Horned Dragon Fist (Season 2 crafting)", "Attack, Damage Boost, Critical Hit, Accuracy + Critical Hit", "Attack, Accuracy, Critical Hit + Damage Tolerance"],
        ["Armor ×5", "Splendent Noble/Horned Dragon set ← Noble/Horned Dragon set", "Damage Boost, Critical Hit, Accuracy + Critical Hit", "Damage Tolerance, Critical Hit Resist + Damage Tolerance"],
        ["Necklace, Earrings ×2, Rings ×2", "Season 2 Heroic accessories", "Damage Boost, Critical Hit, Accuracy", "Damage Tolerance, Accuracy, Critical Hit Resist"],
        ["Bracelet", "Ludra’s Bracelet (3 Ludra vouchers + 5 M Kina)", "Damage Boost, Critical Hit", "Damage Tolerance"],
        ["Amulet, Belt, Rune", "Noble Belt or Fighting Spirit Belt (Abyss shop) · Revelation (PvE) / Fierce Battle (PvP) Amulet · Clash Rune ×2", "Belt choice unconfirmed", "Fighting Spirit Belt is the likely PvP pick"]
      ],
      stats: ["Damage Boost and Critical Hit first", "Accuracy to the cap", "Combat Speed: shortens the main column, so more fits in Martial Spirit", "Cooldown Reduction for Ground Smash"],
      note: "Item names and levels are official. A new Brawler has no Season 1 gear: start with the Season 2 crafting path. Soul Binding lines are our pick, derived from the Gladiator (same melee stat priorities)."
    },
    unconfirmed: ["Everything on this page comes from the Korean client and one KR guide; Global numbers can differ.", "Specialty picks are not localized yet: the cards show the intent (damage / CC), not the exact Global wording.", "Daevanion boards use the KR layout (153 nodes per white board); the Global layout may be smaller."],
    sources: [["Official", "NC · Patch Notes 16 Dec 2026 (Global): new class Brawler", NOTES]]
  };
})();
