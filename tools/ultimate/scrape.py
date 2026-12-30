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
import argparse, hashlib, html, json, pathlib, re, shutil, subprocess, sys, tempfile, time, urllib.error, urllib.parse, urllib.request, urllib.robotparser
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
    """Remove page footers while retaining page boundaries for traceable candidates."""
    out = []
    for raw in lines:
        x = re.sub(r"\s+", " ", raw).strip()
        if not x: continue
        m = re.fullmatch(r"(\d{1,3})\s*/\s*\d{1,3}", x)
        if m:
            out.append(f"[[PAGE:{m.group(1)}]]")
            continue
        m = re.match(r"^(\d{1,3})\s*/\s*\d{1,3}\s+(?=\S)", x)
        if m:
            out.append(f"[[PAGE:{m.group(1)}]]")
            x = x[m.end():].strip()
        x = re.sub(r"\s+\d{1,3}\s*/\s*\d{1,3}\s*$", "", x).strip()
        if x: out.append(x)
    return out


def page_lines(src):
    p = Lines(); p.feed(src)
    lines = [re.sub(r"\s+", " ", x).strip() for x in p.out]
    return tidy([x for x in lines if x])


OPT = re.compile(r"^\s*\(?\s*([A-Da-d1-4])\s*[\)\.\]:]\s*(.*)$")
INLINE = re.compile(r"\(\s*([A-Da-d1-4])\s*\)")
ANS = re.compile(r"\b(?:correct\s+option(?:s)?|correct\s+answer|answer|ans)(?:\s+(?:to\s+)?q\.?\s*\d+)?\s*(?:is|:|-|=)\s*\(?\s*([A-Da-d](?:\s*(?:,|&|and)\s*[A-Da-d])*|\d{1,6}(?:\s*(?:,|&|and)\s*\d{1,6})*)\s*\)?\s*\.?", re.I)
SOL = re.compile(r"^(solution|explanation|sol\.?)\s*[:\-]?\s*(.*)$", re.I)
EXAM = re.compile(r"(JEE\s*(?:\(?Main\)?|\(?Advanced\)?)[^|]{0,60}?(?:19|20)\d\d[^|]{0,40})", re.I)
YEAR = re.compile(r"((?:19|20)\d\d)")
LET = {"a": 0, "b": 1, "c": 2, "d": 3, "1": 0, "2": 1, "3": 2, "4": 3}
QSTART = re.compile(r"^\s*(?:Q(?:uestion)?\s*\.?\s*(\d{1,3})\b\s*[:.)-]?\s*|Question\s+(\d{1,3})\b\s*[:.)-]?\s*)(.*)$", re.I)
NUMSTART = re.compile(r"^\s*(\d{1,2})[.)]\s+(\S.*)$")
PAGE = re.compile(r"^\[\[PAGE:(\d+)(?:;img=(\d))?(?:;ocr=(\d))?\]\]$")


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


def guess_subject(text):
    """Conservative subject hint for Advanced PDFs that omit discipline headings."""
    words = set(re.findall(r"[a-z]+", text.lower()))
    vocab = {
        "chemistry": set("reaction product compound amine alkane carbon nitrogen oxygen acid base equilibrium solution solubility atom ion complex oxidation redox molar molecule valence coordination bond benzene reagent catalyst aqueous salt precipitate ligand organic inorganic stereochemistry alcohol ether aldehyde ketone ester amide polymer electrochemistry entropy enthalpy hybridisation".split()),
        "physics": set("mass force velocity acceleration speed current voltage electric magnetic field wave light pressure circuit charge charged energy heat temperature motion friction pulley spring string lens ray sound photon gravitation frequency torque momentum resistor capacitor inductance dipole fluid density optics acceleration".split()),
        "mathematics": set("function integral matrix determinant probability random polynomial root roots curve graph limit derivative triangle circle ellipse parabola vector geometry sequence series integer natural real calculus straight coordinate permutation combination binomial logarithm sine cosine cotangent equation trigonometry".split()),
    }
    score = {k: len(words & v) for k, v in vocab.items()}
    order = sorted(score, key=score.get, reverse=True)
    best, second = score[order[0]], score[order[1]]
    return order[0] if best >= 3 and best >= second + 2 else None


def extract(lines, default_exam=None):
    """Parse each question in its own bounded segment, so options never leak across questions."""
    items, skipped, segments = [], [], []
    cur_exam, subject, paper, page, page_img, page_ocr = default_exam, None, None, None, False, False
    mode, in_answers, qid_mode, pending_qid = "single", False, False, None
    for i, line in enumerate(lines):
        pm = PAGE.match(line)
        if pm:
            page, page_img, page_ocr = int(pm.group(1)), pm.group(2) == "1", pm.group(3) == "1"
            if segments and page_img: segments[-1]["page_img"] = True
            if segments and page_ocr: segments[-1]["page_ocr"] = True
            continue
        ex = exam_label(line)
        if ex: cur_exam = ex
        pp = re.search(r"\bPaper\s*([12])\b", line, re.I)
        if pp:
            paper = int(pp.group(1))
            if not re.search(r"\b(physics|chemistry|mathematics|maths)\b", line, re.I): subject = None
        sm = re.search(r"\b(physics|chemistry|mathematics|maths)\b", line, re.I)
        if sm:
            subject = {"physics": "physics", "chemistry": "chemistry", "mathematics": "mathematics", "maths": "mathematics"}[sm.group(1).lower()]
        if re.search(r"enter\s+the\s+correct(?:\s+non-negative)?\s+integer|integer\s+answer", line, re.I): mode = "int"
        elif re.search(r"one\s+or\s+more|option\(s\)|select\s+all\s+that\s+apply", line, re.I): mode = "multi"
        elif re.search(r"choose\s+the\s+option\s+corresponding\s+to\s+the\s+correct\s+answer|choose\s+one\s+correct", line, re.I): mode = "single"

        if re.fullmatch(r"answers(?:\s+key)?\s*:?\s*", line, re.I):
            in_answers = True
            continue
        if in_answers:
            continue
        if re.match(r"^\s*\d{1,3}[.)]?\s+(?:answer|correct\s+option)\s*:", line, re.I):
            continue

        qid_match = re.search(r"\bQuestion\s*ID\s*[:#]?\s*([A-Za-z0-9_-]{4,})\b", line, re.I)
        if qid_match:
            qid_mode, pending_qid = True, qid_match.group(1)
            continue
        qm = QSTART.match(line)
        num = None
        tail = ""
        if qm:
            num = int(qm.group(1) or qm.group(2)); tail = qm.group(3)
        else:
            nm = NUMSTART.match(line) if (not cur_exam or cur_exam[0] != "JEE Advanced") and not qid_mode else None
            if nm and re.search(r"submit|comprises of multiple choice|clock in the top|deselect|marking scheme|navigation|remaining time", nm.group(2), re.I): nm = None
            if nm:
                num = int(nm.group(1)); tail = nm.group(2)
        if num is not None:
            segments.append({"qn": num, "tail": tail, "lines": [], "line": i, "page": page,
                             "page_img": page_img, "page_ocr": page_ocr, "subject": subject,
                             "paper": paper, "exam": cur_exam, "mode": mode, "question_id": pending_qid})
            pending_qid = None
        elif pending_qid and not re.match(r"^\s*(?:question\s+type|section|subject|options?)\s*[:#]", line, re.I):
            # NTA printouts may have Question ID, metadata, then an unnumbered Question: stem.
            tail = re.sub(r"^\s*Question\s*:\s*", "", line, flags=re.I)
            segments.append({"qn": len(segments) + 1, "tail": tail, "lines": [], "line": i, "page": page,
                             "page_img": page_img, "page_ocr": page_ocr, "subject": subject,
                             "paper": paper, "exam": cur_exam, "mode": mode, "question_id": pending_qid})
            pending_qid = None
        elif segments:
            seg = segments[-1]
            seg["lines"].append(line)

    # Some Advanced papers omit discipline headings. Use number restarts to bound blocks,
    # then classify each whole block conservatively instead of assuming a fixed order.
    if cur_exam and cur_exam[0] == "JEE Advanced":
        run, prev = -1, 0
        for seg in segments:
            if run < 0 or seg["qn"] <= prev: run += 1
            prev = seg["qn"]
        run, prev = -1, 0
        groups = {}
        for seg in segments:
            if run < 0 or seg["qn"] <= prev: run += 1
            prev = seg["qn"]
            groups.setdefault(run, []).append(seg)
        for block in groups.values():
            explicit = next((x["subject"] for x in block if x.get("subject")), None)
            inferred = explicit or guess_subject(" ".join(y for x in block for y in ([x["tail"]] + x["lines"])))
            if inferred:
                for seg in block:
                    if seg["subject"] is None: seg["subject"] = inferred

    # Collegedunia's answer pages list numbered answers after the question pages.
    key_answers = {}
    in_key = False
    for line in lines:
        if re.fullmatch(r"answers(?:\s+key)?\s*:?", line, re.I): in_key = True; continue
        if not in_key: continue
        km = re.match(r"^\s*(\d{1,3})[.)]?\s+(?:answer|correct\s+option)\s*:?\s*(.*)$", line, re.I)
        if km:
            am = ANS.search("Answer: " + km.group(2))
            if am: key_answers[int(km.group(1))] = am.group(1)

    for seg in segments:
        seg_lines = ([seg["tail"]] if seg["tail"] else []) + seg["lines"]
        opt_start, options = None, None
        for k, line in enumerate(seg_lines):
            inline = split_inline(line)
            if inline:
                opt_start, options = k, inline[1]
                if inline[0]: seg_lines[k] = inline[0]; opt_start = k + 1
                else: seg_lines[k] = ""
                break
            m = OPT.match(line)
            if not m or m.group(1).lower() not in ("a", "1"): continue
            alpha = m.group(1).lower() == "a"
            labels, vals = ("abcd" if alpha else "1234"), [m.group(2).strip()]
            if not vals[0] and k + 1 < len(seg_lines): vals[0] = seg_lines[k + 1].strip(); consumed = 1
            else: consumed = 0
            j = k + 1 + consumed
            while j < len(seg_lines) and len(vals) < 4:
                mm = OPT.match(seg_lines[j])
                want = labels[len(vals)]
                if mm and mm.group(1).lower() == want:
                    val = mm.group(2).strip()
                    if not val and j + 1 < len(seg_lines): val = seg_lines[j + 1].strip(); j += 1
                    vals.append(val); j += 1
                elif vals and not mm and len(vals) < 4 and seg_lines[j].strip() and len(seg_lines[j]) < 180:
                    vals[-1] += " " + seg_lines[j].strip(); j += 1
                else: break
            if len(vals) == 4 and all(vals): opt_start, options = k, vals; break

        if opt_start is None:
            answer_pos = next((k for k, x in enumerate(seg_lines) if ANS.search(x) or SOL.match(x)), None)
            stem_lines = seg_lines[:answer_pos] if answer_pos is not None else seg_lines
            after = seg_lines[answer_pos:] if answer_pos is not None else []
        else:
            stem_lines = seg_lines[:opt_start]
            after = seg_lines[opt_start:]
        stem = " ".join(x for x in stem_lines if x and not PAGE.match(x)).strip()
        stem = re.sub(r"^\s*(?:(?:Q(?:uestion)?\s*\.?\s*)?\d{1,3}[.):]?|\d{1,2}[.)])\s*", "", stem, flags=re.I).strip()
        if not options and seg["mode"] == "int":
            # Numeric answers may be stated in the PDF or attached later from a final key.
            options = []
        image = seg["page_img"] or "[IMG]" in " ".join(seg_lines)
        if options is None and seg["mode"] != "int": image = True  # no readable option block: retain for visual review, never publish blindly
        if len(stem) < 24: continue
        ans, sol = None, []
        for line in after:
            am = ANS.search(line)
            if am and ans is None: ans = am.group(1); continue
            sm = SOL.match(line)
            if sm: sol.append(sm.group(2)); continue
            if sol and len(" ".join(sol)) < 900 and not QSTART.match(line): sol.append(line)
        if ans is None: ans = key_answers.get(seg["qn"])
        multi = seg["mode"] == "multi" or bool(re.search(r"correct\s+statement\(s\)|one\s+or\s+more|option\(s\).*correct|is/are\s+correct|are\s+correct", stem, re.I))
        if multi: seg["mode"] = "multi"
        rec = {"q": stem, "o": options or [], "answer_raw": ans, "s": " ".join(sol), "question_number": seg["qn"], "page": seg["page"]}
        if seg.get("question_id"): rec["question_id"] = seg["question_id"]
        if seg["paper"]: rec["paper"] = seg["paper"]
        if seg["subject"]: rec["subject"] = seg["subject"]
        rec["question_mode"] = "int" if seg["mode"] == "int" else ("multi" if multi else "single")
        if image: rec["needs_image"] = True
        if seg["page_ocr"]: rec["ocr"] = True
        if seg["exam"]: rec["exam_kind"], rec["year"], rec["shift"] = seg["exam"]
        if options and len(options) != 4: continue
        items.append(rec)
        if image: skipped.append({"question_number": seg["qn"], "page": seg["page"], "q": stem[:160], "needs_image": True, "subject": seg["subject"]})
    if cur_exam and cur_exam[0] == "JEE Advanced":
        # Keep subject uncertainty explicit; the link stage must send it to review.
        for r in items:
            if r.get("subject") is None: r["subject_unsure"] = True
    return items, skipped


def ocr_page(path, number, temp):
    """OCR one scan page with the free Poppler + Tesseract tools, when installed."""
    render, tess = shutil.which("pdftoppm"), shutil.which("tesseract")
    if not render or not tess: return ""
    prefix = pathlib.Path(temp) / f"page-{number}"
    try:
        subprocess.run([render, "-f", str(number), "-l", str(number), "-r", "260", "-png", "-singlefile", str(path), str(prefix)],
                       capture_output=True, check=True, timeout=90)
        image = pathlib.Path(str(prefix) + ".png")
        if not image.exists(): return ""
        return subprocess.run([tess, str(image), "stdout", "-l", "eng", "--psm", "6"],
                              capture_output=True, text=True, check=True, timeout=90).stdout
    except (OSError, subprocess.CalledProcessError, subprocess.TimeoutExpired):
        return ""


def pdf_text(path):
    """Read PDFs page by page, flag image-bearing pages, and OCR scan pages if available."""
    path = pathlib.Path(path)
    try:
        from pypdf import PdfReader
        pages = PdfReader(str(path)).pages
        result = []
        with tempfile.TemporaryDirectory(prefix="uvea-pyq-ocr-") as temp:
            for i, pg in enumerate(pages, 1):
                text = pg.extract_text() or ""
                try: has_image = bool(pg.images)
                except Exception: has_image = False
                was_ocr = False
                if len(re.sub(r"\W", "", text)) < 35:
                    scanned = ocr_page(path, i, temp)
                    if scanned.strip(): text = scanned; was_ocr = True
                result.append(f"[[PAGE:{i};img={int(has_image)};ocr={int(was_ocr)}]]")
                result.extend(text.splitlines())
        return "\n".join(result)
    except ImportError:
        try:
            raw = subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, text=True, check=True).stdout
        except (FileNotFoundError, subprocess.CalledProcessError):
            raise SystemExit("To read PDFs install pypdf or poppler's pdftotext")
        pages = raw.split("\f")
        result = []
        with tempfile.TemporaryDirectory(prefix="uvea-pyq-ocr-") as temp:
            for i, text in enumerate(pages, 1):
                if i == len(pages) and not text.strip(): continue
                was_ocr = False
                if len(re.sub(r"\W", "", text)) < 35:
                    scanned = ocr_page(path, i, temp)
                    if scanned.strip(): text = scanned; was_ocr = True
                result.append(f"[[PAGE:{i};ocr:{int(was_ocr)}]]")
                result.extend(text.splitlines())
        return "\n".join(result)


def finish(rec, src_name, url, source_id):
    raw = rec.pop("answer_raw", None)
    mode = rec.pop("question_mode", "single")
    rec.pop("line", None)
    if mode == "int":
        numeric = re.fullmatch(r"\s*\+?(\d+)\s*", raw or "")
        rec["a"] = int(numeric.group(1)) if numeric else None
        rec["type"] = "int"
    else:
        letters = [LET[x.lower()] for x in re.findall(r"[A-Da-d]", raw)] if raw and re.fullmatch(r"[A-Da-d](?:\s*(?:,|&|and)\s*[A-Da-d])*", raw.strip(), re.I) else None
        numbers = [int(x) - 1 for x in re.findall(r"\d+", raw)] if raw and re.fullmatch(r"\d+(?:\s*(?:,|&|and)\s*\d+)*", raw.strip()) else None
        answer = letters if letters is not None else numbers
        rec["a"] = sorted(set(answer)) if answer else None
        rec["type"] = "multi" if mode == "multi" or (answer and len(set(answer)) > 1) else "single"
    kind = rec.pop("exam_kind", None); year = rec.get("year", ""); shift = rec.pop("shift", "")
    rec["exam"] = kind or ""; rec["t"] = " ".join(x for x in (kind, year, shift) if x)
    rec["src"] = [src_name, url]; rec["source_id"] = source_id
    rec["status"] = "unverified"; rec["answer_from"] = rec.get("answer_from") or ("source" if rec["a"] is not None else "missing")
    rec["id"] = hashlib.sha1(re.sub(r"[^a-z0-9]+", " ", (rec["q"] + " ".join(rec["o"])).lower()).encode()).hexdigest()[:12]
    rec["hint"] = ""
    return rec


def sources():
    return json.loads((HERE / "sources.json").read_text(encoding="utf-8"))


def attach_question_id_key(records, key_data, key_url):
    """Attach a manually supplied official key whose visible answer is keyed by NTA Question ID."""
    answers = key_data.get("answers", key_data)
    attached = 0
    for rec in records:
        qid = rec.get("question_id")
        if qid is None or str(qid) not in answers: continue
        value = answers[str(qid)]
        if isinstance(value, dict):
            raw_int = value.get("integer")
            raw_opt = value.get("options", value.get("option", value.get("answer")))
        else:
            raw_int, raw_opt = None, value
        if rec.get("type") == "int":
            try: rec["a"] = int(raw_int if raw_int is not None else raw_opt)
            except (TypeError, ValueError): continue
            if rec["a"] < 0: continue
        else:
            vals = raw_opt if isinstance(raw_opt, list) else [raw_opt]
            indexes = []
            for v in vals:
                if isinstance(v, int) and 1 <= v <= 4: indexes.append(v - 1)
                elif isinstance(v, str) and re.fullmatch(r"[A-Da-d]", v.strip()): indexes.append(LET[v.strip().lower()])
                elif isinstance(v, str) and re.fullmatch(r"[1-4]", v.strip()): indexes.append(int(v.strip()) - 1)
                else: indexes = []; break
            if not indexes or any(x >= len(rec.get("o", [])) for x in indexes): continue
            rec["a"] = sorted(set(indexes))
            if len(rec["a"]) > 1: rec["type"] = "multi"
        rec["answer_from"] = "official key"
        rec["answer_key_url"] = key_url
        attached += 1
    return attached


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
    if args.text: jobs.append(("text", args.text, None))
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
            elif kind == "text":
                body = pathlib.Path(ref).read_text(encoding="utf-8", errors="replace")
                source_match = re.search(r"^#\s+(https://\S+)", body, re.M)
                url = args.source_url or (source_match.group(1) if source_match else "")
                lines = tidy(body.splitlines()[1:] if source_match else body.splitlines())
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
            if (default_exam and default_exam[0] == "JEE Advanced") or any(r.get("exam_kind") == "JEE Advanced" for r in items):
                items = [r for r in items if r.get("subject") == "chemistry" or r.get("subject_unsure")]
                skipped = [r for r in skipped if r.get("subject") in (None, "chemistry")]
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
    ap.add_argument("--url"); ap.add_argument("--seeds"); ap.add_argument("--html"); ap.add_argument("--text"); ap.add_argument("--pdf")
    ap.add_argument("--source-url", help="https link recorded as the question's source (needed for --html / --pdf)")
    ap.add_argument("--exam", help='default exam label for PDFs, e.g. "JEE Main 2024 (27 Jan, Shift 1)"')
    ap.add_argument("--publish-ok", action="store_true", help="when registering a NEW host, allow its questions to be published")
    ap.add_argument("--tag", default="")
    ap.add_argument("--max", type=int, default=60, help="most links to follow from each crawl line")
    run(ap.parse_args())
