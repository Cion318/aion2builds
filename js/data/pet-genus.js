/* Genus Insight boards (Cogni, Natura, Fera, Varian, Special), nine slots each, best and second-best line per slot and class.
   Values are the HEROIC range of each line (Insight 10: Heroic 5 %, Unique 15 %). max = what you are aiming for.
   Sources, read 2026-11-23: hackverso (top value of every line), raidrelay and aion2tierlist (slot 4 and slot 7 ranges, best lines),
   mobalytics and vhpg (slot layout, class notes), wikily / gamewith (slot 1 and Special pools), elitegrindlab (Special slot 2 defence lines).
   Published for every line is only the top value; the low end is half of it, as on every range that is published in full.
   Slot layout on Global (checked against an in-game Cogni screenshot): 1 and 5 attack, 2 and 8 defence, 3 6 9 accuracy / crit / block, 4 board line, 7 tolerance. */
window.AION_GENUS = (function () {
  var P = "%";
  /* [low, high, unit] */
  var H = {
    "Max Attack": [10, 20], "Attack Bonus": [8, 16], "PvE Attack": [10, 20], "Boss Attack": [10, 20], "Critical Attack": [10, 20], "Front Attack": [10, 20], "Back Attack": [10, 20], "Penetration": [100, 200],
    "HP Increase": [0.8, 1.6, P], "Defense Bonus": [80, 160], "Boss Defense": [100, 200], "PvE Defense": [100, 200], "Critical Hit Resist": [15, 30],
    "PvE Accuracy": [25, 50], "Accuracy Bonus": [20, 40], "Critical Hit": [15, 30], "Block": [25, 50], "Back Attack Critical Hit": [20, 40], "Evasion Bonus": [15, 30],
    "PvE Damage Boost": [2, 4, P], "Damage Boost": [1.5, 3, P], "Critical Damage Boost": [1.5, 3, P], "Weapon Damage Boost": [1.5, 3, P], "Front Attack Damage Boost": [1.5, 3, P], "Back Attack Damage Boost": [1.5, 3, P],
    "Multi-hit Chance": [1.5, 3, P], "Perfect Chance": [1.5, 3, P], "Double Chance": [1.5, 3, P],
    "PvE Damage Tolerance": [2, 4, P], "Damage Tolerance": [1.5, 3, P], "Endurance": [1.5, 3, P], "Weapon Damage Tolerance": [1.5, 3, P], "Regeneration": [1.5, 3, P]
  };
  function line(n) {
    var h = H[n]; if (!h) throw new Error("no range for " + n);
    var u = h[2] || "";
    return [n, h[1] + u, h[0] + "–" + h[1] + u];
  }
  /* class traits taken from the guides: positional side, chance line on Natura, slot 7 second pick, slot 3/6/9 pair */
  var CL = {
    assassin: { side: "Back", atk: "Back Attack", chance: "Multi-hit Chance", s7: "Damage Tolerance", pveU: ["PvE Accuracy", "Back Attack Critical Hit"], pvpU: ["Accuracy Bonus", "Back Attack Critical Hit"] },
    templar: { side: "Front", atk: "Front Attack", chance: "Perfect Chance", s7: "Endurance", pveU: ["Block", "PvE Accuracy"], pvpU: ["Block", "Accuracy Bonus"] },
    gladiator: { side: "Front", atk: "Front Attack", chance: "Multi-hit Chance", s7: "Endurance", cogni: "Critical Damage Boost", pveU: ["PvE Accuracy", "Critical Hit"], pvpU: ["Accuracy Bonus", "Critical Hit"] },
    ranger: { side: "Back", atk: "PvE Attack", chance: "Perfect Chance", s7: "Damage Tolerance", pveU: ["PvE Accuracy", "Accuracy Bonus"], pvpU: ["Accuracy Bonus", "Critical Hit"] },
    sorcerer: { side: "Back", atk: "PvE Attack", chance: "Perfect Chance", s7: "Endurance", pveU: ["PvE Accuracy", "Accuracy Bonus"], pvpU: ["Accuracy Bonus", "Critical Hit"] },
    spiritmaster: { side: "Back", atk: "PvE Attack", chance: "Perfect Chance", s7: "Damage Tolerance", pveU: ["PvE Accuracy", "Accuracy Bonus"], pvpU: ["Accuracy Bonus", "Critical Hit"] },
    cleric: { side: "Back", atk: "PvE Attack", chance: "Perfect Chance", s7: "Regeneration", pveU: ["PvE Accuracy", "Block"], pvpU: ["Accuracy Bonus", "Block"] },
    chanter: { side: "Back", atk: "PvE Attack", chance: "Perfect Chance", s7: "Regeneration", pveU: ["PvE Accuracy", "Block"], pvpU: ["Accuracy Bonus", "Block"] }
  };
  function pair(a, b) { return [line(a), line(b)]; }
  function slot4(g, c, pve) {
    var pos = c.side + " Attack Damage Boost", pvp = !pve;
    if (g === "Cogni") return pve ? pair(c.cogni || "PvE Damage Boost", c.cogni ? "PvE Damage Boost" : "Damage Boost") : pair("Damage Boost", "Critical Damage Boost");
    if (g === "Fera") return pve ? pair("PvE Damage Boost", "Weapon Damage Boost") : pair("Damage Boost", "Weapon Damage Boost");
    if (g === "Natura") return pve ? pair("PvE Damage Boost", c.chance) : pair(c.chance, c.chance === "Perfect Chance" ? "Multi-hit Chance" : "Perfect Chance");
    if (g === "Varian") {
      if (c.side === "Back" && c.atk === "Back Attack" || c.side === "Front" && c.atk === "Front Attack" && pvp) return pair(pos, pve ? "PvE Damage Boost" : "Damage Boost");
      return pve ? pair(c.side === "Front" ? pos : "PvE Damage Boost", c.side === "Front" ? "PvE Damage Boost" : pos) : pair(pos, "Damage Boost");
    }
    /* Special */
    return pair("Double Chance", c.atk === "Back Attack" || c.atk === "Front Attack" ? pos : "Damage Boost");
  }
  function slot7(g, c, pve) {
    var s2 = c.s7;
    if (pve) {
      if (g === "Varian") return pair("Endurance", "PvE Damage Tolerance");
      if (g === "Special") return pair("Damage Tolerance", s2 === "Regeneration" ? "Regeneration" : "Endurance");
      return pair("PvE Damage Tolerance", s2 === "Damage Tolerance" ? "Endurance" : s2);
    }
    if (g === "Fera") return pair("Weapon Damage Tolerance", "Damage Tolerance");
    if (g === "Natura" || g === "Varian") return pair("Endurance", "Regeneration");
    return pair("Damage Tolerance", s2 === "Damage Tolerance" ? "Endurance" : s2);
  }
  function slot15(c, pve) {
    if (pve) return c.atk === "PvE Attack" ? pair("PvE Attack", "Max Attack") : pair(c.atk, "PvE Attack");
    return c.atk === "PvE Attack" ? pair("Max Attack", "Attack Bonus") : pair(c.atk, "Max Attack");
  }
  function table(cls, mode) {
    var c = CL[cls] || CL.assassin, pve = mode === "pve", out = {};
    ["Cogni", "Natura", "Fera", "Varian", "Special"].forEach(function (g) {
      var u = pve ? c.pveU : c.pvpU, a = slot15(c, pve), d = pve ? pair("HP Increase", "Defense Bonus") : pair("Critical Hit Resist", "HP Increase");
      out[g] = [a, d, pair(u[0], u[1]), slot4(g, c, pve), a, pair(u[0], u[1]), slot7(g, c, pve), d, pair(u[0], u[1])];
    });
    return out;
  }
  return { table: table, heroic: H, classes: CL, odds: [["Lv 10", "Heroic 5 %, Unique 15 %, Epic 30 %, Rare 30 %, Common 20 %"], ["Lv 9", "Heroic 1 %, Unique 10 %, Epic 39 %"], ["Lv 8", "Unique 5 %, no Heroic"]] };
})();
