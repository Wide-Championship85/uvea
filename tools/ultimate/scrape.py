#!/usr/bin/env python3
"""UVEA question collector. Real JEE Main / JEE Advanced previous-year questions only.

  python3 tools/ultimate/scrape.py --url https://example.org/page      one page
  python3 tools/ultimate/scrape.py --seeds tools/ultimate/seeds.txt    many pages (one URL per line, # = comment)
  python3 tools/ultimate/scrape.py --pdf paper.pdf --exam "JEE Main 2024 (27 Jan, Shift 1)" --source-url https://...
  In seeds.txt `crawl2 <index url> <regex>` opens every listing page whose link matches, then takes their PDFs. A line `crawl <listing url> [regex]` follows every PDF link on that page (the questions record the listing site as their source).
  python3 tools/ultimate/scrape.py --html saved.html --source-url https://...   (a page you saved from your browser)

What it does: downloads a page politely (robots.txt, 1 request per second per host, stops on 403/429, no login/captcha
bypass), turns the page text into question candidates (stem, options, answer, solution, exam label) and writes them to
tools/ultimate/inbox/<stamp>-<host>.json with status "unverified". Next steps: link.py (match to concepts), then check
each answer against chemistry and set status "verified" (see docs/sop/09-ultimate-concept-books.md).
Questions whose stem or options are pictures are listed under "skipped_images" (they need a manual crop).
Standard library only; PDFs need `pypdf` (pip install pypdf) or the `pdftotext` program."""
import argparse, hashlib, html, json, pathlib, re, subprocess, sys, time, urllib.error, urllib.parse, urllib.request, urllib.robotparser
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[2]
HERE = ROOT / "tools/ultimate"
UA = "UVEA-ResearchBot/1.0 (static educational site; contact: repository owner)"
BLOCK = {"p", "div", "li", "br", "tr", "h1", "h2", "h3", "h4", "h5", "h6", "section", "article", "ul", "ol", "table", "pre", "blockquote", "td", "th"}


class Lines(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = [""]; self.skip = 0
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "noscript", "svg", "nav", "footer", "header", "form"): self.skip += 1
        if tag in BLOCK: self.out.append("")
        if tag == "img" and not self.skip: self.out[-1] += " [IMG] "
        if tag == "sup" and not self.skip: self.out[-1] += "^"
        if tag == "sub" and not self.skip: self.out[-1] += "_"
    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript", "svg", "nav", "footer", "header", "form"): self.skip = max(0, self.skip - 1)
        if tag in BLOCK: self.out.append("")
    def handle_data(self, d):
        if not self.skip: self.out[-1] += d


def tidy(lines):
    """Drop page numbers like '4/11' and strip them from the start of a line."""
    out = []
    for x in lines:
        x = re.sub(r"^\d{1,3}\s*/\s*\d{1,3}\s+(?=\S)", "", x)
        if re.fullmatch(r"\d{1,3}\s*/\s*\d{1,3}", x): continue
        out.append(x)
    return out


def page_lines(src):
    p = Lines(); p.feed(src)
    lines = [re.sub(r"\s+", " ", x).strip() for x in p.out]
    return tidy([x for x in lines if x])


OPT = re.compile(r"^\(?\s*([A-Da-d1-4])\s*[\)\.\]:]\s*(.+)$")
INLINE = re.compile(r"\(\s*([A-Da-d1-4])\s*\)")
ANS = re.compile(r"(?:correct\s+)?(?:answer|ans)\s*(?:is|:|-|=)?\s*[:\-]?\s*\(?\s*([A-Da-d1-4](?:\s*(?:,|&|and)\s*[A-Da-d1-4])*|\d{1,2}(?:\.\d+)?)\s*\)?\s*\.?$", re.I)
SOL = re.compile(r"^(solution|explanation|sol\.?)\s*[:\-]?\s*(.*)$", re.I)
EXAM = re.compile(r"(JEE\s*(?:\(?Main\)?|\(?Advanced\)?)[^|]{0,60}?(?:19|20)\d\d[^|]{0,40})", re.I)
YEAR = re.compile(r"((?:19|20)\d\d)")
LET = {"a": 0, "b": 1, "c": 2, "d": 3, "1": 0, "2": 1, "3": 2, "4": 3}


def exam_label(text):
    m = EXAM.search(text)
    if not m: return None
    s = re.sub(r"\s+", " ", m.group(1)).strip(" ,-:|")
    kind = "JEE Advanced" if re.search(r"adv", s, re.I) else "JEE Main"
    y = YEAR.search(s)
    rest = re.sub(r"JEE\s*\(?(Main|Advanced)\)?|(?:19|20)\d\d|\bchemistry\b|\bsection\b.*", "", s, flags=re.I)
    rest = re.sub(r"\s+", " ", rest).strip(" ,-:|()")
    return kind, (y.group(1) if y else ""), (f"({rest})" if rest else "")


def split_inline(line):
    """'(A) x (B) y (C) z (D) w' -> options, or None."""
    marks = list(INLINE.finditer(line))
    if len(marks) < 4: return None
    labs = [m.group(1).lower() for m in marks[:4]]
    if labs not in (list("abcd"), list("1234")): return None
    stem = line[:marks[0].start()].strip()
    opts = [line[marks[i].end():(marks[i + 1].start() if i < 3 else len(line))].strip(" ;,") for i in range(4)]
    return stem, opts


def extract(lines, default_exam=None):
    """Find option blocks, then read the stem above them and the answer / solution below them."""
    items, skipped = [], []
    subj = None
    i, n, last_end, cur_exam = 0, len(lines), 0, default_exam
    while i < n:
        ex = exam_label(lines[i])
        if ex and len(lines[i]) < 140: cur_exam = ex
        if len(lines[i]) < 60:
            sm0 = re.search(r"\b(physics|chemistry|mathematics|maths)\b", lines[i], re.I)
            if sm0: subj = "chemistry" if sm0.group(1).lower() == "chemistry" else "other"
        opts, stem_tail, j = None, "", i
        sp = split_inline(lines[i])
        if sp: stem_tail, opts, j = sp[0], sp[1], i + 1
        else:
            m = OPT.match(lines[i])
            if m and m.group(1).lower() in ("a", "1"):
                labs = [m.group(1).lower()]; vals = [m.group(2)]; k = i + 1
                while k < n and len(vals) < 4:
                    mm = OPT.match(lines[k])
                    want = ("abcd" if labs[0] == "a" else "1234")[len(vals)]
                    if mm and mm.group(1).lower() == want:
                        vals.append(mm.group(2)); k += 1
                    else: break
                if len(vals) == 4: opts, j = vals, k
        if not opts:
            i += 1; continue
        stem_lines = []
        k = i - 1
        while k >= last_end and len(stem_lines) < 14:
            if (len(lines[k]) < 60 and re.search(r"\b(physics|chemistry|mathematics|maths)\b", lines[k], re.I)) or ANS.search(lines[k]) or SOL.match(lines[k]) or (exam_label(lines[k]) and len(lines[k]) < 140 and stem_lines): break
            stem_lines.insert(0, lines[k]); k -= 1
        full = " ".join(stem_lines + ([stem_tail] if stem_tail else [])).strip()
        qn = re.match(r"^(?:Q\.?\s*|Question\s*)(\d{1,3})\b", full)
        stem = re.sub(r"^(?:Q\.?\s*\d+[.):]?|Question\s*\d*[:.)]?|\d{1,3}[.)])\s*", "", full)
        ans, sol, m2 = None, [], j
        while m2 < n and m2 < j + 40:
            t = lines[m2]
            if OPT.match(t) and ans is not None and not sol: break
            am = ANS.search(t)
            if am and ans is None: ans = am.group(1); m2 += 1; continue
            sm = SOL.match(t)
            if sm: sol.append(sm.group(2)); m2 += 1; continue
            if sol and not (split_inline(t) or (OPT.match(t) and OPT.match(t).group(1).lower() in ("a", "1"))) and not exam_label(t) and not re.match(r"^(?:Q\.?\s*)?\d{1,3}[.)]\s", t):
                if len(" ".join(sol)) > 900: break
                sol.append(t); m2 += 1; continue
            if ans is not None or sol: break
            if ans is None and m2 > j + 6: break
            m2 += 1
        last_end = max(j, m2 if (ans is not None or sol) else j)
        rec = {"q": stem, "o": opts, "answer_raw": ans, "s": " ".join(sol)}
        rec["line"] = i
        if cur_exam: rec["exam_kind"], rec["year"], rec["shift"] = cur_exam
        if subj == "other": i = max(j, i + 1); continue
        if "[IMG]" in stem or any("[IMG]" in o for o in opts): skipped.append(rec); i = max(j, i + 1); continue
        if len(stem) < 25: i = max(j, i + 1); continue
        items.append(rec); i = max(j, i + 1)
    return items, skipped


def pdf_text(path):
    """pdftotext (poppler) if present, otherwise the pypdf package (pip install pypdf)."""
    try: return subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, text=True, check=True).stdout
    except (FileNotFoundError, subprocess.CalledProcessError): pass
    try:
        from pypdf import PdfReader
        return "\n".join((pg.extract_text() or "") for pg in PdfReader(str(path)).pages)
    except ImportError: raise SystemExit("To read PDFs install one of: pypdf (run: pip install pypdf) or poppler's pdftotext")


def finish(rec, src_name, url, source_id):
    raw = rec.pop("answer_raw")
    letters = [LET[x.lower()] for x in re.findall(r"[A-Da-d1-4]", raw)] if raw and re.fullmatch(r"[A-Da-d1-4](?:\s*(?:,|&|and)\s*[A-Da-d1-4])*", raw.strip(), re.I) else None
    rec["a"] = sorted(set(letters)) if letters else None
    rec["type"] = "multi" if letters and len(set(letters)) > 1 else "single"
    kind = rec.pop("exam_kind", None); year = rec.get("year", ""); shift = rec.pop("shift", "")
    rec["exam"] = kind or ""; rec["t"] = " ".join(x for x in (kind, year, shift) if x)
    rec["src"] = [src_name, url]; rec["source_id"] = source_id
    rec["status"] = "unverified"; rec["answer_from"] = "source" if letters else "missing"
    rec["id"] = hashlib.sha1(re.sub(r"[^a-z0-9]+", " ", (rec["q"] + " ".join(rec["o"])).lower()).encode()).hexdigest()[:12]
    rec["hint"] = ""
    return rec


def sources():
    return json.loads((HERE / "sources.json").read_text(encoding="utf-8"))


def register(host, publish_ok):
    cfg = sources()
    for s in cfg["sources"]:
        if urllib.parse.urlparse(s["base_url"]).netloc == host: return s
    s = {"id": re.sub(r"[^a-z0-9]+", "-", host.lower()).strip("-"), "name": host, "base_url": f"https://{host}/", "terms_url": "",
         "terms_note": "added by scrape.py; page terms not recorded yet", "publish_ok": bool(publish_ok),
         "recorded_date": time.strftime("%Y-%m-%d"), "terms_checked_date": None}
    cfg["sources"].append(s)
    (HERE / "sources.json").write_text(json.dumps(cfg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"registered new source {s['id']} (publish_ok={s['publish_ok']}; edit tools/ultimate/sources.json to change)")
    return s


_last = {}
class Skip(Exception):
    pass


def polite_get(url):
    u = urllib.parse.urlparse(url)
    if u.scheme != "https": raise Skip("only https URLs")
    rp = urllib.robotparser.RobotFileParser()
    try:
        rp.parse(urllib.request.urlopen(urllib.request.Request(f"https://{u.netloc}/robots.txt", headers={"User-Agent": UA}), timeout=20).read().decode("utf-8", "replace").splitlines())
    except urllib.error.HTTPError as e:
        if e.code in (401, 403): raise Skip(f"robots.txt refused ({e.code}); not collecting from {u.netloc}")
        rp.parse([])
    except Exception as e: raise Skip(f"cannot check robots.txt for {u.netloc}: {e}")
    if not rp.can_fetch(UA, url): raise Skip(f"robots.txt disallows {url}")
    wait = max(1.0, rp.crawl_delay(UA) or rp.crawl_delay("*") or 1.0) - (time.time() - _last.get(u.netloc, 0))
    if wait > 0: time.sleep(wait)
    for pause in (0, 2, 4, 8):
        time.sleep(pause)
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,application/xhtml+xml"}), timeout=30).read()
            _last[u.netloc] = time.time(); return data
        except urllib.error.HTTPError as e:
            if e.code in (401, 403, 429): raise Skip(f"{u.netloc} answered {e.code}; stopping (no workarounds).")
            if e.code < 500: raise Skip(f"{url}: HTTP {e.code}")
    raise Skip(f"{u.netloc} stayed unavailable")


class Hrefs(HTMLParser):
    def __init__(self):
        super().__init__(); self.h = []
    def handle_starttag(self, tag, attrs):
        if tag == "a":
            d = dict(attrs)
            if d.get("href"): self.h.append(d["href"])


def crawl_links(url, match, limit):
    """Open a listing page and return the PDF (or matching) links on it. Official sites often list papers this way."""
    page = polite_get(url).decode("utf-8", "replace")
    p = Hrefs(); p.feed(page)
    out, seen = [], set()
    rx = re.compile(match, re.I) if match else None
    for h in p.h:
        u = urllib.parse.urljoin(url, h.split("#")[0])
        if not u.startswith("https://") or u in seen: continue
        if (rx.search(u) if rx else u.lower().split("?")[0].endswith(".pdf")): seen.add(u); out.append(u)
    print(f"{url}: {len(out)} links found" + (f", using the first {limit}" if limit and len(out) > limit else ""))
    return out[:limit] if limit else out


def run(args):
    jobs = []
    if args.url: jobs.append(("url", args.url, None))
    if args.seeds:
        for ln in pathlib.Path(args.seeds).read_text(encoding="utf-8").splitlines():
            ln = ln.split("#", 1)[0].strip()
            if not ln: continue
            if ln.startswith("crawl2 "):  # crawl2 <index url> <regex for listing pages>: open each listing page, take its PDFs
                parts = ln.split()[1:]
                try:
                    for lp in crawl_links(parts[0], parts[1], 40):
                        try:
                            for u in crawl_links(lp, "", args.max): jobs.append(("url", u, lp))
                        except Skip as e: print(f"{lp}: skipped - {e}")
                except Skip as e: print(f"{parts[0]}: skipped - {e}")
            elif ln.startswith("crawl "):
                parts = ln.split()[1:]
                try:
                    for u in crawl_links(parts[0], parts[1] if len(parts) > 1 else "", args.max): jobs.append(("url", u, parts[0]))
                except Skip as e: print(f"{parts[0]}: skipped - {e}")
            else: jobs.append(("url", ln, None))
    if args.html: jobs.append(("html", args.html, None))
    if args.pdf: jobs.append(("pdf", args.pdf, None))
    if not jobs: raise SystemExit(__doc__)
    default_exam = None
    if args.exam:
        e = exam_label(args.exam) or ("JEE Advanced" if re.search("adv", args.exam, re.I) else "JEE Main", (YEAR.search(args.exam) or [None, ""])[1], "")
        default_exam = (e[0], e[1], re.sub(r"JEE\s*\(?(Main|Advanced)\)?|(19|20)\d\d", "", args.exam, flags=re.I).strip(" ,-()"))
    found, skipped_all, pages, blocked = [], [], 0, set()
    for kind, ref, via in jobs:
        if kind == "url" and urllib.parse.urlparse(ref).netloc in blocked: print(f"{ref}: skipped (host blocked earlier in this run)"); continue
        try:
            if kind == "url":
                url = ref; data = polite_get(url); text = data.decode("utf-8", "replace")
                raw = HERE / "raw" / urllib.parse.urlparse(url).netloc; raw.mkdir(parents=True, exist_ok=True)
                (raw / (hashlib.sha1(url.encode()).hexdigest()[:12] + (".pdf.bin" if data[:4] == b"%PDF" else ".html"))).write_bytes(data)
                if data[:4] == b"%PDF":
                    pf = raw / (hashlib.sha1(url.encode()).hexdigest()[:12] + ".pdf"); pf.write_bytes(data)
                    txt = pdf_text(pf)
                    lines = [re.sub(r"\s+", " ", x).strip() for x in txt.splitlines() if x.strip()]
                else: lines = page_lines(text)
            elif kind == "html":
                url = args.source_url or ""; lines = page_lines(pathlib.Path(ref).read_text(encoding="utf-8", errors="replace"))
            else:
                url = args.source_url or ""
                txt = pdf_text(ref)
                lines = tidy([re.sub(r"\s+", " ", x).strip() for x in txt.splitlines() if x.strip()])
            if not url.startswith("https://"): raise SystemExit("give --source-url https://... so every question carries its source link")
            host = urllib.parse.urlparse(via or url).netloc
            src = register(host, args.publish_ok)
            tdir = HERE / "rawtext"; tdir.mkdir(exist_ok=True)
            (tdir / (hashlib.sha1((url or ref).encode()).hexdigest()[:12] + ".txt")).write_text(f"# {url or ref}\n" + "\n".join(lines) + "\n", encoding="utf-8")
            items, skipped = extract(lines, default_exam)
            marks = [(k, int(m.group(1))) for k, ln in enumerate(lines) for m in [re.match(r"^Q\.?\s*(\d{1,3})\b", ln)] if m]
            runs, prev = [], 0   # question numbers restart for each subject: run 0 Physics, 1 Chemistry, 2 Maths
            for k, n in marks:
                if not runs or n <= prev: runs.append(len(runs))
                prev = n
            def run_of(r):
                cur, prev2 = -1, 0
                for k, n in marks:
                    if k > r["line"]: break
                    if cur < 0 or n <= prev2: cur += 1
                    prev2 = n
                return cur
            if len(runs) == 3:  # a paper with the three subjects one after another (JEE Advanced): keep the middle one, Chemistry
                items = [r for r in items if run_of(r) == 1]; skipped = [r for r in skipped if run_of(r) == 1]
            elif len(runs) > 1 and not any(re.search(r"chemistry", ln, re.I) for ln in lines[:400]):
                for r in items: r["subject_unsure"] = True
            for r in items: r.pop("line", None)
            for r in skipped: r.pop("line", None)
            if not items and not skipped and url.lower().endswith(".pdf") and len(lines) < 5: print(f"{url}: no text in this PDF (probably a scan); it needs OCR")
            found += [finish(r, src["name"], url, src["id"]) for r in items]
            skipped_all += [{"url": url, "q": r["q"][:120]} for r in skipped]
            pages += 1
            print(f"{url or ref}: {len(items)} candidates, {len(skipped)} skipped (pictures)")
        except Skip as e:
            print(f"{ref}: skipped - {e}")
            if re.search(r"\b(401|403|429)\b", str(e)) and kind == "url": blocked.add(urllib.parse.urlparse(ref).netloc)

    seen, uniq = set(), []
    for r in found:
        if r["id"] not in seen: seen.add(r["id"]); uniq.append(r)
    out = HERE / "inbox"; out.mkdir(exist_ok=True)
    f = out / f"{time.strftime('%Y%m%d-%H%M%S')}-{(args.tag or 'run')}.json"
    f.write_text(json.dumps({"candidates": uniq, "skipped_images": skipped_all}, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    noans = sum(1 for r in uniq if r["a"] is None)
    print(f"wrote {f.relative_to(ROOT)}: {len(uniq)} candidates ({noans} without an answer in the source), {len(skipped_all)} picture questions skipped")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Collect real JEE PYQs into tools/ultimate/inbox")
    ap.add_argument("--url"); ap.add_argument("--seeds"); ap.add_argument("--html"); ap.add_argument("--pdf")
    ap.add_argument("--source-url", help="https link recorded as the question's source (needed for --html / --pdf)")
    ap.add_argument("--exam", help='default exam label for PDFs, e.g. "JEE Main 2024 (27 Jan, Shift 1)"')
    ap.add_argument("--publish-ok", action="store_true", help="when registering a NEW host, allow its questions to be published")
    ap.add_argument("--tag", default="")
    ap.add_argument("--max", type=int, default=60, help="most links to follow from each crawl line")
    run(ap.parse_args())
