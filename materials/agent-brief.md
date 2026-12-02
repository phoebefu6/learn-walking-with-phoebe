# Agent brief - shared by every fan-out page of learn-walking-with-phoebe

You are writing ONE static HTML session page. No servers, no npm. **If your target file already
exists on disk, do not write it; report that and stop.** Write the file, return its path and one
line of coverage. No HTML in your reply.

## Read first, in this order

1. The template page. Copy its structure, classes, SVG grammar and quiz markup EXACTLY, including
   four options per quiz question:
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-walking-with-phoebe/courses/01-where-10000-steps-came-from.html`
   For rhythm on a page that quotes bench numbers, also skim
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-walking-with-phoebe/courses/04-the-step-planner.html`
2. The source map: every verified number, its evidence tier, per-session coverage, the seams and the
   bench canon. Use ONLY its numbers; never invent a statistic; if a fact is missing, teach the
   uncertainty or leave it out.
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-walking-with-phoebe/materials/official-course-map.md`
3. The stylesheet `:root` block (first 30 lines) for the palette tokens:
   `/Users/phoebe.fu/Documents/claude_work/github_repo/learn-walking-with-phoebe/assets/style.css`

## Page skeleton (keep every component)

toolbar (crumb EXACTLY "learn-walking-with-phoebe / Session N of 6", #toggle-all, #zoom-toggle) ·
masthead (eyebrow "Learn Walking with Phoebe · Session N of 6", h1 with one `<span class="accent">`,
.sub, .chip-row with the level chip given in your outline, `chip audience` "Desk workers and team
leads", `chip time` "45 min", .agenda a1-a4 as in the template) · main.wrap · section#intro (Part 0:
kicker, .lede, .legend pills, one `.callout.example` with `span.ex-pill` "Constructed Ashgrove example"
recapping where Ashgrove's plan stands, .callout.win "★ What you walk out with tonight") · 3 Parts,
each `section.section#part-N` with section-kicker (klabel "Part N · covers ...", h2, `.tag.concept
"5 min live"`), a `.lede`, ONE figure, `details.card` accordions (summary: `.mode.live` or `.mode.self`,
title, `.mini`, `.caret ▶`), one `.callout.example` with `span.ex-pill` "Real world" per Part ·
section#demo-1 Build-along (kicker `.tag.demo "★ 22 min · everyone builds"`, .lede, ONE figure,
`.steps > .step`, each with a `.prompt-box.good` carrying a `span.label` "★ Step N · ..."; the last
step writes "Ashgrove walking plan, section N") · section#exercise Homework (ol, 4 items) ·
section#quiz (3 x `.quiz-q data-answer="0-based"`, `p.qtext`, FOUR `button.qopt` "A · ..." to "D · ...",
`p.qwhy`; one `p.quiz-score` after the last; vary the correct letter) · section#official, h2 EXACTLY
"What this session teaches, and where it came from", `.covered > .covered-row` (pill solid ✓ / light ◐
+ name + note), then the `.mono` line EXACTLY "Every fact on this page, and its verification tier, is
recorded in the course's source map." · section.cheat#cheatsheet (h3 "Session N cheat sheet <span>·
pin this</span>", .grid-2 of six .cheat-item) · `.callout.next` with `.nx-pill` "Next session" ·
footer.pagefoot · `<script src="../assets/app.js?v=1"></script>`.

Head: the template's social meta block with this page's own title/description/url (url
`https://phoebefu6.github.io/learn-walking-with-phoebe/courses/<file>`, image `.../assets/og-cover.png`);
`<title>Session N · <title> - learn walking with phoebe</title>`;
`<link rel="stylesheet" href="../assets/style.css?v=1">`. Nothing else external.

First `details.card` in the FIRST Part is `open`, plus at most the first card of each later Part as in
the template. Sentence case headings. Warm practitioner voice, concrete, never dry. Inside prompt-boxes
escape `&` `<` `>`. 450 to 650 lines is guidance about depth, never a target: never collapse
whitespace, dissolve a list into a paragraph, or drop a component to fit.

## Hard rules (a violation is rework)

- NEVER an em dash or en dash, anywhere (prose, code, aria-labels, comments). Hyphen only.
- No meta text: never "this course", "in this course", "the course teaches", "banned here". State
  the norm directly with its reason. The two exact phrases above are the only self-references;
  "session 5" cross-references are fine.
- Attribution "by Phoebe Fu". Never "built with" a tool.
- Every number comes from the map (facts or bench canon) or is labelled constructed. Bench numbers are
  ONLY those in the map's canon table and its hot-day / sensitivity lines. For the learner's own
  data print "your numbers will differ", never invented outputs as if measured.
- Observational evidence: "associated with", never "causes", "cuts your risk", "will add years".
  No diagnosis, no treatment, no weight-loss or calorie claims. Hazard ratios are population
  associations against each curve's own reference group, never a personal prediction.
- Anything marked REPORTED in the map is said as "reported" or left out.
- Contested points (where the plateau sits; whether pace matters beyond count): teach the
  disagreement; never resolve it.
- NEVER "lottery" or "lotteries". No Chinese terms.
- NO cross marks anywhere: no ✗ ✘ ✕ ❌ ×, not in figures, not as bullets, not for "wrong". Label a
  state in words ("not suited", "cannot ask", "missed"). Use the letter x for multiplication ("18 x 90").
- Running case is ONLY "Ashgrove Studio" (constructed, labelled "Constructed Ashgrove example" every
  time it appears in a callout). Never use any other company name. Never Phoebe's own employers,
  clients, projects or health.
- Titles, widget ids and class names must not collide with siblings. Do not reuse these titles:
  "What nine hours of sitting really does", "There is no perfect posture", "The three-minute routine",
  "The break bench", "Eyes, wrists and the screen", "Making the break automatic", "A focus block you
  can keep", "Recovery is part of the work", "Slack is not waste", "Saying no, and the plan you keep".
  Do not add `id`s beyond the skeleton's; do not invent new CSS classes.
- Accessibility: every walking suggestion keeps a seated or rolling equivalent in view; nobody is
  required to walk.

## Figure grammar (hand-drawn, every figure)

Palette, ONLY these hexes (no invented greys): ink `#262010` · muted `#5C5440` · accent `#806D29` ·
deep `#4E4214` · mid `#6B5B20` · tint `#F8F3E3` · soft `#E3D6A6` · contrast fill `#F0A07C` ·
contrast ink `#7A3418` · hairline `#E8E1CB` · faint `#D3CAB0` · `#FFFFFF` · universal reds `#991B1B`
`#FEF2F2` `#FCA5A5` only for a wrong-way panel.

- `<figure class="zoomable">` > `<svg viewBox="0 0 880 H" xmlns="http://www.w3.org/2000/svg" role="img"
  aria-label="the data, not the shape">` > `<defs>` + `<style>` + content, then
  `<figcaption>🔍 Click to zoom - takeaway</figcaption>`. Grow H, never W.
- Prefix unique per figure, used for every class and id: `w<session><letter>` (session 2: w2a, w2b,
  w2c, w2d; session 3: w3a...; session 5: w5a...; session 6: w6a...).
- `<defs>` holds three things with the figure prefix P: a wobble filter `id="PSk"`
  (`feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="<int>"` +
  `feDisplacementMap scale="2.4" xChannelSelector="R" yChannelSelector="G"`, `x="-3%" y="-3%"
  width="106%" height="106%"`), a hachure pattern `id="PHc"` (7x7 userSpaceOnUse, rotate(-38), one
  accent line, opacity .5), an open arrowhead `id="PAr"` (path `M1 1 L9 5 L1 9`, fill none, ink stroke
  1.6). ALL shapes sit inside ONE `<g filter="url(#PSk)" fill="none" stroke="#262010" stroke-width="2"
  stroke-linecap="round" stroke-linejoin="round">`; rects carry a tiny rotation (-4 to 4 degrees for
  hand-placed items, under 1 for panels). Fills: white, tint, soft, the hachure for "the pile" or "the
  modelled part", and the contrast fill ONLY for the one thing the figure is about. Text classes: `.PH`
  800 12px ink heading · `.PL` 600 12px ink label · `.PS` 400 11px muted · `.PB` 800 11px contrast-ink ·
  `.PV` 800 18px deep value · `.PW` 800 12px white on a deep/accent fill · `.PA` 700 11px deep caption ·
  `.PN` 400 12px muted note. Text on the contrast fill is ink, never white.
- ALL `<text>` outside the filtered group, sans stack, never below 10.5px.
- Fit: max chars ≈ (box width - 20) / 7 at 12px, 6.4px/char at 11px; full-width note under 110 chars;
  40px between neighbouring point labels; bottom note 22px below the last row, H clears it by 8px.
  No line, arrow or dashed rule may pass through a label (the gate flags line-through-text); keep
  labels inside their boxes or fully outside them. When in doubt, shorten.
- Floor: one figure per Part plus one in the build-along (4 figures). Draw the MECHANISM (a decision
  tree for meeting fit, a cadence ruler with the thresholds, a commute route with minutes, a weekly
  loop of cue -> walk -> note), never a metaphor literally, never decoration or a mascot.
- Any bar or position drawn to scale must be computed, not eyeballed: x = x0 + value / max * width.

## Voice and honesty

Every Part gets a real-world story from the map's sources (a study, a guideline). Constructed cases
say "constructed" on the page. The incidental-steps rate (250 an hour) is MODELLED: say so whenever it
appears. Bench numbers are quoted as what the session 4 planner prints.

## Cross-links (absolute URLs, only these)

- Session 4 planner (same repo, relative): `04-the-step-planner.html`
- Office Energy sitting and breaks: https://phoebefu6.github.io/learn-office-energy-with-phoebe/
- Office Energy, making the break automatic: https://phoebefu6.github.io/learn-office-energy-with-phoebe/courses/06-break-automatic.html
- Meditation habit depth (session 6): https://phoebefu6.github.io/learn-meditation-with-phoebe/
- Time Management (calendar): https://phoebefu6.github.io/learn-time-management-with-phoebe/
- Focus: https://phoebefu6.github.io/learn-focus-with-phoebe/  · Stress Control: https://phoebefu6.github.io/learn-stress-control-with-phoebe/
- Sleep Basics (morning daylight walk): https://phoebefu6.github.io/learn-sleep-basics-with-phoebe/
- GDPR: https://phoebefu6.github.io/learn-gdpr-with-phoebe/
- Hub: https://phoebefu6.github.io/learn-with-phoebe/

## Footer chain and session titles

Footer left: "Session N of 6 · learn-walking-with-phoebe · by Phoebe Fu &nbsp;·&nbsp; 📚 <a href="https://phoebefu6.github.io/learn-with-phoebe/">Learn with Phoebe ↗</a>"
Footer right: `<a href="<prev file>">← Prev: <prev title></a> &nbsp;·&nbsp; <a href="<next file>">Next: <next title> →</a>`
(session 6: "← Prev" and `<a href="../index.html">Course home →</a>`).

1. `01-where-10000-steps-came-from.html` · Where 10,000 steps came from, and what the studies say instead
2. `02-steps-per-minute.html` · Pace: steps per minute, and when a walk counts as brisk
3. `03-walking-meetings.html` · Walking meetings: when they work and when they don't
4. `04-the-step-planner.html` · The step planner
5. `05-commute-lunch-and-weather.html` · The commute, the lunch walk and the weather
6. `06-a-walking-habit-a-team-keeps.html` · A walking habit a team keeps

Ashgrove's walking plan sections: 1 baseline day (3,870 steps, 0 brisk) · 2 personal brisk pace
(constructed designer: relaxed 90, brisk 105 steps/min) · 3 two walking meetings with a fallback
(2 x 15 min at 85 = 2,550 steps; planner rung 7,680) · 4 planned day on the bench (9,735 steps, 47
brisk) · 5 wet-day version (7,150, 42) · 6 one-page team walking norm.
