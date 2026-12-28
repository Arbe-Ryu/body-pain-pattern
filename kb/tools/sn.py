"""sentence grep: sn.py PMCID|PMID 'regex' [max] — 정규식에 맞는 '문장'을 출력(근거 문구 후보 채집용). PMID는 초록에서."""
import sys, re, os
sys.path.insert(0, os.path.dirname(__file__))
from common import *
ident, rx = sys.argv[1], sys.argv[2]; mx = int(sys.argv[3]) if len(sys.argv) > 3 else 6
if ident.upper().startswith("PMC"):
    _, paras = pmc_fulltext_paras(ident); text = " ".join(paras)
else:
    text = parse_articles(efetch_xml([ident]))[ident]["abstract"]
n = 0
for s in re.split(r"(?<=[.!?])\s+(?=[A-Z\[])", text):
    if re.search(rx, s, re.I):
        print("-", s[:420]); n += 1
        if n >= mx: break
if not n: print("(no match)")
