/* Spiritmaster content. Same structure as the other class files.
   Status flags used in the UI: ok = published by a guide / dataset, derived = our own merge, unv = not verified / unknown.
   Sources: thegameswiki skill data (Global client, 18 Sep 2026 snapshot), gamerblurb build guide, allthings.how macro and rank guide, gamewith.ai planner. No aion2-guides.info or aion2-meta page could be loaded. */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {}, pantheon: {} };

  window.AION_CLASSES.spiritmaster = {
    name: "Spiritmaster",
    tagline: "Summoner with four elemental spirits. Spirit specials fill the Four Elements state, Elemental Fusion spends it, and Summon: Ancient Spirit fires its special on a timer.",
    updated: "2026-11-25",
    modes: {
      pve: { label: "PvE", intro: "Keep all spirits out, buff, then run one macro: Spirit’s Benediction, Flame Blessing, Cold Shock, Earth Spirit twice, Elemental Fusion. Elemental Fusion needs four different spirit specials to build the Four Elements state.",
        facts: [["14", "Elemental Fusion unlocks at skill level 14"], ["10+4", "Elemental Fusion rank in the allthings build"], ["15", "Goal level for Summon: Ancient Spirit"], ["4", "Stigma slots on Global"]],
        loop: ["Summon Fire, Water and Earth Spirit (Wind Spirit only until Ancient Spirit reaches 15), then buff", "One-press macro: Enhance: Spirit’s Benediction, Flame Blessing, Cold Shock, Summon: Earth Spirit ×2, Elemental Fusion; 10 ms between entries (about 40 ms on high ping)", "Summon: Ancient Spirit fires its special at once, then every 7 attacks (5 at 15 ranks)", "Combat line by hand: Elemental Fusion, Dimensional Control, Jointstrike: Curse, Combustion", "Jointstrike: Destructive Attack cannot be macroed: keep it on its own button", "Never a mouse macro: NCSoft bans for that"] },
      pvp: { label: "PvP", intro: "Control and sustain: Defiance first, then Cold Shock, Jointstrike: Curse, Combustion and Soul’s Cry. Status Effect Chance and PvP Accuracy lead the stat order. Spirit’s Benediction, Ancient Spirit, Command: Proxy and Seize Magic are the published bar.",
        facts: [["Defiance", "Skill priority #1 for PvP"], ["Accuracy", "First PvP stat (PvP Accuracy)"], ["−70 %", "Incoming healing during Corrode (Lv 15)"], ["4", "Stigma slots on Global"]],
        loop: ["Open with Jointstrike: Curse and Combustion, keep the Corrode debuff on the target", "Seize Magic strips buffs (up to 3 at Lv 5, up to 5 at Lv 15) and seals at Lv 10", "Command: Proxy puts a decoy in front of you; swap it for Corrode against healers", "Cold Shock and Soul’s Cry for control, Defiance to break the first hard crowd control", "Spirits fight on their own: keep them alive and recast when they drop"] },
      bf: { label: "Battlefield", intro: "Battlefield (Arena of Tactics) is the 10v10 objective mode. Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork. No Spiritmaster Battlefield guide exists; this build is derived from the PvP build.",
        facts: [["10v10", "Push the Shard Catalyst, 10 min limit"], ["10 s", "Respawn timer"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
        loop: ["Keep spirits up and fight from the second line", "Seize Magic on whoever carries the Catalyst push", "Cry of Terror and Magic Block as the control window", "Defiance to leave a collapsing fight", "Respawn is 10 s: trade if it keeps the Catalyst contested"] }
    },

    /* ---------------- SKILLS ---------------- */
    skills: {
      patch: ["Earth Tremor (Cold Shock specialty): fewer stacks but more Attack per stack, up to +10 % in total, and buff-removal skills no longer strip it. Sources differ on the split (10 % × 1 or 5 % × 2); either way you reach the full bonus much faster, so the specialty is now a solid PvE pick.", "Element Unification: Critical Damage Boost is now 5.5 % at Lv 1, +0.5 % per level (15 % at Lv 20), applied at once instead of stacking. Level it earlier than before.", "Fifth stigma slot: see the Stigmas tab."],
      // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
      active: [
        ["Elemental Fusion", "10+4", "–", ["Lv 8: AoE skill variant, delayed extra damage or +10 all-element boost (allthings: extra damage after 3 s)", "Lv 12: charge variant, up to +200 % damage", "Lv 16: 25 % chance to regain Four Elements"], [], "Spends the Four Elements state. Top of the PvE list on gamerblurb and allthings. Use the AoE variant only for pack farming."],
        ["Combustion", "10+2", "16–20", ["Lv 8: −20 % MP cost (alternative: up to +12 % damage vs few targets)", "Lv 12: +20 % Skill Speed (later option)", "Lv 16: adds the Ashy Call chain"], ["Lv 8: up to +12 % damage vs few targets", "Lv 12: +20 % Skill Speed"], "Rings can add levels here. Fourth on the PvP list."],
        ["Summon: Fire Spirit", "8+2", "–", ["Lv 8: +20 % spirit Crit damage or 10 % skill chance on attack (allthings: 10 % recast on the spirit’s hit)", "Lv 12: 5 % Knockdown (3 s)", "Lv 16: +20 % spirit stats"], [], "The main offensive spirit. Rings can add levels."],
        ["Cold Shock", "10+2", "16–20", ["Lv 8: +20 % MP restored (alternatives: 1 % HP absorbed, +50 % multi-hit)", "Lv 12: Attack up on Earth Tremor landing, up to +10 % (25 Nov: fewer, larger stacks, not dispellable)", "Lv 16: 10 % chance to remove a buff"], ["Lv 8: +20 % MP restored", "Lv 12: up to +10 % Attack on Earth Tremor"], "Second on the PvP list; the MP engine in PvE."],
        ["Summon: Water Spirit", "8+2", "–", ["Lv 8: 10 % skill chance on attack (or −50 % MP cost, +10 % spirit Attack)", "Lv 12: 5 % Root (2 s)", "Lv 16: +20 % spirit stats"], [], "Supports MP and keeps Fusion cycles moving."],
        ["Summon: Earth Spirit", "8+2", "–", ["Lv 8: 10 % skill chance on attack (or −50 % MP cost, damage tolerance for the spirit)", "Lv 12: 5 % chance to restore spirit HP", "Lv 16: +20 % spirit stats"], [], "Durability, especially solo. Pressed twice in the macro."],
        ["Summon: Wind Spirit", "8+2", "–", ["Lv 8: 10 % skill chance on attack (or +20 % spirit Crit)", "Lv 12: 5 % Attack Speed reduction (10 s)", "Lv 16: +20 % spirit stats"], [], "allthings drops it for Ancient Spirit once that reaches 15 ranks. Lower priority at endgame."],
        ["Jointstrike: Curse", "10+2", "16–20", ["Lv 8: +2 s Curse duration (alternatives: +50 % multi-hit, mobile skill)", "Lv 12: −2 s cooldown", "Lv 16: ignores Block and Evasion, always Critical"], ["Lv 8: +2 s Curse duration", "Lv 12: −2 s cooldown", "Lv 16: ignores Block and Evasion, always Critical"], "Third on the PvP list."],
        ["Dimensional Control", "10+2", "–", ["Lv 8: +50 % multi-hit chance (or +20 % Slow, delayed extra damage)", "Lv 12: pulls in nearby targets", "Lv 16: 30 % Root (3 s)"], [], "allthings takes delayed extra damage (after 3 s) and +50 % Multi-Hit."],
        ["Defiance", "8", "16–20", ["Lv 8: restores 20 % HP (alternatives: 1000 Stamina, Curse of Despair chain)", "Lv 12: +2 s Tenacity", "Lv 16: +50 % PvE / +25 % PvP tolerance during Tenacity"], ["Lv 8: restores 20 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +25 % PvP tolerance during Tenacity"], "Breaks crowd control. First on the PvP list."],
        ["Soul’s Cry", "3", "16", ["No specialty needed in PvE"], ["Lv 8: +50 % multi-hit or mobile", "Lv 12: −10 s cooldown", "Lv 16: +2 s Fear duration"], "Fifth on the PvP list; allthings keeps it at level 3."],
        ["Rapid Scattershot", "10", "skip", ["Lv 8: absorbs 5 % HP"], [], "World boss only; low priority."]
      ],
      passive: [
        ["Spirit Strike", "1st", "mid", "Top priority (allthings: 10+4). The allthings and gamerblurb guides both name it first."],
        ["Mental Focus", "1st", "high", "Highest priority on gamerblurb for PvE; allthings keeps it at 1+3 and calls it PvP only."],
        ["Consecutive Countercurrent", "2nd", "–", "allthings: 10+2."],
        ["Element Unification", "next", "–", "Next after the two top passives (gamerblurb). Since 25 Nov it gives 5.5 % Critical Damage Boost at Lv 1, +0.5 % per level (15 % at Lv 20) without stacking, so it pays off at low gear too."],
        ["Spirit Revitalization", "next", "–", "allthings: 10."],
        ["Spirit’s Descent", "next", "–", "allthings: 10; Ancient Spirit Lv 10 multiplies its chance and damage."],
        ["Spirit Communion", "points", "–", "allthings: 9+1; Spirit’s Benediction Lv 15 multiplies its chance and healing."],
        ["Spirit Protection", "points", "high", "Defensive and PvP only on gamerblurb; allthings: 10+1."],
        ["Revitalization Contract", "points", "high", "PvP only (1+1 on allthings)."],
        ["Corrode", "1", "–", "Stays at 1 until strong yellow gear; the Corrode stigma applies it."]
      ],
      levelOrder: "Leveling (gamerblurb): Elemental Fusion, Combustion, Fire Spirit, Cold Shock, Water Spirit, Jointstrike: Curse, Dimensional Control, Earth Spirit. Specialty slots open at skill level 8 (three options), 12 and 16. Keep separate presets for PvE and PvP.",
      passiveNote: "Passives have no specialties. Spirit Strike and Mental Focus first.",
      bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Defiance with the HP restore and Soul’s Cry for control are the picks that matter in a team fight.", "Spirits die in big fights: Command: Proxy and Earth Spirit’s HP restore keep your damage up."]
    },

    /* ---------------- STIGMAS ---------------- */
    stigmas: {
      cost: [[5, 5], [10, 15], [15, 35], [20, 75]],
      effects: {
        "Summon: Ancient Spirit": [["5", "+10 % Attack"], ["10", "Spirit’s Descent chance and damage ×1.5"], ["15", "Uses its skill after 5 basic attacks"], ["20", "+20 % stats"]],
        "Enhance: Spirit’s Benediction": [["5", "Heals 10 % Max HP on cast"], ["10", "Spirit Strike boost ×1.5"], ["15", "Spirit Communion chance and healing ×1.5"], ["20", "+25 % PvE / +12.5 % PvP boost and tolerance"]],
        "Flame Blessing": [["5", "+100 Accuracy"], ["10", "+100 Critical Hit"], ["15", "+10 % Critical Damage"], ["20", "−50 % extra damage cooldown"]],
        "Jointstrike: Corrode": [["5", "+15 % spirit damage taken during Corrode"], ["10", "−20 % Combat Speed (10 s)"], ["15", "−70 % incoming healing during Corrode"], ["20", "+10 s Corrode duration"]],
        "Siphon": [["5", "+20 % Skill Speed"], ["10", "+5 % HP absorbed"], ["15", "Shield of 30 % Max HP for 30 s"], ["20", "Stun (3 s) on hit"]],
        "Command: Proxy": [["5", "+2 s duration"], ["10", "Higher PvP tolerance for the spirit"], ["15", "Spirit Protection ×1.5"], ["20", "Spirit HP regeneration"]],
        "Seize Magic": [["5", "Removes up to 3 buffs"], ["10", "Seal (5 s) when removing 3 or more buffs"], ["15", "Removes up to 5 buffs"], ["20", "−30 s cooldown"]],
        "Jointstrike: Destructive Attack": [["5", "Up to +200 % Charge damage"], ["10", "+30 % Skill Speed"], ["15", "Critical on hit"], ["20", "Resets Curse and Corrode cooldowns"]],
        "Cry of Terror": [["5", "Root (5 s) on hit"], ["10", "Up to +20 % damage vs more targets"], ["15", "+2 s Fear"], ["20", "+20 % Fear chance"]],
        "Magic Block": [["5", "Root (5 s) on hit"], ["10", "−1000 enemy Max Stamina (5 s)"], ["15", "+2 s Seal"], ["20", "+25 % Seal chance"]],
        "Cursed Cloud": [["5", "−1000 enemy Max Stamina during DoT"], ["10", "−20 % PC Max HP during DoT"], ["15", "+10 s DoT"], ["20", "−30 % Status Effect Resist during DoT"]],
        "Kaisinel’s Power": [["5", "+150 Block and Evasion"], ["10", "+15 % Status Effect Resist"], ["15", "+150 Accuracy"], ["20", "+15 % Status Effect Chance"]],
        "Assault Terror": [["5", "+20 % caster Attack (5 s)"], ["10", "500 MP damage on hit"], ["15", "+10 m range"], ["20", "+20 % Fear chance"]]
      },
      loadouts: {
        pve: [
          { id: "dps", title: "Damage · Ancient Spirit", order: ["Summon: Ancient Spirit", "Enhance: Spirit’s Benediction", "Flame Blessing", "Jointstrike: Corrode", "Jointstrike: Destructive Attack"], status: "ok", why: "gamerblurb PvE bar. allthings levels: Ancient Spirit 5 now with a goal of 15, Flame Blessing 7, Spirit’s Benediction 5, Corrode 5. Ancient Spirit at 15 also cuts its special to every 5 attacks. Siphon is the leveling stand-in for Flame Blessing until survival feels comfortable. Fifth slot (25 Nov patch): Jointstrike: Destructive Attack, stagger hit on its own button.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 5, 7, 5, 5]), row([15, 10, 10, 5, 10]), row([20, 15, 10, 10, 10])] },
          { id: "stag", title: "Alternative · Destructive Attack", order: ["Summon: Ancient Spirit", "Enhance: Spirit’s Benediction", "Flame Blessing", "Jointstrike: Destructive Attack", "Jointstrike: Corrode"], status: "ok", why: "gamerblurb: Jointstrike: Destructive Attack for stagger-focused encounters. It cannot be placed in the macro, so it takes its own button. Fifth slot (25 Nov patch): Jointstrike: Corrode, spirit damage taken up.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 5, 7, 10, 5]), row([15, 10, 10, 10, 10])] }
        ],
        pvp: [
          { id: "duel", title: "Control and buff stripping", order: ["Summon: Ancient Spirit", "Enhance: Spirit’s Benediction", "Command: Proxy", "Seize Magic", "Jointstrike: Corrode"], status: "ok", why: "gamerblurb PvP bar. Swap Proxy for Corrode against healers (Lv 15: −70 % incoming healing). No levels are published: Seize Magic Lv 10 seals when it strips 3 or more buffs, Proxy Lv 10 adds PvP tolerance for the spirit. Fifth slot (25 Nov patch): Jointstrike: Corrode, −70 % incoming healing at Lv 15, no longer a swap.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 10, 15, 10]), row([20, 15, 15, 15, 10])] }
        ],
        bf: [
          { id: "bf", title: "10v10 control", order: ["Summon: Ancient Spirit", "Enhance: Spirit’s Benediction", "Command: Proxy", "Seize Magic", "Jointstrike: Corrode"], status: "unv", why: "Derived from the PvP bar. Gear is equalized, so stigma levels matter more. Fifth slot (25 Nov patch): Jointstrike: Corrode, cut enemy healers.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 10, 10, 10])] },
          { id: "bf2", title: "Alternative · Corrode", order: ["Summon: Ancient Spirit", "Enhance: Spirit’s Benediction", "Jointstrike: Corrode", "Seize Magic", "Command: Proxy"], status: "unv", why: "Corrode instead of Proxy to cut enemy healers. Unproven in Battlefield. Fifth slot (25 Nov patch): Command: Proxy, decoy back in.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 15, 10, 10])] }
        ]
      },
      shardNotes: ["25 Nov patch: five slots. New Stigma Shard sources add 50 shards; Nightmare and Shugo Festival shop limits rise from 35 to 50 per character; Wind Breeze Merchants (Special tab) sell 20 more at 250,000 Kina each. The fifth slot’s unlock level is not given in the patch notes.", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375.", "Slots unlock at Lv 22, 27, 32 and 37.", "Stigma shards come from Abyss, Nightmare and Shugo shops plus a few from levels and story."],
      later: ["Slot 6 (KR/TW only so far; Global got slot 5 on 25 Nov 2026)", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW only so far): e.g. Cry of Terror −30 s cooldown, Seize Magic ignores Block and Evasion at 25", "Cursed Cloud, Kaisinel’s Power, Assault Terror and Magic Block are in no published bar"]
    },

    /* ---------------- GEAR ---------------- */
    gear: {
      intro: "The Spiritmaster wields an Orb. No Global top-player gear table exists for this class in the sources we could load, so item names are not listed; the stat lines come from gamerblurb and allthings. Treat every line here as unverified until a Spiritmaster gear sample is published.",
      pvpLabel: "PvP",
      // [slot, item, pve, pvp, extras]
      rows: [
        ["Orb", "End-game weapon of your faction (unverified)", "Combat Speed, Damage Boost, Weapon Damage Boost, lines that add active-skill levels", "PvP Accuracy, Status Effect Chance, HP, PvP Damage Tolerance", "Attack, Critical Hit, HP, Weapon Damage Boost"],
        ["Armor pieces and Cloak", "End-game set (unverified)", "Accuracy, Attack, Cooldown Reduction, Combat Speed, Damage Boost", "HP, PvP Damage Tolerance, Status Effect Resist", "Attack, Critical Hit, HP, MP"],
        ["Necklace, Earrings", "End-game set (unverified)", "Accuracy, Attack, Cooldown Reduction", "PvP Accuracy, Status Effect Chance", "Attack, Critical Hit, HP, MP"],
        ["Rings ×2", "End-game set (unverified)", "Skill levels: Elemental Fusion, Combustion, Fire Spirit", "Skill levels as on the left, then HP", "Attack, Critical Hit, HP, Accuracy Bonus"],
        ["Bracelets, Amulet, Belt, Runes", "End-game accessories (unverified)", "Attack Boost, Cooldown Reduction", "PvP Damage Boost, HP", "–"]
      ],
      misc: {
        pve: ["PvE stat order (gamerblurb): Accuracy, Cooldown Reduction, Combat Speed, Damage Boost, Critical Damage, Perfect Chance, Attack, Multi-Hit.", "allthings: Accuracy, Attack Boost, Cooldown Reduction, then Critical Hit Rate once gear is strong; armor and health lowest.", "Corrode stays low until you have strong yellow gear; Element Unification is worth levels earlier since the 25 Nov buff."],
        pvp: ["PvP stat order (gamerblurb): PvP Accuracy, Status Effect Chance, HP and PvP Damage Tolerance, Status Effect Resist, PvP Damage, then offensive stats."]
      },
      stats: ["Leveling stat order: Accuracy as needed, Attack, Damage Boost, Combat Speed, MP stability", "Critical Hit cap: 50 % on Global", "No numeric Accuracy target is published for the Spiritmaster"],
      ludra: ["25 Nov update (Global): fifth stigma slot; 50 new Stigma Shards (Bound) across new sources; Nightmare and Shugo Festival shop shard limits 35 → 50; Wind Breeze Merchants sell 20 shards at 250,000 Kina; Sync Stones from Transcendence Season Missions 3 → 12 per week (4 per ‘Way of the Transcended’ step); new daily dungeon Crobakhi’s Secret Depository (Kina, shares entries with the other daily dungeons); World Market and World Exchange (20 % fee); Abyss Corridor portal for the losing faction (−30 % Abyss Points); event Corroded Decontamination Facility (boss Bargott, item level 2,100, 7 runs a week, until 16 Dec).", "11 Nov update (Global): Ludra now gives 2 hours per run (Normal and Hard) and a weaker Fusion Reactor; Fire Temple and Ferocious Horn Den get Hard mode at item level 2,800; consumables last 10 minutes and survive death. No class changes were found in the Global notes of 4 or 11 Nov.", "Sanctuary Raid: Ludra (Global, 4 Nov 2026): Normal needs item level 2,800, Hard needs 3,000. Both open from day one.", "Early-access Ludra gear returns on 4 Nov with upgrade materials refunded.", "Global gear carries one line fewer than KR/TW and can roll Might, Precision and Combat Speed."],
      open: "Everything on this tab except the stat priorities is unverified: the sources list no item names, shares or numeric targets for the Spiritmaster. The stat priorities come from gamerblurb and allthings (neither gives numbers).",
      bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits. Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: it is not documented."
    },

    /* ---------------- ARCANA ---------------- */
    arcana: {
      // [card, pveGod, pvpGod, actives, passives, note]
      cards: [
        ["Chalice (Grail)", "Not published", "–", "Elemental Fusion", "–", "Pick the card that lifts a skill over its next breakpoint (gamerblurb)."],
        ["Parchment", "Not published", "–", "Fire Spirit, Combustion", "–", "Skill priority from gamerblurb, card assignment is our guess."],
        ["Compass", "Not published", "–", "Cold Shock", "–", "Skill priority from gamerblurb, card assignment is our guess."],
        ["Bell", "Not published", "–", "–", "Spirit Strike", "Passive line; card assignment is our guess."],
        ["Mirror", "Not published", "–", "–", "Mental Focus", "Passive line; card assignment is our guess."]
      ],
      sets: [["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Chalice and Parchment on Global"], ["Magic Armor", "Restores 1,500 MP at MP ≤ 20 % (30 s)", "+1,000 PvE Defense at MP ≥ 50 %", "The KR Magic cards (Bell, Compass, Mirror)"]],
      advice: "gamerblurb: prioritize cards for Elemental Fusion, Fire Spirit, Combustion, Cold Shock, Mental Focus and Spirit Strike. A low-rarity card that hits a skill breakpoint can beat a rarer card with irrelevant bonuses. No god stats or card-to-slot assignment is published for this class. Arcana come from Transcendence stage 4 and are RNG-based. Item level per card: Common 20, Rare 40, Epic 60, Unique 80.",
      globalNote: "No Spiritmaster-specific arcana usage sample was found. The set bonuses are the general Primal Vigor and Magic Armor ones. All cards are replaced in Season 2."
    },

    /* ---------------- PETS ---------------- */
    pets: {
      wheels: [
        ["Cogni", "Crit and Might scale spirit and Fusion damage.", "PvE Damage Boost 2–4 %", "PvE Tolerance", "Max-level bonus: HP +30, Crit +2, Might +1"],
        ["Natura", "Precision and Crit Resist; helps hold the 50 % Crit cap.", "PvE Damage Boost 2–4 %", "Endurance", "Max-level bonus: Stamina +9, Crit Resist +2, Precision +1"],
        ["Fera", "Accuracy: the first stat for both PvE and PvP.", "Weapon Damage Boost 1.5–3 %", "PvE Tolerance", "Max-level bonus: Accuracy +2, Dexterity +1, mount speed +3"],
        ["Varian", "HP and Evasion for survival in PvP.", "Front Attack Damage Boost 1.5–3 %", "Endurance", "Max-level bonus: Evasion +2, Constitution +1"],
        ["Special", "The only wheel with Double Chance in slot 4.", "Double Chance 1.5–3 %", "Damage Tolerance", "No owned effect"]
      ],
      slots: [["1 and 5", "Attack Bonus 8–16 (or Max Attack)", "Attack Bonus"], ["2 and 8", "HP Increase 0.8–1.6 %", "HP Increase"], ["3, 6 and 9", "Critical Hit or Accuracy Bonus 20–40", "Critical Hit and Accuracy Bonus"], ["4", "Wheel line (see the cards)", "Wheel line"], ["7", "PvE Damage Tolerance 2–4 %", "Damage Tolerance"]],
      rolling: T.pets.rolling || ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8"],
      ranges: T.pets.ranges || [],
      conflict: "The “pets” in the Spiritmaster guides are your four spirits, not Genus. No Spiritmaster source covers Genus wheels. The slot values hold for damage classes in general (Aragon, aion2-guides.info), and the Accuracy emphasis follows the class’s stat priority: that is our derivation. Pet levels and Genus Insight apply to all characters on the server."
    },

    /* ---------------- PANTHEON ---------------- */
    pantheon: {
      pvpTitle: "PvP",
      unlock: T.pantheon.unlock || [],
      sources: T.pantheon.sources || [],
      items: T.pantheon.items || [],
      god: [
        ["Freedom", "Accuracy", "1", "1", ""],
        ["Time", "Combat Speed", "2", "–", ""],
        ["Illusion", "Cooldown Reduction", "3", "–", ""],
        ["Destruction", "Attack", "4", "–", ""],
        ["Life", "HP", "–", "2", ""],
        ["Wisdom", "Double Chance", "–", "3", ""]
      ],
      conflict: "No Spiritmaster source covers the Pantheon. The order follows the class’s stat priority: Accuracy first, then Combat Speed, Cooldown Reduction and Attack (PvE); Accuracy, HP and Double Chance for PvP. Both are derived. The item lists above are the general placements, not Spiritmaster-specific. Statues are replaced, not upgraded.",
      later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
    },

    /* ---------------- DAEVANION ---------------- */
    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "allthings: Nezekan gives Combat Speed +2.5 % at the top-left and bottom-left corners and +1 ranks to Jointstrike: Curse and Combustion along those paths; Zikel gives Damage Boost +5 % at the right corners; on Vaizel the Critical node is only worthwhile with strong yellow gear. Stage totals here are computed from the real layout.",
      plans: {
        pve: [
          { t: "Core skill levels", d: "Elemental Fusion, Combustion, Fire Spirit, Cold Shock, Jointstrike: Curse on every board (gamerblurb PvE order).", targets: ["Elemental Fusion", "Combustion", "Summon: Fire Spirit", "Cold Shock", "Jointstrike: Curse"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Damage Boost, Crit Damage Boost, Multi-Hit Chance.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2], ["Multi-Hit Chance@U", 3]] },
          { t: "Top passives", d: "Spirit Strike, Mental Focus, Element Unification, Spirit Revitalization.", targets: ["Spirit Strike", "Mental Focus", "Element Unification", "Spirit Revitalization"] },
          { t: "Spirits and filler", d: "Dimensional Control, Water Spirit, Earth Spirit, Consecutive Countercurrent.", targets: ["Dimensional Control", "Summon: Water Spirit", "Summon: Earth Spirit", "Consecutive Countercurrent"] }
        ],
        pvp: [
          { t: "Core skill levels", d: "Defiance, Cold Shock, Jointstrike: Curse, Combustion, Soul’s Cry (gamerblurb PvP order).", targets: ["Defiance", "Cold Shock", "Jointstrike: Curse", "Combustion", "Soul's Cry"] },
          { t: "Passives and survival", d: "Mental Focus, Revitalization Contract, Spirit Protection, Spirit Strike.", targets: ["Mental Focus", "Revitalization Contract", "Spirit Protection", "Spirit Strike"] },
          { t: "Corners both ways", d: "Offensive and defensive corners: Damage Tolerance, Crit Damage Tolerance, Multi-Hit Resist next to Combat Speed, Cooldown Reduction, Damage Boost.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Elemental Fusion, Summon: Fire Spirit, Spirit Revitalization.", targets: ["Elemental Fusion", "Summon: Fire Spirit", "Spirit Revitalization"] }
        ],
        bf: [
          { t: "Core skill levels", d: "Defiance, Cold Shock, Jointstrike: Curse, Combustion.", targets: ["Defiance", "Cold Shock", "Jointstrike: Curse", "Combustion"] },
          { t: "Team-fight passives", d: "Spirit Protection, Revitalization Contract, Mental Focus, Spirit Revitalization.", targets: ["Spirit Protection", "Revitalization Contract", "Mental Focus", "Spirit Revitalization"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Soul’s Cry, Spirit Strike, Elemental Fusion.", targets: ["Soul's Cry", "Spirit Strike", "Elemental Fusion"] }
        ]
      },
      azphel: {
        pvp: [
          { t: "Accuracy and chance first", d: "Azphel adds PvP Damage Boost and Tolerance on the 4-point corners and Status Effect Chance / Resist on the 3-point nodes. The class’s PvP stat order opens with PvP Accuracy and Status Effect Chance, then HP and Tolerance.", targets: [["Status Effect Chance", 3], ["PvP Damage Tolerance@U", 4]] },
          { t: "Damage and resist", d: "PvP Damage Boost corners, then Status Effect Resist.", targets: [["PvP Damage Boost@U", 4], ["Status Effect Resist", 3]] }
        ]
      },
      skip: { pve: ["Rapid Scattershot", "Soul's Cry", "Revitalization Contract", "Spirit Protection", "Max MP"], pvp: ["Rapid Scattershot", "Corrode", "Max MP"], bf: ["Rapid Scattershot", "Corrode", "Max MP"] },
      ariel: Object.assign({}, T.daevanion.ariel, {
        order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content", "Critical Hit nodes: take them only while below the 50 % cap", "PvE Attack and Boss Attack pairs", "Damage Tolerance corners only for hard bosses; Max MP nodes only when a path forces you through them"]
      }),
      later: ["Marchutan board: orange Weapon Damage Boost/Tolerance (KR; not on the Global board list)", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
    },

    /* ---------------- SOURCES ---------------- */
    sources: [
      ["Global", "thegameswiki.com · Spiritmaster skills (Global client data, 18 Sep 2026: every active, stigma and passive with specializations)", "https://thegameswiki.com/aion-2/wiki/spiritmaster-skills"],
      ["Global", "gamerblurb · Spiritmaster build guide: PvE, PvP, leveling (priorities, stigma bars, stat order)", "https://gamerblurb.com/guides/aion-2-spiritmaster-build-guide-pve-pvp-leveling-global"],
      ["Global", "allthings.how · Spiritmaster build, macro setup and Elemental Fusion rotation (ranks, macro, stigma levels)", "https://allthings.how/aion-2-spiritmaster-build-macro-setup-and-elemental-fusion-rotation/"],
      ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
      ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
      ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
      ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
      ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
      ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
      ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
      ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
    ],
    sourceNotes: ["Thinner than the first classes: the aion2-guides.info and aion2-meta Spiritmaster pages could not be loaded, so there are no KR usage percentages and no gear table. Those parts are marked unverified or derived.", "No Spiritmaster source covers Battlefield, Genus pets, Arcana god stats or the Pantheon: Battlefield is derived from the PvP build, the rest is marked derived.", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
  };
})();
