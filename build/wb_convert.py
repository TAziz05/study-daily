import json, re, random
items = json.load(open('build/wb_items.json'))
random.seed(7)
def clean_sec(s, kind):
    s = re.sub(r"\s+", "", s)
    m = re.match(r"^[A-C]?(読み物\d)(.*)$", s)
    if m: return f"{m.group(1)} {m.group(2) or '内容'}"
    return s or ("読み物" if kind == "読み物" else "文型")
out = []
for it in items:
    p, ans = it["prompt"], it["answer"]
    nb = p.count("【＿＿】")
    if nb == 0 or len(ans) != nb: continue
    if any(len(a) == 1 and a not in "○×" for a in ans) and len(ans) > 1: continue
    if nb == 1 and any(len(seg) <= 2 for seg in ans[0].split("、")) and "、" in ans[0]: continue
    body = re.sub(r"^（\d+）\s*", "", p).strip()
    if len(re.sub(r"【＿＿】|[\s。、か]", "", body)) < 3 and not it["ctx"]: continue
    tf = ans in (["○"], ["×"])
    ctx = it["ctx"].split(" / ")[-1] if it["ctx"] else ""
    showctx = ctx and (re.match(r"^（\d+）|^[A-Z]\s*:|^\d+\.|.*[か？]。?$|.*：", ctx) or body.startswith(("B", "上田"))) and "【＿＿】" not in ctx
    if tf:
        body = re.sub(r"^[①-⑩]?【＿＿】\s*", "", body).replace("【＿＿】", "")
        q = f"○ or ×? {body}"
    else:
        q = (ctx + "\n" if showctx else "") + body
    sec = clean_sec(it["section"], it["kind"])
    if sec == "文型": sec = "Mixed practice (B/C pages)"
    if re.search(r"指示詞|問いかけ", sec): sec = "読み物 指示詞・問いかけ"
    a = " ／ ".join(ans)
    out.append(dict(L=it["lesson"], kind=it["kind"], page=it["page"], sec=sec, q=q.strip(), a=a, tf=tf, n=nb))
# distractors
Q = []
for o in out:
    if o["tf"]:
        w = ["×" if o["a"] == "○" else "○"]
    else:
        same = [x["a"] for x in out if x is not o and x["page"] == o["page"] and x["sec"] == o["sec"] and not x["tf"] and x["n"] == o["n"] and x["a"] != o["a"]]
        near = [x["a"] for x in out if x is not o and x["L"] == o["L"] and x["kind"] == o["kind"] and not x["tf"] and x["n"] == o["n"] and x["a"] != o["a"] and x["a"] not in same]
        near.sort(key=lambda a: abs(len(a) - len(o["a"])))
        L = len(o["a"])
        cand = list(dict.fromkeys(same + near))
        cand.sort(key=lambda a: abs(len(a) - L) / max(L, 1) + (0 if a in same else 0.35) + random.random() * 0.15)
        w = cand[:3]
        if w and len(o["a"]) > 1.15 * max(map(len, w)) and len(o["a"]) - max(map(len, w)) > 5:
            longer = sorted([x["a"] for x in out if not x["tf"] and x["L"] == o["L"] and x["a"] != o["a"] and len(x["a"]) >= L * 0.87], key=lambda a: len(a))
            if longer: w = w[:2] + [longer[0]] if longer[0] not in w else w
        w = list(dict.fromkeys(w))
        if len(w) < 3: continue
    openish = not o["tf"] and len(o["a"]) > 10
    e = f"Workbook p.{o['page']} answer key." + (" This one is open-ended in the workbook, so other answers using the same pattern can also be right — learn the pattern and this model sentence." if openish else "")
    t = f"Quartet I L{o['L']} – Workbook: {o['sec']}"
    d = dict(t=t, s=f"Quartet I workbook answer key, p.{o['page']}", q=o["q"], a=o["a"], w=w, e=e)
    if o["tf"]: d["tf"] = True
    Q.append(d)
json.dump(Q, open('data/src/jp_quartet_workbook.json', 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(Q), Counter(q["t"].split(" – ")[0] for q in Q), sum(1 for q in Q if q.get("tf")))
for q in Q[:0]: print(q["t"], "|", q["q"].replace("\n"," ⏎ "), "=>", q["a"], "| w:", q["w"])
