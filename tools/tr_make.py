# Translates every Greek segment once (Google gtx endpoint), fixes key terms, writes c/tr_en.js
# Resumable: keeps tools/tr_cache.json. Re-run after content changes: only new segments are sent.
import json, os, re, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
jobs = json.load(open(os.path.join(ROOT, "tools", "tr_jobs.json"), encoding="utf-8"))
cp = os.path.join(ROOT, "tools", "tr_cache.json")
cache = json.load(open(cp, encoding="utf-8")) if os.path.exists(cp) else {}

ABBR = {"ΚΑ": "IC", "ΓΕΠ": "budget line", "ΚΠΔ": "PPF", "ΚΕ": "OC", "ΓΒΕ": "MOH", "ΠσΕ": "WIP", "ΙΜΠ": "EU",
        "ΔΛΠ": "IAS", "ΔΠΧΑ": "IFRS", "ΚΦΕ": "ITC", "ΦΠΑ": "VAT", "ΚΤ": "CB", "ΝΠ": "MP", "ΔΠ": "FP",
        "ΑΥ": "DM", "ΑΕ": "DL", "ΚΚΡΑ": "NRV", "ΩΑΕ": "DLH", "ΩΛΜ": "MH", "ΕΚΤ": "ECB", "ΑΕΠ": "GDP"}
abbr_rx = re.compile(r"(?<![Α-Ωα-ωΆ-ώA-Za-z])(" + "|".join(sorted(map(re.escape, ABBR), key=len, reverse=True)) + r")(?![Α-Ωα-ωΆ-ώA-Za-z])")
def pre(t): return abbr_rx.sub(lambda m: ABBR[m.group(1)], t)
FIX = [(r"\bStrengths\b", "Powers"), (r"\bstrengths\b", "powers"), (r"\bTYPE\b", "FORMULA"),
       (r"\bTypes\b(?= for)", "Formulas"), (r"\bLagrange's\b", "Lagrange"), (r"\bmarshallian\b", "Marshallian"),
       (r"\bhicksian\b", "Hicksian"), (r"\bslutsky\b", "Slutsky")]
CTX = [  # (greek must match, english pattern, replacement)
    (r"[Δδ][υύ]ν[αά]μ", r"\bStrength", "Power"), (r"[Δδ][υύ]ν[αά]μ", r"\bstrength", "power"),
    (r"[Εε]ισοδηματικ\w* περιορισμ", r"\b[Ii]ncome (limitation|constraint|restriction)s?\b", "budget constraint"),
    (r"αποθέματ|Αποθέματ", r"\bstocks\b", "inventories"), (r"αποθέματ|Αποθέματ", r"\bStocks\b", "Inventories"),
    (r"[Κκ]όστος ευκαιρίας", r"\b[Cc]ost of opportunity\b", "opportunity cost"),
    (r"[Οο]ριακ", r"\b[Mm]arginal [Rr]ate of [Ss]ubstitution\b", "marginal rate of substitution"),
]
EXACT = {'Άμεσο':'Direct','Έμμεσο':'Indirect','Άμεσο κόστος':'Direct cost','Μεταβλητό':'Variable','Σταθερό':'Fixed','Δυνάμεις':'Powers','Δύναμη':'Power'}
def post(gr, en):
    if gr.strip() in EXACT: return EXACT[gr.strip()]
    for a, b in FIX:
        if a.startswith(r"\bStrength") or a.startswith(r"\bstrength"): continue
        en = re.sub(a, b, en)
    for g, a, b in CTX:
        if re.search(g, gr): en = re.sub(a, b, en)
    if en and en[0].islower() and gr[:1].isupper(): en = en[0].upper() + en[1:]
    return en

def translate(batch):
    body = urllib.parse.urlencode([("q", pre(t)) for t in batch]).encode()
    req = urllib.request.Request("https://translate.googleapis.com/translate_a/t?client=gtx&sl=el&tl=en", data=body,
                                 headers={"Content-Type": "application/x-www-form-urlencoded", "User-Agent": "Mozilla/5.0"})
    out = json.loads(urllib.request.urlopen(req, timeout=30).read().decode("utf-8"))
    if not isinstance(out, list): out = [out]
    return [o[0] if isinstance(o, list) else o for o in out]

todo = [t for t in jobs if t not in cache]
print("to translate:", len(todo))
i = 0
while i < len(todo):
    batch, n = [], 0
    while i < len(todo) and len(batch) < 40 and n + len(todo[i]) < 3500:
        batch.append(todo[i]); n += len(todo[i]); i += 1
    if not batch: batch = [todo[i]]; i += 1
    for attempt in range(5):
        try:
            res = translate(batch)
            for g, e in zip(batch, res):
                if isinstance(e, str) and e: cache[g] = e
            break
        except Exception as ex:
            time.sleep(3 + attempt * 5)
    json.dump(cache, open(cp, "w", encoding="utf-8"), ensure_ascii=False)
    time.sleep(0.4)

final = {g: post(g, cache[g]) for g in jobs if g in cache}
with open(os.path.join(ROOT, "c", "tr_en.js"), "w", encoding="utf-8") as f:
    f.write("window.TR_EN=" + json.dumps(final, ensure_ascii=False) + ";\n")
print("done", len(final), "of", len(jobs))
