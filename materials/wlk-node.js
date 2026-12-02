// Node twin of wlk_reference.py: runs the real browser engine (assets/wlk-live.js).
// Usage: node materials/wlk-node.js > out.json   (from the repo root)
const path = require("path");
const WLK = require(path.join(__dirname, "..", "assets", "wlk-live.js"));
const D = WLK.data;
function pick(c) { return { total: c.total, briskMin: c.briskMin, weekSteps: c.weekSteps, weekBrisk: c.weekBrisk,
  whoMet: c.whoMet, tenKPass: c.tenKPass, older: c.older.hr, olderStatus: c.older.status, younger: c.younger.hr, youngerStatus: c.younger.status }; }
const out = { ladder: {}, shuffle: {}, grid: { older: {}, younger: {} }, incidental_grid: {} };
D.rungs.forEach(r => { out.ladder[r.id] = pick(WLK.compute({ blocks: r.blocks })); out.shuffle[r.id] = pick(WLK.compute({ blocks: r.blocks }, { shuffle: true })); });
for (const k of ["older", "younger"]) for (let s = 2000; s <= 12000; s += 50) out.grid[k][String(s)] = WLK.hrAt(D.curves[k], s).hr;
for (const h of [6, 7.5, 9, 10.5]) for (const p of [100, 175, 250, 400]) out.incidental_grid[h + "x" + p] = WLK.compute({ blocks: [], deskHours: h, incidentalPerHour: p }).total;
process.stdout.write(JSON.stringify(out, null, 1));
