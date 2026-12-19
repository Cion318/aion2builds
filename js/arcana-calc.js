/* Arcana calculator (Season 2): up to 8 active and 8 passive skills with a target level, two rings with up to 4 skill lines each.
   Finds the Arcana skill lines for all six cards (and the free ring lines) that reach the targets.

   Rules (checked against real +5 cards from NCSoft's character info, Dec 2026):
   - Every card has 4 different skill lines, each +1 to +4. The lines add up to 4 + enhancement (+5 card = 9).
   - Parchment and Compass roll actives, Bell and Mirror roll passives (each skill belongs to one of them);
     Chalice and Scales roll every skill of the class.
   - A ring skill line is +1. Two rings, up to 4 lines each; rings roll actives only.
   Default picks: the Skills tab (order and target levels of the current mode).
   Skill pools per class: js/data/arcana-pools.js. Inputs are saved per class in the browser. */
(function () {
  "use strict";
  var PARTS = ["Chalice", "Parchment", "Compass", "Bell", "Mirror", "Scales"];
  var HOME = { Parchment: 1, Compass: 1, Bell: 1, Mirror: 1 };
  var ORDER = ["Parchment", "Compass", "Bell", "Mirror", "Chalice", "Scales"]; // search order: small pools first
  var MAXS = 8, LV_MIN = 1, LV_MAX = 40, KEY = "aion2-acalc3-", OLDKEY = "aion2-acalc2-", CUR_A = 14, CUR_P = 10;
  var RING_ICON = "Icon_ACC_Ring_0047.png";

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pool(cls) { var P = window.AION_ARCPOOL; return P && P.classes[cls]; }
  function base() { var A = window.AION_ARCMETA; return (A && A.iconBase) || "https://assets.playnccdn.com/static-aion2-gamedata/resources/"; }
  function info(cls, name) {
    var P = pool(cls); if (!P) return null;
    for (var i = 0; i < P.skills.length; i++) if (P.skills[i][0] === name) { var s = P.skills[i]; return { n: s[0], ap: s[1], icon: s[2], home: s[3], ring: !!s[4] }; }
    return null;
  }
  function icon(cls, name, cl) {
    var s = info(cls, name);
    return '<span class="acx-ic' + (cl ? " " + cl : "") + '">' + (s && s.icon ? '<img alt="" loading="lazy" src="' + base() + esc(s.icon) + '" onerror="this.remove()">' : "") + "</span>";
  }
  function clampLv(v) { v = Math.round(+v); return isNaN(v) ? LV_MIN : Math.max(LV_MIN, Math.min(LV_MAX, v)); }

  /* ---------- state ----------
     { act: [{n, cur, tgt}], pas: [{n, cur, tgt}], enh: [6], rings: [[4], [4]] }. Up to 8 actives and 8 passives.
     Default: the Skills tab's priority for this class (see tabPicks). */
  function norm(s) { return String(s).toLowerCase().replace(/\s*\(.*$/, "").replace(/[^a-z0-9]/g, ""); }
  function poolName(cls, name) {
    var P = pool(cls), k = norm(name); if (!P) return null;
    for (var i = 0; i < P.skills.length; i++) if (norm(P.skills[i][0]) === k) return P.skills[i][0];
    return null;
  }
  /* Skills tab rows -> [{n, v}] in tab order, with "A, B" rows split and names mapped to the Arcana pool */
  function tabRows(cls, list, col) {
    var out = [], seen = {};
    (list || []).forEach(function (r) {
      var parts = String(r[0]).split(/, /), names = parts.map(function (x) { return poolName(cls, x); });
      if (names.some(function (x) { return !x; })) names = [poolName(cls, r[0])];
      names.forEach(function (n) { if (n && !seen[n]) { seen[n] = 1; out.push({ n: n, v: String(r[col] == null ? "" : r[col]).trim() }); } });
    });
    return out;
  }
  function lvOf(v) {                                         // "20 (min 16)" -> 20, "12–16" -> 16, "10+2" -> 12, "16 → 20" -> 20
    var m = v.match(/(\d+)\s*\+\s*(\d+)/); if (m) return +m[1] + +m[2];
    var nums = (v.split("(")[0].match(/\d+/g) || v.match(/\d+/g) || []).map(Number);
    return nums.length ? Math.max.apply(null, nums) : null;
  }
  function skipped(v) { return !v || /^[–-]+$/.test(v) || /skip|no points|not needed/i.test(v); }
  function pasRank(v) {                                      // lower = higher priority
    if (/max first/i.test(v)) return 0;
    var m = v.match(/^(\d+)(st|nd|rd|th)\b/i); if (m) return +m[1];
    if (/^max/i.test(v)) return 1.5;
    if (/high/i.test(v)) return 2;
    if (/next|mid/i.test(v)) return 5;
    if (/low/i.test(v)) return 6;
    if (/points/i.test(v)) return 7;
    var L = lvOf(v); if (L != null) return 21 - L;
    return 8;
  }
  function pasTarget(v) {
    if (/max|^1st/i.test(v)) return 20;
    if (/points|low/i.test(v)) return 10;
    var L = /\d+(st|nd|rd|th)/i.test(v) ? null : lvOf(v);
    return L != null ? Math.max(10, Math.min(LV_MAX, L)) : 15;
  }
  function pick8(rows, ok, key) {
    var idx = rows.map(function (r, i) { return i; });
    var good = idx.filter(function (i) { return ok(rows[i]); }).sort(function (a, b) { return key(rows[a]) - key(rows[b]) || a - b; });
    var rest = idx.filter(function (i) { return !ok(rows[i]); });
    return good.concat(rest).slice(0, MAXS).map(function (i) { return rows[i]; });
  }
  function tabPicks(cls, mode) {
    var D = window.AION_CLASSES && window.AION_CLASSES[cls], S = D && D.skills, col = mode === "pve" ? 1 : 2, P = pool(cls);
    var act = [], pas = [];
    if (S) {
      act = pick8(tabRows(cls, S.active, col).filter(function (r) { return info(cls, r.n).ap === "A"; }), function (r) { return !skipped(r.v) && lvOf(r.v) >= 8; }, function (r) { return -lvOf(r.v); })
        .map(function (r) { var L = lvOf(r.v); return { n: r.n, cur: CUR_A, tgt: L && !skipped(r.v) ? Math.max(LV_MIN, Math.min(LV_MAX, L)) : CUR_A }; });
      pas = pick8(tabRows(cls, S.passive, col).filter(function (r) { return info(cls, r.n).ap === "P"; }), function (r) { return !skipped(r.v); }, function (r) { return pasRank(r.v); })
        .map(function (r) { return { n: r.n, cur: CUR_P, tgt: skipped(r.v) ? CUR_P : pasTarget(r.v) }; });
    }
    [["A", act, CUR_A, 20], ["P", pas, CUR_P, 15]].forEach(function (g) {    // fill up from the pool if the tab names fewer than 8
      if (!P) return; var have = {}; g[1].forEach(function (s) { have[s.n] = 1; });
      P.skills.forEach(function (s) { if (g[1].length < MAXS && s[1] === g[0] && !have[s[0]]) g[1].push({ n: s[0], cur: g[2], tgt: g[2] }); });
    });
    return { act: act, pas: pas };
  }
  function metaPicks(cls) {
    var A = window.AION_ARCMETA, K = A && A.classes[cls], score = {};
    if (K && K.best) Object.keys(K.best).forEach(function (part) { K.best[part].forEach(function (b, r) { score[b[0]] = (score[b[0]] || 0) + b[1] * (4 - r); }); });
    var names = Object.keys(score).filter(function (n) { return info(cls, n); }).sort(function (a, b) { return score[b] - score[a]; });
    var by = function (ap, cur, tgt) { return names.filter(function (n) { return info(cls, n).ap === ap; }).slice(0, MAXS).map(function (n) { return { n: n, cur: cur, tgt: tgt }; }); };
    return { act: by("A", CUR_A, 20), pas: by("P", CUR_P, 15) };
  }
  function emptyRings() { return [["*", "*", "*", "*"], ["*", "*", "*", "*"]]; }
  function fresh(cls, mode) { var t = tabPicks(cls, mode); return { act: t.act, pas: t.pas, enh: [5, 5, 5, 5, 5, 5], rings: emptyRings(), mode: mode }; }
  function clean(cls, list, ap) {
    var seen = {};
    return (Array.isArray(list) ? list : []).filter(function (s) { var x = s && info(cls, s.n); if (!x || x.ap !== ap || seen[s.n]) return false; seen[s.n] = 1; return true; })
      .slice(0, MAXS).map(function (s) { return { n: s.n, cur: clampLv(s.cur), tgt: clampLv(s.tgt) }; });
  }
  function load(cls, mode) {
    var st = null;
    try { st = JSON.parse(localStorage.getItem(KEY + cls) || "null"); } catch (e) { }
    if (!st || !Array.isArray(st.act) || !Array.isArray(st.pas) || !Array.isArray(st.rings) || !Array.isArray(st.enh)) {
      var old = null; try { old = JSON.parse(localStorage.getItem(OLDKEY + cls) || "null"); } catch (e) { }
      st = fresh(cls, mode || "pve");
      if (old && Array.isArray(old.rings) && Array.isArray(old.enh)) { st.rings = old.rings; st.enh = old.enh; }   // keep what the 6-skill version knew about rings and cards
    }
    st.act = clean(cls, st.act, "A"); st.pas = clean(cls, st.pas, "P");
    st.rings = [0, 1].map(function (ri) { var r = Array.isArray(st.rings[ri]) ? st.rings[ri] : []; return [0, 1, 2, 3].map(function (k) { var x = r[k]; return x === "*" || x === "" ? x : x && info(cls, x) && info(cls, x).ring ? x : x == null ? "*" : ""; }); });
    return st;
  }
  function save(cls, st) { try { localStorage.setItem(KEY + cls, JSON.stringify(st)); } catch (e) { } }
  /* one priority order over both lists: active 1, passive 1, active 2, passive 2 … (they only meet on Chalice and Scales) */
  function merged(st) {
    var out = [];
    for (var i = 0; i < MAXS; i++) { if (st.act[i]) out.push(st.act[i]); if (st.pas[i]) out.push(st.pas[i]); }
    return out;
  }

  /* ---------- solver ----------
     Lexicographic by priority: rank 1 gets as many levels as the cards and rings can give, then rank 2 as many as still
     fit without taking any from rank 1, and so on. Each step is a yes/no question "can these exact amounts be rolled?",
     answered by an exact search over the skills (home card, Chalice, Scales, rings) with memo on the card states.
     A card with k target lines can give them at most T - (4 - k) points (each other line needs 1), max +4 per line. */
  function solve(cls, st) {
    var L = merged(st);
    var S = L.map(function (s) { var x = info(cls, s.n); return { n: s.n, cur: s.cur, tgt: s.tgt, home: x.home, ring: x.ring && x.ap === "A", ap: x.ap }; });
    var n = S.length, idx = {}; S.forEach(function (s, i) { idx[s.n] = i; });
    var fixed = S.map(function () { return 0; });
    var rings = st.rings.map(function (r) {
      var own = {}, auto = 0;
      r.forEach(function (x) { if (x === "*") auto++; else if (x && idx[x] != null && S[idx[x]].ring && !own[x]) { own[x] = 1; fixed[idx[x]]++; } });
      return { own: own, auto: auto };
    });
    var T = PARTS.map(function (p, i) { return 4 + (+st.enh[i] || 0); });
    var CH = PARTS.indexOf("Chalice"), SC = PARTS.indexOf("Scales");
    var homeOf = S.map(function (s) { return HOME[s.home] ? PARTS.indexOf(s.home) : -1; });
    var ringOk = S.map(function (s) { return [0, 1].map(function (r) { return s.ring && rings[r].auto > 0 && !rings[r].own[s.n]; }); });
    var need = S.map(function (s, i) { return Math.max(0, s.tgt - s.cur - fixed[i]); });
    var capOne = S.map(function (s, i) { return (homeOf[i] >= 0 ? 4 : 0) + 8 + (ringOk[i][0] ? 1 : 0) + (ringOk[i][1] ? 1 : 0); });
    var GORD = ["Parchment", "Compass", "Bell", "Mirror"];

    // can every skill i get exactly dem[i]? returns the assignment or null
    function feasible(dem) {
      var J = [];
      for (var i = 0; i < n; i++) if (dem[i] > 0) J.push(i);
      J.sort(function (a, b) { var ga = GORD.indexOf(S[a].home), gb = GORD.indexOf(S[b].home); ga = ga < 0 ? 9 : ga; gb = gb < 0 ? 9 : gb; return ga - gb || dem[b] - dem[a]; });
      var cnt = [0, 0, 0, 0, 0, 0], sum = [0, 0, 0, 0, 0, 0], rc = [0, 0], fail = new Set(), pick = [];
      var ringLeft = []; for (var q = J.length; q >= 0; q--) ringLeft[q] = q < J.length && (ringOk[J[q]][0] || ringOk[J[q]][1]) || !!ringLeft[q + 1];
      // demand still open per home card and in total, for a quick capacity bound
      function room(c) { return cnt[c] >= 4 ? 0 : Math.min(T[c] - sum[c], 4 * (4 - cnt[c])); }
      function bound(j) {                                   // quick "can the rest still fit?" check
        var uni = room(CH) + room(SC), uniLines = 8 - cnt[CH] - cnt[SC], rg = 0, sumD = [0, 0, 0, 0, 0, 0], exc = [0, 0, 0, 0, 0, 0], outA = 0, outP = 0, lines = 0;
        if (ringLeft[j]) rg = rings[0].auto - rc[0] + rings[1].auto - rc[1];
        for (var q = j; q < J.length; q++) {
          var i = J[q], d = dem[i], h = homeOf[i], rcap = (ringOk[i][0] && rc[0] < rings[0].auto ? 1 : 0) + (ringOk[i][1] && rc[1] < rings[1].auto ? 1 : 0), over = d - (h >= 0 ? 4 : 0) - rcap;
          if (over > 8) return false;
          if (over > 0) lines += over > 4 ? 2 : 1;
          if (h >= 0) { sumD[h] += d; exc[h] += Math.max(0, d - 4); }
          else if (S[i].ap === "P") outP += d; else outA += d;
        }
        if (lines > uniLines) return false;
        for (var c = 0; c < 6; c++) if (sumD[c]) {
          var out = Math.max(exc[c], sumD[c] - room(c));
          if (PARTS[c] === "Bell" || PARTS[c] === "Mirror") outP += out; else outA += out;
        }
        return outP <= uni && outA + outP <= uni + rg;
      }
      function put(c, v) { if (!v) return true; if (cnt[c] >= 4 || sum[c] + v > T[c] - 3 + cnt[c]) return false; cnt[c]++; sum[c] += v; return true; }
      function take(c, v) { if (v) { cnt[c]--; sum[c] -= v; } }
      function go(j) {
        if (j === J.length) return true;
        var i = J[j], d = dem[i], h = homeOf[i];
        var u1 = cnt[CH] * 16 + sum[CH], u2 = cnt[SC] * 16 + sum[SC], same = T[CH] === T[SC] && u1 === u2;
        if (T[CH] === T[SC] && u1 > u2) { var tu = u1; u1 = u2; u2 = tu; }   // Chalice and Scales are the same card then
        var key = j + ":" + u1 + "," + u2 + (ringLeft[j] ? "," + rc[0] + "," + rc[1] : "") + (h >= 0 ? "," + cnt[h] + "," + sum[h] : "");
        if (fail.has(key)) return false;
        if (!bound(j)) { fail.add(key); return false; }
        var rs = [];                                        // rings before Chalice / Scales: passives need those
        if (ringOk[i][0] && ringOk[i][1]) rs.push([1, 1]); if (ringOk[i][0]) rs.push([1, 0]); if (ringOk[i][1]) rs.push([0, 1]); rs.push([0, 0]);
        for (var hv = Math.min(4, d, h >= 0 ? 4 : 0); hv >= 0; hv--) {
          if (!put(h, hv)) continue;
          for (var ri = 0; ri < rs.length; ri++) {
            var r0 = rs[ri][0], r1 = rs[ri][1], left = d - hv - r0 - r1;
            if (left < 0 || left > 8 || rc[0] + r0 > rings[0].auto || rc[1] + r1 > rings[1].auto) continue;
            rc[0] += r0; rc[1] += r1;
            for (var cv = Math.min(4, left); cv >= Math.max(0, left - 4); cv--) {
              var sv = left - cv;
              if (same && sv > cv) continue;
              if (put(CH, cv)) {
                if (put(SC, sv)) {
                  pick[i] = { h: hv, c: cv, s: sv, r: [r0, r1] };
                  if (go(j + 1)) return true;
                  take(SC, sv);
                }
                take(CH, cv);
              }
            }
            rc[0] -= r0; rc[1] -= r1;
          }
          if (h >= 0) take(h, hv);
        }
        fail.add(key); return false;
      }
      return go(0) ? pick : null;
    }

    var dem = S.map(function () { return 0; }), best = [];
    for (var i = 0; i < n; i++) {
      var lo = 0, hi = Math.min(need[i], capOne[i]);
      while (lo < hi) {                                     // largest amount for rank i that still fits
        var mid = (lo + hi + 1) >> 1; dem[i] = mid;
        var p = feasible(dem);
        if (p) { lo = mid; best = p; } else hi = mid - 1;
      }
      dem[i] = lo;
    }
    var pick = feasible(dem) || [];
    var plan = {}, ringPlan = [[], []], got = S.map(function () { return 0; }), ringAuto = S.map(function () { return 0; });
    PARTS.forEach(function (part, c) { plan[part] = { T: T[c], lines: [] }; });
    for (i = 0; i < n; i++) {
      var a = pick[i]; if (!a) continue;
      if (a.h) plan[S[i].home].lines.push([i, a.h]);
      if (a.c) plan.Chalice.lines.push([i, a.c]);
      if (a.s) plan.Scales.lines.push([i, a.s]);
      [0, 1].forEach(function (r) { if (a.r[r]) ringPlan[r].push(S[i].n); });
      got[i] = a.h + a.c + a.s; ringAuto[i] = a.r[0] + a.r[1];
    }
    var rows = S.map(function (s, i) {
      var fin = s.cur + fixed[i] + ringAuto[i] + got[i];
      return { n: s.n, ap: s.ap, cur: s.cur, tgt: s.tgt, ringFixed: fixed[i], ringAuto: ringAuto[i], arc: got[i], fin: fin, short: Math.max(0, s.tgt - fin), noCard: !s.home };
    });
    return { S: S, plan: plan, ringPlan: ringPlan, rows: rows };
  }

  /* line values for a card: target lines first, leftover points go to the free lines (1–4 each), then above the target */
  function cardLines(c) {
    var lines = c.lines.map(function (p) { return { i: p[0], v: p[1], over: 0 }; }), u = lines.reduce(function (a, l) { return a + l.v; }, 0);
    var free = [], left = c.T - u;
    for (var k = lines.length; k < 4; k++) { free.push(1); left--; }
    for (k = 0; k < free.length && left > 0; k++) { var add = Math.min(3, left); free[k] += add; left -= add; }
    for (k = 0; k < lines.length && left > 0; k++) { var ad = Math.min(4 - lines[k].v, left); lines[k].over = ad; left -= ad; }
    return { lines: lines, free: free };
  }

  /* ---------- view ---------- */
  var SVG = {
    up: "M6 15l6-6 6 6", down: "M6 9l6 6 6-6", x: "M6 6l12 12M18 6 6 18", plus: "M12 5v14M5 12h14", spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
    copy: "M9 9h11v11H9zM5 15V4h11", reset: "M4 4v6h6M20 20v-6h-6M5 14a8 8 0 0 0 14 3M19 10A8 8 0 0 0 5 7", check: "M5 12l5 5 9-10", warn: "M12 3 2 21h20zM12 10v5M12 18h.01", chev: "M6 9l6 6 6-6"
  };
  function ico(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + SVG[k] + '"/></svg>'; }
  function stepper(key, v, label) {
    return '<div class="acx-num" role="group" aria-label="' + label + '"><button type="button" data-acx-step="' + key + '|-1" aria-label="' + label + ' minus 1">−</button>' +
      '<input class="mono" inputmode="numeric" data-acx-in="' + key + '" value="' + v + '" aria-label="' + label + '"><button type="button" data-acx-step="' + key + '|1" aria-label="' + label + ' plus 1">+</button></div>';
  }
  function homeTag(x) { return x.home ? x.home + " · Chalice · Scales" : "Chalice · Scales only"; }

  function grpKey(g) { return g === "p" ? "pas" : "act"; }
  function modeName(m) { return m === "pve" ? "PvE" : m === "bf" ? "Battlefield" : "PvP"; }
  function rowsHtml(cls, st, g) {
    var L = st[grpKey(g)];
    return L.map(function (s, i) {
      var x = info(cls, s.n), k = g + "|" + i;
      return '<div class="acx-row" data-i="' + i + '"><span class="acx-rank mono" title="Priority ' + (i + 1) + '">' + (i + 1) + "</span>" +
        '<button type="button" class="acx-pick" data-acx-pick="' + k + '" aria-haspopup="listbox">' + icon(cls, s.n) + '<span class="acx-pn"><b>' + esc(s.n) + "</b><span>" + homeTag(x) + (g === "a" ? " · Rings" : "") + "</span></span>" + ico("chev") + "</button>" +
        '<label class="acx-lv now"><span>Now</span>' + stepper("cur|" + k, s.cur, "Current level of " + esc(s.n)) + "</label>" +
        '<label class="acx-lv tgt"><span>Target</span>' + stepper("tgt|" + k, s.tgt, "Target level of " + esc(s.n)) + "</label>" +
        '<span class="acx-ord"><button type="button" data-acx-mv="' + k + '|-1" aria-label="Higher priority"' + (i ? "" : " disabled") + ">" + ico("up") + '</button><button type="button" data-acx-mv="' + k + '|1" aria-label="Lower priority"' + (i < L.length - 1 ? "" : " disabled") + ">" + ico("down") + "</button>" +
        '<button type="button" class="del" data-acx-del="' + k + '" aria-label="Remove ' + esc(s.n) + '">' + ico("x") + "</button></span></div>";
    }).join("");
  }
  function addHtml(st, g) {
    var L = st[grpKey(g)], what = g === "a" ? "active" : "passive";
    return L.length < MAXS ? '<button type="button" class="acx-add" data-acx-pick="' + g + '|new">' + ico("plus") + "Add " + what + " skill <span>" + L.length + " / " + MAXS + "</span></button>"
      : '<div class="acx-full sub">Eight ' + what + " skills picked. Remove one to add another.</div>";
  }

  function render(o) {
    var cls = o.cls, P = pool(cls), name = o.className || "", mode = o.mode || "pve";
    var head = '<div class="sec-head"><h2>Arcana calculator</h2><p>Pick up to eight active and eight passive skills with the level you want, say what your two rings already have, and the calculator lays out the skill lines for all six Arcana cards.</p></div>';
    if (!P) return head + '<div class="note">No Arcana skill pool for this class yet.</div>';
    var st = load(cls, mode);
    var rings = st.rings.map(function (r, ri) {
      return '<div class="acx-ring"><div class="acx-rh"><span class="acx-ric"><img alt="" loading="lazy" src="' + base() + RING_ICON + '" onerror="this.remove()"></span><b>Ring ' + (ri + 1) + "</b></div>" +
        r.map(function (x, k) {
          var lab = x === "*" ? '<span class="acx-ic auto">' + ico("spark") + "</span><span>Auto</span>" : x ? icon(cls, x) + "<span>" + esc(x) + "</span>" : '<span class="acx-ic none"></span><span>Other / empty</span>';
          return '<button type="button" class="acx-slot' + (x === "*" ? " auto" : x ? " set" : "") + '" data-acx-ring="' + ri + "|" + k + '" aria-haspopup="listbox">' + lab + '<span class="acx-plus mono">' + (x ? "+1" : "") + "</span></button>";
        }).join("") + "</div>";
    }).join("");
    var enh = PARTS.map(function (p, i) {
      return '<label class="acx-enh"><span>' + p + '</span><select data-acx-enh="' + i + '">' + [5, 4, 3, 2, 1, 0].map(function (e) { return '<option value="' + e + '"' + (+st.enh[i] === e ? " selected" : "") + ">+" + e + " · " + (4 + e) + " pts</option>"; }).join("") + "</select></label>";
    }).join("");
    var allMax = st.enh.every(function (e) { return +e === 5; });
    return head + '<div class="acx" id="acx">' +
      '<div class="acx-in">' +
      '<div class="acx-tools"><button type="button" class="acx-ghost" data-acx-tab="1" title="Skills tab order and target levels (' + modeName(mode) + ')">' + ico("reset") + "Skills tab priority · " + esc(name) + " " + modeName(mode) + '</button><button type="button" class="acx-ghost" data-acx-meta="1">' + ico("spark") + "Top-player skills" + '</button><button type="button" class="acx-ghost" data-acx-clear="1">' + ico("x") + "Clear all</button></div>" +
      '<section class="acx-step"><header><span class="acx-n">1</span><div><h3>Active skills</h3><p class="sub">“Now” = your level without Arcana and rings (skill points, Daevanion, other gear). The order is the priority: if not every target fits, rank 1 is filled first. Actives roll on Parchment or Compass, Chalice, Scales and rings.</p></div></header>' +
      '<div class="acx-rows">' + rowsHtml(cls, st, "a") + "</div>" + addHtml(st, "a") + "</section>" +
      '<section class="acx-step"><header><span class="acx-n">2</span><div><h3>Passive skills</h3><p class="sub">Passives roll on Bell or Mirror, Chalice and Scales, never on rings; only Arcana counts for them here (put other sources into “Now”). Chalice and Scales are shared, in the order active 1, passive 1, active 2, passive 2 …</p></div></header>' +
      '<div class="acx-rows">' + rowsHtml(cls, st, "p") + "</div>" + addHtml(st, "p") + "</section>" +
      '<section class="acx-step"><header><span class="acx-n">3</span><div><h3>Rings</h3><p class="sub">Each ring line gives +1 to an active skill. Set the lines your rings already have, leave <b>Auto</b> where you still can choose, so the calculator picks the best skill, or <b>Other / empty</b> for lines that do nothing for these skills.</p></div></header>' +
      '<div class="acx-rings">' + rings + "</div></section>" +
      '<section class="acx-step"><header><span class="acx-n">4</span><div><h3>Arcana cards</h3><p class="sub">Points per card = 4 + enhancement on Unique cards (+5 = 9). Legend cards have one point less (+4 Legend = 7): pick the entry with the same points. Max +4 per line, 4 different skills per card.</p></div></header>' +
      '<details class="acx-enhs"' + (allMax ? "" : " open") + "><summary>" + (allMax ? "All six cards at +5 (9 points each)" : "Card enhancement") + ico("chev") + '</summary><div class="acx-enhg">' + enh + "</div></details></section>" +
      "</div>" +
      '<div class="acx-out" id="acx-out" aria-live="polite"></div>' +
      '<div class="acx-pop" id="acx-pop" hidden></div></div>';
  }

  function out(cls, st) {
    if (!st.act.length && !st.pas.length) return '<div class="acx-empty">' + ico("spark") + "<b>Add a skill to start</b><span>Pick up to eight active and eight passive skills on the left and set a target level.</span></div>";
    var R = solve(cls, st), A = window.AION_ARCMETA, K = A && A.classes[cls];
    var short = R.rows.reduce(function (a, r) { return a + r.short; }, 0), hit = R.rows.filter(function (r) { return !r.short; }).length;
    var banner = short ? '<div class="acx-ban bad">' + ico("warn") + "<div><b>" + short + " level" + (short === 1 ? "" : "s") + " short</b><span>" + hit + " of " + R.rows.length + " targets reached. Lower a target, enhance a card or free a ring line.</span></div></div>"
      : '<div class="acx-ban ok">' + ico("check") + "<div><b>All " + R.rows.length + " targets reached</b><span>Roll the lines below. Free lines can be any skill.</span></div></div>";
    var maxv = Math.max.apply(null, R.rows.map(function (r) { return Math.max(r.tgt, r.fin); })) || 1;
    var bar = function (r) {
      var pc = function (v) { return (100 * v / maxv).toFixed(2) + "%"; }, rg = r.ringFixed + r.ringAuto;
      var parts = [];
      if (rg) parts.push('<span class="r">+' + rg + " ring" + (r.ringAuto ? " (" + r.ringAuto + " auto)" : "") + "</span>");
      if (r.arc) parts.push('<span class="a">+' + r.arc + " Arcana</span>");
      return '<div class="acx-res' + (r.short ? " short" : "") + '">' + icon(cls, r.n, "sm") + '<div class="acx-rb"><div class="acx-rt"><b>' + esc(r.n) + "</b><span class=\"mono\">" + r.fin + " / " + r.tgt + (r.short ? ' <em>−' + r.short + "</em>" : " ✓") + "</span></div>" +
        '<div class="acx-bar" title="Now ' + r.cur + ", rings +" + rg + ", Arcana +" + r.arc + '"><i class="c" style="width:' + pc(r.cur) + '"></i><i class="r" style="width:' + pc(rg) + '"></i><i class="a" style="width:' + pc(r.arc) + '"></i><b class="t" style="left:' + pc(r.tgt) + '"></b></div>' +
        '<div class="acx-leg"><span class="c">' + r.cur + " now</span>" + parts.join("") + (r.noCard ? '<span class="x">only Chalice / Scales</span>' : "") + "</div></div></div>";
    };
    var bars = [["A", "Active"], ["P", "Passive"]].map(function (g) {
      var rs = R.rows.filter(function (r) { return r.ap === g[0]; });
      return rs.length ? '<div class="acx-pg">' + g[1] + " skills</div>" + rs.map(bar).join("") : "";
    }).join("");
    var cards = PARTS.map(function (part) {
      var c = R.plan[part], L = cardLines(c), art = K && K.cards[PARTS.indexOf(part)];
      var best = (K && K.best && K.best[part] || []).map(function (b) { return b[0]; }).filter(function (nm) { return !R.S.some(function (s) { return s.n === nm; }); });
      var lines = L.lines.map(function (l) {
        return '<li class="t">' + icon(cls, R.S[l.i].n, "xs") + "<span>" + esc(R.S[l.i].n) + '</span><b class="mono">+' + (l.v + l.over) + "</b>" + (l.over ? '<i title="above the target">+' + l.over + " spare</i>" : "") + "</li>";
      }).join("") + L.free.map(function (v, k) {
        var sug = best[k];
        return '<li class="f"><span class="acx-ic xs free"></span><span>Free line' + (sug ? ' <i>e.g. ' + esc(sug) + "</i>" : "") + '</span><b class="mono">+' + v + "</b></li>";
      }).join("");
      return '<article class="acx-card' + (c.lines.length ? "" : " idle") + '"><div class="acx-art">' + (art ? '<img alt="" loading="lazy" src="' + base() + esc(art[1]) + '" onerror="this.remove()">' : "") + '</div><div class="acx-cb"><div class="acx-ch"><b>' + part + '</b><span class="mono">+' + (c.T - 4) + " · " + c.T + " pts</span></div><ul>" + lines + "</ul></div></article>";
    }).join("");
    var rings = st.rings.map(function (r, ri) {
      var auto = R.ringPlan[ri].slice();
      var lines = r.map(function (x) {
        if (x === "*") { var nm = auto.shift(); return nm ? '<li class="t auto">' + icon(cls, nm, "xs") + "<span>" + esc(nm) + '</span><b class="mono">+1</b><i>auto</i></li>' : '<li class="f"><span class="acx-ic xs free"></span><span>Free line</span><b class="mono">+1</b></li>'; }
        if (x) return '<li class="t">' + icon(cls, x, "xs") + "<span>" + esc(x) + '</span><b class="mono">+1</b></li>';
        return '<li class="f off"><span class="acx-ic xs free"></span><span>Other skill</span><b class="mono">–</b></li>';
      }).join("");
      return '<article class="acx-card ring"><div class="acx-art"><img alt="" loading="lazy" src="' + base() + RING_ICON + '" onerror="this.remove()"></div><div class="acx-cb"><div class="acx-ch"><b>Ring ' + (ri + 1) + '</b><span class="mono">+1 per line</span></div><ul>' + lines + "</ul></div></article>";
    }).join("");
    return banner + '<div class="acx-box"><h3>Skill levels</h3><div class="acx-key"><span class="c">Now</span><span class="r">Rings</span><span class="a">Arcana</span><span class="t">Target</span></div>' + bars + "</div>" +
      '<div class="acx-box"><div class="acx-bh"><h3>Lines to roll</h3><button type="button" class="acx-ghost sm" data-acx-copy="1">' + ico("copy") + "Copy as text</button></div>" +
      '<div class="acx-cards">' + cards + rings + "</div>" +
      '<p class="sub">A gold line is needed for a target. “Spare” points sit above the target because a card must spend all its points. Free lines can be any skill; the example is a line top players like on that card.</p></div>';
  }

  function planText(cls, st) {
    var R = solve(cls, st), t = ["Arcana plan (aion2builds)"];
    PARTS.forEach(function (part) {
      var c = R.plan[part], L = cardLines(c);
      t.push(part + " +" + (c.T - 4) + ": " + L.lines.map(function (l) { return R.S[l.i].n + " +" + (l.v + l.over); }).concat(L.free.map(function (v) { return "free +" + v; })).join(", "));
    });
    st.rings.forEach(function (r, ri) { var a = R.ringPlan[ri].slice(); t.push("Ring " + (ri + 1) + ": " + r.map(function (x) { return x === "*" ? (a.shift() || "free") + " +1" : x ? x + " +1" : "other"; }).join(", ")); });
    [["A", "Active"], ["P", "Passive"]].forEach(function (g) {
      var rs = R.rows.filter(function (r) { return r.ap === g[0]; }); if (!rs.length) return;
      t.push(""); t.push(g[1] + ":"); rs.forEach(function (r) { t.push(r.n + ": " + r.fin + " / " + r.tgt + (r.short ? " (" + r.short + " short)" : " ok")); });
    });
    return t.join("\n");
  }

  /* ---------- popover (skill picker, ring line picker) ---------- */
  function popSkills(cls, st, g, target) {
    var P = pool(cls), L = st[grpKey(g)], ap = g === "p" ? "P" : "A", taken = {}; L.forEach(function (s) { taken[s.n] = 1; });
    var cur = target === "new" ? null : L[+target].n;
    var list = P.skills.filter(function (s) { return s[1] === ap; }).map(function (s) {
      var dis = taken[s[0]] && s[0] !== cur;
      return '<button type="button" role="option" class="acx-opt' + (s[0] === cur ? " on" : "") + '" data-acx-set="' + esc(s[0]) + '"' + (dis ? ' disabled title="already picked"' : "") + ">" + icon(cls, s[0], "sm") + '<span class="acx-on"><b>' + esc(s[0]) + "</b><span>" + esc(homeTag({ home: s[3] })) + "</span></span>" + (dis ? '<span class="acx-tk">picked</span>' : "") + "</button>";
    }).join("");
    return '<input class="acx-q" type="search" placeholder="Search skill…" aria-label="Search skill"><div class="acx-pl" role="listbox"><div class="acx-pg">' + (ap === "A" ? "Active" : "Passive") + " skills</div>" + list + "</div>";
  }
  function popRing(cls, st, ri, k) {
    var r = st.rings[ri], cur = r[k], used = {}; r.forEach(function (x, j) { if (j !== k && x && x !== "*") used[x] = 1; });
    var opt = function (val, lab, sub, ic, dis) { return '<button type="button" role="option" class="acx-opt' + (cur === val ? " on" : "") + '" data-acx-set="' + esc(val) + '"' + (dis ? " disabled" : "") + ">" + ic + '<span class="acx-on"><b>' + lab + "</b><span>" + sub + "</span></span></button>"; };
    var sk = st.act.map(function (s) {
      var x = info(cls, s.n), dis = used[s.n] || !x.ring;
      return opt(s.n, esc(s.n), !x.ring ? "does not roll on rings" : used[s.n] ? "already on this ring" : "+1 from this ring", icon(cls, s.n, "sm"), dis);
    }).join("");
    return '<div class="acx-pl" role="listbox">' + opt("*", "Auto", "the calculator picks the best active skill", '<span class="acx-ic sm auto">' + ico("spark") + "</span>") +
      opt("", "Other / empty", "a skill you did not pick, or no line", '<span class="acx-ic sm none"></span>') + (sk ? '<div class="acx-pg">Your active skills</div>' + sk : "") + "</div>";
  }

  /* ---------- events ---------- */
  function bind(el, o) {
    var cls = o.cls, mode = o.mode || "pve"; if (!el || !pool(cls)) return;
    var root = el.querySelector("#acx"); if (!root) return;
    var outEl = root.querySelector("#acx-out"), pop = root.querySelector("#acx-pop"), popFor = null, t = 0;
    function st() { return load(cls, mode); }
    function upd() { outEl.innerHTML = out(cls, st()); }
    function rerender() { o.rerender(); }
    function commit(s, full) { save(cls, s); if (full) rerender(); else { clearTimeout(t); t = setTimeout(upd, 120); } }
    function ringsDrop(s, name) { s.rings.forEach(function (r) { r.forEach(function (x, k) { if (x === name) r[k] = "*"; }); }); }
    function row(s, key) { var v = key.split("|"); return s[grpKey(v[1])][+v[2]]; }   // "cur|a|3"
    upd();

    function closePop() { pop.hidden = true; pop.innerHTML = ""; popFor = null; document.removeEventListener("mousedown", outside, true); }
    function outside(e) { if (!pop.contains(e.target) && !(popFor && popFor.contains(e.target))) closePop(); }
    function openPop(btn, html, kind) {
      if (popFor === btn) { closePop(); return; }
      pop.innerHTML = html; pop.hidden = false; popFor = btn; pop.dataset.kind = kind;
      var rb = root.getBoundingClientRect(), bb = btn.getBoundingClientRect();
      var left = Math.min(bb.left - rb.left, rb.width - pop.offsetWidth - 4);
      pop.style.left = Math.max(0, left) + "px"; pop.style.top = (bb.bottom - rb.top + 6) + "px";
      var q = pop.querySelector(".acx-q"); (q || pop.querySelector(".acx-opt:not([disabled])") || pop).focus();
      document.addEventListener("mousedown", outside, true);
    }

    root.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      var s = st(), d = b.dataset, v, L;
      if (d.acxPick != null) { v = d.acxPick.split("|"); openPop(b, popSkills(cls, s, v[0], v[1]), "skill|" + d.acxPick); }
      else if (d.acxRing != null) { v = d.acxRing.split("|"); openPop(b, popRing(cls, s, +v[0], +v[1]), "ring|" + d.acxRing); }
      else if (d.acxSet != null) {
        var kind = pop.dataset.kind.split("|");
        if (kind[0] === "skill") {
          L = s[grpKey(kind[1])];
          if (kind[2] === "new") L.push(kind[1] === "a" ? { n: d.acxSet, cur: CUR_A, tgt: 20 } : { n: d.acxSet, cur: CUR_P, tgt: 15 });
          else { var old = L[+kind[2]].n; L[+kind[2]].n = d.acxSet; ringsDrop(s, old); }
        } else s.rings[+kind[1]][+kind[2]] = d.acxSet;
        closePop(); commit(s, true);
      }
      else if (d.acxStep) { v = d.acxStep.split("|"); var r = row(s, d.acxStep); r[v[0]] = clampLv(r[v[0]] + +v[3]); var inp = root.querySelector('[data-acx-in="' + v.slice(0, 3).join("|") + '"]'); if (inp) inp.value = r[v[0]]; commit(s); }
      else if (d.acxMv) { v = d.acxMv.split("|"); L = s[grpKey(v[0])]; var i = +v[1], j = i + +v[2], tmp = L[i]; L[i] = L[j]; L[j] = tmp; commit(s, true); }
      else if (d.acxDel != null) { v = d.acxDel.split("|"); var gone = s[grpKey(v[0])].splice(+v[1], 1)[0]; ringsDrop(s, gone.n); commit(s, true); }
      else if (d.acxTab) { var f = tabPicks(cls, mode); s.act = f.act; s.pas = f.pas; s.rings = s.rings.map(function (r) { return r.map(function (x) { return x && x !== "*" && !f.act.some(function (a) { return a.n === x; }) ? "" : x; }); }); commit(s, true); }
      else if (d.acxMeta) { var m = metaPicks(cls); s.act = m.act; s.pas = m.pas; s.rings = emptyRings(); commit(s, true); }
      else if (d.acxClear) { s.act = []; s.pas = []; s.rings = emptyRings(); s.enh = [5, 5, 5, 5, 5, 5]; commit(s, true); }
      else if (d.acxCopy) {
        var txt = planText(cls, s), done = function () { b.classList.add("done"); b.lastChild.textContent = "Copied"; setTimeout(function () { b.classList.remove("done"); b.lastChild.textContent = "Copy as text"; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () { window.prompt("Copy the plan:", txt); });
        else window.prompt("Copy the plan:", txt);
      }
    });
    root.addEventListener("input", function (e) {
      var d = e.target.dataset;
      if (d.acxIn) { var v = d.acxIn.split("|"), raw = e.target.value.replace(/\D/g, ""); if (raw === "") return; var s = st(); row(s, d.acxIn)[v[0]] = clampLv(raw); commit(s); }
      else if (e.target.classList.contains("acx-q")) {
        var q = e.target.value.trim().toLowerCase();
        pop.querySelectorAll(".acx-opt").forEach(function (b) { b.hidden = q && b.textContent.toLowerCase().indexOf(q) < 0; });
      }
    });
    root.addEventListener("change", function (e) {
      var d = e.target.dataset;
      if (d.acxIn) { var v = d.acxIn.split("|"), s = st(), r = row(s, d.acxIn); e.target.value = r[v[0]] = clampLv(e.target.value); commit(s); }
      else if (d.acxEnh != null) { var s2 = st(); s2.enh[+d.acxEnh] = +e.target.value; commit(s2); }
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !pop.hidden) { var f = popFor; closePop(); if (f) f.focus(); }
      else if (e.key === "Enter" && e.target.classList.contains("acx-q")) { var first = pop.querySelector(".acx-opt:not([hidden]):not([disabled])"); if (first) first.click(); }
      else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && e.target.dataset.acxIn) {
        e.preventDefault(); var v = e.target.dataset.acxIn.split("|"), s = st(), r = row(s, e.target.dataset.acxIn);
        r[v[0]] = clampLv(r[v[0]] + (e.key === "ArrowUp" ? 1 : -1)); e.target.value = r[v[0]]; commit(s);
      }
      else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !pop.hidden && pop.contains(e.target)) {
        var list = [].slice.call(pop.querySelectorAll(".acx-opt:not([hidden]):not([disabled])")), i = list.indexOf(document.activeElement);
        e.preventDefault(); i = e.key === "ArrowDown" ? Math.min(list.length - 1, i + 1) : Math.max(0, i - 1); if (list[i]) list[i].focus();
      }
    });
  }

  window.AION_ACALC = { render: render, bind: bind, solve: solve, load: load, cardLines: cardLines, tabPicks: tabPicks };
})();
