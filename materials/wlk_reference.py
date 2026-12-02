"""Python reference for the step planner. Must match assets/wlk-live.js value for value.
Usage: python3 materials/wlk_reference.py > out.json   (run from the repo root)"""
import json, math, os, sys
D = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "wlk-data.json")))

def r2(x):
    return math.floor(x * 100 + 0.5) / 100

def js_round(x):  # Math.round: half up
    return math.floor(x + 0.5)

def hr_at(curve, steps):
    pts = curve["points"]
    if steps < pts[0][0]:
        return {"status": "below", "hr": None}
    if steps > pts[-1][0]:
        return {"status": "above", "hr": None}
    for s, h in pts:
        if s == steps:
            return {"status": "point", "hr": r2(h)}
    for (a0, a1), (b0, b1) in zip(pts, pts[1:]):
        if a0 < steps < b0:
            return {"status": "interp", "hr": r2(a1 + (steps - a0) / (b0 - a0) * (b1 - a1))}
    return {"status": "below", "hr": None}

def compute(blocks, shuffle=False, desk_hours=None, per_hour=None):
    P = D["params"]
    desk_hours = P["deskHours"] if desk_hours is None else desk_hours
    per_hour = P["incidentalPerHour"] if per_hour is None else per_hour
    incidental = js_round(desk_hours * per_hour)
    walk = brisk = 0
    for b in blocks:
        cad = min(b["cadence"], P["shuffleCadence"]) if shuffle else b["cadence"]
        walk += js_round(b["minutes"] * cad)
        brisk += b["minutes"] if cad >= P["briskCadence"] else 0
    total = incidental + walk
    o, y = hr_at(D["curves"]["older"], total), hr_at(D["curves"]["younger"], total)
    return {"total": total, "briskMin": brisk, "weekSteps": total * P["workdays"], "weekBrisk": brisk * P["workdays"],
            "whoMet": brisk * P["workdays"] >= P["whoWeeklyMin"], "tenKPass": total >= P["tenK"],
            "older": o["hr"], "olderStatus": o["status"], "younger": y["hr"], "youngerStatus": y["status"]}

def run():
    out = {"ladder": {}, "shuffle": {}, "grid": {}}
    for r in D["rungs"]:
        out["ladder"][r["id"]] = compute(r["blocks"])
        out["shuffle"][r["id"]] = compute(r["blocks"], shuffle=True)
    for key in ("older", "younger"):
        out["grid"][key] = {str(s): hr_at(D["curves"][key], s)["hr"] for s in range(2000, 12001, 50)}
    out["incidental_grid"] = {f"{h}x{p}": compute([], desk_hours=h, per_hour=p)["total"] for h in (6, 7.5, 9, 10.5) for p in (100, 175, 250, 400)}
    return out

if __name__ == "__main__":
    json.dump(run(), sys.stdout, indent=1, sort_keys=True)
