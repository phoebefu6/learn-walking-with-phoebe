/* learn-walking-with-phoebe - the step planner (session 4) and its engine.
   Engine: pure functions over WLK_DATA (assets/wlk-sample.js). Runs in the browser and in node;
   materials/wlk_reference.py must reproduce every value (materials/compare-ladder.py checks it).
   Curve points are published numbers read at source. Between two points the engine interpolates
   linearly and says so; outside the published range it returns no value and says so.
   Incidental steps per desk hour is MODELLED and labelled on the widget. */
(function (root) {
  "use strict";
  var D = (typeof WLK_DATA !== "undefined") ? WLK_DATA
        : (typeof require !== "undefined" ? require("./wlk-sample.js") : null);

  function r2(x) { return Math.floor(x * 100 + 0.5) / 100; }

  function hrAt(curve, steps) {
    var pts = curve.points, first = pts[0], last = pts[pts.length - 1];
    if (steps < first[0]) return { status: "below", hr: null, edge: first[0] };
    if (steps > last[0]) return { status: "above", hr: null, edge: last[0], edgeHr: last[1] };
    for (var i = 0; i < pts.length; i++) {
      if (pts[i][0] === steps) return { status: "point", hr: r2(pts[i][1]), raw: pts[i][1] };
    }
    for (var j = 0; j < pts.length - 1; j++) {
      var a = pts[j], b = pts[j + 1];
      if (steps > a[0] && steps < b[0]) {
        var raw = a[1] + (steps - a[0]) / (b[0] - a[0]) * (b[1] - a[1]);
        return { status: "interp", hr: r2(raw), raw: raw, from: a[0], to: b[0] };
      }
    }
    return { status: "below", hr: null, edge: first[0] };
  }

  function compute(plan, opts) {
    opts = opts || {};
    var P = D.params;
    var deskHours = plan.deskHours != null ? plan.deskHours : P.deskHours;
    var perHour = plan.incidentalPerHour != null ? plan.incidentalPerHour : P.incidentalPerHour;
    var incidental = Math.round(deskHours * perHour);
    var rows = [], walk = 0, brisk = 0;
    plan.blocks.forEach(function (b) {
      var cad = opts.shuffle ? Math.min(b.cadence, P.shuffleCadence) : b.cadence;
      var steps = Math.round(b.minutes * cad);
      var bm = cad >= P.briskCadence ? b.minutes : 0;
      walk += steps; brisk += bm;
      rows.push({ id: b.id, label: b.label, minutes: b.minutes, cadence: cad, steps: steps, brisk: bm });
    });
    var total = incidental + walk;
    return {
      incidental: incidental, walkSteps: walk, total: total, briskMin: brisk,
      weekSteps: total * P.workdays, weekBrisk: brisk * P.workdays,
      whoMet: brisk * P.workdays >= P.whoWeeklyMin,
      tenKPass: total >= P.tenK,
      older: hrAt(D.curves.older, total), younger: hrAt(D.curves.younger, total),
      rows: rows
    };
  }

  function rung(id) {
    for (var i = 0; i < D.rungs.length; i++) if (D.rungs[i].id === id) return D.rungs[i];
    return null;
  }

  function ladder(opts) {
    return D.rungs.map(function (r) {
      var c = compute({ blocks: r.blocks }, opts);
      return { id: r.id, label: r.label, total: c.total, briskMin: c.briskMin, weekSteps: c.weekSteps,
               weekBrisk: c.weekBrisk, whoMet: c.whoMet, tenKPass: c.tenKPass,
               older: c.older.hr, olderStatus: c.older.status, younger: c.younger.hr, youngerStatus: c.younger.status };
    });
  }

  var WLK = { data: D, hrAt: hrAt, compute: compute, ladder: ladder, rung: rung, r2: r2 };
  if (typeof module !== "undefined" && module.exports) module.exports = WLK;
  root.WLK = WLK;

  /* ------------------------------------------------------------------ widget */
  if (typeof document === "undefined") return;

  var BLOCK_MENU = [
    { label: "Short walk around the floor", minutes: 5, cadence: 95, kind: "short" },
    { label: "Errand on foot", minutes: 10, cadence: 100, kind: "errand" },
    { label: "Stairs instead of the lift", minutes: 3, cadence: 90, kind: "stairs" },
    { label: "Lunch walk", minutes: 15, cadence: 105, kind: "lunch" },
    { label: "Walking meeting", minutes: 15, cadence: 85, kind: "meeting" },
    { label: "Commute walking leg", minutes: 5, cadence: 95, kind: "commute" }
  ];

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function curveText(c, name, ref) {
    if (c.status === "below") return name + ": below the first published point (" + fmt(c.edge) + " steps). No value.";
    if (c.status === "above") return name + ": past the last published point (" + fmt(c.edge) + " steps, " + c.edgeHr.toFixed(2) + "). Not extrapolated.";
    var how = c.status === "point" ? "published point" : "interpolated between " + fmt(c.from) + " and " + fmt(c.to);
    return name + ": " + c.hr.toFixed(2) + " x the risk of the " + fmt(ref) + "-step group (" + how + ")";
  }

  /* Two side-by-side panels: published points as dots, straight segments between them, today's
     day as a terracotta marker. Geometry is fixed per panel so labels never move into each other. */
  function chartSVG(res) {
    var W = 880, H = 300, panels = [["older", 40], ["younger", 470]], pw = 370, top = 60, bot = 220;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Two published dose-response curves for daily steps and all-cause mortality, adults 60 and over and adults under 60, with today\'s planned day marked on each.">';
    s += '<style>.wkH{font:800 12px Inter,sans-serif;fill:#262010}.wkS{font:400 11px Inter,sans-serif;fill:#5C5440}.wkV{font:800 12px Inter,sans-serif;fill:#4E4214}.wkB{font:800 11px Inter,sans-serif;fill:#7A3418}</style>';
    panels.forEach(function (pp) {
      var key = pp[0], x0 = pp[1], cv = D.curves[key], pts = cv.points;
      var xmin = 2000, xmax = 12000;
      function X(v) { return x0 + (v - xmin) / (xmax - xmin) * pw; }
      function Y(h) { return top + (1.05 - h) / (1.05 - 0.40) * (bot - top); }
      s += '<rect x="' + x0 + '" y="' + top + '" width="' + pw + '" height="' + (bot - top) + '" rx="8" fill="#F8F3E3" stroke="#E8E1CB"/>';
      s += '<text class="wkH" x="' + x0 + '" y="' + (top - 30) + '">' + esc(cv.label.toUpperCase()) + '</text>';
      s += '<text class="wkS" x="' + x0 + '" y="' + (top - 12) + '">risk vs the ' + fmt(cv.ref) + '-step group = 1.00</text>';
      [1.0, 0.8, 0.6].forEach(function (h) {
        s += '<line x1="' + x0 + '" x2="' + (x0 + 6) + '" y1="' + Y(h) + '" y2="' + Y(h) + '" stroke="#5C5440"/>';
        s += '<text class="wkS" x="' + (x0 + 10) + '" y="' + (Y(h) + 4) + '">' + h.toFixed(1) + '</text>';
      });
      var d = "";
      pts.forEach(function (p, i) { d += (i ? " L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); });
      s += '<path d="' + d + '" fill="none" stroke="#806D29" stroke-width="2.5" stroke-dasharray="6 4"/>';
      pts.forEach(function (p) { s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="4" fill="#806D29"/>'; });
      [4000, 7000, 10000].forEach(function (v) {
        s += '<text class="wkS" x="' + X(v) + '" y="' + (bot + 18) + '" text-anchor="middle">' + fmt(v) + '</text>';
      });
      var c = res[key], tx = Math.max(xmin, Math.min(xmax, res.total));
      var mx = X(tx);
      s += '<line x1="' + mx + '" x2="' + mx + '" y1="' + top + '" y2="' + bot + '" stroke="#7A3418" stroke-width="2"/>';
      if (c.hr != null) s += '<circle cx="' + mx + '" cy="' + Y(c.raw) + '" r="7" fill="#F0A07C" stroke="#7A3418" stroke-width="2"/>';
      var lab = c.hr != null ? c.hr.toFixed(2) : (c.status === "above" ? "past the last point" : "below the first point");
      s += '<text class="wkB" x="' + x0 + '" y="' + (bot + 42) + '">Today, ' + fmt(res.total) + ' steps: ' + lab + '</text>';
    });
    s += '<text class="wkS" x="40" y="' + (H - 6) + '">Dots: published points. Dashes: straight lines between them (interpolation). Nothing past the dots.</text>';
    return s + "</svg>";
  }

  function mount(el) {
    var state = { rung: el.getAttribute("data-rung") || "r0", plan: null, tenK: false, shuffle: false };
    function load(id) {
      var r = rung(id); state.rung = id;
      state.plan = { deskHours: D.params.deskHours, incidentalPerHour: D.params.incidentalPerHour, blocks: clone(r.blocks) };
    }
    load(state.rung);

    el.innerHTML =
      '<div class="wk-head"><b>The step planner</b><span>Constructed Ashgrove example · real published curves · computed in your browser</span></div>' +
      '<div class="wk-rungs" role="group" aria-label="Ashgrove ladder"></div>' +
      '<div class="wk-grid"><div class="wk-left">' +
        '<div class="wk-desk"><label>Desk-day hours <input type="number" min="0" max="14" step="0.5" data-k="deskHours"></label>' +
        '<label>Incidental steps per desk hour <input type="number" min="0" max="800" step="10" data-k="incidentalPerHour"> <em class="wk-model">modelled</em></label></div>' +
        '<table class="wk-table"><thead><tr><th>Block</th><th>min</th><th>steps/min</th><th>steps</th><th></th></tr></thead><tbody></tbody></table>' +
        '<div class="wk-add"><select aria-label="Add a block"></select><button type="button" class="wk-btn ghost" data-act="add">Add block</button></div>' +
        '<div class="wk-levers">' +
          '<label class="wk-lever trap"><input type="checkbox" data-act="tenK"> Count it as 10,000 or nothing</label>' +
          '<label class="wk-lever trap"><input type="checkbox" data-act="shuffle"> Slow shuffle: every walk at 95 steps/min</label>' +
        '</div>' +
      '</div><div class="wk-right">' +
        '<div class="wk-read"><output class="wk-total"></output><span class="wk-unit">steps in the planned day</span>' +
        '<div class="wk-verdict"></div></div>' +
        '<dl class="wk-stats"></dl>' +
      '</div></div>' +
      '<div class="wk-chart"></div>' +
      '<p class="wk-rail">Population associations from observational cohorts, not a prediction for you and not medical advice. Curve values are copied from Paluch et al. 2026 (published points only); between points the planner draws a straight line and says "interpolated"; past the last point it gives no value. Incidental steps per desk hour is a modelled assumption: change it. Brisk = 100 steps/min or more, the CADENCE-Adults heuristic.</p>';

    var rungsEl = el.querySelector(".wk-rungs");
    D.rungs.forEach(function (r) {
      var b = document.createElement("button"); b.type = "button"; b.className = "wk-rung"; b.textContent = r.label;
      b.setAttribute("data-rung", r.id);
      b.addEventListener("click", function () { load(r.id); render(); });
      rungsEl.appendChild(b);
    });
    var sel = el.querySelector(".wk-add select");
    BLOCK_MENU.forEach(function (m, i) { var o = document.createElement("option"); o.value = i; o.textContent = m.label; sel.appendChild(o); });

    el.addEventListener("input", function (e) {
      var t = e.target, k = t.getAttribute("data-k"), row = t.getAttribute("data-row");
      var v = parseFloat(t.value); if (isNaN(v) || v < 0) v = 0;
      if (k && row === null) state.plan[k] = v;
      else if (k && row !== null) state.plan.blocks[+row][k] = v;
      else return;
      state.rung = null; render(true);
    });
    el.addEventListener("change", function (e) {
      var a = e.target.getAttribute("data-act");
      if (a === "tenK") { state.tenK = e.target.checked; render(); }
      if (a === "shuffle") { state.shuffle = e.target.checked; render(); }
    });
    el.addEventListener("click", function (e) {
      var a = e.target.getAttribute("data-act");
      if (a === "add") {
        var m = BLOCK_MENU[+sel.value];
        state.plan.blocks.push({ id: "u" + Date.now(), label: m.label, minutes: m.minutes, cadence: m.cadence, kind: m.kind });
        state.rung = null; render();
      }
      if (a === "del") { state.plan.blocks.splice(+e.target.getAttribute("data-row"), 1); state.rung = null; render(); }
    });

    function render(keepInputs) {
      var res = compute(state.plan, { shuffle: state.shuffle });
      el.__last = res;
      Array.prototype.forEach.call(rungsEl.children, function (b) { b.classList.toggle("on", b.getAttribute("data-rung") === state.rung); });
      if (!keepInputs) {
        el.querySelector('[data-k="deskHours"]').value = state.plan.deskHours;
        el.querySelector('[data-k="incidentalPerHour"]').value = state.plan.incidentalPerHour;
        var tb = el.querySelector(".wk-table tbody"), h = "";
        tb.innerHTML = "";
        state.plan.blocks.forEach(function (b, i) {
          h += '<tr><td>' + esc(b.label) + '</td><td><input type="number" min="0" max="240" data-row="' + i + '" data-k="minutes" value="' + b.minutes + '" aria-label="minutes"></td>' +
               '<td><input type="number" min="0" max="160" data-row="' + i + '" data-k="cadence" value="' + b.cadence + '" aria-label="steps per minute"></td>' +
               '<td class="wk-steps" data-row="' + i + '"></td><td><button type="button" class="wk-x" data-act="del" data-row="' + i + '" aria-label="Remove block">remove</button></td></tr>';
        });
        tb.innerHTML = h;
      }
      res.rows.forEach(function (r, i) {
        var td = el.querySelector('.wk-steps[data-row="' + i + '"]');
        if (td) td.innerHTML = fmt(r.steps) + (r.brisk ? ' <span class="wk-brisk">brisk</span>' : "");
      });
      el.querySelector(".wk-total").textContent = fmt(res.total);
      var v = el.querySelector(".wk-verdict");
      if (state.tenK) {
        v.className = "wk-verdict " + (res.tenKPass ? "good" : "bad");
        v.textContent = res.tenKPass ? "10,000 or nothing: target met" : "10,000 or nothing: target missed, the day counts as a failure";
      } else {
        v.className = "wk-verdict curve";
        v.textContent = res.older.hr != null || res.younger.hr != null
          ? "Read against the published curves, not a single target"
          : "Outside both published ranges: no curve value";
      }
      var P = D.params;
      el.querySelector(".wk-stats").innerHTML =
        '<dt>Incidental steps (modelled)</dt><dd>' + fmt(res.incidental) + '</dd>' +
        '<dt>Steps from walking blocks</dt><dd>' + fmt(res.walkSteps) + '</dd>' +
        '<dt>Brisk minutes today</dt><dd>' + res.briskMin + '</dd>' +
        '<dt>Five workdays: steps</dt><dd>' + fmt(res.weekSteps) + '</dd>' +
        '<dt>Five workdays: brisk minutes</dt><dd>' + res.weekBrisk + ' of ' + P.whoWeeklyMin + (res.whoMet ? ' (met)' : ' (short)') + '</dd>' +
        '<dt>60 and over</dt><dd>' + esc(curveText(res.older, "curve", D.curves.older.ref)).replace(/^curve: /, "") + '</dd>' +
        '<dt>Under 60</dt><dd>' + esc(curveText(res.younger, "curve", D.curves.younger.ref)).replace(/^curve: /, "") + '</dd>';
      el.querySelector(".wk-chart").innerHTML = chartSVG(res);
    }
    render();

    root.WLK_BENCH = {
      setRung: function (id) { load(id); render(); return el.__last; },
      setLever: function (name, on) {
        var cb = el.querySelector('[data-act="' + name + '"]'); cb.checked = !!on;
        state[name] = !!on; render(); return el.__last;
      },
      read: function () { return el.__last; },
      state: state
    };
  }

  function boot() { Array.prototype.forEach.call(document.querySelectorAll(".wlk-bench"), mount); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})(typeof window !== "undefined" ? window : this);
