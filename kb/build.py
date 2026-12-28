#!/usr/bin/env python3
"""kb.json(배포용) / kb.draft.json(초안 전체) 생성.

배포용 번들 규칙(릴리스 게이트):
  - review_status ∈ {approved, released} 이고 reviewers 가 비어 있지 않고 clinical_review.approved_at 이 있으며
  - 모든 claim 의 grounding 이 verified_* (inherited_unverified / not_found / not_checked 는 차단)
  인 카드·규칙·영역만 포함. 현재는 승인된 문서가 0건이므로 kb.json 은 '빈 번들'이 정상이다.
사용:  python3 build.py            # 두 번들 생성
"""
import glob, hashlib, json, os, sys, datetime
import yaml

ROOT = os.path.dirname(os.path.abspath(__file__))
APPROVED = {"approved", "released"}
GROUND_OK = {"verified_in_fulltext", "verified_in_abstract", "verified_in_web_text"}


def front(path):
    t = open(path, encoding="utf-8").read()
    return yaml.safe_load(t.split("---", 2)[1])


def load_dir(sub, pat):
    out = []
    for p in sorted(glob.glob(os.path.join(ROOT, sub, pat))):
        fm = front(p)
        fm["_path"] = os.path.relpath(p, ROOT)
        out.append(fm)
    return out


def release_gate(doc):
    """(통과 여부, 차단 사유 목록)"""
    why = []
    if doc.get("doc_type") == "inference" or doc.get("type") == "inference":   # v3: 추론 문서는 어떤 상태여도 배포 불가
        return False, ["추론(inference) 문서는 kb.json 에 들어갈 수 없음"]
    if doc.get("review_status") not in APPROVED: why.append(f"review_status={doc.get('review_status')}")
    if not doc.get("reviewers"): why.append("reviewers 없음")
    if not (doc.get("clinical_review") or {}).get("approved_at"): why.append("clinical_review.approved_at 없음")
    bad = [c["id"] for c in doc.get("claims", []) if c.get("grounding") not in GROUND_OK]
    if bad: why.append(f"근거 미검증 claim: {bad}")
    return (not why), why


def release_filter(docs):
    return [d for d in docs if release_gate(d)[0]]


def clean(d):
    return {k: v for k, v in d.items() if not k.startswith("_")}


def indexes_from(cards, regions):
    r2c, s2c = {}, {}
    for c in cards:
        cid = c["kb_id"].replace("KB-COND-", "")
        for r in c["body_mapping"]["regions"]:
            r2c.setdefault(r["id"], []).append({"condition_id": cid, "role": r["role"], "evidence": r["evidence"], "claims": r["claims"], "urgency": c["recommendation"]["urgency"]})
        for s in c["features"]["associated_symptoms"]:
            s2c.setdefault(s["id"], []).append({"condition_id": cid, "evidence": s["evidence"], "claims": s["claims"], "urgency": c["recommendation"]["urgency"]})
    return {"region_to_conditions": r2c, "symptom_to_conditions": s2c}


def bundle(cards, rules, regions, sources, kind):
    cited = set()
    for d in cards + rules:
        for s in d.get("sources", []): cited.add(s["id"])
    srcs = [s for s in sources if s["id"] in cited] if kind == "release" else sources
    body = {"cards": [clean(c) for c in cards], "red_flag_rules": [clean(r) for r in rules], "regions": [clean(r) for r in regions],
            "sources": [clean(s) for s in srcs], "indexes": indexes_from(cards, regions)}
    blob = json.dumps(body, ensure_ascii=False, sort_keys=True).encode()
    return {"kb_version": "0.3.0", "bundle_kind": kind,
            "built_at": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
            "release_gate": "review_status approved|released + reviewers + approved_at + 모든 claim verified" if kind == "release" else "none (초안: 앱 사용자 화면에 노출 금지)",
            "counts": {k: len(v) for k, v in body.items() if isinstance(v, list)},
            "sha256": hashlib.sha256(blob).hexdigest(), **body}


def main():
    cards = load_dir("conditions", "KB-COND-*.md")
    rules = load_dir("redflags", "KB-RF-*.md")
    regions = load_dir("regions", "KB-REGION-*.md")
    sources = load_dir("sources", "SRC-*.md")
    draft = bundle(cards, rules, regions, sources, "draft")
    rel = bundle(release_filter(cards), release_filter(rules), release_filter(regions), sources, "release")
    # 안전 확인: 배포 번들에 미승인 문서 0건
    assert all(c["review_status"] in APPROVED for c in rel["cards"] + rel["red_flag_rules"] + rel["regions"]), "미승인 문서가 배포 번들에 포함됨"
    json.dump(draft, open(os.path.join(ROOT, "kb.draft.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    # v3 추론층: 별도 번들. kb.json/kb.draft.json 에는 절대 넣지 않음
    infs = load_dir("inferences", "KB-INF-*.md")
    ib = {"inferences": [clean(x) for x in infs]}
    inf_bundle = {"kb_version": "0.3.0", "bundle_kind": "inference_draft", "label": "추론 (AI 추론, 검증되지 않음)",
                  "built_at": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
                  "release_gate": "never — 추론은 배포 번들(kb.json)에 들어가지 않음. 검증되면 새 출처로 카드 claim 을 다시 작성",
                  "counts": {"inferences": len(infs)}, "sha256": hashlib.sha256(json.dumps(ib, ensure_ascii=False, sort_keys=True).encode()).hexdigest(), **ib}
    json.dump(inf_bundle, open(os.path.join(ROOT, "kb.inferences.draft.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"kb.inferences.draft.json: {inf_bundle['counts']}  (추론 전용, 배포 불가)")
    json.dump(rel, open(os.path.join(ROOT, "kb.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"kb.draft.json: {draft['counts']}  sha256={draft['sha256'][:12]}")
    print(f"kb.json      : {rel['counts']}  sha256={rel['sha256'][:12]}  (승인 문서 없으면 빈 번들이 정상)")


if __name__ == "__main__":
    main()
