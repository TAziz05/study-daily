import fitz, re, json
doc = fitz.open('/mnt/user-data/uploads/e9b2f4bf-Answers_Workbook_Quartet1.pdf')
PINK = 0xec008c
BLANK = re.compile(r"[　 ]{2,}|（\s*）|\(\s*\)")
def rows_of(page):
    spans = []
    for b in page.get_text("dict")["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                if not s["text"].strip() and "　" not in s["text"]: continue
                if s["size"] < 8 or s["color"] == 0xffffff: continue
                x0, y0, x1, y1 = s["bbox"]
                spans.append(dict(t=s["text"], x=x0, x1=x1, y=(y0+y1)/2, pink=s["color"]==PINK))
    spans.sort(key=lambda s: (s["y"], s["x"]))
    rows = []
    for s in spans:
        if rows and abs(rows[-1]["y"] - s["y"]) < 6: rows[-1]["s"].append(s)
        else: rows.append(dict(y=s["y"], s=[s]))
    for r in rows: r["s"].sort(key=lambda s: s["x"])
    return rows
def build(row):
    black = [s for s in row["s"] if not s["pink"]]; pink = [s for s in row["s"] if s["pink"]]
    toks = []  # list of (text|None for blank, x)
    for s in black:
        t = s["t"]; n = max(1, len(t)); pos = 0
        for m in BLANK.finditer(t):
            if m.start() > pos: toks.append([t[pos:m.start()], None])
            toks.append([None, s["x"] + (s["x1"]-s["x"]) * (m.start()+m.end())/2/n, []])
            pos = m.end()
        if pos < len(t): toks.append([t[pos:], None])
    blanks = [t for t in toks if t[0] is None]
    extra = []
    for p in pink:
        cx = (p["x"]+p["x1"])/2
        best = min(blanks, key=lambda b: abs(b[1]-cx), default=None)
        if best is not None and abs(best[1]-cx) < 140: best[2].append(p)
        else: extra.append(p)
    out, ans = "", []
    for t in toks:
        if t[0] is not None: out += t[0]
        elif t[2]:
            a = "".join(p["t"] for p in sorted(t[2], key=lambda p: p["x"])).strip()
            a = re.sub(r"[　 ]{2,}", "、", a)
            out += "【＿＿】"; ans.append(a)
    if extra:
        a = re.sub(r"[　 ]{2,}", "、", "".join(p["t"] for p in extra).strip()); out += "【＿＿】"; ans.append(a)
    return re.sub(r"\s+", " ", out).strip(), [a for a in ans if a]
items = []
for pno in range(2, 38):
    page = doc[pno]; full = page.get_text()
    lesson = re.search(r"第\s*(\d)\s*課", full).group(1)
    kind = "読み物" if "読み物ワーク" in full else "文型"
    section = instr = ""; ctx = []
    for r in rows_of(page):
        if not any(s["pink"] for s in r["s"]):
            btxt = re.sub(r"\s+", " ", "".join(s["t"] for s in r["s"])).strip()
            m = re.match(r"^(\d+)\.\s*(.*?)\s*(［\s*p\..*)?$", btxt)
            if m and len(m.group(2)) < 28 and not re.search(r"[。？?]$|か。|ですか", m.group(2)) and (m.group(3) or re.search(r"～|N|V|\(に\)|（に）|ため|とおり|ように", m.group(2))):
                section = m.group(2).strip(); instr = ""; ctx = []; continue
            if re.search(r"○×チェック|内容質問|ことばの練習|指示詞|問いかけ", btxt): section = btxt; ctx = []; continue
            if re.search(r"(なさい|ください)。?$", btxt) and len(btxt) > 8: instr = btxt; continue
            if btxt and not re.fullmatch(r"[\d\s]+|名前|.*ワーク.*", btxt): ctx = (ctx + [btxt])[-2:]
            continue
        out, ans = build(r)
        if not ans: continue
        items.append(dict(lesson=lesson, kind=kind, page=pno+1, section=section, instr=instr, ctx=" / ".join(ctx), prompt=out, answer=ans))
        ctx = (ctx + [out])[-2:]
json.dump(items, open('/home/claude/work/wb_items.json','w'), ensure_ascii=False, indent=1)
print(len(items))
for i in items:
    if i["lesson"]=="3": print(i["page"], i["kind"], i["section"][:14], "|", i["ctx"][-35:], "|", i["prompt"], "=>", i["answer"])
