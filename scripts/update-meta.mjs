#!/usr/bin/env node
/*
 * Daily data refresh for AION 2 Builds.
 *
 * Reads the characters in scripts/roster.json from NCSoft's public AION 2 character info
 * (the same data the official "Character Info" page at aion2.plaync.com shows), samples the
 * strongest per class by current combat power and rebuilds:
 *   js/data/gear-meta.js    Soul Binding lines and items per gear slot (PvE block; the PvP block is kept)
 *   js/data/arcana-meta.js  Arcana card usage and the most rolled skill lines per card
 *   js/data/arcana-pools.js which skills roll on which Arcana card and on rings (for the Arcana calculator);
 *                           merged with the old file, so skills seen once stay in the pool
 *
 * No dependencies, Node 20+. Polite by design: one request at a time with a pause in between.
 * Env: SAMPLE (characters per class, default 50), CHECK (roster entries checked per class, default 50),
 *      DELAY_MS (pause before each request, default 300), PARALLEL (item requests in flight, default 5), ONLY (comma list of classes, for testing),
 *      DRY_RUN=1 (print a summary, write nothing).
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const UA = "aion2builds-data-updater (+https://github.com/cion318/aion2builds)";
const SITE = "https://aion2.plaync.com";
const SEARCH = "https://api-search.plaync.com/aion2global/search/v2/character";
const SAMPLE = +process.env.SAMPLE || 50;
const CHECK = +process.env.CHECK || 50;
const DELAY = process.env.DELAY_MS != null ? +process.env.DELAY_MS : 300;
const PARALLEL = +process.env.PARALLEL || 5; // item detail requests in flight per character
const ONLY = (process.env.ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
const DRY = process.env.DRY_RUN === "1";
const MIN_PER_CLASS = 6; // fewer usable characters than this: keep the old data for that class

const GEAR_SLOTS = {
  MainHand: "Main hand", SubHand: "Off hand", Helmet: "Helmet", Shoulder: "Shoulders", Torso: "Torso",
  Pants: "Pants", Gloves: "Gloves", Boots: "Boots", Cape: "Cape", Necklace: "Necklace",
  Earring1: "Earring", Earring2: "Earring", Ring1: "Ring", Ring2: "Ring", Bracelet1: "Bracelet", Bracelet2: "Bracelet",
};
const ARCANA_SLOTS = ["Arcana1", "Arcana2", "Arcana3", "Arcana4", "Arcana5", "Arcana6"];
const LINES_PER_SLOT = 8;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const file = (url) => (url || "").split("/").pop();
const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);
const log = (...a) => console.log(...a);

let requests = 0;
async function getJSON(url, params) {
  const u = new URL(url);
  for (const [k, v] of Object.entries(params || {})) if (v != null && v !== "") u.searchParams.set(k, v);
  for (let attempt = 1; ; attempt++) {
    await sleep(DELAY);
    requests++;
    try {
      const res = await fetch(u, { headers: { "User-Agent": UA, Accept: "application/json" } });
      const type = res.headers.get("content-type") || "";
      if (res.ok && type.includes("json")) return await res.json();
      if (res.status === 404 || res.status === 400) return null;
      throw new Error(`HTTP ${res.status} ${type}`);
    } catch (e) {
      if (attempt >= 3) { console.warn(`  ! ${u.pathname}: ${e.message}`); return null; }
      await sleep(2000 * attempt);
    }
  }
}

/* run fn over items with at most n requests in flight, results in input order */
async function pool(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (next < items.length) { const i = next++; out[i] = await fn(items[i]); }
  }));
  return out;
}

const strip = (s) => String(s || "").replace(/<[^>]+>/g, "");

async function findCharacter(name, server, pcIds) {
  const data = await getJSON(SEARCH, { keyword: name, pcId: pcIds.join(","), region: "eu", localeInfo: "en-US", size: 40 });
  const hit = (data?.list || []).find((c) => strip(c.name) === name && c.serverName === server);
  return hit ? { id: decodeURIComponent(hit.characterId), serverId: hit.serverId } : null;
}

const charParams = (c) => ({ region: "eu", lang: "en-US", characterId: c.id, serverId: c.serverId });

/* ---------- collect ---------- */
async function collectClass(cls, roster, pcIds) {
  const entries = roster.split(",").slice(0, CHECK).map((s) => { const i = s.lastIndexOf("@"); return { name: s.slice(0, i), server: s.slice(i + 1) }; });
  const found = [];
  for (const e of entries) {
    const c = await findCharacter(e.name, e.server, pcIds);
    if (!c) { log(`  - ${e.name}@${e.server}: not found`); continue; }
    const info = await getJSON(`${SITE}/api/character/info`, charParams(c));
    const p = info?.profile;
    if (!p || String(p.className).toLowerCase() !== cls) { log(`  - ${e.name}@${e.server}: no profile`); continue; }
    const il = (info.stat?.statList || []).find((s) => s.type === "ItemLevel")?.value || 0;
    found.push({ ...c, name: e.name, server: e.server, cp: p.combatPower || 0, il });
  }
  found.sort((a, b) => b.cp - a.cp);
  const sample = found.slice(0, SAMPLE);
  log(`  ${found.length} found, sampling ${sample.length} (CP ${sample.at(-1)?.cp ?? "-"} to ${sample[0]?.cp ?? "-"})`);

  const chars = [];
  for (const c of sample) {
    const eq = await getJSON(`${SITE}/api/character/equipment`, charParams(c));
    const list = eq?.equipment?.equipmentList;
    if (!list) continue;
    const wanted = list.filter((it) => GEAR_SLOTS[it.slotPosName] || ARCANA_SLOTS.includes(it.slotPosName));
    const pieces = await pool(wanted, PARALLEL, async (it) => {
      const d = await getJSON(`${SITE}/api/character/equipment/item`, {
        id: it.id, enchantLevel: it.enchantLevel, characterId: c.id, serverId: c.serverId, slotPos: it.slotPos, lang: "en-US", region: "eu",
      });
      return {
        slotName: it.slotPosName, name: it.name, grade: it.grade, icon: file(it.icon),
        stats: (d?.subStats || []).map((s) => ({ name: s.name, value: String(s.value ?? "") })),
        skills: (d?.subSkills || []).map((s) => ({ name: s.name, icon: file(s.icon) })),
      };
    });
    chars.push({ name: c.name, server: c.server, cp: c.cp, pieces });
  }
  return chars;
}

/* ---------- aggregate ---------- */
function numeric(v) { const n = parseFloat(String(v).replace(/[^0-9.]/g, "")); return isNaN(n) ? -1 : n; }

function gearFor(chars) {
  const lines = {}, items = {}, icons = {};
  for (const slot of new Set(Object.values(GEAR_SLOTS))) {
    const pieces = chars.flatMap((c) => c.pieces.filter((p) => GEAR_SLOTS[p.slotName] === slot));
    const n = pieces.length;
    if (!n) continue;
    const count = new Map();
    const bump = (key, skill, value, unique) => {
      const o = count.get(key) || { n: 0, best: "", bestN: -1, skill };
      o.n++;
      if (unique && value && numeric(value) > o.bestN) { o.best = value; o.bestN = numeric(value); }
      count.set(key, o);
    };
    for (const p of pieces) {
      const seen = new Set();
      for (const s of p.stats) if (!seen.has(s.name)) { seen.add(s.name); bump(s.name, 0, s.value, p.grade === "Unique"); }
      for (const s of p.skills) if (!seen.has(s.name)) { seen.add(s.name); bump(s.name, 1, "", false); icons[s.name] = s.icon; }
    }
    lines[slot] = [...count.entries()].sort((a, b) => b[1].n - a[1].n || a[0].localeCompare(b[0])).slice(0, LINES_PER_SLOT)
      .map(([name, o]) => [name, pct(o.n, n), o.skill ? "" : o.best, o.skill]);
    const byItem = new Map();
    for (const p of pieces) { const o = byItem.get(p.name) || { n: 0, icon: p.icon, grade: p.grade }; o.n++; byItem.set(p.name, o); }
    items[slot] = [...byItem.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 2).map(([name, o]) => [name, pct(o.n, n), o.icon, o.grade]);
  }
  for (const k of Object.keys(icons)) if (!Object.values(lines).some((L) => L.some((l) => l[0] === k && l[3]))) delete icons[k];
  return { lines, items, icons };
}

function arcanaFor(chars, parts) {
  const cards = [], best = {};
  ARCANA_SLOTS.forEach((slot, i) => {
    const pieces = chars.map((c) => c.pieces.find((p) => p.slotName === slot)).filter(Boolean);
    const n = chars.length;
    if (!pieces.length) return;
    const byCard = new Map();
    for (const p of pieces) { const o = byCard.get(p.name) || { n: 0, icon: p.icon }; o.n++; byCard.set(p.name, o); }
    const top = [...byCard.entries()].sort((a, b) => b[1].n - a[1].n);
    const a = top[0], b = top[1];
    cards.push([slot, a[1].icon, a[0], pct(a[1].n, n), b ? b[1].icon : "", b ? b[0] : "", b ? pct(b[1].n, n) : 0]);
    const sk = new Map();
    for (const p of pieces) for (const s of p.skills) { const o = sk.get(s.name) || { n: 0, icon: s.icon }; o.n++; sk.set(s.name, o); }
    const lines = [...sk.entries()].sort((x, y) => y[1].n - x[1].n).slice(0, 4)
      .map(([name, o]) => [name, pct(o.n, pieces.length), /Passive/i.test(o.icon) ? "P" : "A", o.icon]);
    if (lines.length) best[parts[i]] = lines;
  });
  return { cards, best };
}

/* Skill pools for the Arcana calculator: every skill seen on an Arcana card or a ring.
   Parchment / Compass / Bell / Mirror roll a fixed part of the skills (the skill's "home"), Chalice and Scales roll all.
   Rings roll actives. Entry: [name, A/P, icon, home card or "", 1 = rolls on rings]. Merged with the old pool. */
const HOMES = ["Parchment", "Compass", "Bell", "Mirror"];
function poolsFor(chars, parts, old) {
  const m = new Map((old?.skills || []).map((s) => [s[0], s.slice()]));
  const get = (s) => { if (!m.has(s.name)) m.set(s.name, [s.name, /Passive/i.test(s.icon) ? "P" : "A", s.icon, "", 0]); const e = m.get(s.name); if (s.icon) e[2] = s.icon; return e; };
  for (const c of chars) for (const p of c.pieces) {
    const i = ARCANA_SLOTS.indexOf(p.slotName);
    if (i > -1) for (const s of p.skills) { const e = get(s); if (HOMES.includes(parts[i])) e[3] = parts[i]; }
    else if (/^Ring/.test(p.slotName)) for (const s of p.skills) get(s);
  }
  for (const e of m.values()) { if (e[3] === "Bell" || e[3] === "Mirror") e[1] = "P"; e[4] = e[1] === "A" ? 1 : 0; } // Bell / Mirror roll passives only
  const skills = [...m.values()].sort((a, b) => a[1].localeCompare(b[1]) || (HOMES.indexOf(a[3]) + 9) % 9 - (HOMES.indexOf(b[3]) + 9) % 9 || a[0].localeCompare(b[0]));
  return { skills };
}

/* ---------- read / write the data files ---------- */
async function loadGlobal(rel, name) {
  const src = await readFile(path.join(ROOT, rel), "utf8");
  const window = {};
  new Function("window", src)(window);
  return window[name];
}

function today() {
  return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Berlin" }).replace("Sept", "Sep");
}

async function main() {
  const roster = JSON.parse(await readFile(path.join(ROOT, "scripts/roster.json"), "utf8"));
  const gear = await loadGlobal("js/data/gear-meta.js", "AION_GEARMETA");
  const arc = await loadGlobal("js/data/arcana-meta.js", "AION_ARCMETA");
  const pools = await loadGlobal("js/data/arcana-pools.js", "AION_ARCPOOL").catch(() => ({ classes: {} }));

  const pc = await getJSON(`${SITE}/en-us/api/gameinfo/pcdata`, { region: "eu" });
  if (!pc?.pcDataList?.length) throw new Error("NCSoft class list not reachable; nothing changed.");
  const pcIds = {};
  for (const p of pc.pcDataList) (pcIds[p.classText.toLowerCase()] ||= []).push(p.id);

  const date = today();
  const updated = [], skipped = [];
  for (const cls of Object.keys(roster.classes)) {
    if (ONLY.length && !ONLY.includes(cls)) continue;
    log(`\n${cls}`);
    const chars = await collectClass(cls, roster.classes[cls], pcIds[cls] || []);
    if (chars.length < MIN_PER_CLASS) { skipped.push(cls); log(`  only ${chars.length} usable, keeping old data`); continue; }
    const g = gearFor(chars);
    const old = gear.classes[cls] || {};
    gear.classes[cls] = { pve: g.lines, pvp: old.pvp || g.lines, items: g.items, icons: { ...(old.icons || {}), ...g.icons } };
    const a = arcanaFor(chars, arc.parts);
    arc.classes[cls] = { cards: a.cards, best: a.best };
    pools.classes[cls] = poolsFor(chars, arc.parts, pools.classes[cls]);
    updated.push(`${cls} (${chars.length})`);
  }
  log(`\n${requests} requests. Updated: ${updated.join(", ") || "none"}. Kept old: ${skipped.join(", ") || "none"}.`);
  if (!updated.length) throw new Error("No class could be updated; nothing changed.");
  if (DRY) return;

  const sample = SAMPLE >= CHECK ? `EU top ${CHECK} per class by combat power` : `EU top ${CHECK} per class by combat power, ${SAMPLE} sampled`;
  if (!gear.pvpDate) gear.pvpDate = gear.date; // the PvP block is not rebuilt; keep the date of its manual read
  gear.src = arc.src = `${SITE}/en-us/characters/index`;
  gear.srcName = arc.srcName = "NCSoft character info";
  gear.sample = arc.sample = sample;
  gear.date = arc.date = date;
  gear.updated = arc.updated = new Date().toISOString();
  gear.rosterUpdated = roster.updated; // the site warns when the top-player list is older than 7 days

  await writeFile(path.join(ROOT, "js/data/gear-meta.js"),
    `/* Soul Binding meta per gear slot, built ${date} by scripts/update-meta.mjs from NCSoft's public AION 2 character info.\n` +
    `   Sample: ${sample} (roster: scripts/roster.json). PvE block = the characters' current gear; PvP block = last manual read.\n` +
    `   Line: [name, share of sampled pieces with it (%), best value seen on a Unique piece, 1 = skill line]. Items: [name, share (%), icon file, grade]. */\n` +
    `window.AION_GEARMETA = ${JSON.stringify(gear)};\n`);
  await writeFile(path.join(ROOT, "js/data/arcana-meta.js"),
    `/* Arcana meta, built ${date} by scripts/update-meta.mjs from NCSoft's public AION 2 character info (${sample}).\n` +
    `   cards: [slot, art, name, share%, alsoArt, alsoName, alsoShare]; best: part -> [skill, share%, A/P, icon] */\n` +
    `window.AION_ARCMETA = ${JSON.stringify(arc)};\n`);
  pools.date = date;
  await writeFile(path.join(ROOT, "js/data/arcana-pools.js"),
    `/* Arcana calculator skill pools, built ${date} by scripts/update-meta.mjs from NCSoft's public AION 2 character info, merged with earlier runs.\n` +
    `   skills: [name, A/P, icon, home card (Parchment / Compass / Bell / Mirror; Chalice and Scales roll every skill), 1 = rolls on rings] */\n` +
    `window.AION_ARCPOOL = ${JSON.stringify(pools)};\n`);
  log("Wrote js/data/gear-meta.js, js/data/arcana-meta.js and js/data/arcana-pools.js");
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
