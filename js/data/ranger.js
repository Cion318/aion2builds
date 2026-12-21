/* Ranger content. Same structure as the other class files.
   Status flags used in the UI: ok = published by a top-player guide / dataset, derived = our own merge, unv = not verified / unknown */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {}, pantheon: {} };

  window.AION_CLASSES.ranger = {
    name: "Ranger",
    tagline: "Bow kiter with about 20 m reach on nearly every skill. Marking Shot sets up a fully charged Deadshot, Tempest Shot and Drill Dart fill the macro, and Snipe on left click keeps MP up.",
    updated: "2026-11-25",
    modes: {
      pve: { label: "PvE", intro: "Open with Marking Shot (Precision: +300 Critical Hit, +35 % Deadshot damage), buff, then a fully charged Deadshot. Hold Snipe on left click and the macro on right click for the whole fight.",
        facts: [["20", "Target level: Deadshot, Gale Arrow"], ["~20 m", "Reach of nearly every skill"], ["97 %", "Vaizel’s Authority, Global top players"], ["4", "Stigma slots on Global"]],
        loop: ["Open with Marking Shot, then the buffs, then a fully charged Deadshot (always charge it fully)", "Hold Snipe on left click: it restores the MP that Tempest Shot spends", "Right click runs the macro: Gale line, then the Drill line pressed twice (more Tempest Shot casts)", "Recast Marking Shot when about 1 s of Precision remains", "Rebuff when the buffs come back, unless the boss is about to leave or die", "Use the in-game macro in AION 2 control mode, not AION 1. Never a mouse macro: NCSoft bans for that"] },
      pvp: { label: "PvP", intro: "Kite and control: Deadshot, Burst Arrow and Defiance to 20, Gale Arrow for the PvP Damage Boost, with stealth, a stun and nature’s cleanse in the stigma bar. Tier B in KR; the PvP guide material is Korean (땅우양, 히요리).",
        facts: [["B", "PvP tier (aion2-meta)"], ["82 %", "Deadshot at Lv 20+, KR PvP top"], ["20", "Deadshot, Burst Arrow, Defiance"], ["4", "Stigma slots on Global"]],
        loop: ["Stay at range: Snare Shot (slow, root at 16) and Gale Arrow (knock back, mobile) keep melee off you", "Marking Shot ignores Block and Evasion and lands as a crit at 16", "Burst Arrow and Deadshot as the damage window; Snipe and Tempest Shot need only two specializations", "Ambush Kick (stun) and Stealth to reset the fight; Mother Nature’s Breath clears DoTs", "Defiance breaks the first hard CC (Tenacity then gives +25 % PvP tolerance)"] },
      bf: { label: "Battlefield", intro: "Battlefield (Arena of Tactics) is the 10v10 objective mode. Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork. The Ranger guide does not cover Battlefield; this build is derived from the PvP build.",
        facts: [["10v10", "Push the Shard Catalyst, 10 min limit"], ["10 s", "Respawn timer"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
        loop: ["Fight from the second line and keep the Catalyst in reach of your 20 m", "Snare Shot root and Ambush Kick stun on whoever steps on the Catalyst", "Marking Shot into Deadshot on isolated targets", "Stealth (usable in combat at 15) to leave a collapsing fight or flank", "Respawn is 10 s: trade if it keeps the Catalyst contested"] }
    },

    /* ---------------- SKILLS ---------------- */
    skills: {
      patch: ["Marking Shot: Specialty 1 now gives +10 % Perfect Chance while active (was +5 %).", "Bow of Blessing: cooldown 2 min → 1 min 30 s. It now covers more of every fight and earns a slot in the PvP bars too.", "Fifth stigma slot: see the Stigmas tab."],
      // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
      active: [
        ["Deadshot", "20", "20", ["Lv 8: +30 % skill speed (or mobile skill, or no MP cost)", "Lv 12: ignores Block and Evasion, lands as Multi-Hit", "Lv 16: extra damage on hit", "Lv 20: ignores Block and Evasion"], ["Lv 8: +30 % skill speed", "Lv 12: ignores Block and Evasion, Multi-Hit"], "Always charged fully. Level 20+ on 73 % (PvE) and 82 % (PvP) of KR top players; Global average 19.9."],
        ["Gale Arrow", "20", "16–20", ["Lv 8: becomes a mobile skill (alternatives: +5 s duration, 50 % knock back)", "Lv 12: Combat Speed plus PvE/PvP Damage Boost when few targets are hit", "Lv 16: −10 s cooldown"], ["Lv 8: mobile skill", "Lv 12: PvP Damage Boost vs few targets", "Lv 16: −10 s cooldown"], "Fubgun skips the mobility pick until the third slot. Taken in PvP for the PvP Damage Boost."],
        ["Drill Dart", "16", "16–20", ["Lv 8: +20 % skill speed (alternatives: absorbs 3 % HP, +2 s Bleed)", "Lv 12: Multi-Hit on hit", "Lv 16: activates one extra time"], ["Lv 8: absorbs 3 % HP", "Lv 12: Multi-Hit on hit"], "The Drill line is pressed twice in the macro to raise the number of Tempest Shot casts."],
        ["Snipe", "16", "16", ["Lv 8: +20 % MP restored (alternatives: absorbs 0.7 % HP, +50 % Multi-Hit)", "Lv 12: −1 s Deadshot cooldown on hit", "Lv 16: adds the Tempest Arrow chain"], ["Only two specializations needed in PvP"], "Basic attack on left click. Level 20+ on 76 % of KR PvE players."],
        ["Tempest Shot", "16", "16", ["Lv 8: up to +12 % damage vs few targets (alternatives: −20 % MP cost, +10 % skill Crit)", "Lv 16: +20 % skill speed"], ["Only two specializations needed in PvP"], "Fubgun takes +10 % skill Crit over the damage pick while below the 50 % Crit cap."],
        ["Burst Arrow", "16", "20", ["Lv 8: mobile skill (Moxsy: +50 % Multi-Hit)", "Lv 12: up to +20 % damage vs few targets", "Lv 16: 25 % chance to reset the cooldown"], ["Lv 8: mobile skill", "Lv 12: up to +20 % damage vs few targets", "Lv 16: 25 % cooldown reset"], "A PvP core skill (+4 on the PvP route); lower priority in PvE."],
        ["Marking Shot", "12", "16", ["Lv 8: +10 % Perfect Chance (was +5 % before 25 Nov), +5 s duration", "Lv 12: +1 consecutive use", "Lv 16: ignores Block and Evasion, lands as a crit"], ["Lv 8: +10 % Perfect Chance (was +5 % before 25 Nov), +5 s duration", "Lv 12: +1 consecutive use", "Lv 16: ignores Block and Evasion, lands as a crit"], "Grants Precision: +300 Critical Hit and +35 % Deadshot damage. The opener."],
        ["Snare Shot", "12", "12", ["Lv 8: +20 % skill speed, mobile skill", "Lv 12: adds the Shackling Arrow chain", "Lv 16: +2 s slow and root"], ["Lv 8: mobile skill", "Lv 12: Shackling Arrow chain", "Lv 16: +2 s slow and root"], "Slow and root for kiting."],
        ["Defiance", "12", "20", ["Lv 8: restores 1,000 Stamina and 20 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +50 % PvE / +25 % PvP Damage Tolerance during Tenacity"], ["Lv 8: restores 1,000 Stamina and 20 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +25 % PvP Damage Tolerance during Tenacity"], "Level 20+ on 22 % of KR PvP players, 0.3 % in PvE."],
        ["Explosion Trap", "12", "skip", ["Lv 8: pulls enemies on explosion, extra damage after 3 s", "Lv 12: +20 % stun chance", "Lv 16: +1 consecutive use"], [], "Only for pulling trash."],
        ["Suppressing Arrow", "12", "skip", ["Lv 8: +50 % Multi-Hit, +20 % skill speed", "Lv 12: +20 % stun chance"], [], "For stuns only."],
        ["Arrow Scattershot", "12 (early)", "skip", ["Lv 12: Multi-Hit on hit"], [], "Only usable on staggered bosses; most sources drop it later."]
      ],
      passive: [
        ["Focused Eye", "1st", "low", "Damage passive: Global average level 23.2, on 75 % of KR PvE gear lines. Multiplied by Vaizel’s Authority at stigma Lv 10."],
        ["Hunter’s Resolve", "1st", "mid", "Crit damage. Average level 22, on 73 % of PvE gear lines."],
        ["Hunter’s Soul", "2nd", "–", "Damage; 27 % of PvE gear lines. Multiplied by Vaizel’s Authority at Lv 15."],
        ["Concentrated Fire, Rooting Eye, Melee Fire", "next", "–", "Smaller damage passives, 2–11 % of gear lines. The board node for Melee Fire is called Melee Shot."],
        ["Revitalization Contract", "points", "high", "Heals at 10 % HP; 18 % of PvP gear lines."],
        ["Unyielding Resolve", "skip", "high", "Status Effect and Impact Resist; 10 % of PvP gear lines. Mother Nature’s Breath multiplies it."],
        ["Vigilant Eye", "points", "mid", "Max HP, and Evasion in PvP."],
        ["Wind Vigor", "skip", "skip", "Nearly useless."]
      ],
      levelOrder: "Get Deadshot, Gale Arrow, Drill Dart and Snare Shot to 10 first. Specialty slots open at Lv 8, 12 and 20; Lv 16 adds an option but no slot. Rings add +1 to Deadshot and Gale Arrow, then Drill Dart or Snipe. Keep separate skill presets for PvE and PvP.",
      passiveNote: "Gear lines first: Focused Eye and Hunter’s Resolve.",
      bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Snare Shot’s root (Lv 16) and Marking Shot’s guaranteed crit are the picks that matter most in a team fight.", "Keep Defiance at 16 or higher: a Ranger caught in a CC chain is out of the fight."]
    },

    /* ---------------- STIGMAS ---------------- */
    stigmas: {
      cost: [[5, 5], [10, 15], [15, 35], [20, 75]],
      effects: {
        "Vaizel’s Authority": [["5", "+10 % Perfect Chance"], ["10", "Focused Eye ×1.5"], ["15", "Hunter’s Soul ×1.5"], ["20", "50 % chance to cut all cooldowns by 1 s on crit (during the buff)"]],
        "Bow of Blessing": [["5", "+50 % Multi-Hit (during the buff)"], ["10", "Attack scales with Crit"], ["15", "+20 % Crit Damage Boost"], ["20", "+7 % Double Chance"]],
        "Supporting Fire": [["5", "+25 % activation chance"], ["10", "+15 s duration"], ["15", "−30 s cooldown"], ["20", "Crit on hit"]],
        "Griffon Arrow": [["5", "Becomes a mobile skill"], ["10", "+5 s DoT duration"], ["15", "Extra damage vs Crimson Flames targets"], ["20", "−50 % DoT intervals"]],
        "Explosive Arrow": [["5", "−15 s cooldown"], ["10", "+10 % damage vs Slow or Root"], ["15", "Crit on hit"], ["20", "+20 % damage vs Slow or Root"]],
        "Arrow Storm": [["5", "Up to +20 % damage with many targets"], ["10", "Slow for 10 s"], ["15", "+1 s stun"], ["20", "+25 % stun chance"]],
        "Mother Nature’s Breath": [["5", "Removes DoTs and grants immunity to them"], ["10", "Vigilant Eye ×1.5"], ["15", "Unyielding Resolve ×1.5"], ["20", "+20 % PvE and +10 % PvP Damage Tolerance"]],
        "Ambush Kick": [["5", "+5 m range"], ["10", "10 % Max HP shield for 5 s"], ["15", "50 % stun for 3 s"], ["20", "+50 % stun chance"]],
        "Stealth": [["5", "Crit on attacks during Stealth"], ["10", "+20 % Move Speed"], ["15", "Usable in combat"], ["20", "+10 s duration"]]
      },
      loadouts: {
        pve: [
          { id: "dps", title: "Damage · Vaizel’s Authority", order: ["Vaizel’s Authority", "Bow of Blessing", "Griffon Arrow", "Supporting Fire", "Explosive Arrow"], status: "ok", why: "Fubgun runs 20 / 15 / 15 / 11 and JOHNPAL 20 / 15 / 15 / 10: Vaizel’s Authority 20, Bow of Blessing 15–20, Griffon Arrow 15, Supporting Fire 10. Level evenly to 5 / 5 / 5, then 10, and put Vaizel’s Authority to 20 first. Global usage: 97 %, 94 %, 82 % (Griffon), 94 % (Supporting Fire). Fifth slot (25 Nov patch): Explosive Arrow, 89 % in KR, joins the PvE bar with the extra slot.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([20, 10, 10, 10, 10]), row([20, 15, 15, 10, 10])] },
          { id: "alt", title: "Alternative · Explosive Arrow bridge", order: ["Vaizel’s Authority", "Bow of Blessing", "Explosive Arrow", "Supporting Fire", "Mother Nature’s Breath"], status: "ok", why: "Explosive Arrow at 5 is a stand-in for the fourth slot until Griffon Arrow reaches 15. 89 % in KR but only 9 % on Global. Fifth slot (25 Nov patch): Mother Nature’s Breath, the other KR slot-5/6 pick.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 5, 5, 5]), row([15, 10, 5, 10, 10])] }
        ],
        pvp: [
          { id: "duel", title: "Kiting and control", order: ["Vaizel’s Authority", "Mother Nature’s Breath", "Ambush Kick", "Stealth", "Bow of Blessing"], status: "ok", why: "aion2-guides.info PvP bar: Vaizel’s Authority 20, Mother Nature’s Breath 20, Ambush Kick 20, Stealth 15 (Korean PvP sources). KR PvP usage: Mother Nature’s Breath 93 %, Ambush Kick 87 %, Stealth 75 %. Other options: Ensnaring Trap (Arena), Sealing Arrow (lands more reliably on NPCs than players); Illusory Arrow is judged not worth a slot. Fifth slot (25 Nov patch): Bow of Blessing, cooldown is 1 min 30 s since 25 Nov: more uptime.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 5, 5, 5]), row([15, 15, 10, 5, 5]), row([20, 20, 15, 10, 10]), row([20, 20, 20, 15, 10])] }
        ],
        bf: [
          { id: "bf", title: "10v10 control", order: ["Vaizel’s Authority", "Mother Nature’s Breath", "Ambush Kick", "Stealth", "Bow of Blessing"], status: "unv", why: "Derived from the PvP bar. Mother Nature’s Breath at 20 gives +10 % PvP tolerance, Ambush Kick the stun for isolated targets. Gear is equalized, so stigma levels matter more. Fifth slot (25 Nov patch): Bow of Blessing, cooldown is 1 min 30 s since 25 Nov.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 5, 5]), row([15, 15, 15, 10, 10]), row([20, 20, 15, 10, 10])] },
          { id: "bf2", title: "Alternative · damage-first", order: ["Vaizel’s Authority", "Bow of Blessing", "Mother Nature’s Breath", "Ambush Kick", "Stealth"], status: "unv", why: "Keeps the buff stigmas and drops Stealth. Unproven in Battlefield. Fifth slot (25 Nov patch): Stealth, back in for flanks.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 10, 10, 10]), row([20, 15, 10, 10, 10])] }
        ]
      },
      shardNotes: ["25 Nov patch: five slots. New Stigma Shard sources add 50 shards; Nightmare and Shugo Festival shop limits rise from 35 to 50 per character; Wind Breeze Merchants (Special tab) sell 20 more at 250,000 Kina each. The fifth slot’s unlock level is not given in the patch notes.", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375.", "Slots unlock at Lv 22, 27, 32 and 37. The PvP bar needs about 260 shards; the PvE bar about 160.", "Stigma shards come from Abyss, Nightmare and Shugo shops plus a few from levels and story."],
      later: ["Slot 6 (KR/TW since 25 Mar 2026; Global got slot 5 on 25 Nov 2026): Explosive Arrow and Mother Nature’s Breath join the PvE bar", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW since 1 Jul 2026)", "Arrow Storm, Illusory Arrow, Sealing Arrow and Ensnaring Trap are common in KR (30–60 %) but rare on Global"]
    },

    /* ---------------- GEAR ---------------- */
    gear: {
      intro: "Top Global Rangers wear the Splendent Ebony Dragon Lord set (Nuakum as the stand-in) with a Bow and Guard, an Ascension Bracelet, Revelation Amulet, Noble Belt and Clash Runes. Crafted pieces roll 5 Soul Binding lines and keep them when upgraded.",
      pvpLabel: "PvP",
      // [slot, item, pve, pvp, extras]
      rows: [
        ["Bow", "Splendent Ebony Dragon Lord Bow (59 %) or Wise (40 %), +15 (guide: +10 minimum)", "Combat Speed, Weapon Damage Boost, Damage Boost, Might (+ Multi-Hit if crafted)", "Combat Speed, Weapon Damage Boost, PvP Damage Boost", "Attack, Critical Hit, HP, Weapon Damage Boost"],
        ["Guard (off-hand)", "Splendent Ebony Dragon Lord Guard (58 %) or Wise (41 %)", "Combat Speed, Weapon Damage Boost, Damage Boost, Might", "Same", "Attack, Critical Hit, Accuracy Bonus, HP"],
        ["Helm", "Splendent Ebony Dragon Lord Helm (38 %) or Nuakum Helm (26 %)", "Double Chance, Attack Increase, Attack, Critical Hit", "Same, plus Incoming Heal", "Attack, Critical Hit, Accuracy Bonus, HP"],
        ["Shoulders", "Splendent Ebony Dragon Lord Pauldrons (36 %) or Nuakum Pauldrons (27 %)", "Double Chance, Critical Damage Boost, Attack, Critical Hit", "Critical Damage Boost, Attack, Critical Hit, Accuracy", "Attack, Critical Hit, Accuracy Bonus, MP"],
        ["Chest", "Splendent Ebony Dragon Lord Breastplate (35 %) or Nuakum Breastplate (29 %)", "Damage Boost, Attack, Critical Hit, Accuracy", "Damage Boost, Attack, Critical Hit, Accuracy", "Attack, Critical Hit, HP, MP"],
        ["Legs", "Splendent Ebony Dragon Lord Greaves (31 %) or Nuakum Greaves (28 %)", "Attack Increase, Damage Tolerance, Perfect Chance, Attack", "Same", "Attack, Critical Hit, MP, HP"],
        ["Gloves", "Splendent Ebony Dragon Lord Gloves (37 %) or Wise (27 %)", "Combat Speed, Attack, Perfect Chance, Critical Hit", "Combat Speed, Attack, Critical Hit", "Attack, Critical Hit, MP, Accuracy Bonus"],
        ["Boots", "Splendent Ebony Dragon Lord Boots (32 %) or Nuakum Boots (28 %)", "Move Speed, Attack, Perfect Chance, Critical Hit", "Move Speed, Attack, Critical Hit", "Attack, Critical Hit, MP, Accuracy Bonus"],
        ["Cloak", "Splendent Ebony Dragon Lord Cloak (35 %) or Wise (25 %)", "Double Chance, Attack Increase, Perfect Chance, Attack", "Same", "Attack, Critical Hit, MP, HP"],
        ["Necklace", "Splendent Ebony Dragon Lord Necklace (50 %) or Wise (37 %)", "Combat Speed, Might, Attack, Critical Hit, Accuracy", "Attack, Critical Hit, Accuracy", "Attack, Critical Hit, HP, MP"],
        ["Earrings", "Splendent Ebony Dragon Lord Earrings (49 %) or Wise (37 %)", "Move Speed, Might, Attack, Critical Hit, Accuracy", "Attack, Critical Hit, Accuracy", "Attack, Critical Hit, HP, MP"],
        ["Rings ×2", "Splendent Ebony Dragon Lord Ring (56 %) or Wise (39 %)", "Skill levels: Deadshot and Gale Arrow, then Drill Dart or Snipe; otherwise Might", "Attack, Critical Hit · skill levels as on the left", "Attack, Critical Hit, HP, Accuracy Bonus"],
        ["Bracelets ×2", "Ascension Bracelet (50 %), Liberator Bracelet (30 %)", "God stats: Time, Destruction, Illusion, Wisdom", "Same", "Attack, HP, Critical Hit, MP"],
        ["Amulet", "Revelation Amulet (75 %) · Fierce Battle Amulet (25 %)", "Weapon Damage Boost 10 %, Perfect Chance 5 %", "PvP Damage Boost, Weapon Damage Boost 10 %", "–"],
        ["Belt · Runes", "Noble Belt · Clash Rune ×2", "Used by 100 % of Global top players", "Same", "–"]
      ],
      misc: {
        pve: ["Wings: Talisra (53 % KR PvE; 44 % of Global top players) or Dark Veil (39 % Global); Nightmare is the KR boss-damage pick.", "Titles: Empty Closet (70 %), Unbound by Genus (50 %: PvE Damage Boost +4.5 %, Critical Hit +68).", "Basic manastones in every piece. One yellow Attack line is enough."],
        pvp: ["Wings: Talisra (39 % KR PvP), Radiant Love (17 %) or Brawler (11 %).", "Titles: Empty Closet, Saint of Ereshkigal (PvP Damage Boost +4 %), Treading on White/Black Wings.", "Swap the amulet to Fierce Battle for PvP."]
      },
      stats: ["Accuracy about 1,100–1,200 (supports add +100); Ludra target about 1,200–1,300 in Korea, 1,200 (JOHNPAL)", "Critical Hit cap: 50 % on Global. Attack, Crit and Focused Eye on the remaining slots", "PvP gear: PvP Damage Boost on every manastone plus a second line (Accuracy, HP or Defense); Accuracy or Evasion by build; HP, Defense and Will to resist knockdowns", "Genus Insight: roll it to 10 (no further detail published)"],
      ludra: ["25 Nov update (Global): fifth stigma slot; 50 new Stigma Shards (Bound) across new sources; Nightmare and Shugo Festival shop shard limits 35 → 50; Wind Breeze Merchants sell 20 shards at 250,000 Kina; Sync Stones from Transcendence Season Missions 3 → 12 per week (4 per ‘Way of the Transcended’ step); new daily dungeon Crobakhi’s Secret Depository (Kina, shares entries with the other daily dungeons); World Market and World Exchange (20 % fee); Abyss Corridor portal for the losing faction (−30 % Abyss Points); event Corroded Decontamination Facility (boss Bargott, item level 2,100, 7 runs a week, until 16 Dec).", "11 Nov update (Global): Ludra now gives 2 hours per run (Normal and Hard) and a weaker Fusion Reactor; Fire Temple and Ferocious Horn Den get Hard mode at item level 2,800; consumables last 10 minutes and survive death. No class changes were found in the Global notes of 4 or 11 Nov.", "Sanctuary Raid: Ludra (Global, 4 Nov 2026): Normal needs item level 2,800, Hard needs 3,000. Both open from day one.", "Early-access Ludra gear returns on 4 Nov with upgrade materials refunded.", "Global gear carries one line fewer than KR/TW and can roll Might, Precision and Combat Speed."],
      open: "Item names and shares are from the aion2-meta Global gear top 496 (29 Oct) and the Global top 142. Substat lists combine the aion2-guides.info soul-bind order with the KR top 1,100 priority table. The PvP column is derived from the guide’s PvP notes. Splendent Wise or Ebony depends on faction.",
      bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits. Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: it is not documented."
    },

    /* ---------------- ARCANA ---------------- */
    arcana: {
      // [card, pveGod, pvpGod, actives, passives, note]
      cards: [
        ["Chalice (Grail)", "Time [Siel]: Combat Speed (Vigor, 97 % KR, 94 % Global)", "Time [Siel] (Vigor, 99 % KR PvP)", "Deadshot, Gale Arrow", "–", "A wild card. Can be transmuted from five Mysterious Crystals to Primal Vigor and Deadshot."],
        ["Parchment", "Life [Yustiel] (Vigor, 90 % KR, 83 % Global) or Marchutan (Magic, 93 %)", "Life [Yustiel] (Vigor, 95 % KR PvP)", "Snipe, Tempest Shot (Drill Dart and Burst Arrow as filler)", "–", "Primal Vigor."],
        ["Compass", "Death [Triniel] (Magic, KR PvE 84 %)", "Freedom [Vaizel] (Vigor, KR PvP 71 %)", "Deadshot, Gale Arrow", "–", "Goal: +4 on Deadshot and Gale Arrow in total."],
        ["Bell", "Destruction [Zikel]: Attack (Magic, KR 96 %)", "Destruction (Magic, 90 %) or Nezekan (Vigor, 60 %)", "–", "Hunter’s Resolve", "Passive line."],
        ["Mirror", "Wisdom [Lumiel]: Double Chance (Magic, KR PvE 91 %)", "Wisdom (Magic, 51 %) or Illusion [Kaisinel] (Vigor, 48 %)", "–", "Focused Eye", "Passive line."]
      ],
      sets: [["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Chalice and Parchment on Global"], ["Magic Armor", "Restores 1,500 MP at MP ≤ 20 % (30 s)", "+1,000 PvE Defense at MP ≥ 50 %", "The KR Magic cards (Bell, Compass, Mirror)"]],
      advice: "Goal: +4 on Deadshot and Gale Arrow from the cards. Arcana come from Transcendence stage 4 and are RNG-based. The aion2-guides.info page does not list god stats or set bonuses: they are from the KR top 12,559 (aion2-meta). Item level per card: Common 20, Rare 40, Epic 60, Unique 80.",
      globalNote: "The Global sample (top ~500) shows only Chalice (94 % Vigor) and Parchment (83 % Vigor, 17 % Magic); Compass, Mirror and Bell are at 0 %. Percentages are KR unless marked Global. All cards are replaced in Season 2."
    },

    /* ---------------- PETS ---------------- */
    pets: {
      wheels: [
        ["Cogni", "Probably the first pick: Crit and Might scale Ranger damage.", "PvE Damage Boost 2–4 %", "PvE Tolerance", "Max-level bonus: HP +30, Crit +2, Might +1"],
        ["Natura", "Precision and Crit Resist; helps hold the 50 % Crit cap.", "PvE Damage Boost 2–4 %", "Endurance", "Max-level bonus: Stamina +9, Crit Resist +2, Precision +1"],
        ["Fera", "Accuracy for PvP and the Accuracy target of 1,100–1,200.", "Weapon Damage Boost 1.5–3 %", "PvE Tolerance", "Max-level bonus: Accuracy +2, Dexterity +1, mount speed +3"],
        ["Varian", "Not needed, except for the title Unbound by Genus.", "Front Attack Damage Boost 1.5–3 %", "Endurance", "Max-level bonus: Evasion +2, Constitution +1"],
        ["Special", "The only wheel with Double Chance in slot 4.", "Double Chance 1.5–3 %", "Damage Tolerance", "No owned effect"]
      ],
      slots: [["1 and 5", "Attack Bonus 8–16 (or Max Attack)", "Attack Bonus"], ["2 and 8", "HP Increase 0.8–1.6 %", "HP Increase"], ["3, 6 and 9", "Critical Hit or Accuracy Bonus 20–40", "Critical Hit and Accuracy Bonus"], ["4", "Wheel line (see the cards)", "Wheel line"], ["7", "PvE Damage Tolerance 2–4 %", "Damage Tolerance"]],
      rolling: T.pets.rolling || ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8"],
      ranges: T.pets.ranges || [],
      conflict: "The Ranger guide only says to roll Genus Insight at 10 and links to a separate pet page. The slot values hold for damage classes in general (Aragon, aion2-guides.info) and the wheel order is derived from the owned effects. Pet levels and Genus Insight apply to all characters on the server."
    },

    /* ---------------- PANTHEON ---------------- */
    pantheon: {
      pvpTitle: "PvP",
      unlock: T.pantheon.unlock || [],
      sources: T.pantheon.sources || [],
      items: T.pantheon.items || [],
      god: [
        ["Time", "Combat Speed", "1", "1", ""],
        ["Destruction", "Attack", "2", "–", ""],
        ["Wisdom", "Double Chance", "3", "–", ""],
        ["Illusion", "Cooldown Reduction", "4", "3", ""],
        ["Freedom", "Accuracy (Accuracy target 1,100–1,200)", "–", "2", ""],
        ["Life", "HP", "–", "4", ""]
      ],
      conflict: "The Ranger guide does not cover the Pantheon. The god-stat order is derived from the bracelet lines of the KR top 1,100 (Time, Destruction and Illusion at 100 %, Wisdom at 98 %) and the Accuracy target in the guide. The item lists above are the general placements, not Ranger-specific. Statues are replaced, not upgraded.",
      later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
    },

    /* ---------------- DAEVANION ---------------- */
    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "aion2-guides.info quotes a PvE route with +4 on Drill Dart, Snipe, Burst Arrow, Gale Arrow and Deadshot (about 416 crystals without Ariel) and a PvP route with +4 on Defiance, Burst Arrow, Marking Shot, Gale Arrow and Deadshot. Stage totals here are computed from the real layout. The aion2-meta example notes that the Korean board layout differs from Global.",
      plans: {
        pve: [
          { t: "Core skill levels", d: "Deadshot, Gale Arrow, Snipe, Drill Dart, Burst Arrow on every board.", targets: ["Deadshot", "Gale Arrow", "Snipe", "Drill Dart", "Burst Arrow"] },
          { t: "Passives", d: "Focused Eye, Hunter’s Resolve, Hunter’s Soul, Snare Shot, Tempest Shot.", targets: ["Focused Eye", "Hunter's Resolve", "Hunter's Soul", "Snare Shot", "Tempest Shot"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Damage Boost, Crit Damage Boost, Multi-Hit Chance.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2], ["Multi-Hit Chance@U", 3]] },
          { t: "Utility", d: "Arrow Scattershot, Wind Vigor, Marking Shot, Concentrated Fire.", targets: ["Arrow Scattershot", "Wind Vigor", "Marking Shot", "Concentrated Fire"] }
        ],
        pvp: [
          { t: "Core skill levels", d: "Defiance, Burst Arrow, Marking Shot, Gale Arrow, Deadshot (+4 each in the PvP route).", targets: ["Defiance", "Burst Arrow", "Marking Shot", "Gale Arrow", "Deadshot"] },
          { t: "Passives and survival", d: "Hunter’s Resolve (+4), Focused Eye (+3), Revitalization Contract (+2), Drill Dart (+2), Unyielding Resolve, Vigilant Eye.", targets: [["Hunter's Resolve", 2], ["Focused Eye", 2], "Revitalization Contract", "Drill Dart", "Unyielding Resolve", "Vigilant Eye"] },
          { t: "Corners both ways", d: "Offensive and defensive corners: Damage Tolerance, Crit Damage Tolerance, Multi-Hit Resist next to Combat Speed, Cooldown Reduction, Damage Boost.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Snipe, Snare Shot, Wind Vigor, Tempest Shot.", targets: ["Snipe", "Snare Shot", "Wind Vigor", "Tempest Shot"] }
        ],
        bf: [
          { t: "Core skill levels", d: "Defiance, Burst Arrow, Marking Shot, Gale Arrow, Deadshot.", targets: ["Defiance", "Burst Arrow", "Marking Shot", "Gale Arrow", "Deadshot"] },
          { t: "Team-fight skills", d: "Snare Shot (root at 16), Revitalization Contract, Unyielding Resolve, Hunter’s Resolve.", targets: ["Snare Shot", "Revitalization Contract", "Unyielding Resolve", "Hunter's Resolve"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Critical Damage Tolerance@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Focused Eye, Drill Dart, Vigilant Eye.", targets: ["Focused Eye", "Drill Dart", "Vigilant Eye"] }
        ]
      },
      azphel: {
        pvp: [
          { t: "Tolerance first", d: "Azphel adds PvP Damage Boost and Tolerance on the 4-point corners and Status Effect Chance / Resist on the 3-point nodes. The PvP route spends 110 crystals here. Take PvP Damage Tolerance and Status Effect Resist first: a rooted kiter dies.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Resist", 3]] },
          { t: "Damage and chance", d: "PvP Damage Boost corners, then Status Effect Chance (stun and root procs).", targets: [["PvP Damage Boost@U", 4], ["Status Effect Chance", 3]] }
        ]
      },
      skip: { pve: ["Defiance", "Explosion Trap", "Suppressing Arrow", "Revitalization Contract", "Unyielding Resolve", "Max MP"], pvp: ["Explosion Trap", "Suppressing Arrow", "Arrow Scattershot", "Melee Shot", "Max MP"], bf: ["Explosion Trap", "Suppressing Arrow", "Arrow Scattershot", "Melee Shot", "Max MP"] },
      ariel: Object.assign({}, T.daevanion.ariel, {
        order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content", "Critical Hit nodes: the Ranger has a 50 % Crit cap on Global, so take them only while below it", "PvE Attack and Boss Attack pairs", "Damage Tolerance corners only for hard bosses; Max MP nodes only when a path forces you through them"]
      }),
      later: ["Marchutan board: orange Weapon Damage Boost/Tolerance (KR; not on the Global board list)", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
    },

    /* ---------------- SOURCES ---------------- */
    sources: [
      ["Global", "aion2-guides.info · Ranger (Whelps, Moxsy, LordRobson, aLuckyRO, Fubgun, JOHNPAL, Grobs), upd. 31 Oct 2026", "https://aion2-guides.info/en/ranger"],
      ["Global", "aion2-meta.com · Ranger: KR top 12,559 (25 Oct), Global top 142 skills (29 Oct) and top 496 gear", "https://aion2-meta.com/guides/ranger"],
      ["Global", "JOHNPAL · ULTIMATE Ranger Guide and planner (stigma order, macro)", "https://www.youtube.com/watch?v=otTvwv5pG1s"],
      ["Global", "Fubgun · endgame and 100k+ DPS guides (stigmas, macro, boards)", "https://www.youtube.com/watch?v=GdAakaOGPLo"],
      ["Global", "Whelps · PvE build and macro", "https://www.youtube.com/watch?v=wKOm6yKuu_I"],
      ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
      ["KR", "땅우양 and 히요리 · Korean PvP builds (as listed on aion2-guides.info)", "https://aion2-guides.info/en/ranger"],
      ["KR", "AION2CAL data via aion2-meta.com: skill, stigma, arcana and gear usage of the Korean top players", "https://aion2-meta.com/guides/ranger"],
      ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
      ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
      ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
      ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
      ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
      ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
      ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
    ],
    sourceNotes: ["No Taiwan-specific Ranger source was found; the Taiwanese data comes only through the KR aggregates.", "The Ranger guide does not cover Battlefield, Pets or the Pantheon: Battlefield is derived from the PvP build, Pets and Pantheon are marked derived.", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
  };
})();
