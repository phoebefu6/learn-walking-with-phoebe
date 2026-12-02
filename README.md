<!-- learn-with-phoebe hub banner -->
> ### 📚 Part of [**Learn with Phoebe**](https://phoebefu6.github.io/learn-with-phoebe/)
> The shelf of 220 free, hands-on courses on AI, data, and the craft around them. **[Browse every course ↗](https://phoebefu6.github.io/learn-with-phoebe/)**
<!-- /learn-with-phoebe hub banner -->

# Learn Walking with Phoebe

How much walking the studies actually support, at what pace, and how to fit it into a desk day:
walking meetings, the commute and a habit a team keeps. Six 45-minute sessions, by Phoebe Fu.
Habits, not medical advice.

1. Where 10,000 steps came from, and what the studies say instead
2. Pace: steps per minute, and when a walk counts as brisk
3. Walking meetings: when they work and when they don't
4. The step planner (computed in the browser)
5. The commute, the lunch walk and the weather
6. A walking habit a team keeps

The running case, Ashgrove Studio, is constructed. The step planner reads a planned day against
published dose-response points (Paluch et al. 2026, Exerc Sport Sci Rev 54(1):15-25), interpolates
only between them and never extrapolates; incidental steps per desk hour is a modelled assumption.
`materials/wlk_reference.py` reproduces every planner value (`python3 materials/compare-ladder.py`).

Static HTML, no build step: open `index.html`.
