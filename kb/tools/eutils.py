"""NCBI E-utilities / Europe PMC 헬퍼. 초당 3회 이하로 제한, 응답은 kb-work/cache 에 캐시."""
import json, os, re, time, hashlib, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

BASE = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
CACHE = os.path.join(os.path.dirname(__file__), "..", "..", "kb-work", "cache")
os.makedirs(CACHE, exist_ok=True)
_last = [0.0]
MIN_INTERVAL = 0.40  # <= 2.5 req/s

def _get(url, retries=4):
    key = hashlib.sha1(url.encode()).hexdigest()
    p = os.path.join(CACHE, key)
    if os.path.exists(p):
        return open(p, encoding="utf-8").read()
    for i in range(retries):
        wait = MIN_INTERVAL - (time.time() - _last[0])
        if wait > 0: time.sleep(wait)
        _last[0] = time.time()
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "kb-builder/0.1 (medical-app research)"})
            with urllib.request.urlopen(req, timeout=40) as r:
                txt = r.read().decode("utf-8")
            open(p, "w", encoding="utf-8").write(txt)
            return txt
        except Exception as e:
            time.sleep(1.5 * (i + 1))
            err = e
    raise RuntimeError(f"fetch failed {url}: {err}")

def esearch(term, retmax=10, sort="relevance"):
    q = urllib.parse.urlencode({"db": "pubmed", "term": term, "retmax": retmax, "retmode": "json", "sort": sort})
    return json.loads(_get(BASE + "esearch.fcgi?" + q))["esearchresult"]["idlist"]

def esummary(pmids):
    if not pmids: return {}
    q = urllib.parse.urlencode({"db": "pubmed", "id": ",".join(pmids), "retmode": "json"})
    return json.loads(_get(BASE + "esummary.fcgi?" + q))["result"]

def efetch_xml(pmids):
    q = urllib.parse.urlencode({"db": "pubmed", "id": ",".join(pmids), "retmode": "xml"})
    return _get(BASE + "efetch.fcgi?" + q)

def parse_articles(xml):
    root = ET.fromstring(xml)
    out = {}
    for art in root.findall(".//PubmedArticle"):
        pmid = art.findtext(".//MedlineCitation/PMID")
        title = "".join(art.find(".//ArticleTitle").itertext()) if art.find(".//ArticleTitle") is not None else ""
        abst = []
        for a in art.findall(".//Abstract/AbstractText"):
            lab = a.get("Label")
            t = "".join(a.itertext())
            abst.append((lab + ": " if lab else "") + t)
        authors = []
        for au in art.findall(".//AuthorList/Author"):
            ln, ini = au.findtext("LastName"), au.findtext("Initials")
            if ln: authors.append(f"{ln} {ini or ''}".strip())
            elif au.findtext("CollectiveName"): authors.append(au.findtext("CollectiveName"))
        j = art.findtext(".//Journal/ISOAbbreviation") or art.findtext(".//Journal/Title")
        year = art.findtext(".//JournalIssue/PubDate/Year") or (art.findtext(".//JournalIssue/PubDate/MedlineDate") or "")[:4]
        vol = art.findtext(".//JournalIssue/Volume"); iss = art.findtext(".//JournalIssue/Issue"); pg = art.findtext(".//Pagination/MedlinePgn")
        doi = None; pmcid = None
        for idn in art.findall("./PubmedData/ArticleIdList/ArticleId"):
            if idn.get("IdType") == "doi": doi = idn.text
            if idn.get("IdType") == "pmc": pmcid = idn.text
        pubtypes = [p.text for p in art.findall(".//PublicationTypeList/PublicationType")]
        out[pmid] = dict(pmid=pmid, title=title, abstract="\n".join(abst), authors=authors, journal=j, year=year,
                         volume=vol, issue=iss, pages=pg, doi=doi, pmcid=pmcid, pubtypes=pubtypes)
    return out

def europepmc(pmid):
    u = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?" + urllib.parse.urlencode(
        {"query": f"EXT_ID:{pmid} AND SRC:MED", "format": "json", "resultType": "core"})
    r = json.loads(_get(u))["resultList"]["result"]
    return r[0] if r else None
