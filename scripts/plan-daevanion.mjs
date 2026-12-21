#!/usr/bin/env node
/*
 * Builds js/data/daevanion-plans.js: the Daevanion stage targets for every class and mode.
 *
 * Input: js/data/daevanion-meta.js (official layouts and the top players' picks, from scripts/update-daevanion.mjs)
 * and the Skills tab of each class (js/data/<class>.js and its Season 2 patch: target level per mode).
 * Run it after update-daevanion.mjs; the daily workflow runs both.
 *
 * Rules (class boards, the four boards share one pool):
 *   Stage 1  Core skill levels: active skills that at least 95 % of the top players level (PvP: the actives the
 *            Skills tab levels to 16+ in PvP, if at least 45 % of the top players take them).
 *   Stage 2  Passives: passive nodes taken by at least 90 % (PvP: 80 %, plus the passives the Skills tab ranks
 *            1st to 3rd or "high" for PvP).
 *   Stage 3  Offensive corners: every Combat Speed, Cooldown Reduction, Damage Boost, Critical Damage Boost and
 *            Multi-Hit Chance corner (PvP also Damage Tolerance).
 *   Stage 4  Utility: the other skills taken by at least 70 % (PvP: 60 %, if the Skills tab levels them in PvP).
 *   Stage 5  The rest of the pool: skills at 55 % (PvP 45 %) or more, then Attack and Critical Hit, then
 *            Max HP and Defense. Max MP and Critical Hit Resist only where a path has to cross them.
 *   Skip     Every other skill node (fewer than 55 % of the top players take it, or the Skills tab skips it in
 *            this mode and fewer than 90 % take it).
 * Ariel, Azphel and Marchutan plans are fixed below (same board for every class).
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WHITE = ["Nezekan", "Zikel", "Vaizel", "Triniel"];
const OFF_CORNERS = [["Combat Speed@U", 3], ["Cooldown Reduction@U", 3], ["Damage Boost@U", 3], ["Critical Damage Boost@U", 3], ["Multi-Hit Chance@U", 3]];
const LABEL = { assassin: "Assassins", brawler: "Brawlers", chanter: "Chanters", cleric: "Clerics", gladiator: "Gladiators", ranger: "Rangers", sorcerer: "Sorcerers", spiritmaster: "Spiritmasters", templar: "Templars" };

async function loadSite() {
  const html = await readFile(path.join(ROOT, "index.html"), "utf8");
  const files = [...html.matchAll(/src="(js\/data\/[^"?]+)/g)].map((m) => m[1]).filter((f) => !/daevanion-plans/.test(f));
  const window = { localStorage: { getItem() { }, setItem() { } } };
  for (const f of files) new Function("window", await readFile(path.join(ROOT, f), "utf8"))(window);
  return window;
}

const lvNum = (s) => {
  s = String(s || "");
  if (/skip|not needed|no points/i.test(s)) return -1;
  const n = (s.match(/\d+/g) || []).map(Number).filter((x) => x >= 5 && x <= 30);
  return n.length ? Math.max(...n) : 0;
};
const pasRank = (s) => { s = String(s || "").trim(); return /skip|no points|not needed/i.test(s) ? -1 : /1st|2nd|3rd|high|max|20/i.test(s) ? 20 : /^[–-]$/.test(s) ? 0 : s ? 10 : 0; };
const names = (a) => a.map((o) => o.name);
const pct = (a) => { if (!a.length) return ""; const lo = Math.min(...a.map((o) => o.pick)), hi = Math.max(...a.map((o) => o.pick)); return lo === hi ? `${lo} %` : `${lo}–${hi} %`; };
const list = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.at(-1);

function skillsOf(M, W, cls) {
  const K = M.classes[cls], c = W.AION_CLASSES[cls], sk = {};
  for (const b of WHITE) {
    if (!K.boards[b]) continue;
    const pk = K.picks[b].split(",").map(Number);
    K.boards[b].split(";").forEach((s, i) => {
      const p = s.split(",");
      if (p[2] !== "S") return;
      const name = K.names[+p[4]], o = (sk[name] ||= { name, p: [], act: p[3][0] === "E" });
      o.p.push(pk[i]);
    });
  }
  const act = Object.fromEntries(c.skills.active.map((a) => [a[0], a]));
  const pas = Object.fromEntries((c.skills.passive || []).map((a) => [a[0], a]));
  return Object.values(sk).map((o) => {
    o.pick = Math.round(o.p.reduce((a, b) => a + b, 0) / o.p.length);
    const a = act[o.name], p = pas[o.name];
    o.pve = a ? lvNum(a[1]) : p ? pasRank(p[1]) : 0;
    o.pvp = a ? lvNum(a[2]) : p ? pasRank(p[2]) : 0;
    if (!a && !p && o.pick >= 60) o.pvp = Math.max(o.pvp, 12); // not on the Skills tab: trust the picks
    return o;
  }).sort((a, b) => b.pick - a.pick || a.name.localeCompare(b.name));
}

function planPve(L, who) {
  const used = new Set(), take = (a) => { a.forEach((o) => used.add(o.name)); return a; };
  const ok = (o) => o.pve !== -1 || o.pick >= 90;
  const s1 = take(L.filter((o) => o.act && o.pick >= 95 && ok(o)).slice(0, 5));
  const s2 = take(L.filter((o) => !o.act && !used.has(o.name) && o.pick >= 90 && ok(o)).slice(0, 6));
  const s4 = take(L.filter((o) => !used.has(o.name) && o.pick >= 70 && ok(o)));
  const s5 = take(L.filter((o) => !used.has(o.name) && o.pick >= 55 && ok(o)));
  const skip = L.filter((o) => !used.has(o.name));
  return {
    stages: [
      { t: "Core skill levels", d: `${list(names(s1))}: the skills ${pct(s1)} of the top ${who} level on every board.`, targets: names(s1) },
      { t: "Passives", d: `${list(names(s2))} (${pct(s2)} of the top ${who}).`, targets: names(s2) },
      { t: "Offensive corners", d: "Every orange 4-point damage corner: Combat Speed, Cooldown Reduction, Damage Boost, Critical Damage Boost and Multi-Hit Chance. The paths to them run over Attack and Critical Hit wherever the board allows.", targets: OFF_CORNERS },
      { t: "Utility", d: s4.length ? `${list(names(s4))} (${pct(s4)} of the top ${who}).` : "Nothing else is taken by most top players; the points go into stage 5.", targets: names(s4) }
    ],
    s5: names(s5), skip: names(skip), fill: [["Attack", "Critical Hit"], ["Max HP", "Defense"]],
    why: skip.length ? `${list(skip.map((o) => `${o.name} (${o.pick} %)`))}: few of the top ${who} put points there.` : ""
  };
}

function planPvp(L, who) {
  const used = new Set(), take = (a) => { a.forEach((o) => used.add(o.name)); return a; };
  const s1 = take(L.filter((o) => o.act && o.pvp >= 16 && o.pick >= 45).sort((a, b) => b.pvp - a.pvp || b.pick - a.pick).slice(0, 5));
  const s2 = take(L.filter((o) => !o.act && !used.has(o.name) && o.pvp !== -1 && (o.pick >= 80 || o.pvp >= 20)).sort((a, b) => (b.pvp >= 20) - (a.pvp >= 20) || b.pick - a.pick).slice(0, 6));
  const s4 = take(L.filter((o) => !used.has(o.name) && o.pvp >= 12 && o.pick >= 60));
  const s5 = take(L.filter((o) => !used.has(o.name) && o.pvp !== -1 && o.pick >= 45));
  const skip = L.filter((o) => !used.has(o.name));
  return {
    stages: [
      { t: "Core skill levels", d: `${list(names(s1))}: the skills the PvP build levels to 16 and more.`, targets: names(s1) },
      { t: "Passives", d: `${list(names(s2))}: the PvP passives first, then what most top ${who} take.`, targets: names(s2) },
      { t: "Corners", d: "All damage corners (Combat Speed, Cooldown Reduction, Damage Boost, Critical Damage Boost, Multi-Hit Chance) and the Damage Tolerance corners. Paths run over Attack and Critical Hit.", targets: OFF_CORNERS.concat([["Damage Tolerance@U", 3]]) },
      { t: "Utility", d: s4.length ? `${list(names(s4))}.` : "Nothing else is needed; the points go into stage 5.", targets: names(s4) }
    ],
    s5: names(s5), skip: names(skip), fill: [["Attack", "Critical Hit"], ["Max HP", "Defense"]],
    why: skip.length ? `${list(skip.map((o) => o.name))}: skipped in the PvP build or taken by few top players.` : ""
  };
}

/* Ariel (PvE), Azphel (PvP), Marchutan: same boards for every class. Names as in the official data. */
const ARIEL = {
  note: "Ariel is the PvE board. The top players of every class open all four PvE Damage Boost corners and every Boss Damage Boost node first, then the Attack nodes; Critical Hit Resist almost nobody takes (under 25 %).",
  all: {
    st: [
      { t: "Damage corners", d: "The four PvE Damage Boost corners: +6 % PvE damage, taken by every top player.", targets: [["PvE Damage Boost@U", 4]] },
      { t: "Boss damage and crit", d: "The four Boss Damage Boost nodes (+4 %) and the four Critical Hit nodes (+40).", targets: [["Boss Damage Boost", 4], ["Critical Hit", 4]] },
      { t: "Attack pairs", d: "PvE Attack / PvE Defense and Boss Attack / Boss Defense pairs (99 % and 94 % of the top players), then PvE Attack and Boss Attack.", targets: [["PvE Attack, PvE Defense", 8], ["Boss Attack, Boss Defense", 8], ["PvE Attack", 8], ["Boss Attack", 8]] }
    ],
    fill: [["PvE Attack", "Boss Attack", "PvE Accuracy", "PvE Accuracy, PvE Evasion"], ["PvE Damage Tolerance@U", "Boss Damage Tolerance", "Max HP"]]
  },
  skip: { pve: [], pvp: [], bf: [] }
};
const AZPHEL = {
  note: "Azphel is the PvP board. Every top player opens the four PvP Damage Boost corners; PvP Damage Tolerance corners follow (77 %). The plan here takes the damage side first (PvP Attack, Critical Hit, Accuracy, Status Effect Chance), the defensive nodes come last.",
  all: {
    st: [
      { t: "Damage corners", d: "The four PvP Damage Boost corners: +6 % PvP damage, taken by every top player.", targets: [["PvP Damage Boost@U", 4]] },
      { t: "Attack and chance", d: "PvP Attack, PvP Critical Hit and Status Effect Chance (stuns and knockdowns land more often).", targets: [["PvP Attack", 6], ["PvP Attack, PvP Defense", 4], ["PvP Critical Hit", 6], ["Status Effect Chance", 4]] },
      { t: "Tolerance corners", d: "The four PvP Damage Tolerance corners (+6 % less PvP damage taken) and Status Effect Resist.", targets: [["PvP Damage Tolerance@U", 4], ["Status Effect Resist", 4]] }
    ],
    fill: [["PvP Accuracy", "PvP Accuracy, PvP Evasion", "PvP Attack", "PvP Critical Hit", "Status Effect Chance"], ["Max HP", "PvP Defense", "Status Effect Resist"]]
  },
  skip: { pve: [], pvp: [], bf: [] }
};
const MARCHUTAN = {
  note: "Marchutan is new in Season 2 and fills slowly (top players have about 30 of its 152 nodes). Those who started took one Weapon Damage Boost corner first (80–93 %), over Attack and Accuracy. Values are the Global ones: Weapon Damage Boost +1.5 % per corner.",
  pve: {
    st: [
      { t: "Weapon Damage Boost corners", d: "The four orange corners: +6 % Weapon Damage Boost, the biggest gain on the board.", targets: [["Weapon Damage Boost@U", 4]] },
      { t: "Attack and Critical Hit", d: "Attack and Critical Hit nodes, then the mixed nodes that carry them.", targets: [["Attack", 6], ["Critical Hit", 6], ["Defense, Critical Hit", 4], ["Block, Critical Hit", 2]] },
      { t: "Accuracy and penetration", d: "Accuracy nodes and the four Endurance Penetration nodes.", targets: [["Accuracy", 6], ["Defense, Accuracy", 4], ["Endurance Penetration", 4]] }
    ],
    fill: [["Attack", "Critical Hit", "Accuracy", "Attack, Block"], ["Max HP", "Increases Max HP", "Defense", "Endurance"]]
  },
  pvp: {
    st: [
      { t: "Weapon Damage Boost corners", d: "The four Weapon Damage Boost corners (+6 %).", targets: [["Weapon Damage Boost@U", 4]] },
      { t: "Attack, Critical Hit, penetration", d: "Attack and Critical Hit, then Endurance Penetration.", targets: [["Attack", 6], ["Critical Hit", 6], ["Endurance Penetration", 4]] },
      { t: "Tolerance and Endurance", d: "The four Weapon Damage Tolerance corners and the Endurance nodes.", targets: [["Weapon Damage Tolerance@U", 4], ["Endurance", 4]] }
    ],
    fill: [["Attack", "Critical Hit", "Accuracy", "Defense, Critical Hit", "Defense, Accuracy"], ["Max HP", "Increases Max HP", "Defense"]]
  },
  skip: { pve: ["Restoration Penetration", "Restoration"], pvp: ["Restoration Penetration"], bf: ["Restoration Penetration"] }
};
MARCHUTAN.bf = MARCHUTAN.pvp;

async function main() {
  const W = await loadSite(), M = W.AION_DVMETA;
  if (!M) throw new Error("js/data/daevanion-meta.js missing: run scripts/update-daevanion.mjs first.");
  const out = {
    date: M.date, pool: 416,
    budget: { Ariel: 180, Azphel: 180, Marchutan: 232 },
    stats: {
      offense: {
        pve: ["Attack", "Critical Hit", "Combat Speed", "Cooldown Reduction", "Damage Boost", "Critical Damage Boost", "Multi-Hit Chance", "Accuracy", "PvE Damage Boost", "PvE Attack", "PvE Accuracy", "Boss Attack", "Boss Damage Boost", "Weapon Damage Boost", "Endurance Penetration"],
        pvp: ["Attack", "Critical Hit", "Combat Speed", "Cooldown Reduction", "Damage Boost", "Critical Damage Boost", "Multi-Hit Chance", "Accuracy", "PvP Damage Boost", "PvP Attack", "PvP Critical Hit", "PvP Accuracy", "Status Effect Chance", "Weapon Damage Boost", "Endurance Penetration"]
      },
      avoid: ["Max MP", "Critical Hit Resist", "PvP Critical Hit Resist", "Restoration Penetration"],
      weights: { good: 0.55, avoid: 3, skip: 4, skill: 1.3 }
    },
    classes: {}, ariel: ARIEL, azphel: AZPHEL, marchutan: MARCHUTAN
  };
  for (const cls of Object.keys(M.classes)) {
    const L = skillsOf(M, W, cls), who = LABEL[cls] || cls, pvp = planPvp(L, who);
    out.classes[cls] = { pve: planPve(L, who), pvp, bf: pvp };
    console.log(cls, "PvE", out.classes[cls].pve.stages.map((s) => s.targets.length).join("/"), "skip", out.classes[cls].pve.skip.length, "| PvP skip", pvp.skip.length);
  }
  await writeFile(path.join(ROOT, "js/data/daevanion-plans.js"),
    `/* Daevanion stage plans, built from the top players' picks of ${M.date} by scripts/plan-daevanion.mjs (rules in that file).\n` +
    `   classes.<cls>.<mode>: stages 1-4 (targets per board), s5 = skills for the leftover pool, fill = stat groups for the rest, skip = skill nodes not worth points.\n` +
    `   stats: offensive stats (cheaper on paths) and stats to avoid (dearer). ariel / azphel / marchutan: plans for the shared boards. */\n` +
    `window.AION_DVPLAN = ${JSON.stringify(out)};\n` +
    `/* the Meta Build overview reads the same stages */\n` +
    `(function () { var P = window.AION_DVPLAN, D = window.AION_CLASSES; Object.keys(P.classes).forEach(function (c) { var d = D[c] && D[c].daevanion; if (!d) return; ["pve", "pvp", "bf"].forEach(function (m) { d.plans[m] = P.classes[c][m].stages; d.skip = d.skip || {}; d.skip[m] = P.classes[c][m].skip; }); }); })();\n`);
  console.log("Wrote js/data/daevanion-plans.js");
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
