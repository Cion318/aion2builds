# AION 2 Builds

Season 2 meta builds for all nine AION 2 classes: skills and stigmas, in-game macros, Daevanion paths, Arcana, gear lines, pets and Pantheon, each for PvE, PvP and Battlefield.

Static site, no build step. Open `index.html` locally or serve it with GitHub Pages (Settings › Pages › Deploy from branch › `main` / root).

Private fan project. Not affiliated with NCSoft. Item and card art loads from the official AION 2 asset server.

## Daily data update

`.github/workflows/update-meta.yml` runs every day at 08:00 German time (and on demand) and rewrites
`js/data/gear-meta.js`, `js/data/arcana-meta.js` and `js/data/arcana-pools.js` from NCSoft's public AION 2 character info:

1. `scripts/roster.json` lists the EU top 50 per class (from the aion2index ranking, copied by hand).
2. `scripts/update-meta.mjs` looks up the first 24 of each class, sorts them by their current combat power,
   and reads the gear, Soul Binding lines and Arcana of the strongest 16.
3. If the data changed, the workflow commits it and GitHub Pages republishes the site.

The top-player list (`scripts/roster.json`, field `updated`) should be refreshed weekly: after 7 days the site shows a warning bottom right (also when the daily update has not run for 3 days).

Refresh by hand: the **↻ Refresh data** tag on the Arcana and Stats & Gear tabs opens the workflow page.
Click **Run workflow** there (only the repo owner can). Run it locally with `node scripts/update-meta.mjs`
(Node 22; `ONLY=cleric SAMPLE=6 CHECK=8` for a quick test).

The PvP Soul Binding block is not rebuilt (the API only shows the gear a character wears now); it keeps the
last manual read. Refresh `scripts/roster.json` now and then, when the top of the ranking changes.

## Arcana calculator

Tab **Arcana Calc** (`js/arcana-calc.js`): pick up to eight active and eight passive skills with a current and a target
level, enter the skill lines your two rings already have (or leave them on *Auto*), and it lays out the skill lines for all
six Arcana cards. Each class starts with the skills, order and target levels of its Skills tab (current mode); the button
*Skills tab priority* restores them. The search is exact and lexicographic: the order of each list is its priority, and
Chalice and Scales (the only cards both kinds share) go to active 1, passive 1, active 2, passive 2 … in that order.

Rules it uses (checked on real cards): 4 different lines per card, +1 to +4 each, lines add up to 4 + enhancement
on Unique cards (Legend one less); Parchment and Compass roll actives, Bell and Mirror passives, each skill on one
of them; Chalice and Scales roll every skill; a ring line is +1 and rings roll actives only (passives get nothing from
rings, and no other gear is counted for them: put that into *Now*).
The skill pools per class are in `js/data/arcana-pools.js`; the daily update adds every skill it sees on a card or ring.
Inputs are saved in the browser per class.
