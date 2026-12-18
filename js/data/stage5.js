/* Stage 5 for the Daevanion boards: spends every point that is left of the shared pool after stages 1–4.
   pool = points on the four white boards (Nezekan, Zikel, Vaizel, Triniel). Change it when you earn more.
   sk   = skill and passive nodes to take first, in priority order (round-robin over the four boards, only while the budget allows).
   fill = groups of stat nodes; each group is filled alternately over the four boards until the budget is exactly spent.
   Templar has its own explicit Stage 5 in templar.js and is not listed here. */
window.AION_STAGE5 = {
  pool: 416,
  classes: {
    assassin: {
      pve: { sk: ["Shadowstrike", "Whirlwind Slice", "Assault Stance", "Determination"], fill: [["Critical Hit", "Attack"], ["Max HP", "Defense"], ["Critical Hit Resist"]] },
      pvp: { sk: ["Ambush", "Impact Hit", "Revitalization Contract", "Rear Smite", "Exploit Weakness"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] },
      bf:  { sk: ["Ambush", "Impact Hit", "Rear Smite", "Exploit Weakness", "Revitalization Contract"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] }
    },
    chanter: {
      pve: { sk: ["Impact Hit", "Inspiring Spell", "Tremor Crush", "Raging Spell"], fill: [["Critical Hit", "Attack"], ["Max HP", "Defense"], ["Critical Hit Resist"]] },
      pvp: { sk: ["Onslaught", "Impact Hit", "Wind's Promise", "Incandescent Blow", "Earth's Promise", "Inspiring Spell"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] },
      bf:  { sk: ["Onslaught", "Impact Hit", "Wind's Promise", "Incandescent Blow", "Earth's Promise", "Inspiring Spell"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] }
    },
    cleric: {
      pve: { sk: ["Healing Enhancement", "Earth's Grace", "Radiant Benediction", "Prayer of Concentration", "Immortal Veil"], fill: [["Critical Hit", "Attack"], ["Max HP", "Defense"], ["Critical Hit Resist"]] },
      pvp: { sk: ["Earth's Retribution", "Judgment Thunder", "Divine Aura", "Bolt", "Radiant Benediction", "Earth's Grace"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] },
      bf:  { sk: ["Condemnation", "Earth's Retribution", "Judgment Thunder", "Divine Aura", "Bolt"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] }
    },
    gladiator: {
      pve: { sk: ["Mocking Blade", "Rush Strike", "Attack Preparation", "Murderous Burst", "Experienced Counterstrike", "Impact Hit"], fill: [["Critical Hit", "Attack"], ["Max HP", "Defense"], ["Critical Hit Resist"]] },
      pvp: { sk: ["Experienced Counterstrike", "Murderous Burst", "Impact Hit", "Survival Willpower", "Attack Preparation"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] },
      bf:  { sk: ["Rending Blow", "Attack Preparation", "Experienced Counterstrike", "Murderous Burst", "Impact Hit"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] }
    },
    ranger: {
      pve: { sk: ["Hunter's Resolve", "Concentrated Fire", "Rooting Eye", "Vigilant Eye"], fill: [["Critical Hit", "Attack"], ["Max HP", "Defense"], ["Critical Hit Resist"]] },
      pvp: { sk: ["Concentrated Fire", "Rooting Eye", "Hunter's Soul", "Vigilant Eye"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] },
      bf:  { sk: ["Tempest Shot", "Snipe", "Concentrated Fire", "Rooting Eye", "Hunter's Soul"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] }
    },
    sorcerer: {
      pve: { sk: ["Fire Mark", "Flame Robe"], fill: [["Critical Hit", "Attack"], ["Max HP", "Defense"], ["Critical Hit Resist"]] },
      pvp: { sk: ["Fire Mark", "Flame Robe", "Grace of Enhancement", "Hellfire", "Robe of Cold"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] },
      bf:  { sk: ["Fire Mark", "Flame Robe", "Grace of Enhancement", "Robe of Cold", "Cold Snap"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] }
    },
    spiritmaster: {
      pve: { sk: ["Spirit Strike", "Mental Focus", "Element Unification", "Spirit Revitalization", "Spirit's Descent", "Summon: Wind Spirit"], fill: [["Critical Hit", "Attack"], ["Max HP", "Defense"], ["Critical Hit Resist"]] },
      pvp: { sk: ["Dimensional Control", "Spirit Strike", "Element Unification", "Consecutive Countercurrent", "Spirit's Descent", "Summon: Earth Spirit"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] },
      bf:  { sk: ["Summon: Fire Spirit", "Dimensional Control", "Spirit's Descent", "Spirit Strike", "Element Unification"], fill: [["Critical Hit", "Attack"], ["Defense", "Max HP"], ["Critical Hit Resist"]] }
    }
  }
};
