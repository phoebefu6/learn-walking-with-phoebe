"""Compare the python reference with the node engine BY VALUE. Exit 0 = every value equal.
--plant perturbs one node value by 0.1% and must exit 1 (the comparer's self-test).
Usage (repo root): python3 materials/compare-ladder.py [--plant]"""
import json, subprocess, sys, os
here = os.path.dirname(os.path.abspath(__file__))
py = json.loads(subprocess.check_output([sys.executable, os.path.join(here, "wlk_reference.py")]))
nd = json.loads(subprocess.check_output(["node", os.path.join(here, "wlk-node.js")]))
if "--plant" in sys.argv:
    nd["ladder"]["r5"]["total"] = nd["ladder"]["r5"]["total"] * 1.001
n = bad = 0
def walk(a, b, p):
    global n, bad
    if isinstance(a, dict):
        if set(a) != set(b):
            print("KEYS differ at", p); bad += 1; return
        for k in a: walk(a[k], b[k], p + "/" + k)
        return
    n += 1
    if isinstance(a, (int, float)) and not isinstance(a, bool) and isinstance(b, (int, float)) and not isinstance(b, bool):
        if abs(a - b) > 1e-9: print("DIFF", p, a, b); bad += 1
    elif a != b: print("DIFF", p, a, b); bad += 1
walk(py, nd, "")
print(f"compared {n} values, {bad} differences")
sys.exit(1 if bad else 0)
