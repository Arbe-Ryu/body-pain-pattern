import os, re, sys, json, yaml, glob
sys.path.insert(0, os.path.dirname(__file__))
from eutils import *
from pmc import pmc_xml, license_of
import xml.etree.ElementTree as ET

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
TODAY = "2026-11-27"

def norm(s):
    s = s.lower()
    s = s.replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    s = re.sub(r"[\u2010-\u2015\u2212]", "-", s)
    s = s.replace("\u00a0", " ")
    return re.sub(r"\s+", " ", s).strip()

CC_RE = re.compile(r"creativecommons\.org/(licenses/(by(?:-nc)?(?:-sa|-nd)?)/(\d\.\d)|publicdomain/zero/(1\.0))", re.I)
def license_class(root):
    """PMC XML에서 첫 번째 CC 표기를 찾아 (class, url) 반환"""
    for l in root.iter("license"):
        blob = " ".join([l.get("{http://www.w3.org/1999/xlink}href") or ""] + [e.get("{http://www.w3.org/1999/xlink}href") or "" for e in l.iter("ext-link")] + ["".join(l.itertext())])
        m = CC_RE.search(blob)
        if m:
            if m.group(4): return "cc0", "https://creativecommons.org/publicdomain/zero/1.0/"
            return "cc-" + m.group(2).lower() + "-" + m.group(3), "https://creativecommons.org/licenses/%s/%s/" % (m.group(2).lower(), m.group(3))
    return None, None

REUSE_OK = ("cc0", "cc-by-", "cc-by-sa-", "cc-by-nd-")
def excerpt_allowed(cls):
    if not cls: return False
    if cls == "cc0": return True
    return any(cls.startswith(p) for p in ("cc-by-4", "cc-by-3", "cc-by-2", "cc-by-1", "cc-by-sa-", "cc-by-nd-"))

def pmc_fulltext_paras(pmcid):
    root = ET.fromstring(pmc_xml(pmcid))
    paras = ["".join(p.itertext()).strip() for p in root.iter("p")]
    return root, [re.sub(r"\s+", " ", p) for p in paras if p]

def load_specs():
    conds = []
    for f in sorted(glob.glob(os.path.join(ROOT, "spec", "cond_*.yaml"))):
        conds += yaml.safe_load(open(f, encoding="utf-8")) or []
    return conds

def load_yaml(name):
    return yaml.safe_load(open(os.path.join(ROOT, "spec", name), encoding="utf-8"))


def apply_amend(conds, rfs):
    """spec/amend_*.yaml 의 보강 항목을 원천 카드/규칙에 적용(원본 spec은 그대로 두어 변경 이력을 보존)."""
    byc = {c["id"]: c for c in conds}; byr = {r["id"]: r for r in rfs}
    for f in sorted(glob.glob(os.path.join(ROOT, "spec", "amend_*.yaml"))):
        for a in yaml.safe_load(open(f, encoding="utf-8")) or []:
            tgt = byc.get(a["id"]) or byr.get(a["id"])
            if tgt is None: raise SystemExit(f"amend: 대상 없음 {a['id']} ({f})")
            for k, v in (a.get("C") or {}).items(): tgt["C"][k] = v                # 추가/교체
            for key in ("reg", "sym", "qual", "pain", "red"):
                for row in a.get("add_" + key, []) or []: tgt.setdefault(key, []).append(row)
            for rid, cl in (a.get("link_reg") or {}).items():
                rows = [r for r in tgt["reg"] if r[0] == rid]
                if not rows: raise SystemExit(f"amend: {a['id']} 영역 {rid} 없음")
                for r in rows: r[2] = sorted(set(r[2]) | set(cl))
            for sid, cl in (a.get("link_sym") or {}).items():
                rows = [r for r in tgt["sym"] if r[0] == sid]
                if not rows: raise SystemExit(f"amend: {a['id']} 증상 {sid} 없음")
                for r in rows: r[2] = sorted(set(r[2]) | set(cl))
            for qid, cl in (a.get("link_qual") or {}).items():
                rows = [r for r in tgt["qual"] if r[0] == qid]
                if not rows: raise SystemExit(f"amend: {a['id']} 양상 {qid} 없음")
                for r in rows: r[1] = sorted(set(r[1]) | set(cl))
            for rid, lay in (a.get("layer_reg") or {}).items():                    # v3: 3D 레이어(skin/msk/organ) 지정
                rows = [r for r in tgt["reg"] if r[0] == rid]
                if not rows: raise SystemExit(f"amend: {a['id']} 레이어 대상 영역 {rid} 없음")
                for r in rows:
                    while len(r) < 4: r.append(None)
                    r[3] = lay
            for row in a.get("add_refer", []) or []: tgt.setdefault("refer", []).append(row)
            for rid, cl in (a.get("link_refer") or {}).items():
                rows = [r for r in tgt.get("refer", []) if r[0] == rid]
                if not rows: raise SystemExit(f"amend: {a['id']} 방사영역 {rid} 없음")
                for r in rows: r[1] = sorted(set(r[1]) | set(cl))
            for i, cl in (a.get("link_red") or {}).items():                       # i: red 목록 인덱스
                tgt["red"][int(i)][1] = sorted(set(tgt["red"][int(i)][1]) | set(cl))
            for i, cl in (a.get("link_pain") or {}).items():
                tgt["pain"][int(i)][1] = sorted(set(tgt["pain"][int(i)][1]) | set(cl))
            for t, cl in (a.get("trigger_claims") or {}).items():                  # 레드플래그 트리거 claim 연결
                hit = [x for x in tgt["trigger"]["conditions"] if x["id"] == t]
                if not hit: raise SystemExit(f"amend: {a['id']} 트리거 {t} 없음")
                hit[0]["claims"] = sorted(set(hit[0].get("claims", [])) | set(cl))
            for p in a.get("add_src", []) or []:
                if p not in [str(x) for x in tgt.get("src", [])]: tgt.setdefault("src", []).append(p)
            tgt["open"] = [o for o in tgt.get("open", []) if not any(s in o for s in (a.get("drop_open") or []))] + list(a.get("add_open") or [])
            for k, v in (a.get("set") or {}).items(): tgt[k] = v
    return conds, rfs
