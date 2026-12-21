/* Assassin content. Same structure as templar.js.
   Status flags used in the UI: ok = published by a top-player guide / dataset, derived = our own merge, unv = not verified / unknown */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {} };

  window.AION_CLASSES.assassin = {
    name: "Assassin",
    tagline: "Dagger burst class. Season 2: build up to 5 Insignias on yourself, detonate them with Insignia Explosion (up to 250 %), keep Killing Intent up with Ambush and fire Heart Gore’s 3–5 casts inside it.",
    updated: "2026-12-16",
    modes: {
      pve: { label: "PvE", intro: "Insignia burst: build up to 5 Insignias on yourself, detonate them with Insignia Explosion (up to 250 %), keep Killing Intent up with Ambush and fire Heart Gore’s 3–5 casts inside it (+80 %).",
        facts: [["20", "Target level: Heart Gore, Insignia Explosion, Quick Slice"], ["5", "Insignias on yourself, 15 s"], ["7 s", "Killing Intent from Ambush, up to 3 stacks"], ["5", "Stigma slots on Global"]],
        loop: ["Stay behind the target: Rear Smite, Ambush, Heart Gore and Triniel’s Dagger all add back damage", "<span class=\"tag s2\">S2</span> Savage Fang: 5 Insignias and Killing Intent on cast; Insignia Explosion at 5 stacks (250 %), specialty 3 keeps 2", "<span class=\"tag s2\">S2</span> Ambush for Killing Intent (+2 % Double Chance per stack, 7 s), then Heart Gore ×3–5 while it is active (+80 %)", "<span class=\"tag s2\">S2</span> Savage Roar → Back Kick and Quick Slice rebuild Insignias between explosions (Insignia Explosion has a 5 s cooldown)", "<span class=\"tag s2\">S2</span> Illusive Clone no longer resets Heart Gore: it is a buff window, not a reset loop", "Use the built-in macro (see Season 2 tab). Never a mouse macro: NCSoft bans for that"] },
      pvp: { label: "PvP", intro: "Stealth and stun chains: sneak in with Shadow Walk, stun from behind with Shadowstrike, hold the target down with Shadow Fall and Whirlwind Slice, then leave with Shadowstep. A stunned target stays down about 9 s after stun plus Shadow Fall.",
        facts: [["16", "Core skills first, then 20 on Heart Gore and Quick Slice"], ["S", "Arena PvP tier (aion2-meta, KR)"], ["~9 s", "Target down after Stun + Shadow Fall"], ["5", "Stigma slots on Global"]],
        loop: ["Shadow Walk (20 s stealth out of combat) and approach from behind", "Shadowstrike → Shadow Fall → Insignia Explosion is the stun chain; Aerial Bind (+16 m) to catch kiters", "Ambush for Killing Intent, then Heart Gore ×3–5 (+80 %); Savage Fang gives 5 Insignias instantly for the next Insignia Explosion", "Shadowstep to escape, Defiance to break CC", "Duels: Smoke Bomb (5 s blind) can replace Shadow Walk"] },
      bf: { label: "Battlefield", intro: "Season 2 Battlefield is Stormslumber Snowfield, a flag-capture mode (the Shard Catalyst map ended on 16 Dec). Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork. No Assassin Battlefield guide exists yet; this build is derived from the PvP presets.",
        facts: [["Flags", "Stormslumber Snowfield: capture the enemy flag, protect yours"], ["S2", "New Battlefield map since 16 Dec"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
        loop: ["Flank and pick off supports and the enemy flag carrier", "Use the 10v10 preset from aion2vault: Illusive Clone, Triniel’s Dagger, Throw Shadowblade, Shadow Walk", "Shadow Walk is not usable in combat before Lv 15: use it to re-enter a fight or reach the flag, not to disengage", "Shadowstrike → Shadow Fall chains on isolated targets, then Shadowstep out", "Trading is fine if it stops a flag capture"] }
    },

    /* ---------------- SKILLS ---------------- */
    skills: {
      patchTitle: "Season 2 · 16 Dec 2026 (Global).",
      patch: ["Insignias are now a buff on yourself (15 s); Insignia Explosion 5 s cooldown, 110 → 250 % by stacks; Ambush gives Killing Intent instead of Insignias; Heart Gore 3 casts (+2 with specialty 5) and +80 % during Killing Intent; Illusive Clone no longer resets Heart Gore.", "Quick Slice and Heart Gore lost their guaranteed crits. Full list, skill bar and macros: Season 2 tab."],
      // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
      active: [
        ["Heart Gore", "16 → 20", "16–20", ["+30 % from behind (spec 2)", "Guaranteed crit on Impact-affected targets (spec 3)", "+2 consecutive casts (spec 5, Lv 16)"], ["+2 consecutive casts (spec 5)", "Guaranteed crit on Impact-affected targets", "+30 % from behind"], "<span class=\"tag s2\">S2</span> 3 consecutive casts by default, +80 % damage while Killing Intent is active. No more crit reset."],
        ["Insignia Explosion", "16 → 20", "16", ["Keeps 2 Insignias after the explosion (spec 3)", "−2 s cooldown (spec 5)", "Multi-Hit"], ["+1 s stun (Lv 12)", "−2 s cooldown", "Keeps 2 Insignias"], "<span class=\"tag s2\">S2</span> Consumes Insignias on yourself: 1 = 110 %, 3 = 176 %, 5 = 250 % (PvE). Cooldown 5 s, 100 MP."],
        ["Quick Slice", "16 → 20", "16–20", ["Lv 8: +50 % Multi-Hit", "+30 % Skill Crit (spec 4, S2)", "Ignores Block and Evasion (spec 5, no longer guaranteed crit)", "Lv 20: HP absorb or Multi-Hit"], ["Lv 8: +50 % Multi-Hit", "Ignores Block and Evasion (spec 5)", "+30 % Skill Crit"], "<span class=\"tag s2\">S2</span> PvE damage +10 %. On left click."],
        ["Ambush", "16+", "16", ["+20 % damage from behind (spec 1, S2)", "Lv 12: 50 % chance of Whirlwind Slice", "Lv 16: +2 consecutive uses", "Lv 20: HP absorb"], ["+20 % from behind", "Lv 12: breaks shields", "Lv 20: +2 consecutive uses"], "<span class=\"tag s2\">S2</span> Killing Intent source (7 s, stacks 3): 15 s cooldown, instant cancel, castable while moving. Press by hand."],
        ["Storm Rampage", "16", "not needed", ["Lv 12: Multi-Hit", "Stagger specialty (Lv 16): −0.5 s on Mastery Skill cooldowns (S2, was −1 s on all skills)"], [], "<span class=\"tag s2\">S2</span> Stagger tool on a staggered boss; its cooldown value was cut in Season 2."],
        ["Savage Roar", "16", "16", ["Lv 8: +20 % skill speed", "Lv 12: −1 s Shadowstrike cooldown per hit", "+300 Accuracy and +30 % Crit (spec 5, S2)"], ["+1 extra Insignia vs players (spec 3, S2)", "+300 Accuracy and +30 % Crit", "Lv 8: +20 % skill speed"], "<span class=\"tag s2\">S2</span> Savage Back Kick now grants 1 Insignia (100 %); Savage Smash chain removed, 50 MP. Main Insignia source."],
        ["Shadowstrike", "8–12", "12", ["Lv 8: +20 % Crit Damage Boost for 10 s on hit", "Repositioning tool and a buff inside the burst"], ["Lv 8: +1 s stun", "Lv 12: 50 % Root for 5 s on hit (or 50 % Seal for 5 s)", "Lv 20: area version"], "Level 20+ on 28 % of PvP top players."],
        ["Shadow Fall", "12 (emergency)", "12", ["Only as a 10 % HP emergency absorb"], ["Lv 8: −5 s cooldown", "Lv 12: +1 s knockdown", "Only on stunned targets"], "Stun plus Shadow Fall keeps a target down about 9 s (AlanStriker)."],
        ["Whirlwind Slice", "12", "12", ["Lv 8: +16 m range or +50 % Multi-Hit", "Lv 12: +20 % stun chance or changes area damage"], ["Lv 8: +16 m range", "Lv 12: +20 % stun chance"], "Long animation, not part of the PvE rotation."],
        ["Flash Slice", "12", "12", ["Lv 8: +6 m range", "Lv 12: one extra consecutive use"], ["Lv 8: +2 s blind duration, +6 m range"], "Positioning behind the target."],
        ["Infiltrate", "12", "12", ["Lv 8: 300 Stamina, +10 m range, breaks shields", "Never take the follow-up chain"], ["Lv 8: +10 m range, breaks shields"], "Gap closer."],
        ["Defiance", "12–16", "12–16", ["Lv 8: heals 20 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +50 % PvE / +25 % PvP tolerance during Tenacity (XifanGG: 1,000 Stamina instead of Tenacity)"], ["Lv 8: heals 20 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +25 % PvP tolerance during Tenacity"], "Level 20+ on 41 % of PvP top players, 0.5 % in PvE."]
      ],
      passive: [
        ["Rear Smite", "1st", "mid", "Back-attack and PvE damage; the strongest passive. On 76 % of PvE and 23 % of PvP gear lines."],
        ["Exploit Weakness", "2nd", "low", "Crit and Attack; multiplied by Illusive Clone at stigma Lv 15."],
        ["Assault Stance", "2nd", "low", "Critical Damage Boost; multiplied by Swift Contract at stigma Lv 15."],
        ["Determination", "3rd", "–", "Extra damage against targets with low HP."],
        ["Impact Hit", "4th", "high", "Double Chance; minimal in PvE, keep it in PvP (52 % PvE, 20 % PvP)."],
        ["Apply Poison", "skip", "1st pick", "Under 1 % of PvE damage; in PvP a 15 % chance to cut healing by 40 %."],
        ["Revitalization Contract", "points only", "high", "Heals at 10 % HP; 21 % of PvP gear lines. Sources disagree (45 % vs 46 %)."],
        ["Defense Break", "skip", "points only", "PvP passive."],
        ["Ambush Stance, Heightened Sixth Sense", "points only", "points only", "Not worth a gear line."]
      ],
      levelOrder: "Bring the five core skills to 16 first (Heart Gore, Insignia Explosion, Quick Slice, Ambush, Storm Rampage), then Heart Gore and Insignia Explosion to 20. Skill points alone give Lv 10; Daevanion, rings and Arcana supply the rest. Keep separate skill presets for PvE and PvP.",
      later: ["The KR/TW Insignia and Killing Intent rework reached Global with Season 2 on 16 Dec (see Season 2 tab)", "KR stigma levels 21–25 and a sixth stigma slot are still KR-only"],
      passiveNote: "Gear lines first: Rear Smite, then Exploit Weakness, Assault Stance or Determination.",
      bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Shadowstrike and Whirlwind Slice stuns matter most in a 10v10: pick the stun and root specialties.", "Infiltrate and Aerial Bind (stigma) give the reach to hit supports behind the front line."]
    },

    /* ---------------- STIGMAS ---------------- */
    stigmas: {
      cost: [[5, 5], [10, 15], [15, 35], [20, 75]],
      effects: {
        "Illusive Clone": [["S2", "No longer removes Heart Gore’s cooldown"], ["5", "+10 % Status Effect Chance"], ["10", "+20 % Crit Damage Boost"], ["15", "Exploit Weakness ×1.5"], ["20", "50 % chance of extra damage on crit"]],
        "Swift Contract": [["5", "S2: +10 % Weapon Damage Boost"], ["10", "Rear Smite ×1.5"], ["15", "Assault Stance ×1.5"], ["20", "A further +10 % Combat Speed"]],
        "Savage Fang": [["S2", "5 Insignias on cast, PvE damage +20 %"], ["5", "S2: Killing Intent for 7 s"], ["10", "+50 stagger damage"], ["15", "+10 % PvE / +5 % PvP damage for 10 s"], ["20", "Crit on hit"]],
        "Triniel’s Dagger": [["S2", "PvE damage +30 %"], ["5", "Usable while moving"], ["10", "S2: +20 % damage from behind"], ["15", "S2: −15 s cooldown on kill"], ["20", "+3 % all cooldowns"]],
        "Evasion Stance": [["S2", "1 s duration, 10 s cooldown, −0.1 s per evade"], ["15", "S2: +10 % Back Attack Damage Boost for 5 s on evade"], ["20", "S2: 5 % HP once on evade"]],
        "Throw Shadowblade": [["10", "Reset on kill: farming only"]],
        "Shadow Walk": [["1", "20 s stealth out of combat; enemies see the symbol, any hit breaks it"]],
        "Shadowstep": [["?", "40 % stun chance, stealth. Breakpoints not documented"]],
        "Aerial Bind": [["?", "+16 m range. Breakpoints not documented"]],
        "Spiral Slice": [["10", "Removes 2 buffs, stun at Lv 10"]],
        "Smoke Bomb": [["?", "5 s blind; replaces Shadow Walk in duels"]]
      },
      loadouts: {
        pve: [
          { id: "s2", title: "Season 2 · Insignia burst", order: ["Savage Fang", "Illusive Clone", "Swift Contract", "Triniel’s Dagger", "Evasion Stance"], status: "derived", why: "Season 2 (16 Dec): Savage Fang gives 5 Insignias and Killing Intent on cast, so it leads. Triniel’s Dagger +30 % with +20 % back damage; Evasion Stance’s 10 % back-damage proc earns the fifth slot. Details in the Season 2 tab.",
            rows: [row([10, 10, 5, 5, 5]), row([15, 10, 10, 5, 5]), row([15, 15, 15, 10, 10]), row([20, 20, 15, 15, 10]), row([20, 20, 20, 20, 20])] },
          { id: "lev", title: "Leveling path (Metabot)", order: ["Illusive Clone", "Swift Contract", "Savage Fang", "Triniel’s Dagger", "Evasion Stance"], status: "ok", why: "Metabot’s leveling bar 8 / 7 / 5 / 4 is enough for the early phases; pull Illusive Clone and Swift Contract up first. Slots open at Lv 22, 27, 32 and 37 on the old page; on Global you have all four from Lv 37. Fifth slot: Evasion Stance, survival while leveling.",
            rows: [row([8, 7, 5, 4, 5]), row([10, 10, 5, 5, 5]), row([15, 10, 5, 5, 10])] },
          { id: "farm", title: "Open world · farming", order: ["Illusive Clone", "Swift Contract", "Throw Shadowblade", "Triniel’s Dagger", "Savage Fang"], status: "derived", why: "Throw Shadowblade resets on kill at Lv 10, so it only earns a slot when you chain mobs. Evasion Stance is the safe swap while you learn a boss. Fifth slot: Savage Fang, up to +20 % vs several targets.",
            rows: [row([10, 10, 10, 5, 5]), row([15, 10, 10, 10, 5]), row([15, 15, 10, 10, 10])] }
        ],
        pvp: [
          { id: "duel", title: "1v1 · Arena", order: ["Illusive Clone", "Triniel’s Dagger", "Evasion Stance", "Aerial Bind", "Shadowstep"], status: "derived", why: "aion2vault arena preset: Illusive Clone, Triniel’s Dagger, Evasion Contract, Aerial Bind. The preset names the stigmas but not their levels; levels here are our own spread over the shard curve. Fifth slot: Shadowstep, 40 % stun to open.",
            rows: [row([10, 5, 5, 5, 5]), row([15, 10, 5, 5, 5]), row([15, 10, 10, 10, 10]), row([20, 10, 10, 10, 10])] },
          { id: "stealth", title: "Stealth · stun chains", order: ["Illusive Clone", "Aerial Bind", "Shadowstep", "Shadow Walk", "Smoke Bomb"], status: "ok", why: "AlanStriker: Illusive Clone 15, Aerial Bind 5, Shadowstep 5, Shadow Walk 1. Smoke Bomb replaces Shadow Walk in duels. Fifth slot: Smoke Bomb, the duel swap now fits as well.",
            rows: [row([10, 5, 5, 1, 5]), row([15, 5, 5, 1, 5]), row([15, 10, 10, 1, 10])] },
          { id: "keyba", title: "Control · Keyba", order: ["Illusive Clone", "Spiral Slice", "Triniel’s Dagger", "Shadowstep", "Aerial Bind"], status: "ok", why: "Keyba: Illusive Clone 15, Spiral Slice 10, Triniel’s Dagger 10, Shadowstep 10 (about 80 shards), the rest into Illusive Clone 20. Spiral Slice strips two buffs and stuns at Lv 10. Fifth slot: Aerial Bind, +16 m reach.",
            rows: [row([10, 5, 5, 5, 5]), row([15, 10, 10, 10, 5]), row([20, 10, 10, 10, 10])] }
        ],
        bf: [
          { id: "bf", title: "Flag battle (Season 2)", order: ["Illusive Clone", "Triniel’s Dagger", "Throw Shadowblade", "Shadow Walk", "Aerial Bind"], status: "unv", why: "Derived: aion2vault’s preset for sieges, Abyss and 10v10 battlegrounds. No Battlefield-specific Assassin guide exists, and gear is equalized, so stigma levels matter more than usual. Fifth slot: Aerial Bind, reach supports behind the front line.",
            rows: [row([10, 5, 5, 1, 5]), row([15, 10, 10, 1, 5]), row([20, 10, 10, 5, 10])] },
          { id: "bf2", title: "Alternative · reach and control", order: ["Illusive Clone", "Aerial Bind", "Shadowstep", "Triniel’s Dagger", "Smoke Bomb"], status: "unv", why: "Derived from the stealth bar: Aerial Bind (+16 m) and Shadowstep (40 % stun) reach supports behind a front line. Fifth slot: Smoke Bomb, escape from a collapsing fight.",
            rows: [row([10, 5, 5, 5, 5]), row([15, 5, 10, 5, 5]), row([15, 10, 10, 10, 10])] }
        ]
      },
      shardNotes: ["Season 2 (16 Dec): Stigma Shard limits in the Nightmare and Shugo Festival shops rise from 50 to 70 per character. Wind Breeze Merchants still sell shards (Special tab).", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375.", "Leveling alone gives about 30 shards by Lv 45 (Metabot 30, aLuckyRO 24–25); the rest comes from Nightmare Fragments (1,500 per shard), Shugo Tokens (300 per shard) and Abyss purchases.", "The distribution across the four stigmas is our merge of the XifanGG, Keyba, AlanStriker and Metabot bars."],
      later: ["Slot 6 (KR/TW since 25 Mar 2026; Global got slot 5 on 25 Nov 2026)", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW since 1 Jul 2026)", "Illusive Clone’s cooldown reduction on back hits sits at Lv 25 and is not available on Global"]
    },

    /* ---------------- GEAR ---------------- */
    gear: {
      intro: "Top Global Assassins wear the Splendent Dragon Lord set (Wise or Ebony by faction) with an Ascension Bracelet, Revelation Amulet, Noble Belt and Clash Runes. Crafted pieces roll 5 Soul Binding lines and keep them when upgraded.",
      pvpLabel: "PvP / Crit",
      // [slot, item, pve, pvp, extras]
      rows: [
        ["Dagger ×2", "Splendent Dragon Lord Dagger (Wise/Ebony by faction), +15 to +20", "Combat Speed, Damage Boost, Weapon Damage Boost, Might, Precision · Skill: Heart Gore +1, Insignia Explosion", "Combat Speed, Accuracy, Damage Boost, Critical Hit · Skill: Quick Slice, Heart Gore", "Attack, Critical Hit, Accuracy"],
        ["Helm", "Splendent Dragon Lord Helm or Nuakum Helm", "Back Attack Damage Boost, Critical Hit, Attack · Skill: Rear Smite", "Critical Hit, Accuracy, HP · Skill: Revitalization Contract", "Attack, HP, Accuracy Bonus"],
        ["Shoulders", "Dragon Lord / Nuakum Pauldrons", "Critical Damage Boost, Double Chance, Attack · Skill: Rear Smite", "Critical Hit, Damage Tolerance, Attack · Skill: Impact Hit", "Attack, HP, Accuracy Bonus"],
        ["Chest", "Dragon Lord / Nuakum Breastplate", "Damage Boost, Perfect Chance, Attack · Skill: Exploit Weakness", "Damage Boost, Accuracy, Weapon Damage Tolerance · Skill: Revitalization Contract", "Attack, HP, Defense"],
        ["Legs", "Dragon Lord / Nuakum Greaves", "Damage Tolerance, Perfect Chance, Attack · Skill: Rear Smite", "Damage Tolerance, Accuracy, Attack · Skill: Impact Hit", "Attack, HP, MP"],
        ["Gloves", "Dragon Lord / Nuakum Gloves", "Combat Speed, Perfect Chance, Attack · Skill: Assault Stance", "Combat Speed, Accuracy, Critical Hit", "Attack, HP, Crit"],
        ["Boots", "Dragon Lord / Nuakum Boots", "Move Speed, Perfect Chance, Attack · Skill: Determination", "Move Speed, Attack, Damage Tolerance", "Attack, HP, Crit"],
        ["Cloak", "Dragon Lord / Nuakum Cloak", "Double Chance, Attack, Critical Hit · Skill: Exploit Weakness", "Damage Tolerance, Accuracy, Critical Hit", "Attack, Crit, HP"],
        ["Necklace", "Splendent Dragon Lord Necklace (Enraged Kromede as stand-in)", "Combat Speed, Might, Precision, Attack · Skill: Rear Smite, Exploit Weakness", "Might, Combat Speed, Attack · Skill: Impact Hit", "Soulstones: Attack, Critical Hit, HP"],
        ["Earrings", "Splendent Dragon Lord Earrings", "Move Speed, Might, Precision, Attack · Skill: Rear Smite, Assault Stance", "Might, Accuracy, Attack · Skill: Revitalization Contract", "Attack, Critical Hit, HP"],
        ["Rings ×2", "Splendent Dragon Lord Ring", "Might, Precision, Attack, Crit · Skill: Heart Gore, Insignia Explosion, Quick Slice, Ambush", "Might, Accuracy, Attack, Crit · Skill: Quick Slice, Heart Gore", "Attack, Critical Hit, Accuracy"],
        ["Bracelets ×2", "Ascension Bracelet (transition: Abyssal Bracelet)", "God stats: Time, Destruction, Illusion, Wisdom", "Time, Illusion, Freedom, Life", "Soulstones: Attack, Critical Hit, HP"],
        ["Amulet", "Revelation Amulet (PvE) · Fierce Battle Amulet (PvP)", "Weapon Damage Boost 10 %, Perfect Chance 5 %", "PvP Damage Boost, Weapon Damage Boost 10 %", "–"],
        ["Belt · Runes", "Noble Belt · Clash Rune ×2", "Used by nearly all Global top players", "Same", "–"]
      ],
      misc: {
        pve: ["Wings: Talisra (46 % of Global top players); alternatives Nightmare and Dark Veil.", "Titles: Empty Closet (64.5 %) and Unbound by Genus (43.5 %).", "Manastones: Back Attack Damage Boost and Attack."],
        pvp: ["Wings: Talisra or Brawler.", "Titles: Empty Closet, Treading on White/Black Wings, Saint of Altgard/Verteron.", "Swap the amulet to Fierce Battle for PvP."]
      },
      stats: ["PvE order: Critical Hit (Quick Slice and Heart Gore no longer guarantee crits), Back Attack Damage Boost (manastone), Attack, Critical Damage Boost, Combat Speed", "Then Double Chance, Perfect Chance, Might, Attack Increase", "PvP order: Critical Hit and Accuracy for stuns and Heart Gore hits, then PvP Damage Boost and Back Attack Damage Boost", "Then HP, Damage Tolerance, Status Effect Resist (Azphel board), Move Speed"],
      ludra: ["Season 2 (16 Dec): new Heroic sets Ancient Spirit (110), Noble/Horned Dragon (118) and Splendent Noble/Horned Dragon (126) with a 6th Soul Binding line; best-in-slot lines per slot are in the Season 2 tab", "Content is gated by Combat Power now: Cradle of Nihility Normal 180k / Hard 220k, older Hard Expeditions 120k, Submerged Life Temple 180k–240k", "Superior Transfer moves Unique gear to Heroic (Unique Amp +5 → Heroic +20); Sync Stones work on both grades", "Nightmare solo mode: 50 % of Back Attack Damage Boost now also counts as Front Attack Damage Boost", "The pieces in the table above are your Season 1 base: keep their Soul Binding lines, they carry over by transfer"],
      open: "Slot-by-slot lines are our merge of the aion2-meta Global gear top 500, the aion2-guides.info Assassin page and the earlier build page: the item names are from the datasets, the extra lines per slot are derived. Splendent Wise or Ebony depends on faction (Elyos craft True/White/Wise, Asmodians Star/Dark/Ebony). No real damage tests exist between weapons.",
      bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits. Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: it is not documented."
    },

    /* ---------------- ARCANA ---------------- */
    arcana: {
      // [card, pveGod, pvpGod, actives, passives, note]
      cards: [
        ["Chalice", "Time [Siel]: Combat Speed (Vigor)", "Time [Siel]: Combat Speed (Vigor)", "Shadowstrike, Shadow Fall, Whirlwind Slice, Infiltrate, Defiance", "Determination, Apply Poison", "Combat Speed and Primal Vigor. Craft it first through Transmute and choose the skill line you need."],
        ["Parchment", "Life [Yustiel] (Vigor, 89 %) or Destiny [Marchutan] (Magic, 93 %)", "Life [Yustiel]: HP (Vigor, 93 %)", "Quick Slice, Heart Gore, Insignia Explosion", "–", "Only two of four lines selectable; leveling adds four random +1, target +2 per line."],
        ["Compass", "Death [Triniel] (Magic, 86 %)", "Freedom [Vaizel]: Accuracy (Vigor, 76 %)", "Storm Rampage, Ambush, Savage Roar (up to 16)", "–", "PvP switches to Vigor for Accuracy."],
        ["Mirror", "Wisdom [Lumiel] (Magic, 85 %)", "Illusion [Kaisinel]: Cooldown Reduction (Vigor, 51 %)", "–", "Rear Smite, Exploit Weakness, Impact Hit", "Illusion on the Mirror is a must according to the guide."],
        ["Bell", "Destruction [Zikel]: Attack (Magic, 97 %)", "Destruction (Magic, 96 %) or Justice [Nezekan] (Vigor, 60 %)", "–", "Assault Stance", "Compass and Bell have no hard requirements."]
      ],
      sets: [["Punishing Overture (new)", "+5 % PvE Damage Tolerance", "+100 PvE Attack, +5 % Boss Damage Boost at HP ≥ 70 %", "Season 2 PvE damage set"], ["Protected Soul (new)", "+5 % Restoration", "+10 % Status Effect Resist; 10,000 shield for 5 s at HP ≤ 30 % (2 min)", "Season 2 PvP / survival set"], ["Indomitable Dedication (new)", "+5 % PvP Damage Tolerance", "+50 % PvP Damage Tolerance and +1,000 Crit Resist for 5 s when CC’d (2 min 30 s)", "Season 2 anti-CC set"], ["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Season 2: only as the 2-piece next to 4× Punishing Overture"]],
      advice: "Season 2: 4× Punishing Overture (Compass, Bell, Mirror, Scales) + 2× Primal Vigor (Chalice, Parchment) for PvE; 4× Protected Soul + 2× Indomitable Dedication for PvP. Keep Heart Gore and Insignia Explosion at 20 via Parchment lines. Full card plan in the Season 2 tab.",
      globalNote: "Card god stats and skill lines below still apply. Season 2 adds the Scales card (KR top lines: Rear Smite, Assault Stance, Insignia Explosion, Heart Gore) and skill-line redistribution on +5 cards."
    },

    /* ---------------- PETS ---------------- */
    pets: {
      wheels: [
        ["Cogni", "Probably the first pick: Crit and Might scale Assassin damage.", "PvE Damage Boost 2–4 %", "PvE Tolerance", "Max-level bonus: HP +30, Crit +2, Might +1"],
        ["Fera", "Second pick: Accuracy for stuns and PvP.", "Weapon Damage Boost 1.5–3 %", "PvE Tolerance", "Max-level bonus: Accuracy +2, Dexterity +1, mount speed +3"],
        ["Natura", "Only when you have room: Precision and Crit Resist.", "PvE Damage Boost 2–4 %", "Endurance", "Max-level bonus: Stamina +9, Crit Resist +2, Precision +1"],
        ["Varian", "Not needed, except for the title Unbound by Genus.", "Front Attack Damage Boost 1.5–3 %", "Endurance", "Max-level bonus: Evasion +2, Constitution +1"],
        ["Special", "The only wheel with Double Chance in slot 4.", "Double Chance 1.5–3 %", "Damage Tolerance", "No owned effect"]
      ],
      slots: [["1 and 5", "Attack Bonus 8–16 (or Max Attack)", "Attack Bonus"], ["2 and 8", "HP Increase 0.8–1.6 %", "HP Increase"], ["3, 6 and 9", "Accuracy Bonus 20–40 or Critical Hit", "Critical Hit and Accuracy Bonus"], ["4", "Wheel line (see the cards)", "Wheel line"], ["7", "PvE Damage Tolerance 2–4 %", "Damage Tolerance"]],
      rolling: T.pets.rolling || ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8"],
      ranges: T.pets.ranges || [],
      conflict: "No pet list specific to the Assassin has been published. The slot values hold for damage classes in general (Aragon, aion2-guides.info) and the wheel order is derived from the owned effects. Pets are a late step on the way to 2,100. Pet levels and Genus Insight apply to all characters on the server, so pick lines that suit your main and your Assassin."
    },

    /* ---------------- PANTHEON ---------------- */
    pantheon: {
      pvpTitle: "PvP",
      unlock: T.pantheon ? T.pantheon.unlock : [],
      sources: T.pantheon ? T.pantheon.sources : [],
      items: T.pantheon ? T.pantheon.items : [],
      god: [
        ["Time", "Combat Speed", "1", "1", ""],
        ["Illusion", "Cooldown Reduction (more burst windows)", "2", "3", ""],
        ["Destruction", "Attack", "3", "–", ""],
        ["Wisdom", "Double Chance", "4", "–", ""],
        ["Freedom", "Accuracy", "–", "2", ""],
        ["Life", "HP", "–", "4", ""]
      ],
      conflict: "No source names best-in-slot Colossus, Statue or Artwork items for the Assassin. The god-stat order is derived from the god stats on top-player bracelets (Time, Destruction and Illusion at 100 %, Wisdom at 99 %). The item lists above are the general placements, not Assassin-specific. Choose pieces with two useful god stats, even at a lower grade. Statues are replaced, not upgraded.",
      later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
    },

    /* ---------------- DAEVANION ---------------- */
    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "The guide route for PvE costs 231 skill points in total (aion2-guides.info); each of Heart Gore, Storm Rampage, Quick Slice, Ambush and Insignia Explosion gains +4. Stage totals here are computed from the real layout; spend the remainder on cheap stat nodes along the way.",
      plans: {
        pve: [
          { t: "Core skill levels", d: "Heart Gore, Insignia Explosion, Quick Slice on every board.", targets: ["Heart Gore", "Insignia Explosion", "Quick Slice"] },
          { t: "Rotation skills", d: "Ambush, Storm Rampage and the passives that carry damage: Rear Smite, Exploit Weakness, Assault Stance.", targets: ["Ambush", "Storm Rampage", "Rear Smite", "Exploit Weakness", "Assault Stance"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Damage Boost, Crit Damage Boost, Multi-Hit Chance.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2], ["Multi-Hit Chance@U", 3]] },
          { t: "Utility and sustain", d: "Savage Roar, Determination, Impact Hit, Defiance, tolerance corners.", targets: ["Savage Roar", "Determination", "Impact Hit", "Defiance", ["Damage Tolerance@U", 2]] }
        ],
        pvp: [
          { t: "Core skill levels", d: "Heart Gore, Quick Slice, Insignia Explosion on every board.", targets: ["Heart Gore", "Quick Slice", "Insignia Explosion"] },
          { t: "Stun chain", d: "Shadowstrike, Shadow Fall, Whirlwind Slice and Impact Hit for the lock-down.", targets: ["Shadowstrike", "Shadow Fall", "Whirlwind Slice", "Impact Hit"] },
          { t: "Corners both ways", d: "Offensive and defensive corners: Damage Tolerance, Crit Damage Tolerance, Multi-Hit Resist next to Combat Speed, Cooldown Reduction, Damage Boost.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Escape and survival", d: "Defiance, Infiltrate, Flash Slice, Revitalization Contract, Apply Poison.", targets: ["Defiance", "Infiltrate", "Flash Slice", "Revitalization Contract", "Apply Poison"] }
        ],
        bf: [
          { t: "Core skill levels", d: "Heart Gore, Quick Slice, Insignia Explosion on every board.", targets: ["Heart Gore", "Quick Slice", "Insignia Explosion"] },
          { t: "Team-fight skills", d: "Shadowstrike, Shadow Fall, Whirlwind Slice (stun and area), Impact Hit.", targets: ["Shadowstrike", "Shadow Fall", "Whirlwind Slice", "Impact Hit"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Reach and survival", d: "Infiltrate, Defiance, Flash Slice, Revitalization Contract.", targets: ["Infiltrate", "Defiance", "Flash Slice", "Revitalization Contract"] }
        ]
      },
      azphel: {
        pvp: [
          { t: "Tolerance and chance", d: "aion2vault: eight 4-point corners (PvP Damage Boost / Tolerance), one board of 162 points plus 6 Status Effect Chance nodes. Take PvP Damage Tolerance before Damage Boost on the corners; Status Effect Chance feeds the stun chain.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Chance", 3]] },
          { t: "Damage corners", d: "PvP Damage Boost corners, then the remaining chance nodes.", targets: [["PvP Damage Boost@U", 4], ["Status Effect Chance", 3]] }
        ]
      },
      skip: { pve: ["Flash Slice", "Infiltrate", "Max MP", "Heightened Sixth Sense", "Ambush Stance"], pvp: ["Storm Rampage", "Savage Roar", "Max MP", "Heightened Sixth Sense", "Ambush Stance"], bf: ["Storm Rampage", "Savage Roar", "Max MP", "Heightened Sixth Sense", "Ambush Stance"] },
      ariel: Object.assign({}, T.daevanion.ariel, {
        order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content", "Critical Hit nodes first while below the 50 % cap (Quick Slice and Heart Gore lost their guaranteed crits), then PvE Attack and Boss Attack pairs", "Damage Tolerance corners and Boss Damage Tolerance only for hard bosses (aion2vault: skip them otherwise)", "Max MP nodes: skip unless a path forces you through them"]
      }),
      later: ["Marchutan board arrived on Global on 16 Dec (stats only, own pool): route in the Season 2 tab", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
    },

    /* ---------------- SOURCES ---------------- */
    sources: [
      ["Official", "NC · Patch Notes 16 Dec 2026 (Season 2, Global)", "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2"],
      ["KR", "aion2tool.com · Assassin top-200 statistics (16 Dec 2026)", "https://aion2tool.com/statistics/jobstats/assassin"],
      ["KR", "Inven Assassin board · post-rework cycle and macros (Nov–Dec 2026)", "https://www.inven.co.kr/board/aion2/6449/26142"],
      ["Global", "aion2-guides.info · Assassin (Arthars Gaming, XifanGG, AlanStriker, Keyba, aLuckyRO, Grobs, TitanTheF), upd. 31 Oct 2026", "https://aion2-guides.info/en/assassin"],
      ["Global", "aion2-meta.com · Assassin: KR top 7,008 (1 Nov), Global top 57 skill sheets and top 500 gear (3 Nov)", "https://aion2-meta.com/guides/assassin"],
      ["Global", "aion2vault · Assassin PvP build: arena and battleground stigma presets, Azphel route", "https://aion2vault.com/builds/assassin-pvp/"],
      ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
      ["Global", "Metabot · Assassin leveling build and stigma guide", "https://metabot.gg/en/aion-2/guides/stigma-guide"],
      ["TW", "Arthars Gaming (Taiwan server) · PvE setup, as listed on aion2-guides.info", "https://aion2-guides.info/en/assassin"],
      ["KR", "AION2CAL data via aion2-meta.com: skill, stigma and arcana usage of the Korean top players", "https://aion2-meta.com/guides/assassin"],
      ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
      ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
      ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
      ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
      ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
      ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
      ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
    ],
    sourceNotes: ["Taiwanese data: only Arthars Gaming’s PvE setup is included; no separate TW dataset was available on 3 Nov 2026.", "Pets and Pantheon have no Assassin-specific source; those tabs are marked as derived.", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
  };
})();
