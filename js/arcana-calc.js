/* Arcana calculator (Season 2): up to 6 skills with a target level, two rings with up to 4 skill lines each.
   Finds the Arcana skill lines for all six cards (and the free ring lines) that reach the targets.

   Rules (checked against real +5 cards from NCSoft's character info, Dec 2026):
   - Every card has 4 different skill lines, each +1 to +4. The lines add up to 4 + enhancement (+5 card = 9).
   - Parchment and Compass roll actives, Bell and Mirror roll passives (each skill belongs to one of them);
     Chalice and Scales roll every skill of the class.
   - A ring skill line is +1. Two rings, up to 4 lines each.
   Skill pools per class: js/data/arcana-pools.js. Inputs are saved per class in the browser. */
(function () {
  "use strict";
  var PARTS = ["Chalice", "Parchment", "Compass", "Bell", "Mirror", "Scales"];
  var HOME = { Parchment: 1, Compass: 1, Bell: 1, Mirror: 1 };
  var ORDER = ["Parchment", "Compass", "Bell", "Mirror", "Chalice", "Scales"]; // search order: small pools first
  var MAXS = 6, LV_MIN = 1, LV_MAX = 40, KEY = "aion2-acalc2-";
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

  /* ---------- state ---------- */
  function metaPicks(cls) {
    var A = window.AION_ARCMETA, K = A && A.classes[cls], P = pool(cls), score = {};
    if (K && K.best) Object.keys(K.best).forEach(function (part) { K.best[part].forEach(function (b, r) { score[b[0]] = (score[b[0]] || 0) + b[1] * (4 - r); }); });
    var names = Object.keys(score).filter(function (n) { return info(cls, n); }).sort(function (a, b) { return score[b] - score[a]; });
    if (!names.length && P) names = P.skills.map(function (s) { return s[0]; });
    return names.slice(0, MAXS).map(function (n) { return { n: n, cur: 14, tgt: 20 }; });
  }
  function fresh(cls) { return { skills: metaPicks(cls), enh: [5, 5, 5, 5, 5, 5], rings: [["*", "*", "*", "*"], ["*", "*", "*", "*"]] }; }
  function load(cls) {
    var st = null;
    try { st = JSON.parse(localStorage.getItem(KEY + cls) || "null"); } catch (e) { }
    if (!st || !Array.isArray(st.skills) || !Array.isArray(st.rings) || !Array.isArray(st.enh)) st = fresh(cls);
    st.skills = st.skills.filter(function (s) { return s && info(cls, s.n); }).slice(0, MAXS);
    return st;
  }
  function save(cls, st) { try { localStorage.setItem(KEY + cls, JSON.stringify(st)); } catch (e) { } }

  /* ---------- solver ----------
     Exact search over the slots (6 cards, then the free ring lines) with memo on the remaining needs.
     A card with k target lines can give at most T - (4 - k) points to them (the other lines need 1 each).
     Score: levels that count toward a target, weighted by the skill's rank (rank 1 always wins over rank 2). */
  function solve(cls, st) {
    var S = st.skills.map(function (s) { var x = info(cls, s.n); return { n: s.n, cur: s.cur, tgt: s.tgt, home: x.home, ring: x.ring }; });
    var n = S.length, idx = {}; S.forEach(function (s, i) { idx[s.n] = i; });
    var fixed = S.map(function () { return 0; });
    var rings = st.rings.map(function (r) {
      var own = {}, auto = 0;
      r.forEach(function (x) { if (x === "*") auto++; else if (x && idx[x] != null && !own[x]) { own[x] = 1; fixed[idx[x]]++; } });
      return { own: own, auto: auto };
    });
    var need0 = S.map(function (s, i) { return Math.max(0, s.tgt - s.cur - fixed[i]); });
    var w = S.map(function (s, i) { return Math.pow(32, n - 1 - i); });
    var slots = [];
    ORDER.forEach(function (part) {
      var T = 4 + (+st.enh[PARTS.indexOf(part)] || 0);
      slots.push({ part: part, T: T, elig: S.map(function (s) { return HOME[part] ? s.home === part : true; }) });
    });
    rings.forEach(function (r, ri) { if (r.auto) slots.push({ ring: ri, auto: r.auto, elig: S.map(function (s) { return s.ring && !r.own[s.n]; }) }); });

    var rem = []; rem[slots.length] = S.map(function () { return 0; });
    for (var si = slots.length - 1; si >= 0; si--) rem[si] = S.map(function (s, i) { return rem[si + 1][i] + (slots[si].elig[i] ? (slots[si].ring != null ? 1 : 4) : 0); });
    function clamp(si, need) { for (var i = 0; i < n; i++) if (need[i] > rem[si][i]) need[i] = rem[si][i]; return need; }

    function options(sl, need) {
      var E = [], out = [], cur = [];
      for (var i = 0; i < n; i++) if (sl.elig[i] && need[i] > 0) E.push(i);
      if (sl.ring != null) {
        var kk = Math.min(sl.auto, E.length);
        (function rec(j) { if (cur.length === kk) { out.push(cur.map(function (i) { return [i, 1]; })); return; } for (var q = j; q < E.length; q++) { cur.push(E[q]); rec(q + 1); cur.pop(); } })(0);
        return out;
      }
      var T = sl.T;
      (function rec(j, k, u) {
        if (j === E.length) {
          var cap = T - (4 - k);
          if (k < 4 && k < E.length) return;                       // another skill line would fit: not maximal
          for (var q = 0; q < cur.length; q++) if (cur[q][1] < Math.min(4, need[cur[q][0]]) && u < cap) return; // a line could go higher
          out.push(cur.slice()); return;
        }
        rec(j + 1, k, u);
        if (k < 4) for (var a = 1; a <= Math.min(4, need[E[j]]); a++) { if (u + a > T - (3 - k)) break; cur.push([E[j], a]); rec(j + 1, k + 1, u + a); cur.pop(); }
      })(0, 0, 0);
      if (!out.length) out.push([]);
      return out;
    }
    var memo = new Map();
    function f(si, need) {
      if (si === slots.length) return 0;
      clamp(si, need);
      var key = si + ":" + need.join(","), m = memo.get(key);
      if (m) return m.v;
      var best = -1, bo = [], opts = options(slots[si], need);
      for (var o = 0; o < opts.length; o++) {
        var op = opts[o], nd = need.slice(), v = 0;
        for (var q = 0; q < op.length; q++) { nd[op[q][0]] -= op[q][1]; v += op[q][1] * w[op[q][0]]; }
        v += f(si + 1, nd);
        if (v > best) { best = v; bo = op; }
      }
      memo.set(key, { v: best, o: bo });
      return best;
    }
    f(0, need0.slice());
    var need = need0.slice(), plan = {}, ringPlan = [[], []], got = S.map(function () { return 0; }), ringAuto = S.map(function () { return 0; });
    for (si = 0; si < slots.length; si++) {
      clamp(si, need);
      var m = memo.get(si + ":" + need.join(",")), op = m ? m.o : [];
      op.forEach(function (p) { need[p[0]] -= p[1]; if (slots[si].ring != null) ringAuto[p[0]] += p[1]; else got[p[0]] += p[1]; });
      if (slots[si].ring != null) ringPlan[slots[si].ring] = op.map(function (p) { return S[p[0]].n; }); else plan[slots[si].part] = { T: slots[si].T, lines: op };
    }
    var rows = S.map(function (s, i) {
      var fin = s.cur + fixed[i] + ringAuto[i] + got[i];
      return { n: s.n, cur: s.cur, tgt: s.tgt, ringFixed: fixed[i], ringAuto: ringAuto[i], arc: got[i], fin: fin, short: Math.max(0, s.tgt - fin), noCard: !s.home };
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

  function render(o) {
    var cls = o.cls, P = pool(cls), name = o.className || "";
    var head = '<div class="sec-head"><h2>Arcana calculator</h2><p>Pick up to six skills with the level you want, say what your two rings already have, and the calculator lays out the skill lines for all six Arcana cards.</p></div>';
    if (!P) return head + '<div class="note">No Arcana skill pool for this class yet.</div>';
    var st = load(cls);
    var rows = st.skills.map(function (s, i) {
      var x = info(cls, s.n);
      return '<div class="acx-row" data-i="' + i + '"><span class="acx-rank mono" title="Priority ' + (i + 1) + '">' + (i + 1) + "</span>" +
        '<button type="button" class="acx-pick" data-acx-pick="' + i + '" aria-haspopup="listbox">' + icon(cls, s.n) + '<span class="acx-pn"><b>' + esc(s.n) + "</b><span>" + (x.ap === "P" ? "Passive" : "Active") + " · " + homeTag(x) + "</span></span>" + ico("chev") + "</button>" +
        '<label class="acx-lv now"><span>Now</span>' + stepper("cur|" + i, s.cur, "Current level of " + esc(s.n)) + "</label>" +
        '<label class="acx-lv tgt"><span>Target</span>' + stepper("tgt|" + i, s.tgt, "Target level of " + esc(s.n)) + "</label>" +
        '<span class="acx-ord"><button type="button" data-acx-mv="' + i + '|-1" aria-label="Higher priority"' + (i ? "" : " disabled") + ">" + ico("up") + '</button><button type="button" data-acx-mv="' + i + '|1" aria-label="Lower priority"' + (i < st.skills.length - 1 ? "" : " disabled") + ">" + ico("down") + "</button>" +
        '<button type="button" class="del" data-acx-del="' + i + '" aria-label="Remove ' + esc(s.n) + '">' + ico("x") + "</button></span></div>";
    }).join("");
    var add = st.skills.length < MAXS ? '<button type="button" class="acx-add" data-acx-pick="new">' + ico("plus") + "Add skill <span>" + st.skills.length + " / " + MAXS + "</span></button>" : '<div class="acx-full sub">Six skills picked. Remove one to add another.</div>';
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
      '<section class="acx-step"><header><span class="acx-n">1</span><div><h3>Skills and target levels</h3><p class="sub">“Now” = your level without Arcana and rings (skill points, Daevanion, other gear). The order is the priority: if not every target fits, rank 1 is filled first.</p></div></header>' +
      '<div class="acx-rows">' + rows + "</div>" + add +
      '<div class="acx-tools"><button type="button" class="acx-ghost" data-acx-meta="1">' + ico("spark") + "Top-player skills for " + esc(name) + '</button><button type="button" class="acx-ghost" data-acx-clear="1">' + ico("reset") + "Clear all</button></div></section>" +
      '<section class="acx-step"><header><span class="acx-n">2</span><div><h3>Rings</h3><p class="sub">Each ring line gives +1. Set the lines your rings already have, leave <b>Auto</b> where you still can choose, so the calculator picks the best skill, or <b>Other / empty</b> for lines that do nothing for these skills.</p></div></header>' +
      '<div class="acx-rings">' + rings + "</div></section>" +
      '<section class="acx-step"><header><span class="acx-n">3</span><div><h3>Arcana cards</h3><p class="sub">Points per card = 4 + enhancement on Unique cards (+5 = 9). Legend cards have one point less (+4 Legend = 7): pick the entry with the same points. Max +4 per line, 4 different skills per card.</p></div></header>' +
      '<details class="acx-enhs"' + (allMax ? "" : " open") + "><summary>" + (allMax ? "All six cards at +5 (9 points each)" : "Card enhancement") + ico("chev") + '</summary><div class="acx-enhg">' + enh + "</div></details></section>" +
      "</div>" +
      '<div class="acx-out" id="acx-out" aria-live="polite"></div>' +
      '<div class="acx-pop" id="acx-pop" hidden></div></div>';
  }

  function out(cls, st) {
    if (!st.skills.length) return '<div class="acx-empty">' + ico("spark") + "<b>Add a skill to start</b><span>Pick up to six skills on the left and set a target level.</span></div>";
    var R = solve(cls, st), A = window.AION_ARCMETA, K = A && A.classes[cls];
    var short = R.rows.reduce(function (a, r) { return a + r.short; }, 0), hit = R.rows.filter(function (r) { return !r.short; }).length;
    var banner = short ? '<div class="acx-ban bad">' + ico("warn") + "<div><b>" + short + " level" + (short === 1 ? "" : "s") + " short</b><span>" + hit + " of " + R.rows.length + " targets reached. Lower a target, enhance a card or free a ring line.</span></div></div>"
      : '<div class="acx-ban ok">' + ico("check") + "<div><b>All " + R.rows.length + " targets reached</b><span>Roll the lines below. Free lines can be any skill.</span></div></div>";
    var maxv = Math.max.apply(null, R.rows.map(function (r) { return Math.max(r.tgt, r.fin); })) || 1;
    var bars = R.rows.map(function (r) {
      var pc = function (v) { return (100 * v / maxv).toFixed(2) + "%"; }, rg = r.ringFixed + r.ringAuto;
      var parts = [];
      if (rg) parts.push('<span class="r">+' + rg + " ring" + (r.ringAuto ? " (" + r.ringAuto + " auto)" : "") + "</span>");
      if (r.arc) parts.push('<span class="a">+' + r.arc + " Arcana</span>");
      return '<div class="acx-res' + (r.short ? " short" : "") + '">' + icon(cls, r.n, "sm") + '<div class="acx-rb"><div class="acx-rt"><b>' + esc(r.n) + "</b><span class=\"mono\">" + r.fin + " / " + r.tgt + (r.short ? ' <em>−' + r.short + "</em>" : " ✓") + "</span></div>" +
        '<div class="acx-bar" title="Now ' + r.cur + ", rings +" + rg + ", Arcana +" + r.arc + '"><i class="c" style="width:' + pc(r.cur) + '"></i><i class="r" style="width:' + pc(rg) + '"></i><i class="a" style="width:' + pc(r.arc) + '"></i><b class="t" style="left:' + pc(r.tgt) + '"></b></div>' +
        '<div class="acx-leg"><span class="c">' + r.cur + " now</span>" + parts.join("") + (r.noCard ? '<span class="x">only Chalice / Scales</span>' : "") + "</div></div></div>";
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
    t.push(""); R.rows.forEach(function (r) { t.push(r.n + ": " + r.fin + " / " + r.tgt + (r.short ? " (" + r.short + " short)" : " ok")); });
    return t.join("\n");
  }

  /* ---------- popover (skill picker, ring line picker) ---------- */
  function popSkills(cls, st, target) {
    var P = pool(cls), taken = {}; st.skills.forEach(function (s) { taken[s.n] = 1; });
    var cur = target === "new" ? null : st.skills[+target].n;
    var grp = function (ap, title) {
      return '<div class="acx-pg">' + title + "</div>" + P.skills.filter(function (s) { return s[1] === ap; }).map(function (s) {
        var dis = taken[s[0]] && s[0] !== cur;
        return '<button type="button" role="option" class="acx-opt' + (s[0] === cur ? " on" : "") + '" data-acx-set="' + esc(s[0]) + '"' + (dis ? ' disabled title="already picked"' : "") + ">" + icon(cls, s[0], "sm") + '<span class="acx-on"><b>' + esc(s[0]) + "</b><span>" + esc(homeTag({ home: s[3] })) + "</span></span>" + (dis ? '<span class="acx-tk">picked</span>' : "") + "</button>";
      }).join("");
    };
    return '<input class="acx-q" type="search" placeholder="Search skill…" aria-label="Search skill"><div class="acx-pl" role="listbox">' + grp("A", "Active skills") + grp("P", "Passive skills") + "</div>";
  }
  function popRing(cls, st, ri, k) {
    var r = st.rings[ri], cur = r[k], used = {}; r.forEach(function (x, j) { if (j !== k && x && x !== "*") used[x] = 1; });
    var opt = function (val, lab, sub, ic, dis) { return '<button type="button" role="option" class="acx-opt' + (cur === val ? " on" : "") + '" data-acx-set="' + esc(val) + '"' + (dis ? " disabled" : "") + ">" + ic + '<span class="acx-on"><b>' + lab + "</b><span>" + sub + "</span></span></button>"; };
    var sk = st.skills.map(function (s) {
      var x = info(cls, s.n), dis = used[s.n] || !x.ring;
      return opt(s.n, esc(s.n), !x.ring ? "does not roll on rings" : used[s.n] ? "already on this ring" : "+1 from this ring", icon(cls, s.n, "sm"), dis);
    }).join("");
    return '<div class="acx-pl" role="listbox">' + opt("*", "Auto", "the calculator picks the best skill", '<span class="acx-ic sm auto">' + ico("spark") + "</span>") +
      opt("", "Other / empty", "a skill you did not pick, or no line", '<span class="acx-ic sm none"></span>') + (sk ? '<div class="acx-pg">Your skills</div>' + sk : "") + "</div>";
  }

  /* ---------- events ---------- */
  function bind(el, o) {
    var cls = o.cls; if (!el || !pool(cls)) return;
    var root = el.querySelector("#acx"); if (!root) return;
    var outEl = root.querySelector("#acx-out"), pop = root.querySelector("#acx-pop"), popFor = null, t = 0;
    function st() { return load(cls); }
    function upd() { outEl.innerHTML = out(cls, st()); }
    function rerender() { o.rerender(); }
    function commit(s, full) { save(cls, s); if (full) rerender(); else { clearTimeout(t); t = setTimeout(upd, 120); } }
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
      var s = st(), d = b.dataset, v;
      if (d.acxPick != null) openPop(b, popSkills(cls, s, d.acxPick), "skill|" + d.acxPick);
      else if (d.acxRing != null) { v = d.acxRing.split("|"); openPop(b, popRing(cls, s, +v[0], +v[1]), "ring|" + d.acxRing); }
      else if (d.acxSet != null) {
        var kind = pop.dataset.kind.split("|");
        if (kind[0] === "skill") {
          if (kind[1] === "new") s.skills.push({ n: d.acxSet, cur: 14, tgt: 20 });
          else { var old = s.skills[+kind[1]].n; s.skills[+kind[1]].n = d.acxSet; s.rings.forEach(function (r) { r.forEach(function (x, j) { if (x === old) r[j] = "*"; }); }); }
        } else s.rings[+kind[1]][+kind[2]] = d.acxSet;
        closePop(); commit(s, true);
      }
      else if (d.acxStep) { v = d.acxStep.split("|"); var row = s.skills[+v[1]]; row[v[0]] = clampLv(row[v[0]] + +v[2]); var inp = root.querySelector('[data-acx-in="' + v[0] + "|" + v[1] + '"]'); if (inp) inp.value = row[v[0]]; commit(s); }
      else if (d.acxMv) { v = d.acxMv.split("|").map(Number); var j = v[0] + v[1], tmp = s.skills[v[0]]; s.skills[v[0]] = s.skills[j]; s.skills[j] = tmp; commit(s, true); }
      else if (d.acxDel != null) { var gone = s.skills.splice(+d.acxDel, 1)[0]; s.rings.forEach(function (r) { r.forEach(function (x, k) { if (x === gone.n) r[k] = "*"; }); }); commit(s, true); }
      else if (d.acxMeta) { s.skills = metaPicks(cls); s.rings = [["*", "*", "*", "*"], ["*", "*", "*", "*"]]; commit(s, true); }
      else if (d.acxClear) { s.skills = []; s.rings = [["*", "*", "*", "*"], ["*", "*", "*", "*"]]; s.enh = [5, 5, 5, 5, 5, 5]; commit(s, true); }
      else if (d.acxCopy) {
        var txt = planText(cls, s), done = function () { b.classList.add("done"); b.lastChild.textContent = "Copied"; setTimeout(function () { b.classList.remove("done"); b.lastChild.textContent = "Copy as text"; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () { window.prompt("Copy the plan:", txt); });
        else window.prompt("Copy the plan:", txt);
      }
    });
    root.addEventListener("input", function (e) {
      var d = e.target.dataset;
      if (d.acxIn) { var v = d.acxIn.split("|"), raw = e.target.value.replace(/\D/g, ""); if (raw === "") return; var s = st(); s.skills[+v[1]][v[0]] = clampLv(raw); commit(s); }
      else if (e.target.classList.contains("acx-q")) {
        var q = e.target.value.trim().toLowerCase();
        pop.querySelectorAll(".acx-opt").forEach(function (b) { b.hidden = q && b.textContent.toLowerCase().indexOf(q) < 0; });
      }
    });
    root.addEventListener("change", function (e) {
      var d = e.target.dataset;
      if (d.acxIn) { var v = d.acxIn.split("|"), s = st(); e.target.value = s.skills[+v[1]][v[0]] = clampLv(e.target.value); commit(s); }
      else if (d.acxEnh != null) { var s2 = st(); s2.enh[+d.acxEnh] = +e.target.value; commit(s2); }
    });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !pop.hidden) { var f = popFor; closePop(); if (f) f.focus(); }
      else if (e.key === "Enter" && e.target.classList.contains("acx-q")) { var first = pop.querySelector(".acx-opt:not([hidden]):not([disabled])"); if (first) first.click(); }
      else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && e.target.dataset.acxIn) {
        e.preventDefault(); var v = e.target.dataset.acxIn.split("|"), s = st(), row = s.skills[+v[1]];
        row[v[0]] = clampLv(row[v[0]] + (e.key === "ArrowUp" ? 1 : -1)); e.target.value = row[v[0]]; commit(s);
      }
      else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !pop.hidden && pop.contains(e.target)) {
        var list = [].slice.call(pop.querySelectorAll(".acx-opt:not([hidden]):not([disabled])")), i = list.indexOf(document.activeElement);
        e.preventDefault(); i = e.key === "ArrowDown" ? Math.min(list.length - 1, i + 1) : Math.max(0, i - 1); if (list[i]) list[i].focus();
      }
    });
  }

  window.AION_ACALC = { render: render, bind: bind, solve: solve, load: load, cardLines: cardLines };
})();
