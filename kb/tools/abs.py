import sys, os, json
sys.path.insert(0, os.path.dirname(__file__))
from eutils import *
cap = 1700
args = sys.argv[1:]
if args and args[0].startswith("--cap="):
    cap = int(args[0][6:]); args = args[1:]
for i in range(0, len(args), 20):
    chunk = args[i:i+20]
    arts = parse_articles(efetch_xml(chunk))
    for p in chunk:
        a = arts.get(p)
        if not a: print(f"## {p} NOT FOUND"); continue
        lic = "pmc" if a["pmcid"] else "-"
        open(f"../kb-work/abs/{p}.json", "w").write(json.dumps(a, ensure_ascii=False))
        print(f"## {p} | {a['year']} | {a['journal']} | lic={lic} | {a['title'][:100]}")
        ab=a["abstract"].replace("\n"," "); print(ab if len(ab)<=cap else ab[:300]+" [...] "+ab[-(cap-300):])
