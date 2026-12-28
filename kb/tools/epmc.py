"""Europe PMC 전문 검색 → PMID 목록 → sent.show 로 문장 확인(탐색용).
usage: python3 tools/epmc.py 'EPMC QUERY' REGEX [N]   (예: '"flank pain" AND "pyelonephritis"')
기본 필터: PMC 전문 보유(IN_EPMC:y) + 리뷰/지침 우선(PUB_TYPE). 검증은 gen.py 가 PubMed/PMC 원문으로 다시 수행."""
import sys, os, json, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from eutils import _get
import sent
q, rx = sys.argv[1], sys.argv[2]; n = int(sys.argv[3]) if len(sys.argv) > 3 else 8
filt = os.environ.get("F", '(PUB_TYPE:"review" OR PUB_TYPE:"Review" OR PUB_TYPE:"practice guideline" OR PUB_TYPE:"systematic-review") AND SRC:MED AND IN_EPMC:y AND PUB_YEAR:[2010 TO 2026]')
u = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?" + urllib.parse.urlencode({"query": f"({q}) AND {filt}", "format": "json", "pageSize": n, "resultType": "lite", "sort": os.environ.get("SORT", "CITED desc")})
res = json.loads(_get(u))["resultList"]["result"]
ids = [r["pmid"] for r in res if r.get("pmid")]
if ids: sent.show(ids, rx, int(os.environ.get("MAXS", 4)))
else: print("no hits")
