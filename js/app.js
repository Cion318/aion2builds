(function () {
  "use strict";
  var CLASSES = window.AION_CLASS_LIST, DATA = window.AION_CLASSES;
  var MODES = [["pve", "PvE"], ["pvp", "PvP"], ["bf", "Battlefield"]];
  var TABS = [["overview", "Meta Build", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"], ["skills", "Skills", "M13 2 4 14h7l-1 8 9-12h-7z"], ["macros", "Macros", "M3 6h18v12H3zM7 10h2M11 10h2M15 10h2M7 14h10"], ["daevanion", "Daevanion", "M12 3v18M3 12h18M6 6l12 12M18 6 6 18"], ["arcana", "Arcana", "M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"], ["acalc", "Arcana Calculator", "M5 3h14v18H5zM8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 19h2M12 19h4"], ["gear", "Stats & Gear", "M4 20V10M10 20V4M16 20v-7M22 20H2"], ["pets", "Pets", "M5 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM15 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17c0-3 2-5 5-5s5 2 5 5-2 4-5 4-5-1-5-4z"], ["pantheon", "Pantheon", "M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-7 10 7z"]];
  var state = { cls: "templar", mode: "pve", tab: "overview", board: "Nezekan", step: 2, sig: 0, home: true, faction: "asmo" };
  try { var sf = localStorage.getItem("aion2builds-faction"); if (sf === "elyos" || sf === "asmo") state.faction = sf; } catch (e) { }

  /* ---------- helpers ---------- */
  function ul(a) { return '<ul class="spec">' + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }
  function chips(a, key) { return '<div class="chips">' + a.map(function (x, i) { return '<span class="chip' + (key && i < key ? " k" : "") + '">' + x + "</span>"; }).join("") + "</div>"; }
  function head(t, p) { return '<div class="sec-head"><h2>' + t + "</h2>" + (p ? "<p>" + p + "</p>" : "") + "</div>"; }
  function table(cols, rows, minw) {
    return '<div class="tablewrap"><table><thead><tr>' + cols.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }
  function badge(s) { return { ok: '<span class="tag ok">from guides</span>', derived: '<span class="tag derived">derived</span>', unv: '<span class="tag unv">unverified</span>' }[s] || ""; }
  function modeTag(m) { return '<span class="tag ' + m + '">' + ({ pve: "PvE", pvp: "PvP", bf: "Battlefield" })[m] + "</span>"; }
  function later(title, items) { return '<div class="later"><h3>Coming later · ' + title + "</h3>" + ul(items) + '<p class="sub" style="color:var(--later)">Exists on KR/TW but is not available on Global yet. Greyed out on purpose.</p></div>'; }
  function bfWarn(txt) { return '<div class="note warn"><b>Unverified for Battlefield.</b> ' + (txt || "Game8 does not say whether this system is normalized in Battlefield, so the PvP setup is shown as the best guess.") + "</div>"; }
  function pvpish(m) { return m === "pve" ? "pve" : "pvp"; }
  function C() { return DATA[state.cls]; }

  /* ---------- Season 2 layout: every tab = changelog accordion + content ---------- */
  function pick(o, m) { return o ? (o[m] || o[pvpish(m)] || o.pvp || o.pve) : null; }
  function X2() { return C().season2 || null; }
  function changelog(tab) {
    var S = window.AION_S2, X = X2(), gen = (S && S.changelog && S.changelog[tab]) || [], own = (X && X.changelog && X.changelog[tab]) || [];
    var tbl = tab === "skills" && X && X.changes && X.changes.length ? table(["Skill", "Change (official notes)", "What it means for the build"], X.changes.map(function (r) { return [skIcon(r[0].split(/ · | \/ |, /)[0], "tiny") + " " + r[0], r[1], r[2]]; }), 900).replace(/<td>/g, "<td style='white-space:normal'>") : "";
    var n = gen.length + own.length + (tbl ? X.changes.length : 0);
    if (!n) return "";
    return '<details class="clog"><summary><span class="tag s2">S1 → S2</span> Changelog · ' + n + " change" + (n > 1 ? "s" : "") + ' <span class="sub">(patch ' + S.patchDate + ")</span></summary><div class=\"clog-body\">" +
      (own.length ? "<h4>" + C().name + "</h4>" + ul(own) : "") + (tbl ? "<h4>" + C().name + " skills</h4>" + tbl : "") +
      (gen.length ? "<h4>All classes</h4>" + ul(gen) : "") +
      '<p class="sub"><a href="' + S.patchUrl + '" target="_blank" rel="noopener">Official patch notes ' + S.patchDate + "</a></p></div></details>";
  }
  function bfS2() {
    var B = window.AION_S2.bf;
    return '<div class="note bf"><b>Battlefield in Season 2: ' + B.title + ".</b> " + B.note + "</div>";
  }
  /* Skill bar, in-game macros, rotation (Macros tab) */
  function barSection(m) {
    var S = window.AION_S2, X = X2(); if (!X || !X.bar) return "";
    var bar = pick(X.bar, m), mac = pick(X.macros, m) || [], man = pick(X.manual, m) || [], rot = pick(X.rotation, m) || [], lv = pick(X.levels, m);
    return head("Skill bar", "Drawn like the in-game quick bar. Each key holds up to 4 skills in rows 0–3. Row 0 (bottom, also shown on the key) fires first; if it is not ready the key fires row 1, then 2, then 3. Blue = column in your macro: M1 = 1st position in the macro, M2 = 2nd and so on. Orange = press by hand, green = hold. Hover a slot for details.") +
      '<div class="tags">' + modeTag(m) + '<span class="tag derived">' + (X.barSource || "derived from KR setups") + "</span></div>" + (m === "bf" ? bfS2() : "") +
      hotbar(bar, mac) + (lv ? '<div class="note"><b>Skill levels.</b> ' + lv + "</div>" : "") +
      head("In-game macro", "One macro on one key. It holds an ordered list of hotkey columns (Skill window › Macro › Add Macro). While you hold the key it fires the first position that is ready, from top to bottom. M1, M2 … on the skill bar are these positions.") +
      '<div class="grid wide"><div class="card"><h3>How the macro system works</h3>' + ul(S.macro.how) + '<div class="tags"><span class="tag ok">from guides</span></div></div>' + mac.map(function (q, i) { return macroCard(q, i, bar); }).join("") + "</div>" +
      head("Pressed by hand", "Everything with a timing decision stays out of the macro, because manual input always wins over a running macro anyway.") +
      table(["Skill", "Why by hand"], man.map(function (r) { return [skIcon(r[0].split(/, | \/ /)[0], "tiny") + " " + r[0], r[1]]; })) +
      '<div class="card"><h3>Rotation · ' + ({ pve: "PvE", pvp: "PvP", bf: "Battlefield" })[m] + '</h3><ol class="order">' + rot.map(function (x) { return "<li><span>" + x + "</span></li>"; }).join("") + '</ol><div class="tags"><span class="tag derived">derived</span></div></div>' ;
  }

  /* ---------- DATA SOURCE TAGS + MANUAL REFRESH ---------- */
  /* The daily GitHub Action (.github/workflows/update-meta.yml) rewrites gear-meta.js and arcana-meta.js.
     A static page cannot start it without a secret token, so the button opens the workflow page,
     where the repo owner clicks "Run workflow". */
  var REFRESH_URL = "https://github.com/cion318/aion2builds/actions/workflows/update-meta.yml";
  function dataTags(X, fallback) {
    return '<span class="tag ok">' + (X.srcName || "aion2index.com") + " · " + X.date + '</span><span class="tag derived">' + (X.sample || fallback) + "</span>";
  }
  function refreshTag() {
    return '<a class="tag refresh" href="' + REFRESH_URL + '" target="_blank" rel="noopener" title="Updates every day at 08:00 German time. To refresh now: open the workflow on GitHub, click Run workflow (repo owner only). New data shows about 30 minutes later.">↻ Refresh data</a>';
  }

  /* ---------- SOUL BINDING META PER SLOT (aion2index look) ---------- */
  var GRADE = { Unique: "#FFD45C", Epic: "#C08BFF", Legend: "#6CB8FF", Rare: "#5BD69A" };
  function gmIcon(G, file, cls, title) {
    return '<span class="gmi ' + (cls || "") + '"' + (title ? ' title="' + title.replace(/"/g, "") + '"' : "") + ">" + (file ? '<img alt="" loading="lazy" src="' + G.iconBase + file + '" onerror="this.remove()">' : "") + "</span>";
  }
  function gmCap(slot) { return slot === "Main hand" || slot === "Off hand" ? 6 : slot === "Bracelet" ? 4 : 5; }
  function gearMeta(m) {
    var G = window.AION_GEARMETA, K = G && G.classes[state.cls]; if (!K) return "";
    var mode = m === "pve" ? "pve" : "pvp", lab = mode === "pve" ? "PvE" : "PvP";
    function stars_unused(lines, cap) { var o = ""; for (var i = 0; i < cap; i++) { var l = lines[i]; o += '<span class="' + (l && l[1] >= 75 ? "on" : l && l[1] >= 40 ? "mid" : "off") + '">' + (l && l[1] >= 40 ? "★" : "☆") + "</span>"; } return '<span class="gstars">' + o + "</span>"; }
    var cards = G.slots.map(function (sl, n) {
      var it = K.items[sl] || [], L = K[mode][sl] || [], cap = gmCap(sl), a = it[0], b = it[1], col = a ? GRADE[a[3]] || "#9aa3b2" : "#9aa3b2";
      var rows = L.map(function (l, i) {
        var ic = l[3] ? K.icons[l[0]] : null, passive = ic && /Passive/.test(ic), best = i < cap && l[1] >= 75;
        var tag = l[3] ? '<span class="gmt sk">' + (passive ? "Passive" : "Skill") + " +1</span>" : best ? '<span class="gmt best">Best</span>' : i < cap ? '<span class="gmt ok">Good</span>' : '<span class="gmt alt">Alt</span>';
        return '<div class="gml' + (i < cap ? "" : " dim") + '"><span class="gmr">' + (i + 1) + '</span><span class="gms">' + (best ? "★" : "☆") + "</span>" + tag +
          '<span class="gmn">' + (l[3] ? gmIcon(G, ic, "sm", l[0]) : "") + "<b>" + l[0] + "</b>" + (l[2] && !l[3] ? '<span class="gmv">' + l[2] + "</span>" : "") + "</span>" +
          '<span class="gmb"><i style="width:' + l[1] + '%"></i></span><span class="gmp">' + l[1] + "%</span></div>";
      }).join("");
      return '<article class="gcard" id="gm-' + sl.replace(/\s/g, "") + '" style="--g:' + col + '"><header><span class="pn">' + (n + 1) + "</span>" + gmIcon(G, a && a[2], "big", a && a[0]) +
        '<div class="gtt"><b>' + (a ? a[0] : sl) + '</b><span class="sub">' + sl + (a ? " · " + a[3] + " · " + a[1] + " % of sampled top players" : "") + "</span>" +
        (b ? '<span class="sub also">Also: ' + b[0] + " (" + b[1] + " %)</span>" : "") + '</div><span class="gpill">' + cap + " lines</span></header>" +
        '<div class="gmh"><span>Aim for, best first</span><span>Top ' + C().name + "s</span></div>" + rows + "</article>";
    }).join("");
    return head("Soul Binding · best lines per gear piece", "What the strongest " + C().name + "s on EU roll on each piece (" + lab + " meta). ★ Best = on 75 %+ of the top players. The first " + "5 lines (6 on weapons, 4 god stats on bracelets) are the set to aim for; the rest are alternatives. Values are the highest seen on a Unique piece.") +
      '<div class="tags">' + modeTag(m === "bf" ? "pvp" : m) + (mode === "pvp" && G.pvpDate ? '<span class="tag ok">aion2index.com · ' + G.pvpDate + '</span><span class="tag derived">PvP lines: last manual read</span>' : dataTags(G, "EU top 50, 16 characters sampled")) + refreshTag() + "</div>" +
      '<div class="gcards">' + cards + "</div>" +
      '<p class="sub">Source: ' + (G.srcName && !(mode === "pvp" && G.pvpDate) ? '<a href="' + G.src + '" target="_blank" rel="noopener">' + G.srcName + "</a> of the sampled characters (their current gear), refreshed every day at 08:00 German time." : '<a href="https://aion2index.com/classes/' + state.cls + '" target="_blank" rel="noopener">aion2index ' + C().name + " meta</a> and the upgrade pages of the sampled characters.") + " Item icons load from the official AION 2 asset server, so they need an internet connection.</p>";
  }
  /* ---------- GEAR (Season 2) ---------- */
  function gear(m) {
    var S = window.AION_S2, G = C().gear, X = X2();
    if (m === "bf") {
      return changelog("gear") + head("Gear", "Battlefield equalizes gear, so there is no best-in-slot to chase here.") +
        '<div class="eq"><div class="big">Equalized</div><p style="max-width:62ch">' + (G.bfNote || "Gear and combat power are equalized in the battleground.") + "</p></div>" + bfS2() +
        '<div class="card"><h3>What to do instead</h3>' + ul(["Keep your normal PvP gear on: nothing here changes with it", "Prepare a separate Battlefield skill and stigma preset", "Spend the time on specialties and stigma levels (Skills tab)"]) + "</div>";
    }
    return changelog("gear") + gearMeta(m);
  }

  /* ---------- SKILLS ---------- */
  function skillCard(s, m) {
    var pve = m === "pve", lv = pve ? s[1] : s[2], specs = pve ? s[3] : s[4], X = X2(), ch = X && X.changes && X.changes.some(function (r) { return r[0].split(/ · | \/ |, /).indexOf(s[0]) > -1; });
    return '<div class="card"><h3>' + skIcon(s[0], "tiny") + " " + s[0] + (ch ? ' <span class="tag s2">S2</span>' : "") + '</h3><div class="tags"><span class="lv ' + m + '">' + (m === "pve" ? "PvE" : m === "pvp" ? "PvP" : "BF") + " " + lv + "</span></div>" +
      '<div><span class="sub">Specialties, in pick order</span><ul class="spec" style="margin-top:6px">' + specs.map(function (x, i) { return "<li><span class=\"mono\" style=\"color:var(--mode)\">" + (i + 1) + "</span> " + x + "</li>"; }).join("") + "</ul></div>" +
      '<p class="sub">' + s[5] + "</p></div>";
  }
  function skills(m) {
    var S = C().skills;
    var pas = S.passive.map(function (r) { var v = m === "pve" ? r[1] : r[2]; return [skIcon(r[0], "tiny") + " " + r[0], '<span class="mono" style="color:var(--mode)">' + v + "</span>", r[3]]; });
    return changelog("skills") +
      head("Skill levels and specialties", "Targets are total levels after skill points, Daevanion, gear and Arcana. Specialty slots: one from Lv 8, two from Lv 12, three from Lv 20. Pick order equals priority.") +
      '<div class="tags">' + modeTag(m) + (m === "bf" ? badge("derived") : badge("ok")) + "</div>" +
      '<div class="note"><b>Leveling order.</b> ' + S.levelOrder + "</div>" +
      (m === "bf" && S.bfNotes ? '<div class="note bf"><b>Battlefield adjustments</b>' + ul(S.bfNotes) + "</div>" : "") +
      '<div class="grid wide">' + S.active.map(function (s) { return skillCard(s, m); }).join("") + "</div>" +
      head("Passive skills") +
      table(["Passive", "Target level", "Effect and where the level comes from"], pas) +
      '<div class="note">Passives come from skill points (up to 10), Daevanion passive nodes (+1 to +4), Arcana and Soul Binding lines on armor, necklace and earrings. ' + (S.passiveNote || "") + '</div>' +
      (S.later && S.later.length ? later("Skills", S.later) : "") +
      '<div id="stigmas" class="stigwrap">' + stigmas(m) + "</div>";
  }

  /* ---------- STIGMAS ---------- */
  function lvCost(L) { return L <= 5 ? L : L <= 10 ? 5 + 2 * (L - 5) : L <= 15 ? 15 + 4 * (L - 10) : 35 + 8 * (L - 15); }
  function stigmas(m) {
    var S = C().stigmas, lo = S.loadouts[m];
    var cards = lo.map(function (L) {
      var body = L.rows.map(function (r) {
        var total = r[1].reduce(function (a, l) { return a + lvCost(l); }, 0);
        return "<tr><td class='nw'><span class='mono'>" + total + "</span></td>" + r[1].map(function (l) {
          var c = l >= 20 ? "m20" : l >= 15 ? "m15" : l >= 10 ? "m10" : "m5";
          return "<td><span class='lvcell " + c + "'>Lv " + l + '</span><span class="lvbar" style="width:' + (l * 1.3) + 'px"></span></td>';
        }).join("") + "</tr>";
      }).join("");
      return '<div class="card" style="gap:12px"><div class="tags">' + badge(L.status) + "</div><h3>" + L.title + "</h3><p class=\"sub\">" + L.why + "</p>" +
        '<div class="tablewrap" style="background:var(--surface2)"><table class="stig"><thead><tr><th>Shards</th>' + L.order.map(function (n) { return "<th style='white-space:normal'>" + n + "</th>"; }).join("") + "</tr></thead><tbody>" + body + "</tbody></table></div></div>";
    }).join("");
    var seen = {}, eff = [];
    lo.forEach(function (L) { L.order.forEach(function (n) { if (!seen[n]) { seen[n] = 1; eff.push(n); } }); });
    var effCards = eff.map(function (n) {
      var e = S.effects[n] || [];
      return '<div class="card flat"><h3>' + n + "</h3><ul class=\"spec\">" + e.map(function (t) { return "<li><span class=\"mono\" style=\"color:var(--accent)\">" + (t[0] === "base" ? "Base" : /^\d+$/.test(t[0]) ? "Lv " + t[0] : t[0]) + "</span> " + t[1] + "</li>"; }).join("") + "</ul></div>";
    }).join("");
    var costRows = [[5, 5], [10, 15], [15, 35], [20, 75]].map(function (r) { return ["Lv " + r[0], r[1] + " shards", (r[1] * 5) + " for five"]; });
    return changelog("stigmas") + head("Stigmas by shard breakpoint", "Five slots. Read each table top to bottom as your shard budget grows: the first column is the total shards spent, the other columns show the level of each stigma at that point.") +
      '<div class="tags">' + modeTag(m) + "</div>" +
      (m === "bf" ? bfWarn(S.bfWarn || "No Battlefield build has been published for Global. These bars are derived from group-PvP usage and the Battlefield rules (gear is equalized, so stigmas carry more weight).") : "") +
      '<div class="grid wide">' + cards + "</div>" +
      head("Effect at each breakpoint") + '<div class="grid">' + effCards + "</div>" +
      head("Shard costs and sources") +
      '<div class="grid"><div class="card"><h3>Cumulative cost per stigma</h3>' + table(["Level", "One stigma", "Five stigmas"], costRows, 280) + '</div><div class="card"><h3>Budget notes</h3>' + ul(S.shardNotes) + "</div></div>" +
      later("Stigmas", S.later);
  }

  /* ---------- ARCANA (Season 2) ---------- */
  /* Card view like aion2index: card art, name, share, best four skill lines with share bars. */
  function arcArt(part) {
    var A = window.AION_ARCMETA, K = A && A.classes[state.cls], c = K && K.cards[A.parts.indexOf(part)];
    return c ? '<img alt="" loading="lazy" src="' + A.iconBase + c[1] + '" onerror="this.remove()">' : "";
  }
  function arcCards() {
    var A = window.AION_ARCMETA, K = A && A.classes[state.cls]; if (!K || !K.cards.length) return "";
    var hasBest = Object.keys(K.best).length > 0;
    var cards = K.cards.map(function (c, i) {
      var part = A.parts[i], best = K.best[part] || [], set = c[2].replace(/^\S+ of /, "");
      var stars = ""; for (var k = 0; k < 4; k++) stars += '<i class="' + (best[k] && best[k][1] >= 50 ? "on" : "") + '"></i>';
      var rows = best.map(function (b) {
        return '<div class="ar-l"><span class="gmi sm">' + '<img alt="" loading="lazy" src="' + A.iconBase + b[3] + '" onerror="this.remove()"></span><span class="ar-n"><b title="' + b[0] + '">' + b[0] + '</b><span>' + (b[2] === "P" ? "Passive" : "Active") + " skill</span></span>" +
          '<span class="ar-p">' + b[1] + '%</span><span class="ar-bar"><i style="width:' + b[1] + '%"></i></span></div>';
      }).join("");
      return '<article class="arc"><div class="ar-art"><span class="ar-slot">' + part + '</span><img alt="" loading="lazy" src="' + A.iconBase + c[1] + '" onerror="this.remove()"><span class="ar-u">Unique</span></div>' +
        '<div class="ar-b"><h3>' + c[2] + '</h3><span class="ar-set">' + set + " set · " + c[3] + "% of top players</span>" +
        (best.length ? '<div class="ar-st"><span class="ar-d">' + stars + '</span><span>best ' + best.length + " skill lines</span></div>" + rows : "") +
        (c[5] ? '<p class="ar-also" title="' + c[5] + '">Also played: ' + c[5].replace(/^\S+ of /, "") + " (" + c[6] + "%)</p>" : "") + "</div></article>";
    }).join("");
    return head("Arcana cards of the top players", "Most used card per slot among the strongest " + C().name + "s on EU, with the four skill lines they roll most (share of players).") +
      '<div class="tags">' + dataTags(A, hasBest ? "KR top players by item level" : "card usage only, no skill-line data yet") + refreshTag() + "</div>" +
      '<div class="arcs">' + cards + "</div>";
  }
  /* Every Arcana set with the god stat of each card at Unique +5 (same for all classes). */
  function arcGods(R) {
    var rows = R.godCards.map(function (g) {
      return [g[0] + '<span class="s">' + g[1] + "</span>"].concat(g[2].map(function (c) {
        if (!c) return '<span class="s">no card</span>';
        var out = ""; for (var i = 0; i < c.length; i += 2) out += "<div><b>" + c[i] + " +" + c[i + 1] + '</b><span class="s">' + R.godEffects[c[i]] + "</span></div>";
        return out;
      }));
    });
    return head("Available sets and god stats", "All five sets on Global and the god stat of each card. The god stat is not random: it is fixed by set and card. Values are the total on a fully upgraded card (Unique +5).") +
      '<div class="tags"><span class="tag ok">NCSoft character info · ' + R.godDate + "</span></div>" +
      '<div class="arc-gods">' + table(["Set"].concat(R.godParts), rows, 900) + "</div>" +
      '<p class="sub">Season 2 cards start at +20 and gain +2 per enhancement level, Season 1 cards gain +1. Scales start at +10 on both god stats and gain +1 each. The small text is the main effect of the god stat.</p>';
  }
  function arcana(m) {
    var S = window.AION_S2, X = X2(), ar = pick(X.arcana, m);
    return changelog("arcana") + arcCards() + head("Arcana · sets and the Scales slot", "Six slots since Season 2 (new: Scales), so you run one 4-piece and one 2-piece set. The skill lines matter more than the set bonus: Arcana is your biggest source of skill levels above 14.") +
      '<div class="tags">' + modeTag(m) + "</div>" + (m === "bf" ? bfS2() : "") +
      '<div class="kpis">' + S.arcana.facts.map(function (f) { return '<div class="kpi"><span class="n">' + f[0] + '</span><span class="l">' + f[1] + "</span></div>"; }).join("") + "</div>" +
      '<div class="grid wide"><div class="card"><div class="tags"><span class="tag ' + (m === "pve" ? "pve" : "pvp") + '">Recommended</span><span class="tag derived">derived</span></div><h3>' + ar.title + '</h3><p class="sub">' + ar.why + "</p>" + table(["Card", "Set", "Skill lines (priority)"], ar.cards.map(function (r) { return [r[0], r[1], r[2]]; }), 420) + "</div>" +
      (X.arcana.kr ? '<div class="card"><div class="tags"><span class="tag unv">KR data</span></div><h3>What KR top players roll</h3>' + table(["Card", "Skill lines (share of top 200)"], X.arcana.kr, 420) + '<p class="sub">' + (X.arcana.krSets || "") + '</p><p class="sub">' + (X.arcana.godStats || "") + "</p></div>" :
        '<div class="card"><h3>God stats</h3><p class="sub">' + (X.arcana.godStats || "") + "</p></div>") + "</div>" +
      head("Set bonuses") + '<div class="tags"><span class="tag ok">set values official (Global)</span></div>' +
      table(["Set", "2 cards", "4 cards", "Use"], S.arcana.sets, 760).replace(/<td>/g, "<td style='white-space:normal'>") +
      '<div class="grid wide"><div class="card"><h3>Getting and fixing the cards</h3>' + ul(S.arcana.rules) + '</div><div class="note warn" style="align-self:start"><b>KR ≠ Global.</b> ' + S.arcana.krNote + "</div></div>" + arcGods(S.arcana);
  }


  /* ---------- PETS ---------- */
  /* Genus Insight boards drawn like the in-game window: lock, line name, value; best line in gold, second best below it. */
  function genusBoard(g, slots, wheel, i) {
    var rows = slots.map(function (s, k) {
      var b = s[0], n = s[1], key = k === 3;
      return '<div class="pz-r' + (key ? " key" : "") + '"><span class="pz-n">' + (k + 1) + '</span><div class="pz-l"><div class="pz-b"><b>' + b[0] + '</b><span class="pz-v" title="Heroic range ' + b[2] + '">' + b[1] + '</span></div>' +
        '<div class="pz-2"><span>or ' + n[0] + '</span><span class="pz-v">' + n[1] + "</span></div></div></div>";
    }).join("");
    return '<article class="pz"><header><span class="pz-i">' + (i + 1) + '</span><div><h3>' + g + '</h3><span class="pz-lv">Insight Lv. 10</span></div></header>' +
      (wheel ? '<p class="pz-w" title="' + wheel[1].replace(/"/g, "") + '">' + wheel[1] + "</p>" : "") + '<div class="pz-rows">' + rows + "</div>" +
      (wheel ? '<footer><span>Max-level bonus</span>' + wheel[4].replace(/^Max-level bonus: /, "") + "</footer>" : "") + "</article>";
  }
  function pets(m) {
    var P = C().pets, G = window.AION_GENUS, pve = m === "pve", T = G.table(state.cls, pve ? "pve" : "pvp");
    var by = {}; P.wheels.forEach(function (w) { by[w[0]] = w; });
    return changelog("pets") + head("Pet Genus: five boards, nine Insight slots each", "At Genus Insight Lv. 10. Each slot shows the line to aim for (orange) with its Heroic maximum and the second best line below it. Hover a value for the Heroic range. Slot 4 (highlighted) is the strongest slot of every board.") +
      '<div class="tags">' + modeTag(m) + '<span class="tag ok">Heroic maximums</span><span class="tag derived">class picks derived</span></div>' + (m === "bf" ? bfWarn() : "") +
      '<div class="pzs">' + ["Cogni", "Natura", "Fera", "Varian", "Special"].map(function (g) { return genusBoard(g, T[g], by[g], ["Cogni", "Natura", "Fera", "Varian", "Special"].indexOf(g)); }).join("") + "</div>" +
      '<div class="note"><b>Aim for Heroic.</b> At Insight 10 each roll is Heroic 5 %, Unique 15 %, Epic 30 %, Rare 30 %, Common 20 % (Insight 9: Heroic 1 %). Slot 4 on the four monster boards only rolls Unique and Heroic. Values on a Unique line are about 80 % of these, so a strong Unique can beat a weak Heroic: read the number, not the colour. Published tops are exact; the low end of each range is half of the top, as on every range that is published in full.</div>' +
      '<div class="grid"><div class="card"><h3>Rolling and locking order</h3>' + ul(P.rolling) + '</div><div class="card"><h3>Value ranges</h3>' + ul(P.ranges) + "</div></div>" +
      '<div class="note warn"><b>Guides disagree.</b> ' + P.conflict + " Slots 1 and 5: Global guides split between PvE Attack / Boss Attack (aion2tierlist, mobalytics) and Max Attack (older guides). The two lines have the same range, so the board shows the PvE Attack side first for PvE and Max Attack first for PvP.</div>" +
      '<p class="sub">Line pools and tops: hackverso, raidrelay, aion2tierlist, mobalytics, vhpg, wikily, gamewith, elitegrindlab (read 23 Nov 2026). Class picks are our reading of those guides, not a published ranking.</p>';
  }

  /* ---------- PANTHEON ---------- */
  /* Colossus options with god stats (raidrelay pantheon guide, aion2hub item data, read 18 Dec 2026). fac: only that faction gets it. */
  var COLOSSI = [
    ["Kaisinel’s Illusion", { Destruction: 45, Time: 45, Wisdom: 45 }, "Nightmare Trade Shop · 19,000 Phantasmal Fragments", "S2", ""],
    ["Zikel’s Apparition", { Destruction: 45, Justice: 45, Time: 45 }, "Nightmare Trade Shop · 14,000 Phantasmal Fragments, one per character", "S1", ""],
    ["Guardian Lord Nahma", { Destruction: 55, Justice: 55, Time: 55 }, "Abyss field boss drop, tradeable: Market only, rare and expensive", "S1", ""],
    ["Incarnated Warding Feather", { Justice: 35, Time: 35 }, "Main story quest “Zumion’s Ward”", "S1", "elyos"],
    ["Warden Santras", { Justice: 35, Time: 35 }, "Main story quest “Last of the Destruction Archons”", "S1", "asmo"]
  ];
  var FAC_ITEMS = {
    elyos: [["Colossus", "Incarnated Warding Feather (main story)"], ["Statue", "Teina (main story)"], ["Statue", "Torn Forbidden Pages (regional quest)"], ["Statue", "Sealing Wings (Substance Morph, scraps from Elyos Sealed Dungeons)"], ["Artworks", "Ardus Shrine, Verteron Fortress Ruins and other Elyos scenery"]],
    asmo: [["Colossus", "Warden Santras (main story)"], ["Statue", "Grisilla (main story)"], ["Statue", "Urd (regional quest)"], ["Statue", "Glorious Wings (Substance Morph, scraps from Asmodian Sealed Dungeons)"], ["Artworks", "Impetusium, Dredgion Crash Site and other Asmodian scenery"]]
  };
  function facName(f) { return f === "elyos" ? "Elyos" : "Asmodian"; }
  function pantheon(m) {
    var P = C().pantheon, pve = m === "pve", fac = state.faction, other = fac === "elyos" ? "asmo" : "elyos";
    var w = {}; P.god.forEach(function (r) { var v = pve ? r[2] : r[3]; w[r[0]] = v === "–" || v === "" ? 0 : Math.max(1, 8 - (+v)); });
    var god = P.god.map(function (r) {
      var v = pve ? r[2] : r[3];
      return [r[0], r[1], v === "–" ? "–" : '<span class="mono" style="color:var(--mode)">' + v + "</span>"];
    });
    var list = COLOSSI.filter(function (c) { return !c[4] || c[4] === fac; }).map(function (c) {
      var sc = 0; Object.keys(c[1]).forEach(function (k) { sc += c[1][k] * (w[k] || 0); }); return { c: c, sc: sc };
    });
    var shop = list.filter(function (x) { return /Nightmare/.test(x.c[2]); }).sort(function (a, b) { return b.sc - a.sc; });
    var top = shop[0], max = Math.max.apply(null, list.map(function (x) { return x.sc; }).concat([1]));
    var tie = shop.length > 1 && shop[0].sc === shop[1].sc;
    var colRows = list.slice().sort(function (a, b) { return b.sc - a.sc; }).map(function (x) {
      var c = x.c, pick = x === top && !tie;
      return '<div class="col' + (pick ? " pick" : "") + '"><div class="col-h"><b>' + c[0] + "</b>" + (c[3] === "S2" ? '<span class="tag s2">S2</span>' : "") + (pick ? '<span class="tag ' + m + '">Best buy</span>' : "") + (c[4] ? '<span class="tag">' + facName(c[4]) + " only</span>" : "") + "</div>" +
        '<div class="col-g">' + Object.keys(c[1]).map(function (k) { return '<span class="gd' + (w[k] ? " on" : "") + '">' + k + " " + c[1][k] + "</span>"; }).join("") + "</div>" +
        '<span class="sub">' + c[2] + '</span><span class="col-bar"><i style="width:' + Math.round(100 * x.sc / max) + '%"></i></span></div>';
    }).join("");
    var wis = w.Wisdom || 0, jus = w.Justice || 0;
    var verdict = wis > jus ? "For " + C().name + " " + (pve ? "PvE" : "PvP") + " the Season 2 Colossus <b>Kaisinel’s Illusion</b> is better than Zikel’s Apparition: both give 45 Destruction and 45 Time, but Kaisinel’s third stat is Wisdom (priority " + (pve ? P.god.filter(function (r) { return r[0] === "Wisdom"; })[0][2] : P.god.filter(function (r) { return r[0] === "Wisdom"; })[0][3]) + ") instead of Justice (" + (jus ? "lower priority" : "not on your list") + ")."
      : wis === jus ? "For " + C().name + " " + (pve ? "PvE" : "PvP") + " Kaisinel’s Illusion and Zikel’s Apparition are even: same 45 Destruction and 45 Time, and the third stat (Wisdom vs Justice) " + (wis ? "has the same weight" : "is on neither priority list") + ". Zikel’s is 5,000 fragments cheaper; take Kaisinel’s if you also play the other mode."
      : "For " + C().name + " " + (pve ? "PvE" : "PvP") + " Zikel’s Apparition stays ahead: Justice ranks above Wisdom here.";
    var items = P.items.map(function (g) {
      if (g[0] === "Colossus") return '<div class="card"><h3>Colossus</h3>' + chips([tie ? "Zikel’s Apparition" : top.c[0], tie ? "Kaisinel’s Illusion" : top.c[0] === "Zikel’s Apparition" ? "Kaisinel’s Illusion" : "Zikel’s Apparition", "Guardian Lord Nahma"], 1) + "</div>";
      var f = / · (Asmodian|Elyos)$/.exec(g[0]);
      if (f && (f[1] === "Elyos") !== (fac === "elyos")) return '<div class="card dimc"><h3>' + g[0] + ' <span class="tag">other faction</span></h3>' + chips(g[1].concat(g[2]), 0) + '<p class="sub">Tradeable drops: you can only get these from the Market.</p></div>';
      return '<div class="card"><h3>' + g[0] + "</h3>" + chips(g[1].concat(g[2]), g[1].length) + "</div>";
    }).join("");
    return changelog("pantheon") + head("Pantheon · best items for " + facName(fac), "One Colossus, four Statues and twelve Artworks. God stats decide what to pick. Highlighted chips are the top picks. Switch Elyos / Asmodian at the top right.") +
      '<div class="tags">' + modeTag(m) + '<span class="tag fac-' + fac + '">' + facName(fac) + "</span></div>" + (m === "bf" ? bfWarn() : "") +
      head("Colossus · Season 2 check", "Ranked by your god-stat priority below (" + (pve ? "PvE" : "PvP") + "). Bar = how well the stats fit this build.") +
      '<div class="note s2n"><b>Season 2.</b> ' + verdict + " Guardian Lord Nahma (55 per stat) is stronger still, but it only drops from an Abyss field boss and has to be bought on the Market.</div>" +
      '<div class="cols">' + colRows + "</div>" +
      head("Recommended placements") +
      '<div class="grid wide">' + items + "</div>" +
      head(facName(fac) + "-only items", "Quest and Substance Morph rewards exist once per faction with the same stats. The " + facName(other) + " versions cannot be obtained.") +
      '<div class="card">' + table(["Type", "Item and source"], FAC_ITEMS[fac], 420) + '<p class="sub">Most Conquest and field-boss artworks (Krao, Draupnir, Vakron Sky Island, Gartua …) exist for both factions. Tradeable drops of the other faction can be bought on the Market; the Nightmare shop sells the same Colossus and Statues to both factions. Pets and Genus boards are the same for both factions.</p></div>' +
      head("How to unlock and get items") +
      '<div class="grid wide"><div class="card"><h3>Unlock the Pantheon</h3><ol class="order">' + P.unlock.map(function (x) { return "<li><span>" + x + "</span></li>"; }).join("") + "</ol></div>" +
      '<div class="card"><h3>Where items come from</h3>' + ul(P.sources.map(function (s) { return "<b>" + s[0] + ":</b> " + s[1]; })) + "</div></div>" +
      head("God stat priority · " + (pve ? "PvE" : (P.pvpTitle || "PvP"))) + table(["God stat", "Effect", "Priority"], god, 460) +
      '<div class="note warn"><b>Guides disagree.</b> ' + P.conflict + ' <span class="tag derived">derived</span></div>' +
      '<p class="sub">Colossus stats and sources: <a href="https://raidrelay.com/aion-2-pantheon-guide" target="_blank" rel="noopener">raidrelay pantheon guide</a> · <a href="https://aion2hub.com/database/items/534330002" target="_blank" rel="noopener">aion2hub · Kaisinel’s Illusion</a> · <a href="https://allthings.how/aion-2-nightmare-trade-shop-every-item-price-and-purchase-limit/" target="_blank" rel="noopener">allthings.how · Nightmare shop</a></p>' +
      later("Pantheon", P.later);
  }

  /* ---------- DAEVANION ---------- */
  /* Layouts and top-player picks: js/data/daevanion-meta.js (official character info, refreshed daily).
     Stage targets, skips and weights: js/data/daevanion-plans.js. */
  var DVM = window.AION_DVMETA || { classes: {}, shared: { boards: {} } }, DVP = window.AION_DVPLAN || { classes: {}, stats: {} };
  var WHITE4 = ["Nezekan", "Zikel", "Vaizel", "Triniel"], OUTER3 = ["Ariel", "Azphel", "Marchutan"];
  var UNLOCK = { Nezekan: "Lv 12", Zikel: "Lv 20", Vaizel: "Lv 30", Triniel: "Lv 40", Ariel: "Lv 45", Azphel: "Lv 45", Marchutan: "Season 2 · Expedition rewards" };
  var GNAME = { C: "Common", R: "Rare", E: "Legend", U: "Unique" };
  var cache = {}, planCache = {};
  function loadBoard(name) {
    var ck = state.cls + ":" + name;
    if (cache[ck]) return cache[ck];
    var shared = OUTER3.indexOf(name) > -1, K = DVM.classes[state.cls], src = shared ? DVM.shared : K;
    if (!K || !src || !src.boards[name]) return null;
    var picks = (K.picks[name] || "").split(","), map = {}, list = [], start = null, total = 0;
    src.boards[name].split(";").forEach(function (s, i) {
      var p = s.split(","), n = { r: +p[0], c: +p[1], k: p[2], g: p[3][0], cost: +p[3][1], name: src.names[+p[4]], eff: src.effects[+p[4]] || "", pick: picks[i] === undefined || picks[i] === "" ? -1 : +picks[i] };
      n.id = n.r + "," + n.c; map[n.id] = n; list.push(n); total += n.cost; if (n.k === "*") start = n;
    });
    list.forEach(function (n) { n.adj = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(function (d) { return map[(n.r + d[0]) + "," + (n.c + d[1])]; }).filter(Boolean); });
    return (cache[ck] = { name: name, total: total, unlock: UNLOCK[name] || "", list: list, map: map, start: start, n: K.n || 0 });
  }
  /* Path weights: offensive nodes count cheaper, MP / Critical Hit Resist and skipped skills dearer, so the cheapest path
     to a target runs over damage stats where the board allows it. Crystal costs shown are always the real ones. */
  function weigher(board, m, meta, skip) {
    var S = DVP.stats || {}, off = S.offense ? S.offense[m === "pve" ? "pve" : "pvp"] : [], avoid = S.avoid || [], w = S.weights || { good: 0.55, avoid: 3, skip: 4, skill: 1.3 };
    var memo = {};
    return function (n) {
      if (n.k === "*") return 1;
      if (memo[n.name] !== undefined) return memo[n.name];
      var f = 1;
      if (n.k === "S") f = skip.indexOf(n.name) > -1 ? w.skip : meta.indexOf(n.name) > -1 ? w.good : w.skill;
      else {
        var parts = n.name.split(/,\s*/);
        if (parts.some(function (x) { return off.indexOf(x) > -1; })) f = w.good;
        else if (parts.every(function (x) { return avoid.indexOf(x) > -1; })) f = w.avoid;
      }
      return (memo[n.name] = f);
    };
  }
  function dijkstra(board, owned, wf) {
    var dist = {}, prev = {}, done = {}, open = [];
    Object.keys(owned).forEach(function (id) { dist[id] = 0; open.push(id); });
    while (open.length) {
      var bi = 0; for (var i = 1; i < open.length; i++) if (dist[open[i]] < dist[open[bi]]) bi = i;
      var id = open.splice(bi, 1)[0]; if (done[id]) continue; done[id] = 1;
      board.map[id].adj.forEach(function (nb) {
        if (nb.id in owned) return;
        var d = dist[id] + nb.cost * (wf ? wf(nb) : 1);
        if (dist[nb.id] === undefined || d < dist[nb.id]) { dist[nb.id] = d; prev[nb.id] = id; open.push(nb.id); }
      });
    }
    return { dist: dist, prev: prev };
  }
  function pathCost(board, owned, d, id) { var c = 0; while (!(id in owned)) { c += board.map[id].cost; id = d.prev[id]; } return c; }
  function spec(t) { var s = Array.isArray(t) ? t[0] : t; return { name: s.replace("@U", ""), u: s.indexOf("@U") > -1, count: Array.isArray(t) ? t[1] : 1 }; }
  /* One planner for every board: stage targets in order, each over the cheapest weighted path; then the fill groups
     and the cheapest connected nodes until the budget is spent. budget = Infinity plans the targets only. */
  function planBoard(board, stages, fill, budget, wf) {
    var owned = {}; owned[board.start.id] = 0;
    var targets = {}, cost = [], r = { owned: owned, targets: targets, cost: cost, rest: budget, grab: grab };
    function grab(sp, si, isTarget) {
      var d = dijkstra(board, owned, wf), best = null;
      board.list.forEach(function (n) {
        if (n.name !== sp.name || (n.id in owned) || (sp.u && n.g !== "U") || d.dist[n.id] === undefined) return;
        if (pathCost(board, owned, d, n.id) > r.rest) return;
        if (!best || d.dist[n.id] < d.dist[best.id]) best = n;
      });
      if (!best) return 0;
      var cur = best.id, add = 0;
      while (!(cur in owned)) { owned[cur] = si; add += board.map[cur].cost; cur = d.prev[cur]; }
      if (isTarget) targets[best.id] = si;
      r.rest -= add; return add;
    }
    stages.forEach(function (st, i) {
      var sp = 0;
      (st.targets || []).forEach(function (t) { var s = spec(t); for (var k = 0; k < s.count; k++) { var a = grab(s, i + 1, true); if (!a) break; sp += a; } });
      cost.push(sp);
    });
    return r;
  }
  function fillRest(board, r, fill, si, wf, budgetLeft) {
    var spent = 0, got = {};
    (fill || []).forEach(function (g) {
      var moved = true;
      while (moved && r.rest > 0 && (budgetLeft === undefined || spent < budgetLeft)) {
        moved = false;
        g.forEach(function (nm) { if (r.rest > 0) { var a = r.grab(spec(nm), si, false); if (a) { spent += a; moved = true; got[nm] = (got[nm] || 0) + 1; } } });
      }
    });
    return { spent: spent, got: got };
  }
  function fillCheapest(board, r, si, wf) {
    var spent = 0;
    while (r.rest > 0) {
      var d = dijkstra(board, r.owned, wf), best = null;
      board.list.forEach(function (n) { if (!(n.id in r.owned) && d.dist[n.id] !== undefined && pathCost(board, r.owned, d, n.id) <= r.rest && (!best || d.dist[n.id] < d.dist[best.id])) best = n; });
      if (!best) break;
      var cur = best.id, add = 0;
      while (!(cur in r.owned)) { r.owned[cur] = si; add += board.map[cur].cost; cur = d.prev[cur]; }
      r.rest -= add; spent += add;
    }
    return spent;
  }
  function metaSkills(P) { var a = []; P.stages.forEach(function (s) { (s.targets || []).forEach(function (t) { var n = spec(t).name; if (a.indexOf(n) < 0) a.push(n); }); }); return a.concat(P.extra || []); }
  function shortStat(n) { return n.replace(/ [+][0-9.]+ ?%?$/, ""); }
  /* The four class boards share one pool: stages 1-4 per board, then the rest of the pool over all four boards. */
  function planPool(m) {
    var P = DVP.classes[state.cls][m], pool = DVP.pool || 416, meta = metaSkills(P), res = {}, used = 0;
    WHITE4.forEach(function (n) {
      var b = loadBoard(n), wf = weigher(b, m, meta, P.skip || []);
      res[n] = planBoard(b, P.stages, null, Infinity, wf); res[n].wf = wf; res[n].b = b;
      used += res[n].cost.reduce(function (a, c) { return a + c; }, 0);
    });
    var si = P.stages.length + 1, rest = pool - used, left0 = rest, taken = {};
    WHITE4.forEach(function (n) { res[n].cost.push(0); res[n].rest = 0; });
    function grabAny(n, nm, isSkill) {
      var r = res[n]; r.rest = rest; var a = r.grab(spec(nm), si, isSkill); rest = r.rest;
      if (a) { r.cost[si - 1] += a; taken[nm] = 1; } return a;
    }
    (P.s5 || []).forEach(function (s) { WHITE4.forEach(function (n) { if (rest > 0) grabAny(n, s, true); }); });
    (P.fill || []).forEach(function (group) {
      var moved = true;
      while (moved && rest > 0) { moved = false; group.forEach(function (nm) { WHITE4.forEach(function (n) { if (rest > 0 && grabAny(n, nm, false)) moved = true; }); }); }
    });
    WHITE4.forEach(function (n) { var r = res[n]; r.rest = rest; var a = fillCheapest(r.b, r, si, r.wf); r.cost[si - 1] += a; rest = r.rest; });
    var sk = (P.s5 || []).filter(function (s) { return taken[s]; });
    var d = "Stages 1–" + P.stages.length + " cost " + used + " of the " + pool + " points on the four class boards. The last " + left0 + " go into " + (sk.length ? sk.join(", ") + ", then " : "") +
      (P.fill || []).map(function (g) { return g.map(function (x) { return spec(x).name.replace(/, /g, " / "); }).join(", "); }).join(", then ") + " along the paths, spread over the four boards." + (rest > 0 ? " " + rest + " points could not be placed." : "") + " Max MP and Critical Hit Resist only where a path has to cross them.";
    return { res: res, rest: rest, meta: { t: "Leftover points", d: d } };
  }
  /* Ariel, Azphel, Marchutan: own pools of DVP.budget[board] points. */
  function planOuter(board, m) {
    var key = board.name.toLowerCase(), O = DVP[key] || {}, P = O[state.cls] || O[m] || O.pvp || O.all;
    if (!P) return null;
    var budget = (DVP.budget || {})[board.name] || board.total, skip = (O.skip && O.skip[m]) || [];
    var wf = weigher(board, key === "ariel" ? "pve" : key === "azphel" ? "pvp" : m, [], skip);
    var r = planBoard(board, P.st, null, budget, wf), si = P.st.length + 1, used = budget - r.rest;
    var f = fillRest(board, r, P.fill, si, wf), sp = f.spent + fillCheapest(board, r, si, wf);
    r.cost.push(sp);
    var names = []; (P.fill || []).forEach(function (g) { var l = g.filter(function (nm) { return f.got[nm]; }).map(function (nm) { return spec(nm).name.replace(/, /g, " / "); }); if (l.length) names.push(l.join(", ")); });
    var d2 = "Stages 1–" + P.st.length + " cost " + used + " of your " + budget + " points. The last " + sp + " go into " + (names.join(", then ") || "the cheapest nodes") + " along the paths, then the cheapest connected nodes (offensive first) until the budget is spent." + (r.rest > 0 ? " " + r.rest + " points could not be placed." : "");
    r.stages = P.st.concat([{ t: "Fill to " + budget, d: d2 }]); r.budget = budget; r.skip = skip;
    return r;
  }
  /* What the top players opened: every node with a pick rate of at least 50 %. */
  function topView(board) { var o = {}; o[board.start.id] = 0; board.list.forEach(function (n) { if (n.pick >= 50) o[n.id] = 1; }); return { owned: o, targets: {}, cost: [] }; }

  var IMG = "https://assets.playnccdn.com/static-aion2/characters/img/daevanion/board_icon_";
  var GIMG = { C: "common", R: "rare", E: "legend", U: "unique" };
  var START = { assassin: "assassin", chanter: "chanter", cleric: "cleric", gladiator: "gladiator", ranger: "ranger", sorcerer: "sorcerer", templar: "templar", spiritmaster: "elementalist", brawler: "fighter" };
  var SHORT = { "Attack": "ATK", "Critical Hit": "CRIT", "Critical Hit Resist": "CRES", "Max HP": "HP", "Max MP": "MP", "Defense": "DEF", "Combat Speed": "SPD", "Cooldown Reduction": "CDR", "Damage Boost": "DMG", "Damage Tolerance": "TOL", "Critical Damage Boost": "CDMG", "Critical Damage Tolerance": "CTOL", "Multi-Hit Chance": "MHIT", "Multi-Hit Resist": "MRES", "Accuracy": "ACC", "Evasion": "EVA", "Block": "BLK", "Endurance": "END", "Endurance Penetration": "EPEN", "Restoration": "REST", "Restoration Penetration": "RPEN", "Weapon Damage Boost": "WDMG", "Weapon Damage Tolerance": "WTOL", "Increases Max HP": "HP", "Status Effect Chance": "SEC", "Status Effect Resist": "SER", "Boss Damage Boost": "BDMG", "Boss Damage Tolerance": "BTOL", "Boss Attack": "BATK", "Boss Defense": "BDEF" };
  function lbl(n) {
    if (n.k === "S") { var w = n.name.split(/\s+/); return w.length > 1 ? w.map(function (x) { return x[0]; }).join("").slice(0, 3).toUpperCase() : n.name.slice(0, 3); }
    var parts = n.name.split(/,\s*/).map(function (x) { var p = x.match(/^(PvE|PvP) (.*)$/); return p ? (p[1] === "PvP" ? "p" : "e") + (SHORT[p[2]] || p[2].slice(0, 3)) : SHORT[x] || x.slice(0, 4); });
    return parts.length > 1 ? parts[0] + "+" : parts[0];
  }
  /* Drawn like the in-game window: square tiles with the official node art, dark when not learned, lit when learned. */
  function boardSvg(board, res, step, skip, top) {
    var S = 46, T = 40, r0 = 99, r1 = 0, c0 = 99, c1 = 0;
    board.list.forEach(function (n) { r0 = Math.min(r0, n.r); r1 = Math.max(r1, n.r); c0 = Math.min(c0, n.c); c1 = Math.max(c1, n.c); });
    var out = '<svg class="board ig" viewBox="' + ((c0 - 1) * S - 8) + " " + ((r0 - 1) * S - 8) + " " + ((c1 - c0 + 1) * S + 16) + " " + ((r1 - r0 + 1) * S + 16) + '" role="img" aria-label="' + board.name + ' Daevanion board">';
    function xy(n) { return [(n.c - 0.5) * S, (n.r - 0.5) * S]; }
    function lv(n) { return res && (n.id in res.owned) && (top || res.owned[n.id] <= step) ? res.owned[n.id] : -1; }
    board.list.forEach(function (n) {
      [board.map[n.r + "," + (n.c + 1)], board.map[(n.r + 1) + "," + n.c]].forEach(function (m) {
        if (!m) return; var a = xy(n), b = xy(m), ln = lv(n), lm = lv(m), on = (top || step > 0) && ln > -1 && lm > -1;
        out += '<line class="e' + (on ? (top ? " on top" : Math.max(ln, lm) === step ? " on cur" : " on prev") : "") + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>';
      });
    });
    board.list.forEach(function (n) {
      var p = xy(n), x = p[0] - T / 2, y = p[1] - T / 2, l = lv(n), lit = n.k === "*" || (l > -1 && (top || step > 0));
      var stc = top ? "" : l > 0 && step > 0 ? (l === step ? " stcur" : " stprev") : "";
      var isT = !top && res && n.id in res.targets && res.targets[n.id] <= step, sk = !top && skip.indexOf(n.name) > -1 && n.k === "S" && l < 1;
      var img = n.k === "*" ? IMG + "start_" + (START[state.cls] || "gladiator") : IMG + GIMG[n.g] + (lit ? "_open" : "");
      var tip = (n.k === "S" ? "Skill level · " : "") + n.name + (n.eff && n.eff !== n.name ? " (" + n.eff + ")" : "") + (n.k === "*" ? "" : " · " + GNAME[n.g] + ", " + n.cost + " crystal" + (n.cost > 1 ? "s" : "")) +
        (l > 0 && !top ? " · stage " + l : "") + (n.pick > -1 && n.k !== "*" && board.n ? " · top " + board.n + " players: " + n.pick + " %" : "");
      out += '<g class="n' + (lit ? " lit" : "") + stc + (n.k === "S" ? " sk" : "") + (isT ? " tg" : "") + '" data-id="' + n.id + '"><title>' + tip + "</title>" +
        '<rect class="bg g' + n.g + '" x="' + x + '" y="' + y + '" width="' + T + '" height="' + T + '" rx="5"/>' +
        '<image href="' + img + '.png" x="' + (x - 1) + '" y="' + (y - 1) + '" width="' + (T + 2) + '" height="' + (T + 2) + '"/>';
      if (stc) out += '<rect class="hl" x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (T + 4) + '" height="' + (T + 4) + '" rx="6"/>';
      if (n.k !== "*") out += '<text class="lbl" x="' + p[0] + '" y="' + (p[1] + T / 2 - 6) + '">' + (top ? n.pick + "%" : lbl(n)) + "</text>";
      if (isT) out += '<circle class="tgd" cx="' + (x + T - 4) + '" cy="' + (y + 4) + '" r="4"/>';
      if (sk) out += '<path class="skip" d="M' + (p[0] - 9) + " " + (p[1] - 9) + "l18 18m0-18l-18 18\"/>";
      out += "</g>";
    });
    return out + "</svg>";
  }
  /* Totals of every stat on a board, and how far the top players got on it. */
  function boardSummary(board) {
    var tot = {}, order = [];
    board.list.forEach(function (n) {
      if (n.k === "*") return;
      (n.k === "S" ? [n.name + " +1"] : n.eff.split(/,\s*/)).forEach(function (e) {
        var mm = e.match(/^(.*?)\s*\+([0-9.]+)\s*(%?)$/); if (!mm) return;
        var k = (n.k === "S" ? "Skill level: " : "") + mm[1].replace(/ Bonus$/, "");
        if (!tot[k]) { tot[k] = { v: 0, pct: mm[3], nodes: 0, pick: 0 }; order.push(k); }
        tot[k].v += +mm[2]; tot[k].nodes++; tot[k].pick += Math.max(0, n.pick);
      });
    });
    return order.sort(function (a, b) { return tot[b].pick / tot[b].nodes - tot[a].pick / tot[a].nodes; }).map(function (k) {
      var t = tot[k]; return [k, '<span class="mono">+' + (Math.round(t.v * 10) / 10) + (t.pct ? " %" : "") + "</span>", t.nodes, board.n ? '<span class="mono">' + Math.round(t.pick / t.nodes) + " %</span>" : "–"];
    });
  }
  function arielView(A) {
    var src = A.sources.map(function (r) { return [r[0], '<span class="mono">' + r[1] + "</span>", r[2]]; });
    return '<div style="display:grid;gap:16px">' +
      '<div class="kpis">' + A.facts.map(function (f) { return '<div class="kpi"><span class="n">' + f[0] + '</span><span class="l">' + f[1] + "</span></div>"; }).join("") + "</div>" +
      '<div class="grid wide"><div class="card"><h3>Where the points come from</h3>' + table(["Dungeon (Hard)", "Item level", "Since"], src, 360) + "</div>" +
      '<div class="card"><h3>Fragments to crystals</h3>' + ul(A.convert) + "</div></div>" +
      '<div class="note warn"><b>Check the cap in game.</b> ' + A.cap + "</div></div>";
  }
  function daevanion(m) {
    var D = C().daevanion, P = DVP.classes[state.cls] && DVP.classes[state.cls][m];
    if (!P || !loadBoard("Nezekan")) {
      return changelog("daevanion") + head("Daevanion Board", D.pool) + '<div class="note warn"><b>No board data.</b> The board layout for this class could not be loaded.</div>';
    }
    if (OUTER3.concat(WHITE4).indexOf(state.board) < 0 || !loadBoard(state.board)) state.board = "Nezekan";
    var isOut = OUTER3.indexOf(state.board) > -1, board = loadBoard(state.board), skip = P.skip || [];
    var pk = state.cls + ":" + m + ":" + (isOut ? state.board : "white");
    if (!planCache[pk]) planCache[pk] = isOut ? planOuter(board, m) : planPool(m);
    var po = isOut ? planCache[pk] : null, pp = isOut ? null : planCache[pk];
    if (isOut) skip = po.skip;
    var plansAll = P.stages.concat([pp ? pp.meta : null]).filter(Boolean);
    var stages = po ? po.stages : plansAll, res = po ? po : pp.res[state.board];
    var top = state.step === "top", step = top ? 0 : Math.min(state.step, stages.length);
    var cum = [], a = 0; res.cost.forEach(function (c) { a += c; cum.push(a); });

    var bar = '<div class="dvbar" role="tablist">' + WHITE4.map(function (n) { return '<button role="tab" data-board="' + n + '" aria-selected="' + (state.board === n) + '">' + n + "</button>"; }).join("") +
      '<span class="sep"></span>' + OUTER3.filter(function (n) { return loadBoard(n); }).map(function (n) { return '<button role="tab" data-board="' + n + '" aria-selected="' + (state.board === n) + '"' + (n === "Azphel" ? ' title="PvP board"' : n === "Ariel" ? ' title="PvE board"' : "") + ">" + n + (n === "Marchutan" ? ' <span class="tag s2">S2</span>' : "") + "</button>"; }).join("") + "</div>";
    var steps = '<div class="dvbar steps" role="group" aria-label="Stage">' + ['<button data-step="0" aria-selected="' + (!top && step === 0) + '">Empty</button>'].concat(stages.map(function (s, i) { return '<button data-step="' + (i + 1) + '" aria-selected="' + (!top && step === i + 1) + '">Stage ' + (i + 1) + "</button>"; })).join("") +
      (board.n ? '<span class="sep"></span><button data-step="top" aria-selected="' + top + '" title="Nodes that at least half of the sampled top players opened">Top ' + board.n + " players</button>" : "") + "</div>";

    var used = top ? 0 : step ? cum[step - 1] : 0;
    var main = '<div style="display:grid;gap:10px">' + boardSvg(board, top ? topView(board) : res, step, skip, top) +
      '<div class="info" id="dvinfo">Hover a node.</div>' +
      '<div class="legend"><span><i class="gi gC"></i>Common 1</span><span><i class="gi gR"></i>Rare 2</span><span><i class="gi gE"></i>Legend 3</span><span><i class="gi gU"></i>Unique 4</span><span>3 letters = skill level</span>' +
      '<span><svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10m0-10L2 12" stroke="var(--pvp)" stroke-width="2.500" fill="none"/></svg>Skip</span>' +
      (top ? "<span>Lit = opened by at least half of the top " + board.n + " players · number = share who opened it</span>" : step > 0 ? '<span><i class="ring-cur"></i>New in stage ' + step + "</span>" + (step > 1 ? '<span><i class="ring-prev"></i>Stages 1–' + (step - 1) + "</span>" : "") + '<span><i class="dot-tg"></i>Stage target</span>' : "") + "</div></div>";
    var rows = stages.map(function (s, i) {
      return '<div class="card flat" style="gap:6px"><div class="tags"><span class="mono" style="color:' + (i + 1 === step ? "var(--cur)" : i + 1 < step ? "var(--prev)" : "var(--accent)") + ';font-weight:600">Stage ' + (i + 1) + '</span><span class="tag hyb">' + res.cost[i] + " crystals</span></div><h3>" + s.t + '</h3><p class="sub">' + s.d + "</p></div>";
    }).join("");
    var side = '<div class="dvside"><div class="card"><div class="tags"><span class="mono" style="font-size:22px;font-weight:700;color:var(--mode)">' + used + "</span><span class=\"sub\">" + (po ? "of " + po.budget + " crystals you have (board total " + board.total + ") at stage " : "of " + board.total + " crystals on " + board.name + " at stage ") + (top ? "–" : step) + "</span></div>" +
      '<p class="sub">Unlocks at ' + board.unlock + (po ? ". Own pool, not shared with the other boards." : ". Shares one pool of " + (DVP.pool || 416) + " points with the other three class boards.") + "</p></div>" + rows + "</div>";

    var pool = "";
    if (!isOut) {
      var totals = plansAll.map(function () { return 0; }), body = WHITE4.map(function (n) {
        var r = pp.res[n], cu = 0; return "<tr><td>" + n + "</td>" + r.cost.map(function (c, i) { totals[i] += c; cu += c; return "<td class='nw mono'>" + cu + "</td>"; }).join("") + "</tr>";
      }).join("");
      var run = 0, tr = "<tr><td><b>All four boards</b></td>" + totals.map(function (c) { run += c; return "<td class='nw mono'><b>" + run + "</b></td>"; }).join("") + "</tr>";
      pool = head("Crystals needed per stage · cumulative", "Computed from the official node layout with the cheapest paths that run over damage stats. The four class boards draw from one pool, so the last row is what you actually need.") +
        table(["Board"].concat(plansAll.map(function (p, i) { return "Stage " + (i + 1) + " · " + p.t; })), []).replace("<table", '<table class="pool"').replace("<tbody></tbody>", "<tbody>" + body + tr + "</tbody>");
    }
    var summary = head(board.name + " · what the full board gives", "Every stat and skill level on the board, summed over all nodes, sorted by how often the top players open them." + (board.n ? " Sample: " + DVM.sample + ", read " + DVM.date + "." : "")) +
      table(["Stat", "Full board", "Nodes", "Top players"], boardSummary(board), 420);
    var outNote = isOut && DVP[state.board.toLowerCase()] && DVP[state.board.toLowerCase()].note ? '<div class="note"><b>' + state.board + ".</b> " + DVP[state.board.toLowerCase()].note + "</div>" : "";
    return changelog("daevanion") + head("Daevanion Board", D.pool) +
      '<div class="tags">' + modeTag(m) + '<span class="tag ok">official node layout</span>' + (board.n ? '<span class="tag ok">top-player picks · ' + DVM.date + "</span>" : "") + (m === "bf" ? '<span class="tag unv">unverified for Battlefield</span>' : '<span class="tag derived">paths derived</span>') + "</div>" +
      (m === "bf" ? bfWarn("It is not documented whether Daevanion is normalized in Battlefield. The PvP stages are shown.") : "") +
      (state.board === "Azphel" && m === "pve" ? '<div class="note warn"><b>PvP only.</b> Azphel adds PvP stats and Status Effect Chance / Resist, nothing for PvE. Shown for completeness.</div>' : "") +
      (state.board === "Ariel" && m !== "pve" ? '<div class="note warn"><b>PvE only.</b> Ariel adds PvE and boss stats, nothing for ' + (m === "pvp" ? "PvP" : "Battlefield") + ". Shown for completeness.</div>" : "") +
      outNote + (!isOut && P.why ? '<div class="note"><b>Leave these skill nodes out (red ×).</b> ' + P.why + "</div>" : "") + bar + steps + '<div class="dv">' + main + side + "</div>" + pool + summary +
      (state.board === "Ariel" && D.ariel && D.ariel.facts ? arielView(D.ariel) : "") +
      '<div class="note"><b>How to read this.</b> Board layout, node effects and costs come from NCSoft’s official character info, the same data aion2index shows; “Top ' + (board.n || "") + ' players” lights what the strongest EU players of this class opened. The stage paths are our plan: stage targets follow those picks, the cheapest path to each target is chosen so that it runs over Attack, Critical Hit and the other damage stats, and Max MP and Critical Hit Resist are only crossed where the board leaves no other way. A red × marks a skill node that is not worth points in this mode.</div>' +
      later("Daevanion boards", (D.later || []).filter(function (x) { return !/Marchutan/.test(x); }));
  }

  /* ---------- Season 2: skill icons, in-game hotbar, Judgment model ---------- */
  function abbr2(n) { return n.replace(/[’']/g, "").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 3).toUpperCase(); }
  function skIcon(name, cls) {
    var S = window.AION_S2, base = name.replace(/ \((stigma|new|passive|system)\)$/, ""), ci = S && S.classIcons && S.classIcons[state.cls];
    var keys = [base, base.replace(/’/g, "'"), base.replace(/’/g, "'").replace("Lords'", "Lord's")], code = null;
    if (S) keys.some(function (k) { code = (ci && ci[k]) || (S.icons && S.icons[k]) || (S.icons2 && S.icons2[k]) || null; return !!code; });
    var fb = '<span class="ico-fb">' + abbr2(name) + "</span>";
    if (!code) return '<span class="ico ' + (cls || "") + '" title="' + name + '">' + fb + "</span>";
    return '<span class="ico ' + (cls || "") + '" title="' + name + '"><img alt="' + name + '" loading="lazy" src="assets/skills/' + code + '.webp" data-alt="' + S.iconBase + code + '.webp" onerror="if(this.dataset.alt){this.src=this.dataset.alt;delete this.dataset.alt}else{this.remove()}">' + fb + "</span>";
  }
  function ORD(n) { return n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"); }
  function kindTag(k) { return '<span class="tag ' + (k === "macro" || k === "line" ? "hyb" : k === "hold" ? "ok" : "pve") + '">' + ({ macro: "in the macro", line: "in the macro", manual: "press by hand", hold: "hold", razer: "Mouse macro", empty: "free" })[k] + "</span>"; }
  // In-game quick bar: 12 hotkey columns, rows 3..0 above the key row; row 0 (bottom) is checked first.
  function hotbar(bar, macs) {
    var used = {}, pos = 0; (macs || []).forEach(function (q) { q.entries.forEach(function (e) { pos++; (used[e[0]] = used[e[0]] || []).push(pos); }); });
    var cols = bar.map(function (b, i) {
      var cells = "";
      for (var r = 3; r >= 0; r--) { var n = b[1][r]; cells += '<div class="sbc' + (n ? " on" : "") + '">' + (n ? skIcon(n, "mini") : "") + "</div>"; }
      var k0 = b[1][0];
      var key = '<div class="sbk k-' + b[2] + '" title="' + b[0] + ": " + (b[1].join(" › ") || "free").replace(/"/g, "") + '">' + (k0 ? skIcon(k0, "mini") : "") + '<span class="hk">' + b[0] + "</span>" + (used[b[0]] ? '<span class="hms">' + used[b[0]].map(function (n) { return '<span class="hm">M' + n + "</span>"; }).join("") + "</span>" : "") + (b[2] === "hold" ? '<span class="hm h">hold</span>' : "") + "</div>";
      return '<div class="sbcol k-' + b[2] + (i === 4 || i === 8 ? " gap" : "") + '">' + cells + key + "</div>";
    }).join("");
    var rows = '<div class="sbrows"><span>3</span><span>2</span><span>1</span><span>0</span><span></span></div>';
    var legend = bar.filter(function (b) { return b[1].length; }).map(function (b) {
      return '<div class="hl"><span class="hk2">' + b[0] + '</span><div class="hlb"><div class="hlt">' + b[1].map(function (n, i) { return (i ? '<span class="arr">›</span>' : "") + skIcon(n, "tiny") + "<b>" + n + "</b>"; }).join("") + (used[b[0]] ? used[b[0]].map(function (n) { return '<span class="tag hyb">M' + n + " · " + ORD(n) + " in macro</span>"; }).join("") : kindTag(b[2] === "macro" || b[2] === "line" ? "manual" : b[2])) + '</div><span class="sub">' + b[3] + "</span></div></div>";
    }).join("");
    return '<div class="sb"><div class="sbgrid">' + cols + rows + "</div></div>" + '<div class="hlegend">' + legend + "</div>";
  }
  // In-game macro window: numbered entries (one hotkey column each) with a delay.
  // Drawn like the in-game Macro window: numbered entries, skill icon with key and level, name, delay box.
  function macroCard(q, i, bar) {
    var col = function (k) { return bar.filter(function (b) { return b[0] === k; })[0] || [k, [], "empty", ""]; };
    var lvOf = function (n) { var S = C().skills, r = (S.active || []).concat(S.passive || []).filter(function (x) { return x[0] === n; })[0]; return r ? parseInt(state.mode === "pve" ? r[1] : r[2]) || "" : ""; };
    var ents = q.entries.map(function (e, j) {
      var c = col(e[0]), sk = c[1][0], lv = sk ? lvOf(sk) : "";
      return '<div class="mw-e"><span class="mw-n" title="M' + (j + 1) + '">' + (j + 1) + '</span><div class="mw-c"><span class="mw-ic">' + (sk ? skIcon(sk) : "") + '<span class="mw-k">' + e[0] + "</span>" + (lv ? '<span class="mw-lv">Lv. ' + lv + "</span>" : "") + "</span>" +
        "<b>" + (sk || "Column " + e[0]) + "</b>" + (c[1].length > 1 ? '<span class="mw-s">Key ' + e[0] + " also fires: " + c[1].slice(1).join(" › ") + "</span>" : "") + "</div></div>" +
        '<div class="mw-d"><span>Delay</span><span class="mw-box">' + e[1] + "</span><span>ms</span></div>";
    }).join("");
    return '<div class="mwin2"><div class="mw-top"><b>Macro</b><span class="mw-nm">' + q.name.replace(/^Macro \d+ · /, "") + '</span><span class="mw-bind">' + q.bind + "</span></div>" +
      '<div class="mw-body">' + ents + '</div><p class="mw-note">' + q.note + "</p></div>";
  }
  /* ---------- shell ---------- */
  function svgI(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function renderTabs() {
    document.getElementById("modes").innerHTML = '<span class="mlab">Meta</span>' + MODES.map(function (x) { return '<button role="tab" data-mode="' + x[0] + '" aria-selected="' + (state.mode === x[0]) + '">' + x[1] + "</button>"; }).join("");
    document.getElementById("tabs").innerHTML = TABS.map(function (x) { return '<button role="tab" data-tab="' + x[0] + '" aria-selected="' + (state.tab === x[0]) + '">' + svgI(x[2]) + "<span>" + x[1] + "</span>" + (x[0] === "overview" ? '<span class="new">S2</span>' : "") + "</button>"; }).join("");
  }
  function clsIcon(c, big) {
    var fb = '<svg viewBox="0 0 24 24" aria-hidden="true">' + c.svg + "</svg>";
    return '<span class="ic' + (big ? " big" : "") + '"><img alt="" src="assets/classes/fandom/' + c.id + '.png" style="display:none" onload="this.style.display=\'block\';this.nextElementSibling.style.display=\'none\'" onerror="if(this.dataset.alt){this.src=this.dataset.alt;delete this.dataset.alt}else{this.remove()}">' + fb + "</span>";
  }
  function renderClasses() {
    document.getElementById("classes").innerHTML = CLASSES.map(function (c) {
      return '<button class="cls' + (c.ready ? "" : " soon") + '" data-cls="' + c.id + '"' + (c.ready ? "" : ' disabled') + ' title="' + c.name + '" aria-current="' + (!state.home && state.cls === c.id) + '">' + clsIcon(c) + '<span class="nm">' + c.name + "</span>" + (c.badge ? '<span class="s s2">' + c.badge + "</span>" : "") + "</button>";
    }).join("");
  }
  function renderHead() {
    var c = C(), M = c.modes[state.mode], meta = CLASSES.filter(function (x) { return x.id === state.cls; })[0];
    document.documentElement.style.setProperty("--mode", "var(--" + state.mode + ")");
    var f = M.facts || [];
    document.getElementById("hero").innerHTML =
      '<div class="who">' + '<div class="portrait">' + clsIcon(meta, true) + "</div>" +
      '<div class="id"><div class="eyebrow">Season 2 meta build' + (meta.badge ? " · new class" : "") + '</div><h1>' + c.name + "</h1>" +
      '<div class="meta"><span>' + svgI("M12 3 5 6v5c0 4.5 3 7.7 7 10 4-2.3 7-5.5 7-10V6z") + M.label + '</span><span>' + svgI("M4 20h16M6 16l6-12 6 12") + 'Lv. 45 cap</span><span class="s2c">' + svgI("M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z") + "Patch 16 Dec 2026</span></div>" +
      '<div class="meta sub2"><span>' + svgI("M12 8v4l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z") + "Researched " + c.updated + '</span><span>5 stigma slots · 6 Arcana slots</span></div></div></div>' +
      '<div class="statbox">' + f.slice(0, 2).map(function (x, i) { return '<div class="sbx"><span class="k">' + (i ? "Key value" : "Target") + '</span><span class="v' + (i ? "" : " hi") + '">' + x[0] + '</span><span class="l">' + x[1] + "</span></div>"; }).join("") + "</div>";
    document.getElementById("lede").textContent = c.tagline;
  }
  function intro(m) {
    var M = C().modes[m];
    return '<div class="kpis">' + M.facts.map(function (f) { return '<div class="kpi"><span class="n">' + f[0] + '</span><span class="l">' + f[1] + "</span></div>"; }).join("") + "</div>" +
      '<div class="card"><h3>' + M.label + " in one paragraph</h3><p>" + M.intro + '</p><div><span class="sub">Rotation and play loop</span>' + ul(M.loop) + "</div></div>";
  }

  /* ---------- META BUILD (overview, aion2index-style priority cards) ---------- */
  function more(tab, label) { return '<button class="more" data-tab="' + tab + '">' + (label || "Details") + " →</button>"; }
  function prio(n, title, sub, right, body, tab) {
    return '<article class="prio"><header><span class="pn">' + n + '</span><div class="pt"><h3>' + title + '</h3><span class="sub">' + sub + '</span></div><div class="pr">' + (right || "") + more(tab) + "</div></header><div class=\"pb\">" + body + "</div></article>";
  }
  function overview(m) {
    var c = C(), M = c.modes[m], X = X2() || {}, S = c.skills, D = c.daevanion, pve = m === "pve";
    var lab = ({ pve: "PvE", pvp: "PvP", bf: "Battlefield" })[m];
    // 1 core skills
    var core = S.active.slice().sort(function (a, b) { return (parseInt(pve ? b[1] : b[2]) || 0) - (parseInt(pve ? a[1] : a[2]) || 0); }).slice(0, 6);
    var skillRows = core.map(function (s) {
      var lv = pve ? s[1] : s[2], sp = (pve ? s[3] : s[4]) || [];
      return '<div class="line">' + skIcon(s[0], "mini") + '<div class="lt"><b>' + s[0] + '</b><span class="sub">' + sp.slice(0, 3).map(function (x) { return x.split(/[:(]/)[0].trim(); }).join(" · ") + '</span></div><span class="lvp">' + lv + "</span></div>";
    }).join("");
    // 2 macros
    var mac = pick(X.macros, m) || [], rot = pick(X.rotation, m) || [];
    var macBody = (mac.length ? '<div class="pcols"><div><h4>In-game macro · ' + mac[0].bind + '</h4>' + (function () { var p = 0, bar = pick(X.bar, m) || []; return mac.map(function (q) { return q.entries.map(function (e) { p++; var c = bar.filter(function (b) { return b[0] === e[0]; })[0], sk = c && c[1][0]; return '<div class="line"><span class="mk">M' + p + '</span>' + (sk ? skIcon(sk, "mini") : "") + '<div class="lt"><b>' + (sk || "Column " + e[0]) + '</b><span class="sub">Key ' + e[0] + " · " + ORD(p) + " in macro · " + e[1] + " ms" + (c && c[1].length > 1 ? " · then " + c[1].slice(1).join(" › ") : "") + "</span></div></div>"; }).join(""); }).join(""); })() + "</div>" : '<div class="pcols"><div>') +
      '<div><h4>Rotation</h4><ol class="order">' + rot.slice(0, 6).map(function (x) { return "<li><span>" + x + "</span></li>"; }).join("") + "</ol></div></div>";
    // 3 stigmas
    var lo = (c.stigmas.loadouts[m] || [])[0], stBody = "";
    if (lo) { var last = lo.rows[lo.rows.length - 1][1]; stBody = '<p class="sub">' + lo.title + '</p><div class="chiprow">' + lo.order.map(function (n, i) { return '<span class="gchip">' + skIcon(n, "tiny") + "<b>" + n + '</b><span class="lvp sm">Lv ' + last[i] + "</span></span>"; }).join("") + "</div>"; }
    // 4 arcana
    var ar = pick(X.arcana, m), arBody = ar ? '<p class="sub"><b>' + ar.title + "</b>. " + ar.why + '</p><div class="cards6">' + ar.cards.map(function (r, i) { return '<div class="acard"><span class="aart">' + arcArt(r[0]) + '</span><span class="an">' + r[0] + '</span><span class="as">' + r[1] + '</span><span class="al">' + r[2] + "</span></div>"; }).join("") + "</div>" : '<p class="sub">See Arcana tab.</p>';
    // 5 daevanion
    var plans = (D.plans[m] || D.plans.pvp || []), dvBody = '<div class="dvsteps">' + plans.map(function (p, i) { return '<div class="step"><span class="sn">' + (i + 1) + "</span><div><b>" + p.t + '</b><span class="sub">' + p.d + "</span></div></div>"; }).join("") + "</div>";
    // 6 stats
    var stats = (X.gear && X.gear.stats) || [], stBars = stats.map(function (x, i) { var w = Math.max(18, 100 - i * 16); return '<div class="statl"><span class="si">' + (i + 1) + '</span><div class="lt"><b>' + x.split(/[:(]/)[0] + '</b><span class="sub">' + (x.indexOf(":") > -1 ? x.slice(x.indexOf(":") + 1) : "") + '</span></div><span class="bar"><i style="width:' + w + '%"></i></span></div>'; }).join("");
    return '<div class="reson"><div class="rs-l"><span class="big">' + lab + '</span><span class="tag s2">Season 2</span><span class="cap">Meta build</span></div>' +
      '<div class="rs-r"><p>' + M.intro + '</p><div class="rs-loop">' + ul(M.loop) + "</div></div></div>" +
      '<div class="kpis">' + M.facts.map(function (f) { return '<div class="kpi"><span class="n">' + f[0] + '</span><span class="l">' + f[1] + "</span></div>"; }).join("") + "</div>" +
      (m === "bf" && window.AION_S2 ? bfS2() : "") +
      '<div class="sec-row"><span class="ri">↑</span><h2>Build priority</h2><span class="sub">Top to bottom: what to set up first</span></div>' +
      prio(1, "Core skills", "Highest target levels · first three specialties", '<span class="pill">' + core.length + " skills</span>", '<div class="lines">' + skillRows + "</div>", "skills") +
      prio(2, "Skill bar &amp; macro", "One in-game macro, positions M1, M2 … · rotation", '<span class="pill">' + mac.reduce(function (a, q) { return a + q.entries.length; }, 0) + " positions</span>", macBody, "macros") +
      prio(3, "Daevanion path", "Stages in order · white boards share one pool", '<span class="pill">' + plans.length + " stages</span>", dvBody, "daevanion") +
      prio(4, "Arcana", "Six slots: one 4-set + one 2-set, skill lines first", "", arBody, "arcana") +
      prio(5, "Stat priority", "Soul Binding lines, wings, god stats", "", '<div class="stats">' + stBars + "</div>", "gear") +
      (lo ? prio(6, "Stigmas", "Five slots · levels at full shard budget", "", stBody, "skills") : "");
  }
  function macros(m) {
    var X = X2();
    if (!X || !X.bar) return changelog("skills") + head("Macros", "No Season 2 skill bar for this class yet.");
    return barSection(m);
  }
  /* ---------- LANDING PAGE ---------- */
  var TABDESC = { overview: "The whole build on one page, in the order you set it up.", skills: "Skill levels, specialties, passives and the five stigmas by shard budget.", macros: "Quick bar layout, in-game macros and the rotation.", daevanion: "Board paths stage by stage, drawn like the in-game boards.", arcana: "The six cards top players run, with their best skill lines.", acalc: "Pick up to eight active skills and targets, add your rings, get the Arcana lines to roll.", gear: "Best Soul Binding lines per gear piece from top players.", pets: "All five Genus Insight boards with the lines to lock.", pantheon: "Colossus, statues and artworks for your faction." };
  function landing() {
    var ready = CLASSES.filter(function (c) { return c.ready; });
    var cards = ready.map(function (c) {
      var d = DATA[c.id] || {}, M = d.modes && d.modes.pve;
      return '<button class="l-cls" data-cls="' + c.id + '">' + clsIcon(c, true) + '<span class="l-ct"><b>' + c.name + (c.badge ? ' <span class="tag s2">' + c.badge + "</span>" : "") + "</b><span>" + (c.short || (d.tagline ? d.tagline.split(/[.:]/)[0] : "")) + "</span></span><span class=\"l-go\">→</span></button>";
    }).join("");
    var feats = TABS.map(function (t) { return '<div class="l-f">' + svgI(t[2]) + "<b>" + t[1] + "</b><span>" + (TABDESC[t[0]] || "") + "</span></div>"; }).join("");
    return '<section class="land"><div class="l-hero"><div class="l-txt"><span class="eyebrow">Season 2 · Patch 16 Dec 2026</span><h1>AION<span>2</span>BUILDS</h1>' +
      "<p>Meta builds for every class in AION 2, kept up to date with Season 2. Skills and stigmas, in-game macros, Daevanion paths, Arcana, gear lines, pets and Pantheon, each for PvE, PvP and Battlefield. Built from KR and Global guides and the gear of the top players on aion2index.</p>" +
      '<div class="l-cta"><span class="sub">Pick a class below or in the top bar to open its build.</span></div></div>' +
      '<div class="l-kpi"><div><b>' + ready.length + '</b><span>classes</span></div><div><b>3</b><span>modes</span></div><div><b>' + TABS.length + '</b><span>sections</span></div><div><b>6</b><span>Arcana slots</span></div></div></div>' +
      '<div class="sec-row"><h2>Pick your class</h2><span class="sub">Faction (top right) changes the Pantheon picks</span></div><div class="l-classes">' + cards + "</div>" +
      '<div class="sec-row"><h2>What is inside</h2></div><div class="l-feats">' + feats + "</div></section>";
  }
  function renderFaction() {
    var el = document.getElementById("fac"); if (!el) return;
    el.innerHTML = [["elyos", "Elyos"], ["asmo", "Asmodian"]].map(function (f) { return '<button data-fac="' + f[0] + '" aria-pressed="' + (state.faction === f[0]) + '" title="' + f[1] + '"><span class="dot ' + f[0] + '"></span>' + f[1] + "</button>"; }).join("");
  }
  function acalc() { return window.AION_ACALC ? window.AION_ACALC.render({ cls: state.cls, className: C().name, mode: state.mode }) : ""; }
  var R = { acalc: acalc, gear: gear, skills: skills, arcana: arcana, daevanion: daevanion, pets: pets, pantheon: pantheon, overview: overview, macros: macros };
  function renderMain() {
    var el = document.getElementById("main");
    if (state.home) { el.innerHTML = landing(); return; }
    el.innerHTML = '<section class="panel">' + R[state.tab](state.mode) + "</section>";
    bindDaev();
    if (state.tab === "acalc" && window.AION_ACALC) window.AION_ACALC.bind(el, { cls: state.cls, mode: state.mode, rerender: renderMain });
  }
  function bindDaev() {
    var svg = document.querySelector("svg.board"); if (!svg) return;
    var info = document.getElementById("dvinfo");
    svg.addEventListener("mouseover", function (e) { var g = e.target.closest("g.n"); if (g && info) { var t = g.querySelector("title"); info.textContent = t ? t.textContent : ""; } });
  }
  function renderFoot() {
    var c = C();
    if (state.home) { document.getElementById("foot").innerHTML = "<p>Private fan project. Not affiliated with NCSoft. Data researched " + c.updated + ". Item and card art from the official AION 2 asset server.</p>"; return; }
    document.getElementById("foot").innerHTML = "<h3>Sources</h3><ul>" + c.sources.map(function (s) { return '<li><span class="k">' + s[0] + '</span><a href="' + s[2] + '" target="_blank" rel="noopener">' + s[1] + "</a></li>"; }).join("") + "</ul>" +
      "<div>" + ul(c.sourceNotes) + '</div><p>Private fan project. Not affiliated with NCSoft. Class data researched ' + c.updated + ".</p>";
  }
  function setHash() { if (state.home) { try { history.replaceState(null, "", "#home"); } catch (e) { } return; } try { history.replaceState(null, "", "#" + state.cls + "/" + state.mode + "/" + state.tab); } catch (e) { location.hash = state.cls + "/" + state.mode + "/" + state.tab; } }
  function renderAll() { document.body.classList.toggle("home", state.home); renderClasses(); renderFaction(); renderTabs(); renderHead(); renderMain(); renderFoot(); setHash(); }

  document.addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-home]"))) { e.preventDefault(); state.home = true; renderAll(); window.scrollTo({ top: 0 }); }
    else if ((b = e.target.closest("[data-fac]"))) { state.faction = b.dataset.fac; try { localStorage.setItem("aion2builds-faction", state.faction); } catch (x) { } renderFaction(); if (!state.home && state.tab === "pantheon") renderMain(); }
    else if ((b = e.target.closest("[data-cls]")) && !b.disabled) { var wasHome = state.home; state.cls = b.dataset.cls; state.home = false; renderAll(); if (wasHome) window.scrollTo({ top: 0 }); }
    else if ((b = e.target.closest("[data-mode]"))) { state.mode = b.dataset.mode; renderHead(); renderTabs(); renderMain(); setHash(); }
    else if ((b = e.target.closest("[data-tab]"))) { e.preventDefault(); state.tab = b.dataset.tab; if (state.home) { state.home = false; renderAll(); } else { renderTabs(); renderMain(); setHash(); } window.scrollTo({ top: 0 }); }
    else if ((b = e.target.closest("[data-board]")) && !b.disabled) { state.board = b.dataset.board; renderMain(); }
    else if ((b = e.target.closest("[data-step]"))) { state.step = b.dataset.step === "top" ? "top" : +b.dataset.step; renderMain(); }
  });
  var h = (location.hash || "").replace("#", "").split("/");
  if (DATA[h[0]]) { state.cls = h[0]; state.home = false; }
  if (h[2] === "stigmas") { state.tab = "skills"; }
  if (["pve", "pvp", "bf"].indexOf(h[1]) > -1) state.mode = h[1];
  if (R[h[2]]) state.tab = h[2];
  renderAll();
  staleBadge();
  updateStamp();

  /* Bottom-left: when the daily update last ran and from when the top-player list is (German format, Berlin time). */
  function updateStamp() {
    var G = window.AION_GEARMETA; if (!G || !G.updated) return;
    function fmt(d, time) {
      var o = { timeZone: "Europe/Berlin", day: "2-digit", month: "2-digit", year: "numeric" };
      if (time) { o.hour = "2-digit"; o.minute = "2-digit"; o.hour12 = false; }
      var p = {}; new Intl.DateTimeFormat("de-DE", o).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      return p.day + "." + p.month + "." + p.year + (time ? " " + p.hour + ":" + p.minute : "");
    }
    var up = new Date(G.updated), ro = G.rosterUpdated ? new Date(G.rosterUpdated + "T12:00:00Z") : null;
    if (isNaN(up)) return;
    var el = document.createElement("aside");
    el.className = "update-stamp";
    el.textContent = "Last update on " + fmt(up, true) + (ro && !isNaN(ro) ? " with top classes from " + fmt(ro, false) : "");
    document.body.appendChild(el);
  }

  /* Bottom-right warning: top-player list (scripts/roster.json) older than 7 days, or the daily update stopped. */
  function staleBadge() {
    var G = window.AION_GEARMETA; if (!G) return;
    var day = 864e5, now = Date.now(), msgs = [];
    var roster = G.rosterUpdated ? Date.parse(G.rosterUpdated + "T00:00:00") : NaN;
    if (!isNaN(roster) && now - roster > 7 * day) msgs.push("Top-player list is " + Math.floor((now - roster) / day) + " days old. Check the top players and refresh the list.");
    var upd = G.updated ? Date.parse(G.updated) : NaN;
    if (!isNaN(upd) && now - upd > 3 * day) msgs.push("Daily data update has not run since " + G.date + ". Check the GitHub Action.");
    if (!msgs.length) return;
    var el = document.createElement("aside");
    el.className = "stale-badge"; el.setAttribute("role", "status");
    el.innerHTML = '<b>⚠ Data check needed</b>' + msgs.map(function (m) { return "<span>" + m + "</span>"; }).join("") +
      '<a href="' + REFRESH_URL + '" target="_blank" rel="noopener">Open the update workflow</a><button type="button" aria-label="Hide">×</button>';
    el.querySelector("button").addEventListener("click", function () { el.remove(); });
    document.body.appendChild(el);
  }
})();
