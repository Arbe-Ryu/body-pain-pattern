"""PMC 전문 XML 조회·키워드 단락 추출. usage: pmc.py PMCID [kw ...]  (kw 없으면 라이선스+섹션 목록)"""
import sys, os, re
sys.path.insert(0, os.path.dirname(__file__))
from eutils import _get, BASE
import urllib.parse
import xml.etree.ElementTree as ET
XL = "{http://www.w3.org/1999/xlink}href"

def pmc_xml(pmcid):
    pid = pmcid.replace("PMC", "")
    return _get(BASE + "efetch.fcgi?" + urllib.parse.urlencode({"db": "pmc", "id": pid, "retmode": "xml"}))

def license_of(root):
    out = []
    for l in root.iter("license"):
        txt = "".join(l.itertext()).strip()[:160]
        out.append((l.get("license-type"), l.get(XL) or "", txt))
        for e in l.iter("ext-link"):
            out.append(("ext", e.get(XL), ""))
    return out

def paras(root):
    for sec in root.iter("sec"):
        t = sec.findtext("title") or ""
        for p in sec.findall("p"):
            yield t, "".join(p.itertext()).strip()

if __name__ == "__main__":
    pmcid, kws = sys.argv[1], [k.lower() for k in sys.argv[2:]]
    root = ET.fromstring(pmc_xml(pmcid))
    print("LICENSE:", license_of(root)[:3])
    if not kws:
        for sec in root.iter("sec"):
            print(" -", sec.findtext("title"))
    else:
        seen = 0
        for t, p in paras(root):
            pl = p.lower()
            if any(k in pl for k in kws):
                print(f"[{t[:50]}] {p[:int(os.environ.get("W","420"))]}")
                seen += 1
                if seen > int(os.environ.get("MAXP","7")): break
