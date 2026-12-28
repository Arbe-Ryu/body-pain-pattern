import sys, re
sys.path.insert(0, __import__('os').path.dirname(__file__))
from eutils import *
# usage: search.py "query terms" [--n 8]
def run(term, n=8, yr="2010:2026"):
    q = f'({term}) AND (practice guideline[pt] OR guideline[pt] OR systematic review[pt] OR meta-analysis[pt] OR consensus development conference[pt]) AND ("{yr.split(":")[0]}"[dp]:"{yr.split(":")[1]}"[dp]) AND (english[la] OR korean[la])'
    ids = esearch(q, retmax=n)
    s = esummary(ids)
    for i in ids:
        r = s[i]
        pt = ",".join([p[:14] for p in r.get("pubtype", []) if p in ("Practice Guideline","Guideline","Systematic Review","Meta-Analysis","Review","Consensus Development Conference")])
        pmc = [a["value"] for a in r.get("articleids", []) if a["idtype"] == "pmc"]
        print(f'{i} | {r["pubdate"][:4]} | {r["source"][:22]} | {pt} | {pmc[0] if pmc else ""} | {r["title"][:120]}')
if __name__ == "__main__":
    for t in sys.argv[1:]:
        print("##", t); run(t)
