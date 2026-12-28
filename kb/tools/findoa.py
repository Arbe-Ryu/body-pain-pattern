import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from eutils import *
sys.path.insert(0, os.path.dirname(__file__))
import importlib.util
spec = importlib.util.spec_from_file_location("cs", os.path.join(os.path.dirname(__file__), "conds_search.py"))
src = open(os.path.join(os.path.dirname(__file__), "conds_search.py")).read().split("only =")[0]
ns = {"__file__": __file__}
exec(src, ns)
C = ns["C"]
keys = sys.argv[1:]
for k in keys:
    t = C[k] if k in C else k
    q = f'({t}) AND (clinical presentation[tiab] OR diagnosis[ti] OR diagnostic[ti] OR evaluation[ti] OR symptoms[tiab]) AND (review[pt] OR systematic review[pt] OR guideline[pt]) AND pubmed pmc[sb] AND ("2012"[dp]:"2026"[dp]) AND english[la]'
    ids = esearch(q, retmax=5)
    s = esummary(ids)
    print("##", k)
    for i in ids:
        r = s[i]; pmc = [a["value"] for a in r.get("articleids", []) if a["idtype"] == "pmc"]
        print(f'{i} | {r["pubdate"][:4]} | {r["source"][:18]} | {pmc[0] if pmc else ""} | {r["title"][:95]}')
