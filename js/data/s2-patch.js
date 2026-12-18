/* Season 2 merge (loaded after every class file). Applies each class's season2.patch to its Season 1 data, removes Season 1
   items that Season 2 replaced, and fills gear / Marchutan defaults for classes without their own Season 2 rows. */
(function () {
  var S = window.AION_S2, D = window.AION_CLASSES; if (!S || !D) return;
  var SHARD = "Season 2: Stigma Shard limit in the Nightmare and Shugo Festival shops 50 → 70 per character (+40 shards). Wind Breeze Merchants restock with Season 2 items. Five slots stay; a sixth slot and levels 21–25 are KR-only.";
  var MARCH = {
    pve: ["Weapon Damage Boost corners first: 4 × 2.5 % = +10 %, the biggest single gain on the board", "Attack Bonus and Critical Hit nodes on the way (stop Critical Hit at the cap)", "Accuracy Bonus next to them", "Skip Regeneration, Regeneration Penetration and pure Defense/HP nodes unless a path forces you through them"],
    pvp: ["Weapon Damage Tolerance corners first (+10 % in total)", "Critical Hit Resist and Endurance on the way", "Then Weapon Damage Boost corners and Endurance Penetration", "HP and Defense nodes last, they are flat and small"],
    note: "Order derived from the stat totals (KR client data); no Global route has been published yet."
  };
  // generic Season 2 gear rows from the Season 1 rows: same Soul Binding lines, new item names, a 6th line per class
  function deriveGear(c, X) {
    var six = (X && X.sixth) || { pve: "Critical Hit", pvp: "Damage Tolerance" }, rows = [];
    (c.gear.rows || []).forEach(function (r) {
      var slot = r[0], item = r[1], pve = r[2], pvp = r[3] === "Same" ? r[2] : r[3];
      if (/Bracelet/.test(slot)) { rows.push([slot, "Ludra’s Bracelet (3 Ludra vouchers + 5 M Kina) ← Ascension / Liberator Bracelet", pve, pvp]); return; }
      if (/Amulet|Belt|Rune/.test(slot)) { rows.push([slot, "Noble Belt or Fighting Spirit Belt (Abyss shop) · Revelation (PvE) / Fierce Battle (PvP) Amulet · Clash Rune ×2", "Belt choice unconfirmed: Fighting Spirit Belt stats not in the notes", "Fighting Spirit Belt is the likely PvP pick"]); return; }
      var piece = (item.match(/Dragon Lord ([A-Za-z]+)/) || [])[1] || slot.replace(/ ×2| \(off-hand\)/g, "");
      var unv = /unverified/.test(item);
      rows.push([slot, "Splendent Noble/Horned Dragon " + piece + " ← Noble/Horned Dragon ← Splendent Wise/Ebony Dragon Lord" + (unv ? " (S1 lines unverified)" : ""),
        (unv ? "Damage lines: Damage Boost, Attack, Critical Hit, Accuracy" : pve) + " + " + six.pve, (unv ? "Damage Tolerance, Accuracy, Critical Hit Resist" : pvp) + " + " + six.pvp]);
    });
    return { rows: rows, stats: (X && X.gearStats) || c.gear.stats || [], note: "Item names and levels are official. Soul Binding lines are carried over from the Season 1 best-in-slot (still valid stat priorities); the 6th Heroic line is our pick. Noble vs Horned Dragon follows your Wise / Ebony base set." };
  }
  // remove Season 1 patch-date wording that no longer helps (every class object except its season2 block)
  function scrub(t) {
    return t.replace(/Fifth slot \(25 Nov patch\): /g, "Fifth slot: ").replace(/ \(25 Nov patch\)/g, "").replace(/ \(was [^)]*before 25 Nov\)/g, "")
      .replace(/ \(25 Nov: [^)]*\)/g, "").replace(/ \((no longer [^)]*) since 25 Nov\)/g, " ($1)").replace(/ since (the )?25 Nov( buff| patch)?/g, "")
      .replace(/Global now fits five \(25 Nov\), so /g, "With five slots, ").replace(/ \(see Season 2 tab\)/g, " (see the bar above)").replace(/Details in the Season 2 tab\.?/g, "Details in the bar above.")
      .replace(/ \((KR\/TW[^;)]*); Global got slot 5 on 25 Nov 2026\)/g, " ($1)").replace(/10v10/g, "flag battle");
  }
  function deep(o) {
    if (typeof o === "string") return scrub(o);
    if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) o[i] = deep(o[i]); return o; }
    if (o && typeof o === "object") Object.keys(o).forEach(function (k) { if (k !== "season2") o[k] = deep(o[k]); });
    return o;
  }
  var OU = window.AION_OUTER; if (OU && OU.classes) ["ariel", "azphel"].forEach(function (b) { var C = OU.classes[b]; if (C && !C.brawler && C.gladiator) C.brawler = C.gladiator; });
  var GN = window.AION_GENUS; if (GN && GN.classes && !GN.classes.brawler && GN.classes.gladiator) GN.classes.brawler = GN.classes.gladiator;
  Object.keys(D).forEach(function (id) {
    var c = D[id], X = c.season2; if (!X) return;
    var P = X.patch || {};
    if (P.tagline) c.tagline = P.tagline;
    if (P.sources) c.sources = P.sources.concat(c.sources || []);
    if (P.modes) Object.keys(P.modes).forEach(function (m) { c.modes[m] = Object.assign({}, c.modes[m], P.modes[m]); });
    if (P.active) {
      c.skills.active = c.skills.active.filter(function (s) { return P.active[s[0]] !== null; });
      c.skills.active.forEach(function (s) {
        var a = P.active[s[0]]; if (!a) return;
        if (a.lv) { s[1] = a.lv[0]; s[2] = a.lv[1]; }
        if (a.pve) s[3] = a.pve; if (a.pvp) s[4] = a.pvp; if (a.note) s[5] = a.note;
      });
      (P.addActive || []).forEach(function (s) { c.skills.active.push(s); });
    }
    if (P.passive) {
      c.skills.passive = c.skills.passive.filter(function (r) { return P.passive[r[0]] !== null; });
      c.skills.passive.forEach(function (r) { var a = P.passive[r[0]]; if (a) { r[1] = a[0]; r[2] = a[1]; r[3] = a[2]; } });
    }
    if (P.levelOrder) c.skills.levelOrder = P.levelOrder;
    if (P.bfNotes) c.skills.bfNotes = P.bfNotes;
    c.skills.patch = null;
    c.skills.later = (P.skillsLater || c.skills.later || []).filter(function (x) { return !/Season 2 tab|reached Global|brought the KR/.test(x); });
    if (P.renameStigma) Object.keys(P.renameStigma).forEach(function (o) {
      var n = P.renameStigma[o], E = c.stigmas.effects;
      if (E[o]) { E[n] = E[n] || E[o]; delete E[o]; }
      ["pve", "pvp", "bf"].forEach(function (m) { (c.stigmas.loadouts[m] || []).forEach(function (L) { L.order = L.order.map(function (x) { return x === o ? n : x; }); }); });
    });
    if (P.effects) Object.keys(P.effects).forEach(function (k) { c.stigmas.effects[k] = P.effects[k]; });
    if (P.loadoutWhy) ["pve", "pvp", "bf"].forEach(function (m) { (c.stigmas.loadouts[m] || []).forEach(function (L) { if (P.loadoutWhy[L.id]) L.why = P.loadoutWhy[L.id]; }); });
    (c.stigmas.loadouts.bf || []).forEach(function (L) { L.title = L.title.replace(/10v10/g, "Flag battle"); L.why = L.why.replace(/10v10 /g, ""); });
    if (P.loadouts) Object.keys(P.loadouts).forEach(function (m) { c.stigmas.loadouts[m] = P.loadouts[m]; });
    c.stigmas.shardNotes = [SHARD].concat((c.stigmas.shardNotes || []).filter(function (x) { return !/25 Nov|35 to 50|35 → 50|50 → 70|50 to 70/.test(x); }));
    if (c.stigmas.later) c.stigmas.later = c.stigmas.later.filter(function (x) { return !/Global got slot 5/.test(x) || true; });
    c.gear.ludra = null;
    if (!X.gear) X.gear = deriveGear(c, X);
    if (!X.marchutan) X.marchutan = MARCH;
    if (c.daevanion && c.daevanion.later) c.daevanion.later = c.daevanion.later.filter(function (x) { return !/Marchutan/.test(x); });
    if (c.arcana) c.arcana.globalNote = "";
    c.updated = "2026-12-17";
    ["modes", "skills", "stigmas", "gear", "arcana", "daevanion", "pets", "pantheon"].forEach(function (k) { if (c[k]) deep(c[k]); });
  });
})();
