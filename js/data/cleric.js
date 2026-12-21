/* Cleric content. Same structure as the other class files.
   Status flags used in the UI: ok = published by a guide / dataset, derived = our own merge, unv = not verified / unknown.
   Sources for the Cleric were thinner than for the other classes (no aion2-guides.info or aion2-meta page could be loaded): thegameswiki skill and build pages, gamerblurb, and the gamewith.ai planner. */
window.AION_CLASSES = window.AION_CLASSES || {};
(function () {
  function lc(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function row(l) { return [l.reduce(function (a, x) { return a + lc(x); }, 0), l]; }
  var T = window.AION_CLASSES.templar || { daevanion: { ariel: {} }, pets: {}, pantheon: {} };

  window.AION_CLASSES.cleric = {
    name: "Cleric",
    tagline: "Healer that also deals damage. Condemnation on a Chain of Torment is the damage engine, Earth’s Retribution refills MP, and Radiant Recovery and Healing Light carry the party.",
    updated: "2026-11-25",
    modes: {
      pve: { label: "PvE", intro: "Two builds exist: a damage-leaning one (Earth Punishment, Prayer of Amplification, Noble Aura, Light of Protection) and a pure healer bar (Absolution, Salvation, Yustiel’s Power, Summon Resurrection). Take the first for solo and farm content, the second when the group needs the healing.",
        facts: [["20", "Target level: Condemnation, Chain of Torment (Power Burst build)"], ["13", "Skill points: a level-1 skill to Lv 8"], ["8 / 12 / 20", "Specialty slots (fifth option at 16)"], ["4", "Stigma slots on Global"]],
        loop: ["Pre-pull: Light of Protection on (check the buff bar), summon Noble Aura, Light of Regeneration when the party needs sustain", "Damage loop: Prayer of Amplification, Earth Punishment, Chain of Torment, then Condemnation (it needs the Chain)", "Earth’s Retribution for MP, Condemnation first in priority; Divine Aura, Debilitating Mark and Judgment Thunder between casts", "Healing Light for small heals, Radiant Recovery for big party heals and cleanses; go back to damage once the party is stable", "Macro idea: one line with Earth Punishment, Prayer of Amplification, Condemnation and Chain of Torment, a second with Debilitating Mark, Divine Aura, Light of Regeneration and Judgment Thunder, pressed 3 : 1. Keep Earth’s Retribution, Bolt and direct heals manual"] },
      pvp: { label: "PvP", intro: "Survivability first: HP, PvP Damage Tolerance and Status Effect Resist, with Defiance to break crowd control. Absolution, Salvation, Yustiel’s Power and Voice of Doom are the published bar.",
        facts: [["HP", "First PvP stat"], ["Defiance", "Skill priority #3 for PvP"], ["−60 %", "Healing received (Voice of Doom)"], ["4", "Stigma slots on Global"]],
        loop: ["Heal first: Radiant Recovery and Healing Light keep you and the group up", "Defiance as soon as a hard crowd control lands (Tenacity gives +25 % PvP tolerance at Lv 16)", "Debilitating Mark and Chain of Torment to cut the target’s damage boost and tolerance", "Voice of Doom cuts the healing a target receives by 60 %; Salvation is your 3 s immunity", "Summon Resurrection can replace an offensive stigma in large group fights"] },
      bf: { label: "Battlefield", intro: "Battlefield (Arena of Tactics) is the 10v10 objective mode. Gear, gear traits, combat power and skill power are equalized, so only your choices count: specialties, stigmas, skill selection and teamwork. No Cleric Battlefield guide exists; this build is derived from the PvP build and the healer role.",
        facts: [["10v10", "Push the Shard Catalyst, 10 min limit"], ["10 s", "Respawn timer"], ["Solo / 5", "Queue solo or in a party of five"], ["0", "Gear that matters (equalized)"]],
        loop: ["Stay behind the line and keep the Catalyst holders alive with Radiant Recovery", "Summon Resurrection brings a fallen ally back with 3 s of invincibility at Lv 10 (respawn is only 10 s, so use it when the Catalyst is contested)", "Salvation on yourself or the lowest ally during a push", "Defiance for your own crowd control, Voice of Doom on the enemy healer", "Light of Regeneration and Light of Protection between fights"] }
    },

    /* ---------------- SKILLS ---------------- */
    skills: {
      patch: ["No Cleric skill changes on Global (25 Nov).", "Fifth stigma slot: see the Stigmas tab."],
      // [name, pveLv, pvpLv, pveSpecs, pvpSpecs, note]
      active: [
        ["Condemnation", "20", "–", ["Lv 8: up to +12 % damage vs few targets (or restore 100 MP, or 20 % Root)", "Lv 12: cooldown resets on Critical Hit", "Lv 16: Multi-Hit on hit"], [], "The damage skill; needs Chain of Torment on the target. thegameswiki: make effective level 12 an early Daevanion goal and keep the cooldown-reset specialty."],
        ["Chain of Torment", "20", "16–20", ["Lv 8: slows target 5 s (or +3 s DoT, 20 % Knockdown)", "Lv 12: +10 % PvE / +5 % PvP tolerance reduction", "Lv 16: ignores Block and Evasion, halves DoT interval"], ["Lv 12: +5 % PvP tolerance reduction", "Lv 16: ignores Block and Evasion"], "Required for Condemnation. Effective level 20 in the Power Burst variant."],
        ["Earth’s Retribution", "14", "–", ["Lv 8: +20 % Discharge trigger chance (alternatives: +20 % MP restored, +50 % Multi-Hit)", "Lv 12: −7 s Bolt cooldown when Discharge lands", "Lv 16: ignores Block and Evasion"], [], "Starts the chain and restores MP. Take +20 % MP restored if MP runs short."],
        ["Judgment Thunder", "14", "–", ["Lv 8: up to +12 % damage vs few targets (or −20 % MP cost, −10 % enemy Combat Speed)", "Lv 12: 10 % Root on Divine Punishment", "Lv 16: extra Divine Punishment"], [], "Wind damage to up to 4 enemies; the first leveling skill together with Earth’s Retribution."],
        ["Bolt", "14–16", "–", ["Lv 8: +30 % Skill Speed (alternatives: 30 % Stun, +300 Skill Accuracy)", "Lv 12: up to +20 % damage vs few targets", "Lv 16: Critical Hit on hit"], [], "Chargeable wind damage. Manual cast."],
        ["Divine Aura", "12–20", "–", ["Lv 8: +50 % attack speed (alternatives: AoE for pack farming, −40 % enemy move speed)", "Lv 12: +3 s duration", "Lv 16: −10 s cooldown"], [], "Stationary aura that hits a target periodically. Effective level 5 is enough in the Power Burst variant."],
        ["Debilitating Mark", "9", "16–20", ["Lv 8: removes MP cost and restores 150 MP (alternatives: −15 % Defense during DoT, 20 % Stun)", "Lv 12: +10 % PvE / +5 % PvP damage boost reduction", "Lv 16: ignores Block and Evasion, halves DoT interval"], ["Lv 12: +5 % PvP damage boost reduction", "Lv 16: ignores Block and Evasion"], "PvP skill priority #4 (gamerblurb)."],
        ["Radiant Recovery", "12–16", "16–20", ["Lv 8: −3 s cooldown (alternatives: removes up to 2 debuffs, +1 consecutive use)", "Lv 12: +10 % incoming heal for 10 s", "Lv 16: +5 % HP restored"], ["Lv 8: removes up to 2 debuffs", "Lv 12: +10 % incoming heal", "Lv 16: +5 % HP restored"], "Big party heal and cleanse. First on both the PvE and PvP priority lists (gamerblurb)."],
        ["Healing Light", "12", "16–20", ["Lv 8: +2 consecutive uses (alternatives: +20 % healing at ≤ 50 % HP, 50 % debuff removal)", "Lv 12: +2 % HP restored", "Lv 16: −2 s cooldown"], ["Lv 8: +2 consecutive uses", "Lv 12: +2 % HP restored"], "Small heal on yourself and the lowest-HP ally. Second on the priority lists."],
        ["Light of Regeneration", "14", "–", ["Lv 8: +5 % Defense while healing (alternatives: +20 % healing at ≤ 50 % HP, +5 % incoming heal)", "Lv 12: +5 % move speed while healing", "Lv 16: +5 % PvE / +2.5 % PvP tolerance while healing"], [], "Heal over time for the party. Third on the PvE priority list."],
        ["Defiance", "–", "16–20", ["Lv 8: restores 1,000 Stamina (alternatives: restores 10 % HP, Blessing of Regeneration chain)", "Lv 12: +2 s Tenacity", "Lv 16: +50 % PvE / +25 % PvP tolerance during Tenacity"], ["Lv 8: restores 10 % HP", "Lv 12: +2 s Tenacity", "Lv 16: +25 % PvP tolerance during Tenacity"], "Removes crowd control. PvP skill priority #3; unlocked at skill level 16."],
        ["Lightning Strike Scattershot", "16", "skip", ["Lv 8: becomes mobile (alternatives: absorbs 5 % HP, restores 120 MP)", "Lv 12: Multi-Hit on hit", "Lv 16: −1 s all skill cooldowns on hit"], [], "Only for staggered targets. Effective level 16 in the Power Burst variant."]
      ],
      passive: [
        ["Empyrean Lords’ Grace", "1st", "–", "+100 Critical Hit, +0.2 % Double Chance and extra damage on attack (1 s cooldown). First passive priority; Prayer of Amplification Lv 10 multiplies its effect."],
        ["Earth’s Grace", "2nd", "–", "+10.5 % Critical Damage Boost and +100 Accuracy. Prayer of Amplification Lv 15 multiplies its effect."],
        ["Healing Enhancement", "3rd", "mid", "Heal Boost based on Attack, so offensive stats also raise healing. Effective level 20 in the Power Burst variant."],
        ["Radiant Benediction", "next", "–", "Heals the party when you land an attack (5 s cooldown)."],
        ["Immortal Veil", "points", "high", "+2 % Defense and +100 Critical Hit Resist. Named high priority for PvP by gamerblurb."],
        ["Survival Willpower", "points", "high", "+17 % Status Effect Resist, more tolerance and resist under crowd control."],
        ["Prayer of Concentration", "points", "mid", "Shield and +20 % Heal Boost at 50 % HP or less (60 s cooldown)."],
        ["Warm Benediction", "–", "–", "+6 % Max HP and +7 Max MP."],
        ["Empyrean Lords’ Benediction", "–", "–", "+200 Block and HP restored on Block (3 s cooldown)."],
        ["Heal Block", "–", "–", "7 % chance to cut the target’s incoming heal by 32 % for 5 s."]
      ],
      levelOrder: "Leveling: Earth’s Retribution and Judgment Thunder first, then Condemnation and Divine Aura (gamerblurb adds Chain of Torment, then Healing Light). Push every skill toward 10 once the key specialties are taken. A level-1 skill costs 13 skill points to reach Lv 8 and 21 for Lv 10. Specialty slots open at Lv 8, 12 and 20; Lv 16 adds a fifth option.",
      passiveNote: "Passives have no specialties. Take Empyrean Lords’ Grace, then Earth’s Grace, then Healing Enhancement.",
      bfNotes: ["Skill power is equalized in Battlefield, but your specialty picks and which skills you bring are not: expect the PvP column to be the right choice.", "Radiant Recovery with the debuff-removal pick, and Defiance at 16, are the picks that matter in a team fight.", "Summon Resurrection is worth a slot only if the Catalyst fight lasts longer than the 10 s respawn."]
    },

    /* ---------------- STIGMAS ---------------- */
    stigmas: {
      cost: [[5, 5], [10, 15], [15, 35], [20, 75]],
      effects: {
        "Earth Punishment": [["5", "Condemnation crits on marked targets"], ["10", "+10 % Double Chance (you), +5 % (party)"], ["15", "+10 % Attack and Defense (you), +5 % (party)"], ["20", "+10 s durations"]],
        "Light of Protection": [["5", "+10 % incoming heal"], ["10", "+100 Accuracy"], ["15", "+10 % Max HP"], ["20", "+10 % Perfect Chance"]],
        "Noble Aura": [["5", "+200 Aura Critical Hit"], ["10", "+20 damage vs Debilitating Mark targets"], ["15", "+30 % damage vs incapacitation-immune targets"], ["20", "−1 s Aura attack cooldown"]],
        "Prayer of Amplification": [["5", "+20 % PvE / +10 % PvP boost"], ["10", "Empyrean Lords’ Grace ×1.5"], ["15", "Earth’s Grace ×1.5"], ["20", "+15 % additional Attack"]],
        "Power Burst": [["5", "+20 % Skill Speed"], ["10", "Critical Hit on hit"], ["15", "75 % Knock Back"], ["20", "75 % Stun for 3 s"]],
        "Absolution": [["5", "−30 s cooldown"], ["10", "Removes all debuffs"], ["15", "+5 % HP restored"], ["20", "Restores 1.5 % HP every 2 s for 10 s"]],
        "Salvation": [["5", "+100 % incoming heal"], ["10", "Restores 20 % Max HP at the end"], ["15", "Base effect also on the lowest-HP ally"], ["20", "Triggers on Impact-type status"]],
        "Yustiel’s Power": [["5", "10 % Max HP shield"], ["10", "+100 Block and Evasion"], ["15", "+20 % Status Effect Resist"], ["20", "+10 % PvE / +5 % PvP tolerance"]],
        "Summon Resurrection": [["5", "−1 s cast time"], ["10", "Invincible 3 s after revive"], ["15", "Restores 20 % Max HP"], ["20", "Invincible 5 s after revive"]],
        "Voice of Doom": [["5", "Up to +20 % damage with more targets"], ["10", "Removes Protective Shields on hit"], ["15", "−200 Critical Hit Resist"], ["20", "−50 % DoT intervals"]],
        "Benevolence": [["5", "+10 s duration"], ["10", "Restores 200 Stamina every 5 s"], ["15", "Restores 2 % HP every 5 s"], ["20", "Cleanse every 5 s"]]
      },
      loadouts: {
        pve: [
          { id: "dps", title: "Damage · Condemnation loop", order: ["Earth Punishment", "Light of Protection", "Noble Aura", "Prayer of Amplification", "Power Burst"], status: "ok", why: "thegameswiki Global PvE build: Earth Punishment (slot 1; Lv 5 gives guaranteed Condemnation crits), Light of Protection, Noble Aura, Prayer of Amplification. The page gives no target levels, so the rows below level evenly, then favor Earth Punishment and Prayer of Amplification. Light of Protection’s damage bonus does not stack with a Chanter’s Undefeated Mantra: swap it for Summon Resurrection or Yustiel’s Power then. Fifth slot (25 Nov patch): Power Burst, stagger hit during safe openings.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 10, 10, 15, 10]), row([20, 10, 10, 15, 10])] },
          { id: "heal", title: "Healer · party support", order: ["Absolution", "Salvation", "Yustiel’s Power", "Summon Resurrection", "Light of Protection"], status: "ok", why: "gamerblurb PvE bar. Light of Protection and Benevolence are the listed alternates. No levels published: Absolution Lv 5 already cuts its cooldown by 30 s, Lv 10 removes all debuffs. Fifth slot (25 Nov patch): Light of Protection, listed alternate; +10 % incoming heal, +10 % Max HP.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 5, 5]), row([15, 15, 10, 10, 10])] },
          { id: "pb", title: "Alternative · Power Burst", order: ["Light of Protection", "Earth Punishment", "Prayer of Amplification", "Power Burst", "Noble Aura"], status: "ok", why: "thegameswiki four-stigma alternative, all four at an effective level 20. Power Burst is the swappable slot for a heavy stagger hit during a safe opening; replace it with a heal, protection or resurrection tool when the fight needs one. Fifth slot (25 Nov patch): Noble Aura, back from the main bar.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 15, 15, 10]), row([20, 20, 20, 20, 20])] }
        ],
        pvp: [
          { id: "duel", title: "Survive and cut healing", order: ["Absolution", "Salvation", "Yustiel’s Power", "Voice of Doom", "Summon Resurrection"], status: "ok", why: "gamerblurb PvP bar. Summon Resurrection can replace an offensive option in big group fights. No levels published: Yustiel’s Power Lv 20 adds +5 % PvP tolerance, Voice of Doom Lv 15 takes 200 Critical Hit Resist off the target. Fifth slot (25 Nov patch): Summon Resurrection, the listed group swap now fits.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 5, 5]), row([15, 15, 15, 10, 10]), row([20, 15, 15, 15, 10])] }
        ],
        bf: [
          { id: "bf", title: "10v10 healer", order: ["Absolution", "Salvation", "Yustiel’s Power", "Summon Resurrection", "Voice of Doom"], status: "unv", why: "Derived from the PvE healer bar and the PvP bar. Gear is equalized, so stigma levels matter more. Summon Resurrection pays off only if the Catalyst fight outlasts the 10 s respawn. Fifth slot (25 Nov patch): Voice of Doom, −60 % healing on enemy healers.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 15, 10, 10])] },
          { id: "bf2", title: "Alternative · Voice of Doom", order: ["Absolution", "Salvation", "Yustiel’s Power", "Voice of Doom", "Summon Resurrection"], status: "unv", why: "The PvP bar. Voice of Doom cuts the healing the enemy healers receive by 60 %. Unproven in Battlefield. Fifth slot (25 Nov patch): Summon Resurrection, pays off when the Catalyst fight outlasts the 10 s respawn.",
            rows: [row([5, 5, 5, 5, 5]), row([10, 10, 10, 10, 5]), row([15, 15, 15, 15, 10])] }
        ]
      },
      shardNotes: ["25 Nov patch: five slots. New Stigma Shard sources add 50 shards; Nightmare and Shugo Festival shop limits rise from 35 to 50 per character; Wind Breeze Merchants (Special tab) sell 20 more at 250,000 Kina each. The fifth slot’s unlock level is not given in the patch notes.", "Cost per stigma: Lv 1–5 = 1 shard each, 6–10 = 2, 11–15 = 4, 16–20 = 8. One stigma to 20 costs 75, all five cost 375.", "Slots unlock at Lv 22, 27, 32 and 37.", "Stigma shards come from Abyss, Nightmare and Shugo shops plus a few from levels and story."],
      later: ["Slot 6 (KR/TW only so far; Global got slot 5 on 25 Nov 2026)", "Stigma levels 21–25 with Advanced Stigma Shards (KR/TW only so far)", "Assault Mark and Root (listed on thegameswiki) are not in either published bar"]
    },

    /* ---------------- GEAR ---------------- */
    gear: {
      intro: "The Cleric wears a Mace and a Guard. No Global top-player gear table exists for this class in the sources we could load, so the item names are the general end-game sets and the stat lines come from the thegameswiki build page and gamerblurb. Treat every line here as unverified until a Cleric gear sample is published.",
      pvpLabel: "PvP",
      // [slot, item, pve, pvp, extras]
      rows: [
        ["Mace", "End-game weapon set of your faction (unverified)", "Lines that add active-skill levels, Attack, Might, Combat Speed, Weapon Damage Boost", "HP, PvP Damage Tolerance, Status Effect Resist", "Attack, Critical Hit, HP, Weapon Damage Boost"],
        ["Guard (off-hand)", "Same set (unverified)", "Lines that add active-skill levels, Weapon Damage Boost", "HP, PvP Damage Tolerance", "Attack, Critical Hit, Accuracy Bonus, HP"],
        ["Helm, Shoulders, Chest, Legs, Gloves, Boots, Cloak", "Same set (unverified)", "Attack, Might, Combat Speed, Weapon Damage Boost; enough Accuracy to land attacks", "HP, PvP Damage Tolerance, Status Effect Resist", "Attack, Critical Hit, HP, MP"],
        ["Necklace, Earrings", "Same set (unverified)", "Attack, Might, Combat Speed", "HP, Status Effect Resist", "Attack, Critical Hit, HP, MP"],
        ["Rings ×2", "Same set (unverified)", "Lines that add active-skill levels (Condemnation first)", "HP, then skill levels as on the left", "Attack, Critical Hit, HP, Accuracy Bonus"],
        ["Bracelets, Amulet, Belt, Runes", "End-game accessories (unverified)", "Attack and Weapon Damage Boost; cooldown and HP lines if you cannot stay alive to heal", "HP and PvP Damage Tolerance", "–"]
      ],
      misc: {
        pve: ["Healing Enhancement scales Heal Boost from Attack, so offensive stats also help healing.", "Add HP or defensive lines if you cannot stay alive to heal.", "The thegameswiki page gives no universal Accuracy or Critical Hit target."],
        pvp: ["PvE stat order from gamerblurb: attack and healing effectiveness, HP and Constitution, cooldown, Combat Speed, Damage Tolerance, Accuracy as needed.", "PvP stat order: HP, PvP Damage Tolerance, Status Effect Resist, Combat Speed or cooldown, Accuracy, then offensive stats."]
      },
      stats: ["Leveling stat order (gamerblurb): Attack, Critical Hit, Combat Speed, HP as needed", "Critical Hit cap: 50 % on Global", "No numeric Accuracy target is published for the Cleric"],
      ludra: ["25 Nov update (Global): fifth stigma slot; 50 new Stigma Shards (Bound) across new sources; Nightmare and Shugo Festival shop shard limits 35 → 50; Wind Breeze Merchants sell 20 shards at 250,000 Kina; Sync Stones from Transcendence Season Missions 3 → 12 per week (4 per ‘Way of the Transcended’ step); new daily dungeon Crobakhi’s Secret Depository (Kina, shares entries with the other daily dungeons); World Market and World Exchange (20 % fee); Abyss Corridor portal for the losing faction (−30 % Abyss Points); event Corroded Decontamination Facility (boss Bargott, item level 2,100, 7 runs a week, until 16 Dec).", "11 Nov update (Global): Ludra now gives 2 hours per run (Normal and Hard) and a weaker Fusion Reactor; Fire Temple and Ferocious Horn Den get Hard mode at item level 2,800; consumables last 10 minutes and survive death. No class changes were found in the Global notes of 4 or 11 Nov.", "Sanctuary Raid: Ludra (Global, 4 Nov 2026): Normal needs item level 2,800, Hard needs 3,000. Both open from day one.", "Early-access Ludra gear returns on 4 Nov with upgrade materials refunded.", "Global gear carries one line fewer than KR/TW and can roll Might, Precision and Combat Speed."],
      open: "Everything on this tab except the stat priorities is unverified: the sources list no item names, shares or numeric targets for the Cleric. The stat priorities come from thegameswiki and gamerblurb (neither gives numbers).",
      bfNote: "Everything on this tab is equalized in Battlefield, including unique gear traits. Gear and combat power do not change your outcome. Your Daevanion, Arcana, pets and Pantheon may or may not be normalized: it is not documented."
    },

    /* ---------------- ARCANA ---------------- */
    arcana: {
      // [card, pveGod, pvpGod, actives, passives, note]
      cards: [
        ["Parchment", "Not published; Life or Wisdom lines are a guess", "–", "Condemnation, Radiant Recovery, Bolt, Earth’s Retribution", "–", "thegameswiki skill list for this card."],
        ["Compass", "Not published", "–", "Divine Aura, Healing Light, Judgment Thunder", "–", "thegameswiki skill list for this card."],
        ["Chalice (Grail)", "Not published", "–", "Whichever core damage or healing skill is short of its next threshold", "–", "A wild card."],
        ["Bell", "Destruction [Zikel]: Attack", "–", "–", "Empyrean Lords’ Grace, Earth’s Grace", "Passive line. The god stat is the one thegameswiki names for Attack Increase."],
        ["Mirror", "Wisdom [Lumiel]: Double Chance", "–", "–", "Healing Enhancement", "Passive line."]
      ],
      sets: [["Primal Vigor", "+60 PvE Attack at HP ≥ 70 %", "+150 PvE Attack at HP ≥ 70 %", "Chalice and Parchment on Global"], ["Magic Armor", "Restores 1,500 MP at MP ≤ 20 % (30 s)", "+1,000 PvE Defense at MP ≥ 50 %", "The KR Magic cards (Bell, Compass, Mirror)"]],
      advice: "Choose cards by skill breakpoints, not rarity (gamerblurb): Radiant Recovery, Condemnation, Healing Light, Light of Regeneration, Earth’s Retribution and the key passives. thegameswiki also names three god stats: Time for Combat Speed, Destruction for Attack Increase, Wisdom for Double Chance. Arcana come from Transcendence stage 4 and are RNG-based. Item level per card: Common 20, Rare 40, Epic 60, Unique 80.",
      globalNote: "No Cleric-specific arcana usage sample was found. The set bonuses are the general Primal Vigor and Magic Armor ones. All cards are replaced in Season 2."
    },

    /* ---------------- PETS ---------------- */
    pets: {
      wheels: [
        ["Cogni", "Crit and Might scale the Condemnation loop.", "PvE Damage Boost 2–4 %", "PvE Tolerance", "Max-level bonus: HP +30, Crit +2, Might +1"],
        ["Natura", "Precision and Crit Resist; helps hold the 50 % Crit cap.", "PvE Damage Boost 2–4 %", "Endurance", "Max-level bonus: Stamina +9, Crit Resist +2, Precision +1"],
        ["Fera", "Accuracy to land attacks.", "Weapon Damage Boost 1.5–3 %", "PvE Tolerance", "Max-level bonus: Accuracy +2, Dexterity +1, mount speed +3"],
        ["Varian", "HP and Evasion for survival.", "Front Attack Damage Boost 1.5–3 %", "Endurance", "Max-level bonus: Evasion +2, Constitution +1"],
        ["Special", "The only wheel with Double Chance in slot 4.", "Double Chance 1.5–3 %", "Damage Tolerance", "No owned effect"]
      ],
      slots: [["1 and 5", "Attack Bonus 8–16 (or Max Attack)", "Attack Bonus"], ["2 and 8", "HP Increase 0.8–1.6 %", "HP Increase"], ["3, 6 and 9", "Critical Hit or Accuracy Bonus 20–40", "Critical Hit and Accuracy Bonus"], ["4", "Wheel line (see the cards)", "Wheel line"], ["7", "PvE Damage Tolerance 2–4 %", "Damage Tolerance"]],
      rolling: T.pets.rolling || ["Bring all five wheels to Insight 10 first and lock nothing before that", "Set Auto Analyze to Unique or Heroic and lock only lines close to the maximum", "Lock order: slots 1, 4, 5, then 3, 6, 9, then 2, 7, 8"],
      ranges: T.pets.ranges || [],
      conflict: "No Cleric source mentions pets. The slot values hold for damage classes in general (Aragon, aion2-guides.info) and the wheel notes are derived from the owned effects. A pure healer may prefer HP and Tolerance lines over Attack: that is our guess, not a published pick. Pet levels and Genus Insight apply to all characters on the server."
    },

    /* ---------------- PANTHEON ---------------- */
    pantheon: {
      pvpTitle: "PvP",
      unlock: T.pantheon.unlock || [],
      sources: T.pantheon.sources || [],
      items: T.pantheon.items || [],
      god: [
        ["Time", "Combat Speed", "1", "3", ""],
        ["Destruction", "Attack Increase", "2", "–", ""],
        ["Wisdom", "Double Chance", "3", "–", ""],
        ["Life", "HP", "4", "1", ""],
        ["Freedom", "Accuracy", "–", "4", ""],
        ["Illusion", "Cooldown Reduction", "–", "2", ""]
      ],
      conflict: "No Cleric source covers the Pantheon. The PvE order uses the three god stats named on thegameswiki (Time, Destruction, Wisdom) plus Life for HP. The PvP order follows the HP-first stat priority from gamerblurb. Both are derived. The item lists above are the general placements, not Cleric-specific. Statues are replaced, not upgraded.",
      later: ["Pantheon presets: Global has 3 per set, KR raised it to 5 on 7 Oct 2026", "Removed upper limit on all ten divine stats (KR since 1 Jul 2026), no Global notice yet"]
    },

    /* ---------------- DAEVANION ---------------- */
    daevanion: {
      pool: "Nezekan, Zikel, Vaizel and Triniel (the “white” boards) share one point pool, add Skill Levels, and cannot all be maxed. Azphel (PvP) and Ariel (PvE) have their own pools and add no skill levels. Nodes can be learned only when orthogonally adjacent to an owned node.",
      poolNote: "thegameswiki: the +1 nodes for Condemnation sit at row 5 / col 11 (Nezekan) and row 9 / col 3 (Zikel) in its coordinates. Make Condemnation effective level 12 an early goal. Stage totals here are computed from the real layout.",
      plans: {
        pve: [
          { t: "Condemnation and core", d: "Condemnation first, then Chain of Torment, Earth’s Retribution, Judgment Thunder, Bolt on every board.", targets: ["Condemnation", "Chain of Torment", "Earth's Retribution", "Judgment Thunder", "Bolt"] },
          { t: "Offensive corners", d: "The orange 4-point corners: Combat Speed, Cooldown Reduction, Damage Boost, Crit Damage Boost, Multi-Hit Chance.", targets: [["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Damage Boost@U", 2], ["Critical Damage Boost@U", 2], ["Multi-Hit Chance@U", 3]] },
          { t: "Passives", d: "Empyrean Lords’ Grace, Earth’s Grace, Healing Enhancement, then Attack and Critical Hit nodes.", targets: ["Empyrean Lords' Grace", "Earth's Grace", "Healing Enhancement"] },
          { t: "Healing and utility", d: "Divine Aura, Healing Light, Radiant Recovery, Light of Regeneration, Debilitating Mark.", targets: ["Divine Aura", "Healing Light", "Radiant Recovery", "Light of Regeneration", "Debilitating Mark"] }
        ],
        pvp: [
          { t: "Healing and defense", d: "Radiant Recovery, Healing Light, Defiance, Debilitating Mark, Chain of Torment (gamerblurb PvP order).", targets: ["Radiant Recovery", "Healing Light", "Defiance", "Debilitating Mark", "Chain of Torment"] },
          { t: "Survival passives", d: "Immortal Veil, Survival Willpower, Prayer of Concentration, Healing Enhancement.", targets: ["Immortal Veil", "Survival Willpower", "Prayer of Concentration", "Healing Enhancement"] },
          { t: "Corners both ways", d: "Damage Tolerance, Crit Damage Tolerance and Multi-Hit Resist next to Combat Speed, Cooldown Reduction and Damage Boost.", targets: [["Damage Tolerance@U", 2], ["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Critical Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Light of Regeneration, Earth’s Grace, Empyrean Lords’ Grace, Condemnation.", targets: ["Light of Regeneration", "Earth's Grace", "Empyrean Lords' Grace", "Condemnation"] }
        ],
        bf: [
          { t: "Healing and defense", d: "Radiant Recovery, Healing Light, Defiance, Debilitating Mark.", targets: ["Radiant Recovery", "Healing Light", "Defiance", "Debilitating Mark"] },
          { t: "Team-fight passives", d: "Immortal Veil, Survival Willpower, Radiant Benediction, Light of Regeneration.", targets: ["Immortal Veil", "Survival Willpower", "Radiant Benediction", "Light of Regeneration"] },
          { t: "Corners both ways", d: "Same corner set as PvP.", targets: [["Damage Tolerance@U", 2], ["Combat Speed@U", 2], ["Cooldown Reduction@U", 2], ["Critical Damage Tolerance@U", 2], ["Damage Boost@U", 2], ["Multi-Hit Resist@U", 3]] },
          { t: "Fillers", d: "Chain of Torment, Prayer of Concentration, Earth’s Grace.", targets: ["Chain of Torment", "Prayer of Concentration", "Earth's Grace"] }
        ]
      },
      azphel: {
        pvp: [
          { t: "Tolerance first", d: "Azphel adds PvP Damage Boost and Tolerance on the 4-point corners and Status Effect Chance / Resist on the 3-point nodes. A healer lives on Tolerance and Status Effect Resist: take those first.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Resist", 3]] },
          { t: "Damage and chance", d: "PvP Damage Boost corners, then Status Effect Chance.", targets: [["PvP Damage Boost@U", 4], ["Status Effect Chance", 3]] }
        ]
      },
      skip: { pve: ["Lightning Strike Scattershot", "Heal Block", "Empyrean Lords' Benediction", "Warm Benediction", "Max MP"], pvp: ["Lightning Strike Scattershot", "Heal Block", "Warm Benediction", "Max MP"], bf: ["Lightning Strike Scattershot", "Heal Block", "Warm Benediction", "Max MP"] },
      ariel: Object.assign({}, T.daevanion.ariel, {
        order: ["PvE Damage Boost corners: they sit on opposite sides of the start, the two nearest cost 26 together", "Boss Damage Boost nodes next to them for dungeon and boss content", "Critical Hit nodes: take them only while below the 50 % cap", "PvE Attack and Boss Attack pairs", "Damage Tolerance corners only for hard bosses; Max MP nodes only when a path forces you through them"]
      }),
      later: ["Marchutan board: orange Weapon Damage Boost/Tolerance (KR; not on the Global board list)", "Yustiel board: orange Attack/Defense Increase (KR; not on the Global board list)"]
    },

    /* ---------------- SOURCES ---------------- */
    sources: [
      ["Global", "thegameswiki.com · Cleric Global PvE build (skill priorities, stigma bar, Power Burst variant, arcana, rotation)", "https://thegameswiki.com/aion-2/wiki/cleric-global-pve-build"],
      ["Global", "thegameswiki.com · Cleric skills (every active, stigma and passive with specializations)", "https://thegameswiki.com/aion-2/wiki/cleric-skills"],
      ["Global", "gamerblurb · Cleric build guide: PvE, PvP, leveling (priorities, stigma bars, stat order)", "https://gamerblurb.com/guides/aion-2-cleric-build-guide-pve-pvp-leveling-global"],
      ["Global", "Game8 · Battlefield (Arena of Tactics) explained", "https://game8.co/games/Aion-2/archives/632380"],
      ["Data", "NCSoft character info · Daevanion boards of the EU top players (official node layout and picks, read daily)", "https://aion2.plaync.com/en-us/characters/index"],
      ["Data", "thegameswiki.com · Pantheon", "https://thegameswiki.com/aion-2/wiki/pantheon"],
      ["Data", "aion2vault · Ariel Daevanion board: node counts, costs, cheapest routes", "https://aion2vault.com/builds/ariel-daevanion/"],
      ["Data", "endgametools · Hard modes Krao Cave, Draupnir and the Ariel board", "https://endgametools.com/en/aion-2/news/aion-2-hard-mode-ariel-board"],
      ["Data", "timesaver.gg · Daevanion guide with the Ariel board (per-dungeon morph cap)", "https://timesaver.gg/blog/aion-2-daevanion-guide"],
      ["Data", "metammo.com · Daevanion board guide (30 morph cap, 2,600 entry)", "https://metammo.com/aion-2-guide/daevanion-board"],
      ["Data", "keymap.io · Ludra release (item levels)", "https://keymap.io/releases/aion-2/"]
    ],
    sourceNotes: ["Thinner than the other classes: the aion2-guides.info and aion2-meta Cleric pages could not be loaded, so there are no KR usage percentages, no top-player stigma levels and no gear table. Those parts are marked unverified or derived.", "No Cleric source covers Battlefield, Pets or the Pantheon: Battlefield is derived from the PvP build, Pets and Pantheon are marked derived.", "Fan guides, not official data. Patches change numbers: check in game before respeccing or spending Crystals."]
  };
})();
