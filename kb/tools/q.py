import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from eutils import *
for term in sys.argv[1:]:
    print("##", term)
    ids = esearch(term, retmax=6)
    s = esummary(ids)
    for i in ids:
        r = s[i]
        pmc = [a["value"] for a in r.get("articleids", []) if a["idtype"] == "pmc"]
        print(f'{i} | {r["pubdate"][:4]} | {r["source"][:20]} | {",".join(p[:10] for p in r.get("pubtype",[])[:2])} | {pmc[0] if pmc else ""} | {r["title"][:105]}')
