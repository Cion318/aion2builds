#!/usr/bin/env node
/*
 * Daevanion meta for AION 2 Builds.
 *
 * Reads the Daevanion boards of the strongest players per class (scripts/roster.json) from NCSoft's public
 * AION 2 character info (the same data aion2index and the official "Character Info" page show) and writes
 *   js/data/daevanion-meta.js   official node layout of every board (four class boards per class, Ariel, Azphel,
 *                               Marchutan) and, per class, how many of the sampled players opened each node.
 * The site plans its stage paths from these pick rates (js/app.js, Daevanion tab).
 *
 * No dependencies, Node 20+. One request at a time with a pause in between.
 * Env: SAMPLE (characters per class, default 50), CHECK (roster entries checked per class, default 50),
 *      DELAY_MS (default 300), ONLY (comma list of classes), DRY_RUN=1, CACHE=dir (keep raw answers there, for testing).
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const UA = "aion2builds-data-updater (+https://github.com/cion318/aion2builds)";
const SITE = "https://aion2.plaync.com";
const SEARCH = "https://api-search.plaync.com/aion2global/search/v2/character";
const SAMPLE = +process.env.SAMPLE || 50;
const CHECK = +process.env.CHECK || 50;
const DELAY = process.env.DELAY_MS != null ? +process.env.DELAY_MS : 300;
const ONLY = (process.env.ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
const DRY = process.env.DRY_RUN === "1";
const CACHE = process.env.CACHE || "";
const MIN_PER_CLASS = 6;
const WHITE = ["Nezekan", "Zikel", "Vaizel", "Triniel"];
const SHARED = ["Ariel", "Azphel", "Marchutan"];
const GRADE = { Common: "C1", Rare: "R2", Legend: "E3", Unique: "U4", None: "C0" };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);
const strip = (s) => String(s || "").replace(/<[^>]+>/g, "");
let requests = 0;

async function getJSON(url, params) {
  const u = new URL(url);
  for (const [k, v] of Object.entries(params || {})) if (v != null && v !== "") u.searchParams.set(k, v);
  const key = CACHE && path.join(CACHE, Buffer.from(u.pathname + u.search).toString("base64url").slice(-120) + ".json");
  if (key && existsSync(key)) return JSON.parse(await readFile(key, "utf8"));
  for (let attempt = 1; ; attempt++) {
    await sleep(DELAY);
    requests++;
    try {
      const res = await fetch(u, { headers: { "User-Agent": UA, Accept: "application/json" } });
      const type = res.headers.get("content-type") || "";
      if (res.ok && type.includes("json")) {
        const j = await res.json();
        if (key) await writeFile(key, JSON.stringify(j));
        return j;
      }
      if (res.status === 404 || res.status === 400) return null;
      throw new Error(`HTTP ${res.status} ${type}`);
    } catch (e) {
      if (attempt >= 3) { console.warn(`  ! ${u.pathname}: ${e.message}`); return null; }
      await sleep(2000 * attempt);
    }
  }
}

async function findCharacter(name, server, pcIds) {
  const data = await getJSON(SEARCH, { keyword: name, pcId: pcIds.join(","), region: "eu", localeInfo: "en-US", size: 40 });
  const hit = (data?.list || []).find((c) => strip(c.name) === name && c.serverName === server);
  return hit ? { id: decodeURIComponent(hit.characterId), serverId: hit.serverId } : null;
}
const charParams = (c) => ({ region: "eu", lang: "en-US", characterId: c.id, serverId: c.serverId });

/* node name as the site uses it: skill nodes by skill name, stat nodes by stat name */
function nodeName(n) {
  if (n.type === "SkillLevel") return n.name.replace(/^Skill Level Up - /, "");
  return n.name;
}
function nodeEffect(n) { return (n.effectList || []).map((e) => e.desc).filter(Boolean).join(", "); }

async function collectClass(cls, roster, pcIds) {
  const entries = roster.split(",").slice(0, CHECK).map((s) => { const i = s.lastIndexOf("@"); return { name: s.slice(0, i), server: s.slice(i + 1) }; });
  const found = [];
  for (const e of entries) {
    const c = await findCharacter(e.name, e.server, pcIds);
    if (!c) { log(`  - ${e.name}@${e.server}: not found`); continue; }
    const info = await getJSON(`${SITE}/api/character/info`, charParams(c));
    const p = info?.profile;
    if (!p || String(p.className).toLowerCase() !== cls) { log(`  - ${e.name}@${e.server}: no profile`); continue; }
    const boards = (info.daevanion?.boardList || []).filter((b) => b.open);
    found.push({ ...c, name: e.name, cp: p.combatPower || 0, boards });
  }
  found.sort((a, b) => b.cp - a.cp);
  const sample = found.slice(0, SAMPLE);
  log(`  ${found.length} found, sampling ${sample.length} (CP ${sample.at(-1)?.cp ?? "-"} to ${sample[0]?.cp ?? "-"})`);
  const chars = [];
  for (const c of sample) {
    const boards = {};
    for (const b of c.boards) {
      const d = await getJSON(`${SITE}/api/character/daevanion/detail`, { ...charParams(c), boardId: b.id });
      if (d?.nodeList?.length) boards[b.name] = d.nodeList.filter((n) => n.type !== "None");
    }
    if (Object.keys(boards).length) chars.push({ name: c.name, cp: c.cp, boards });
  }
  return chars;
}

/* layout string "row,col,kind,grade,nameIndex" (kind S skill, T stat, * start) plus effects per name */
function layoutOf(nodes, names, effects) {
  const sorted = nodes.slice().sort((a, b) => a.row - b.row || a.col - b.col);
  return sorted.map((n) => {
    const nm = nodeName(n);
    let i = names.indexOf(nm);
    if (i < 0) { i = names.push(nm) - 1; effects[i] = nodeEffect(n); }
    const kind = n.type === "Start" ? "*" : n.type === "SkillLevel" ? "S" : "T";
    return [n.row, n.col, kind, GRADE[n.grade] || "C1", i].join(",");
  }).join(";");
}
/* pick rate per node, in the layout's order: percent of sampled players who opened it */
function picksOf(layoutNodes, chars, board) {
  const have = chars.filter((c) => c.boards[board]);
  if (!have.length) return "";
  const sorted = layoutNodes.slice().sort((a, b) => a.row - b.row || a.col - b.col);
  return sorted.map((n) => {
    if (n.type === "Start") return 100;
    const k = have.filter((c) => c.boards[board].some((m) => m.row === n.row && m.col === n.col && m.open)).length;
    return Math.round((100 * k) / have.length);
  }).join(",");
}

function today() {
  return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Berlin" }).replace("Sept", "Sep");
}

async function loadOld() {
  try {
    const src = await readFile(path.join(ROOT, "js/data/daevanion-meta.js"), "utf8");
    const window = {};
    new Function("window", src)(window);
    return window.AION_DVMETA;
  } catch { return null; }
}

async function main() {
  if (CACHE) await mkdir(CACHE, { recursive: true });
  const roster = JSON.parse(await readFile(path.join(ROOT, "scripts/roster.json"), "utf8"));
  const pc = await getJSON(`${SITE}/en-us/api/gameinfo/pcdata`, { region: "eu" });
  if (!pc?.pcDataList?.length) throw new Error("NCSoft class list not reachable; nothing changed.");
  const pcIds = {};
  for (const p of pc.pcDataList) (pcIds[p.classText.toLowerCase()] ||= []).push(p.id);

  const old = await loadOld();
  const out = old || { classes: {}, shared: { names: [], effects: [], boards: {} } };
  out.shared ||= { names: [], effects: [], boards: {} };
  const updated = [], skipped = [];
  for (const cls of Object.keys(roster.classes)) {
    if (ONLY.length && !ONLY.includes(cls)) continue;
    log(`\n${cls}`);
    const chars = await collectClass(cls, roster.classes[cls], pcIds[cls] || []);
    if (chars.length < MIN_PER_CLASS) { skipped.push(cls); log(`  only ${chars.length} usable, keeping old data`); continue; }
    const C = { names: [], effects: [], boards: {}, picks: {}, n: chars.length };
    const ref = (b) => chars.find((c) => c.boards[b])?.boards[b];
    for (const b of WHITE) {
      const nodes = ref(b);
      if (!nodes) continue;
      C.boards[b] = layoutOf(nodes, C.names, C.effects);
      C.picks[b] = picksOf(nodes, chars, b);
    }
    for (const b of SHARED) {
      const nodes = ref(b);
      if (!nodes) continue;
      // the outer boards are the same for every class: keep one layout, pick rates per class
      const lay = layoutOf(nodes, out.shared.names, out.shared.effects);
      if (out.shared.boards[b] && out.shared.boards[b] !== lay) log(`  ! ${b} layout differs from the stored one; using this one`);
      out.shared.boards[b] = lay;
      C.picks[b] = picksOf(nodes, chars, b);
    }
    out.classes[cls] = C;
    updated.push(`${cls} (${chars.length})`);
  }
  log(`\n${requests} requests. Updated: ${updated.join(", ") || "none"}. Kept old: ${skipped.join(", ") || "none"}.`);
  if (!updated.length) throw new Error("No class could be updated; nothing changed.");
  if (DRY) return;
  out.date = today();
  out.updated = new Date().toISOString();
  out.sample = SAMPLE >= CHECK ? `EU top ${CHECK} per class by combat power` : `EU top ${CHECK} per class by combat power, ${SAMPLE} sampled`;
  out.src = `${SITE}/en-us/characters/index`;
  await writeFile(path.join(ROOT, "js/data/daevanion-meta.js"),
    `/* Daevanion boards, built ${out.date} by scripts/update-daevanion.mjs from NCSoft's public AION 2 character info (${out.sample}).\n` +
    `   classes.<cls>.boards: the four class boards, nodes "row,col,kind,grade,nameIndex" (kind S skill level, T stat, * start; grade C1 common, R2 rare, E3 legend, U4 unique, digit = crystal cost).\n` +
    `   shared.boards: Ariel, Azphel and Marchutan (same for every class). picks: per node in the same order, % of the sampled players who opened it. */\n` +
    `window.AION_DVMETA = ${JSON.stringify(out)};\n`);
  log("Wrote js/data/daevanion-meta.js");
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });
