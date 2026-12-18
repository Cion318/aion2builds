/* Assassin · Season 2 (Global patch 16 Dec 2026).
   Official changes: NC Global patch notes 16 Dec 2026. Play patterns: Korean client, where the Insignia rework went live in Nov 2026
   (Inven Assassin board, aion2tool.com top-200 statistics). Status: ok = official / dataset, derived = our merge, unv = early or unconfirmed. */
window.AION_CLASSES = window.AION_CLASSES || {};
window.AION_CLASSES.assassin = window.AION_CLASSES.assassin || {};
window.AION_CLASSES.assassin.season2 = {
  summary: "Insignias are now a buff on you, not a debuff on the target. You build up to 5 with Savage Back Kick, Savage Fang and Shadowstep and spend them with Insignia Explosion (5 s cooldown, 110 % → 250 % by stacks). Ambush no longer gives Insignias; it gives Killing Intent (+2 % Double Chance, up to 3 stacks, 7 s), and Heart Gore deals +80 % while Killing Intent is up and now fires 3 times (5 with specialty 5). Illusive Clone no longer resets Heart Gore, so the old crit-reset loop is gone.",
  facts: [["5", "Insignias on yourself, 15 s"], ["250 %", "Insignia Explosion at 5 stacks (PvE)"], ["+80 %", "Heart Gore while Killing Intent is active"], ["15 s", "Ambush cooldown (Killing Intent source)"]],

  changes: [
    ["Insignia (system)", "Insignias are gained on yourself as a buff (was a debuff on the target). Insignia Explosion consumes them. Duration 10 → 15 s.", "You no longer lose stacks when the boss moves or a second Assassin overwrites you. Build to 5, then detonate."],
    ["Insignia Explosion", "Cooldown 10 → 5 s, MP 200 → 100. PvE scaling: 1 stack 110 %, 2 130 %, 3 176 %, 4 200 %, 5 250 % (was 112–160 %). Specialty 3: keeps 2 Insignias after the explosion. Specialty 5: −2 s cooldown (was −3 s).", "Your main damage button. With specialty 3 you start each cycle at 2 stacks and need only 3 more for the 250 % hit."],
    ["Heart Gore", "3 consecutive casts by default. +80 % damage while Killing Intent is active. Specialty 2: +30 % from behind. Specialty 3: guaranteed crit on Impact-affected targets. Specialty 5: +2 more consecutive casts (was cooldown reset on crit).", "No more crit-reset gambling: line up all casts inside a Killing Intent window."],
    ["Ambush", "Cooldown 10 → 15 s. 20 % faster windup, cancels the current skill instantly, castable while moving. Grants Killing Intent 7 s (+2 % Double Chance, stacks 3×, refreshes). Stagger damage 7 → 10. Specialty 1: +20 % damage from behind (was 2 Insignias).", "The Killing Intent source. Keep it on its own key and refresh just before Killing Intent runs out."],
    ["Savage Roar / Savage Back Kick", "Savage Smash chain removed. Damage ~+10 %, MP 120 → 50. Roar no longer applies Insignias; Back Kick grants 1 Insignia (100 %). Specialty 3: +1 extra Insignia if the Back Kick target is a player. Specialty 5: +300 Accuracy and +30 % Crit (was pull).", "Your Insignia generator. One Roar → Back Kick = 1 stack (2 in PvP)."],
    ["Savage Fang (stigma)", "PvE damage ~+20 %. Grants 5 Insignias on cast (was on hit). Specialty 1: Killing Intent for 7 s (was damage by target count).", "Instant full stack plus Killing Intent: the opener and burst button."],
    ["Quick Slice line", "PvE damage ~+10 %. Specialty 4: +30 % Skill Crit (was −1 s Insignia Explosion). Specialty 5: ignores Block and Evasion (no longer a guaranteed crit).", "Still the left-click filler, but crit now has to come from stats."],
    ["Triniel’s Dagger (stigma)", "PvE damage ~+30 %. Specialty 2: +20 % damage from behind (was −10 % on all cooldowns). Specialty 3: −15 s cooldown on kill (was reset).", "Becomes a damage stigma, no longer a cooldown tool."],
    ["Illusive Clone (stigma)", "No longer removes Heart Gore’s cooldown.", "Still the burst buff (Crit Damage, Exploit Weakness ×1.5), but the old 20 s Heart Gore spam window is gone."],
    ["Evasion Stance (stigma)", "Duration 2 → 1 s, cooldown 20 → 10 s, −0.1 s per evade. Specialty 3: +10 % Back Attack Damage Boost for 5 s on evade. Specialty 4: 5 % HP once on evade.", "Shorter, more frequent dodge with a damage buff. Time it on boss hits."],
    ["Swift Contract (stigma)", "Specialty 1: +10 % Weapon Damage Boost (was −20 % MP cost).", "Pure damage now."],
    ["Shadow Fall / Shadowstep / Exploit Weakness", "Shadow Fall specialty 2: +10 m range (was 3 Insignias). Shadowstep specialty 2: 1 Insignia for 15 s on cast. Exploit Weakness: Insignia duration 15 s.", "Shadowstep becomes a small Insignia source in PvP."],
    ["Apply Poison", "Incoming Heal reduction at Lv 1 12 → 25 %, new HP-absorb reduction (12.5 % +1 % per level).", "Worth levels in PvP."],
    ["Evasion Contract", "Specialty 3: 50 % chance −1 s on its own cooldown per evade (was all skills). Specialty 4: +100 Crit Resist and +100 Evasion.", "PvP only."]
  ],

  levels: {
    pve: "Insignia Explosion 20 · Heart Gore 20 · Quick Slice 20 · Ambush 16+ · Savage Roar 16 (now an Insignia source) · Storm Rampage 16 (stagger) · rest 12. Passives: Rear Smite, Assault Stance, Exploit Weakness, Determination, Impact Hit.",
    pvp: "Heart Gore 20 · Insignia Explosion 16–20 (stun specialty) · Quick Slice 16–20 · Ambush 16 · Savage Roar 16 · Shadowstrike 12–16 · Shadow Fall 12 · Defiance 12–16. Passives: Apply Poison, Impact Hit, Revitalization Contract, Rear Smite."
  },

  bar: {
    pve: [
      ["1", ["Heart Gore", "Savage Roar"], "line", "Heart Gore line: Heart Gore while it has casts (3, or 5 with specialty 5), otherwise Savage Roar → Back Kick to build Insignias. Used by Macro 2."],
      ["2", ["Ambush"], "manual", "Killing Intent refresh, about 1 s before it ends."],
      ["3", ["Savage Fang"], "manual", "5 Insignias + Killing Intent: opener and every burst."],
      ["4", ["Swift Contract", "Illusive Clone", "Triniel’s Dagger"], "manual", "Burst column: tap three times for Swift Contract, Illusive Clone, Triniel’s Dagger (each tap fires the next one that is ready)."],
      ["Q", ["Shadowstrike"], "manual", "Get behind the target; Crit Damage buff."],
      ["E", ["Shadowstep"], "manual", "Reposition, +1 Insignia."],
      ["R", ["Evasion Stance"], "manual", "1 s dodge on a boss hit: +10 % back damage on success."],
      ["C", ["Storm Rampage"], "manual", "Only on a staggered boss."],
      ["5", [], "empty", "Free."],
      ["6", [], "empty", "Free."],
      ["RMB", ["Quick Slice"], "hold", "Filler and MP."],
      ["T", ["Insignia Explosion"], "line", "Alone in its column: KR testing found it never misses a cooldown this way. Used by Macro 1."]
    ],
    pvp: [
      ["1", ["Heart Gore", "Savage Roar"], "line", "Heart Gore line between stuns. Used by the macro."],
      ["2", ["Ambush"], "manual", "Killing Intent, gap from behind."],
      ["3", ["Shadowstrike"], "manual", "Stun from behind."],
      ["4", ["Shadow Fall"], "manual", "Knockdown on a stunned target."],
      ["Q", ["Shadow Walk"], "manual", "Stealth opener."],
      ["E", ["Shadowstep"], "manual", "Escape, +1 Insignia."],
      ["R", ["Defiance"], "manual", "CC break."],
      ["C", ["Smoke Bomb"], "manual", "Duel blind."],
      ["5", ["Savage Fang"], "manual", "5 Insignias instantly."],
      ["6", ["Illusive Clone", "Triniel’s Dagger"], "manual", "Burst after the stun lands: tap twice (Clone, then Dagger)."],
      ["RMB", ["Quick Slice"], "hold", "Ignores Block and Evasion with specialty 5."],
      ["T", ["Insignia Explosion"], "manual", "Stun timing (specialty) decides the trade, so by hand."]
    ]
  },
  macros: {
    pve: [
      { bind: "Mouse 4 (side button)", name: "Macro 1 · Insignia Explosion", entries: [["T", 10]], note: "Hold whenever you have 3+ Insignias; with specialty 3 you keep 2 after each explosion. On its own macro because KR players found that sharing one with Heart Gore and Savage Roar lowers Quick Slice hits and total damage (Inven, 18 Nov)." },
      { bind: "Mouse 5 (side button)", name: "Macro 2 · Heart Gore line", entries: [["1", 10]], note: "Hold between bursts. Column 1 puts Heart Gore first, so its casts go out while Killing Intent is active." },
      { bind: "(option)", name: "Lazy variant", entries: [["T", 10], ["2", 10], ["1", 10]], note: "Everything on one button with Ambush included. KR estimate: about 6–8 % less top-end damage than manual Ambush (Inven, 7 Dec)." }
    ],
    pvp: [
      { bind: "Mouse 4 (side button)", name: "Heart Gore line", entries: [["1", 10]], note: "Damage between stuns. Insignia Explosion stays manual for the stun specialty." }
    ]
  },
  manual: {
    pve: [["Ambush", "Refresh Killing Intent about 1 s before it expires; KR players plan around the buff ending, not the cooldown. Manual is worth 6–8 % over the macro."], ["Savage Fang", "Instant 5 Insignias + Killing Intent: use it as the opener and inside every burst."], ["Illusive Clone, Swift Contract, Triniel’s Dagger", "Burst stack, line them up every minute. Keep long self-buffs out of macros."], ["Shadowstrike", "Positioning behind the boss."], ["Evasion Stance", "Reactive 1 s dodge."], ["Storm Rampage", "Only on stagger."]],
    pvp: [["Insignia Explosion", "Stun specialty: time it."], ["Shadowstrike → Shadow Fall", "The stun chain."], ["Ambush", "Killing Intent and gap from behind."], ["Savage Fang", "Instant 5 stacks for the kill combo."], ["Shadowstep, Shadow Walk, Smoke Bomb", "Engage and escape."], ["Defiance", "Reactive."]]
  },
  rotation: {
    pve: ["Get behind the boss (Shadowstrike if needed). Swift Contract + Illusive Clone", "Savage Fang: 5 Insignias and Killing Intent in one cast", "Insignia Explosion at 5 stacks (250 %); specialty 3 leaves you at 2", "Ambush for more Killing Intent stacks, then Heart Gore ×3–5 while it is active (+80 %)", "Triniel’s Dagger from behind inside the burst", "Savage Roar → Back Kick to rebuild Insignias, Quick Slice in every gap; Insignia Explosion again as soon as you have 5 (at least 3) and it is off cooldown", "Refresh Ambush about 1 s before Killing Intent runs out (7 s on Global)"],
    pvp: ["Shadow Walk in, Ambush from behind for Killing Intent", "Shadowstrike stun → Shadow Fall → Insignia Explosion (stun specialty)", "Savage Fang for 5 instant Insignias, Heart Gore ×3–5, Insignia Explosion again", "Apply Poison on healers (25 % heal cut from Lv 1)", "Shadowstep or Evasion Stance to leave"]
  },

  stigmas: {
    pve: { order: ["Savage Fang", "Illusive Clone", "Swift Contract", "Triniel’s Dagger", "Evasion Stance"], levels: [[75, [10, 10, 5, 5, 5]], [135, [15, 10, 10, 5, 5]], [215, [15, 15, 15, 10, 10]], [295, [20, 20, 15, 15, 10]], [375, [20, 20, 20, 20, 20]]], why: "Savage Fang is now the Insignia and Killing Intent engine, so it moves to the top. Illusive Clone and Swift Contract keep their passive multipliers. Triniel’s Dagger +30 % with +20 % back damage. Evasion Stance’s new 10 % back-damage proc makes it a real fifth slot." },
    pvp: { order: ["Illusive Clone", "Savage Fang", "Shadowstep", "Aerial Bind", "Evasion Stance"], levels: [[75, [10, 10, 5, 5, 5]], [135, [15, 15, 5, 5, 5]], [235, [20, 15, 10, 10, 10]], [375, [20, 20, 20, 20, 20]]], why: "Savage Fang for instant 5 stacks, Shadowstep for engage, escape and +1 Insignia, Aerial Bind for reach. Smoke Bomb stays the duel swap." },
    note: "Stigma Shard limits in the Nightmare and Shugo Festival shops rise from 50 to 70 per character."
  },

  arcana: {
    pve: { title: "4× Punishing Overture + 2× Primal Vigor", status: "derived",
      cards: [["Compass", "Punishing Overture", "Savage Roar, Ambush, Storm Rampage"], ["Bell", "Punishing Overture", "Assault Stance, Ambush Stance, Heightened Sixth Sense"], ["Mirror", "Punishing Overture", "Rear Smite, Exploit Weakness, Impact Hit, Determination"], ["Scales (new)", "Punishing Overture", "Rear Smite, Assault Stance, Insignia Explosion, Heart Gore"], ["Chalice", "keep Primal Vigor (or new card later)", "Rear Smite, Assault Stance, Exploit Weakness, Insignia Explosion"], ["Parchment", "keep Primal Vigor (or new card later)", "Heart Gore, Insignia Explosion, Quick Slice"]],
      why: "+100 PvE Attack and +5 % Boss Damage Boost at ≥ 70 % HP from the 4-piece; Assassins rarely drop below 70 % on bosses. Keep your rolled Chalice and Parchment as the Primal Vigor 2-piece until new cards with the Heart Gore / Insignia Explosion lines drop." },
    pvp: { title: "4× Protected Soul + 2× Indomitable Dedication", status: "derived",
      cards: [["Chalice", "Protected Soul", "Shadowstrike, Shadow Fall, Defiance"], ["Parchment", "Protected Soul", "Heart Gore, Insignia Explosion, Quick Slice"], ["Compass", "Protected Soul", "Ambush, Savage Roar, Defiance"], ["Bell", "Protected Soul", "Apply Poison, Revitalization Contract"], ["Mirror", "Indomitable Dedication", "Impact Hit, Rear Smite, Defense Break"], ["Scales (new)", "Indomitable Dedication", "Rear Smite, Heart Gore"]],
      why: "Protected Soul’s shield at 30 % HP and +10 % Status Effect Resist keep a squishy melee alive through a stun chain. 4× Indomitable + 2× Protected Soul against CC-heavy teams." },
    kr: [["Chalice", "Rear Smite 91.5 %, Assault Stance 90 %, Exploit Weakness 55.5 %, Insignia Explosion 41.5 %, Heart Gore 39.5 %"], ["Parchment", "Heart Gore 100 %, Insignia Explosion 100 %, Quick Slice 96 %, Whirlwind Slice 48.5 %"], ["Compass", "Savage Roar 99 %, Ambush 96 %, Storm Rampage 82 %, Defiance 50.5 %"], ["Bell", "Assault Stance 98.5 %, Ambush Stance 88 %, Heightened Sixth Sense 83 %, Revitalization Contract 70 %"], ["Mirror", "Rear Smite 100 %, Exploit Weakness 99.5 %, Impact Hit 99.5 %, Determination 65.5 %"], ["Scales", "Rear Smite (top line, 93 %), Assault Stance 72 %, Insignia Explosion 37 %, Heart Gore 25.5 %"]],
    krSets: "KR top 200 by Combat Power (aion2tool, read 16 Dec): 4 Protection + 2 Indomitable + 4 Punishment 47.5 %, 4 Protection + 4 Punishment 39 % (10 slots in KR). Wings: Kaisinel’s 73 %.",
    godStats: "Mirror: Wisdom (Double Chance) vs Illusion (Cooldown Reduction) is close. KR math (Inven, 18 Nov): Wisdom Mirror ≈ +2.7 % Double Chance, about one Killing Intent stack; burst returns after ~46 s with Wisdom + back-attack wings vs ~42 s with Illusion + cooldown wings. Longer fights favour cooldown reduction."
  },

  marchutan: {
    pve: ["Weapon Damage Boost corners first (+10 % over 4 corners)", "Critical Hit nodes: Quick Slice and Heart Gore lost their guaranteed crits, crit must come from stats again (stop at 50 %)", "Attack Bonus, then Accuracy Bonus along the paths", "Endurance Penetration if a path passes it", "Skip Block, Regeneration and Defense nodes"],
    pvp: ["Weapon Damage Boost corners, then Critical Hit and Accuracy Bonus (stuns and hits must land)", "Weapon Damage Tolerance corners as the defensive half", "Critical Hit Resist and HP last"],
    note: "Order derived from the stat totals (KR client data) and KR guidance (Weapon Damage Boost first, then Attack, Accuracy, Crit; Inven tip post, AI-written, 18 Mar 2026). No Global route published yet."
  },

  gear: {
    rows: [
      ["Dagger ×2", "Splendent Noble/Horned Dragon Dagger (126) ← Noble/Horned Dragon (118) ← Ancient Spirit (110)", "Combat Speed, Damage Boost, Weapon Damage Boost, Might, Critical Hit, + Precision · Skill: Heart Gore, Insignia Explosion", "Combat Speed, Accuracy, Damage Boost, Critical Hit, + PvP Damage Boost · Skill: Heart Gore, Quick Slice"],
      ["Helm", "Splendent Noble/Horned Dragon Helm", "Back Attack Damage Boost, Critical Hit, Attack, + Double Chance · Skill: Rear Smite", "Critical Hit, Accuracy, HP, + Status Effect Resist · Skill: Revitalization Contract"],
      ["Shoulders", "Splendent Noble/Horned Dragon Pauldrons", "Critical Damage Boost, Double Chance, Attack, + Critical Hit · Skill: Rear Smite", "Critical Hit, Damage Tolerance, Attack · Skill: Impact Hit"],
      ["Chest", "Splendent Noble/Horned Dragon Breastplate", "Damage Boost, Perfect Chance, Attack, + Back Attack Damage Boost · Skill: Exploit Weakness", "Damage Boost, Accuracy, Weapon Damage Tolerance · Skill: Revitalization Contract"],
      ["Legs", "Splendent Noble/Horned Dragon Greaves", "Damage Tolerance, Perfect Chance, Attack, + Critical Hit · Skill: Rear Smite", "Damage Tolerance, Accuracy, Attack · Skill: Impact Hit"],
      ["Gloves", "Splendent Noble/Horned Dragon Gloves", "Combat Speed, Perfect Chance, Attack, + Critical Hit · Skill: Assault Stance", "Combat Speed, Accuracy, Critical Hit"],
      ["Boots", "Splendent Noble/Horned Dragon Boots", "Move Speed, Perfect Chance, Attack, + Critical Hit · Skill: Determination", "Move Speed, Attack, Damage Tolerance"],
      ["Cloak", "Splendent Noble/Horned Dragon Cloak", "Double Chance, Attack, Critical Hit · Skill: Exploit Weakness", "Damage Tolerance, Accuracy, Critical Hit"],
      ["Necklace", "Splendent Noble/Horned Dragon Necklace", "Combat Speed, Might, Precision, Attack · Skill: Rear Smite, Exploit Weakness", "Might, Combat Speed, Attack · Skill: Impact Hit"],
      ["Earrings", "Splendent Noble/Horned Dragon Earrings", "Might, Precision, Attack, Critical Hit · Skill: Rear Smite, Assault Stance", "Might, Accuracy, Attack · Skill: Revitalization Contract"],
      ["Rings ×2", "Splendent Noble/Horned Dragon Ring", "Might, Precision, Attack, Critical Hit · Skill: Insignia Explosion, Heart Gore, Quick Slice, Ambush", "Might, Accuracy, Attack, Critical Hit · Skill: Heart Gore, Quick Slice"],
      ["Bracelets ×2", "Ludra’s Bracelet ← Ascension / Abyssal Bracelet", "God stats: Time, Destruction, Wisdom, Illusion", "Time, Illusion, Freedom, Life"],
      ["Belt · Amulet · Runes", "Noble Belt or Fighting Spirit Belt (Abyss shop) · Revelation (PvE) / Fierce Battle (PvP) Amulet · Clash Rune ×2", "Belt choice unconfirmed", "Fighting Spirit Belt likely the PvP pick"]
    ],
    stats: ["Critical Hit up to the 50 % cap: Quick Slice specialty 5 and Heart Gore no longer guarantee crits (Heart Gore specialty 3 only on Impact-affected targets)", "Back Attack Damage Boost: Ambush, Heart Gore and Triniel’s Dagger specialties all add back-damage; in Nightmare solo half of it now also counts from the front", "Double Chance (Killing Intent gives +2 % per stack, Wisdom god stat)", "Attack, Weapon Damage Boost (Swift Contract specialty, Marchutan corners), Combat Speed", "Cooldown Reduction vs Wisdom: close, see the Arcana block"],
    note: "Item names and levels are official. The 6th Heroic line picks are our derivation; no Global Heroic top-player gear exists on day 1."
  },

  /* ---------- Razer Synapse variant (optional, risk on your account) ---------- */
  razer: {
    intro: "Assassin has no chain window that an in-game macro can break, so Synapse gains much less than for Templar. What it does well: firing a whole burst in the right order with one press, and Ambush plus Heart Gore as one press timed by you. Expect about 1–3 % more than the in-game setup, mostly from fewer misclicks in the burst (our estimate, not measured). The skill bar stays exactly as above; Synapse presses its columns.",
    keys: { pve: [], pvp: [] },
    buttons: {
      pve: [["M4", "In-game Macro 1 · Insignia Explosion", "Unchanged."], ["M5", "Razer · Burst", "Once a minute, from behind the boss. (Macro 2 moves to the mouse wheel tilt or a keyboard key.)"], ["MMB", "Razer · Killing Intent", "Press about 1 s before Killing Intent runs out."]],
      pvp: [["M4", "In-game macro · Heart Gore line", "Unchanged."], ["M5", "Razer · Stun → knockdown", "From behind, when the stun will land."], ["MMB", "Razer · Fang burst", "Only on a CC’d target."]]
    },
    macros: {
      pve: [
        { btn: "M5", name: "Burst", steps: [["4", "Swift Contract", 650], ["4", "Illusive Clone", 650], ["3", "Savage Fang", 650], ["T", "Insignia Explosion", 650], ["1", "Heart Gore", 650], ["1", "Heart Gore", 650], ["1", "Heart Gore", 650], ["4", "Triniel’s Dagger", 0]], note: "Column 4 fires Swift Contract, then Illusive Clone, then later Triniel’s Dagger, because each tap takes the next one that is ready. Savage Fang gives 5 Insignias and Killing Intent, so the explosion goes out at 250 % and Heart Gore gets its +80 %. About 4.5 s long: start it only when you are already behind the boss." },
        { btn: "MMB", name: "Killing Intent cycle", steps: [["2", "Ambush", 650], ["1", "Heart Gore", 650], ["1", "Heart Gore", 650], ["1", "Heart Gore", 650], ["T", "Insignia Explosion", 0]], note: "The timing of Ambush stays yours (that is where the KR 6–8 % comes from); the button only fires the follow-up. With specialty 5 add two more column 1 presses." }
      ],
      pvp: [
        { btn: "M5", name: "Stun → knockdown", steps: [["3", "Shadowstrike", 650], ["4", "Shadow Fall", 650], ["T", "Insignia Explosion", 0]], note: "Short on purpose: if the stun misses, the macro keeps going and cannot be stopped." },
        { btn: "MMB", name: "Fang burst", steps: [["5", "Savage Fang", 650], ["1", "Heart Gore", 650], ["1", "Heart Gore", 650], ["1", "Heart Gore", 650], ["T", "Insignia Explosion", 0]], note: "Kill combo after the stun lands." }
      ]
    },
    gain: "Small: about 1–3 % over the in-game setup (estimate). If your account matters more to you than that, stay with the in-game setup."
  },

  unconfirmed: ["KR players describe Killing Intent as a 5 s buff after a later KR patch (Inven, 18 Nov); the Global notes say 7 s. Check the buff timer in game.", "KR changed Quick Slice / Heart Gore hit feel again in later patches (Inven, 18 Nov). Global appears to start with the post-rework version.", "Global god-stat values of the new Arcana and the exact Scales skill pool are not published; skill lines listed are KR usage. The Scales row on aion2tool lost its first skill name when read; Rear Smite is the most likely top line.", "Marchutan node positions; Fighting Spirit Belt stats."],
  sources: [
    ["Data", "allthings.how · How one hotbar key runs four skills; macro entries and delays (Dec 2026)", "https://www.allthings.how/aion-2-skill-priority-how-one-hotbar-key-runs-four-skills/"],
    ["Official", "NC · Patch Notes 16 Dec 2026 (Global): Assassin changes, Arcana, gear, Marchutan", "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2"],
    ["KR", "aion2tool.com · Assassin top-200 statistics: Arcana sets and skill lines, wings (read 16 Dec 2026)", "https://aion2tool.com/statistics/jobstats/assassin"],
    ["KR", "Inven Assassin board · damage cycle after the rework: macro split, Ambush timing, Wisdom vs Illusion (18 Nov 2026)", "https://www.inven.co.kr/board/aion2/6449/26142"],
    ["KR", "Inven Assassin board · current macro setting, manual Ambush worth 6–8 % (7 Dec 2026)", "https://www.inven.co.kr/board/aion2/6449/26817"],
    ["Data", "astralia.gg · Marchutan board stat totals (KR client)", "https://astralia.gg/en/games/aion-2/database/daeva/board-27"],
    ["Data", "metabot.gg · How the in-game macro system works (6 Nov 2026)", "https://metabot.gg/en/aion-2/guides/class-macros-guide"],
    ["Data", "timesaver.gg · Season 2 Arcana slot notes (12 Dec 2026)", "https://timesaver.gg/blog/aion-2-arcana-guide"]
  ]
};
