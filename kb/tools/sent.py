"""근거 문장 탐색 도우미(v3).  usage:
  python3 tools/sent.py src PMID[,PMID..] REGEX          # 지정 출처(초록+PMC 본문)에서 문장 검색
  python3 tools/sent.py q "PUBMED QUERY" REGEX [N]        # PubMed 검색 상위 N건(기본 8)에서 문장 검색
출력: PMID | 연도 | PMCID | 라이선스 | 제목 / 매칭 문장. (탐색용 — 최종 검증은 gen.py 가 수행)"""
import sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from common import *
def sents(t): return [s.strip() for s in re.split(r"(?<=[.!?])\s+(?=[A-Z(\[])", t) if s.strip()]
def show(pmids, rx, maxs=6):
    arts = parse_articles(efetch_xml(pmids))
    for p in pmids:
        a = arts.get(p)
        if not a: print("##", p, "NOT FOUND"); continue
        paras = []; lic = None
        if a["pmcid"]:
            try:
                root, paras = pmc_fulltext_paras(a["pmcid"]); lic = license_class(root)[0]
            except Exception as e: lic = f"err {e}"
        hits = []
        for src, txt in [("abs", a["abstract"])] + [("full", x) for x in paras]:
            for s in sents(txt):
                if re.search(rx, s, re.I): hits.append((src, s))
        if not hits and os.environ.get("ONLYHIT", "1") == "1": continue
        pt = ",".join(x for x in a["pubtypes"] if x not in ("Journal Article", "English Abstract"))[:40]
        print(f"## {p} | {a['year']} | {a['journal'][:25]} | {a['pmcid'] or '-'} | {lic} | {pt} | {a['title'][:80]}")
        seen = set()
        for src, s in hits:
            if s in seen: continue
            seen.add(s); print(f"   [{src}] {s[:int(os.environ.get('W', 300))]}")
            if len(seen) >= maxs: break
if __name__ == "__main__":
    mode = sys.argv[1]
    if mode == "src": show(sys.argv[2].split(","), sys.argv[3], int(os.environ.get("MAXS", 6)))
    else:
        n = int(sys.argv[4]) if len(sys.argv) > 4 else 8
        ids = esearch(sys.argv[2], retmax=n); show(ids, sys.argv[3], int(os.environ.get("MAXS", 6)))
