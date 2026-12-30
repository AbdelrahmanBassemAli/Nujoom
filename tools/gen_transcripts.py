#!/usr/bin/env python3
"""Generate transcripts.js (lazy-loaded, NOT part of bundle.js).

Mapping: video id -> {en, ar, src, area, les, title{en,ar}, kid?{en,ar}}
  src="script"  : verbatim narration from scripts/<area>/<stem>-{adult,adultar,msa-en,msa-ar}.txt
                  (stem = media file stem in videos.js VIDEOS[].src.en)
                  kid:{en,ar} added where a kids narration exists
                  (scripts/robotics-kids/*-kids{,ar}.txt, scripts/rover/kv01-kids{,ar}.txt).
  src="derived" : no narration script on file; text derived from the lesson
                  body (content data, via the LES slug map in videos.js)
                  plus the lesson objectives from lobj.js. The UI labels
                  these as lesson text, not as a verbatim transcript.
                  vid-robotintro (kids-only) derives from its recap text.

Usage: python3 tools/gen_transcripts.py   (run from repo root; prints coverage)
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(p):
    with open(os.path.join(ROOT, p), encoding="utf8") as f:
        return f.read()


def dec(s):
    """Decode a JS double-quoted string body."""
    try:
        return json.loads('"' + s.replace("\\'", "'") + '"')
    except Exception:
        return s


def slugjs(s):
    """Same slug as common.js slug(), without the c- prefix."""
    x = re.sub(r"[^a-z0-9]+", "-", s.lower())
    x = re.sub(r"^-", "", x)
    x = re.sub(r"-$", "", x)
    return x[:40]


# --- narration scripts: (stem, audience) -> {en, ar} -----------------------
scripts = {}
for p in sorted(glob.glob(os.path.join(ROOT, "scripts", "*", "*.txt"))):
    base = os.path.basename(p)[:-4]
    m = re.match(r"(.+)-(adultar|adult|kidsar|kids|msa-ar|msa-en)$", base)
    if not m:
        sys.exit("unparsed script name: " + p)
    stem, kind = m.groups()
    lang = "ar" if kind in ("adultar", "kidsar", "msa-ar") else "en"
    aud = "kid" if kind.startswith("kids") else "adult"
    with open(p, encoding="utf8") as f:
        scripts.setdefault((stem, aud), {})[lang] = f.read().strip()
# Recovered transcripts: scripts/asr-recovered.json holds narration text for
# lessons that never had a .txt script, transcribed from the rendered audio
# (so it matches what the video says). A .txt of the same stem and audience
# wins over the JSON entry.
asr_path = os.path.join(ROOT, "scripts", "asr-recovered.json")
if os.path.exists(asr_path):
    with open(asr_path, encoding="utf8") as f:
        for key, pair in json.load(f).items():
            if key.startswith("_"):
                continue
            stem, aud = key.split("|")
            scripts.setdefault((stem, aud), {})["en"] = pair["en"]
            scripts.setdefault((stem, aud), {})["ar"] = pair["ar"]
for k, v in scripts.items():
    if set(v) != {"en", "ar"}:
        sys.exit("script pair incomplete: %s %s" % (k, sorted(v)))

# --- videos.js: VIDEOS, KIDV, LES -------------------------------------------
vsrc = read("videos.js")
videos = []
for m in re.finditer(
    r'\{id:"([^"]+)",area:"([^"]+)"[^}]*?src:\{en:"([^"]+)",ar:"[^"]+"\}'
    r'.*?title:\{en:"((?:\\.|[^"\\])*)",ar:"((?:\\.|[^"\\])*)"\}',
    vsrc, re.S,
):
    vid, area, src_en, t_en, t_ar = m.groups()
    stem = re.sub(r"-(msa|kid)-(en|ar)\.mp4$", "", os.path.basename(src_en))
    videos.append({"id": vid, "area": area, "stem": stem, "src_en": src_en,
                   "title": {"en": dec(t_en), "ar": dec(t_ar)}})
kidv = dict(re.findall(r'"(vid-[^"]+|orbvideo)":"([^"]+)"',
                       re.search(r"const KIDV=(\{[^}]+\})", vsrc).group(1)))
les = json.loads(re.search(r"const LES=(\{.*?\});\nconst TX", vsrc, re.S).group(1))

# robotintro recap (its only written text; kids-only, no LES entry)
recap = {}
m = re.search(r'id:"vid-robotintro".*?recap:\{en:\[(.*?)\],ar:\[(.*?)\]\}', vsrc, re.S)
if m:
    for lang, grp in (("en", m.group(1)), ("ar", m.group(2))):
        recap[lang] = " ".join(dec(s) for s in
                               re.findall(r'"((?:\\.|[^"\\])*)"', grp)[:2])

# --- lesson bodies from content data: slug -> {en, ar} ---------------------
# Lesson objects look like {en:{title,tag,body,cap},ar:{...}} (kid-* files
# hold kids overrides keyed by title, so they are excluded).
pat = re.compile(
    r'(en|ar):\{title:"((?:\\.|[^"\\])*)"\s*(?:,tag:"(?:\\.|[^"\\])*")?\s*,'
    r'\s*body:"((?:\\.|[^"\\])*)"')
lessons = {}
for path in sorted(glob.glob(os.path.join(ROOT, "*.js"))):
    name = os.path.basename(path)
    if name in ("bundle.js", "transcripts.js") or name.startswith("kid-"):
        continue
    s = read(name)
    ms = list(pat.finditer(s))
    i = 0
    while i < len(ms):
        if (ms[i].group(1) == "en" and i + 1 < len(ms)
                and ms[i + 1].group(1) == "ar"
                and ms[i + 1].start() - ms[i].end() < 3000):
            # a key:"..." just before the object overrides the title slug
            pre = s[max(0, ms[i].start() - 90):ms[i].start()]
            km = re.search(r'key:"((?:\\.|[^"\\])*)",?\s*$', pre)
            sl = slugjs(dec(km.group(1)) if km else dec(ms[i].group(2)))
            lessons.setdefault(sl, {"en": dec(ms[i].group(3)),
                                    "ar": dec(ms[i + 1].group(3))})
            i += 2
        else:
            i += 1

# --- objectives -------------------------------------------------------------
lobj_src = read("lobj.js")
lobj = json.loads(lobj_src[lobj_src.index("{"):lobj_src.rindex("}") + 1])

OBJ_HEAD = {"en": "Lesson objectives", "ar": "أهداف الدرس"}


def derived(vid):
    out = {}
    body = lessons.get(les.get(vid, ""), {})
    for lang in ("en", "ar"):
        parts = []
        if body.get(lang):
            parts.append(body[lang].strip())
        elif vid == "vid-robotintro" and recap.get(lang):
            parts.append(recap[lang].strip())
        o = (lobj.get(vid) or {}).get(lang) or {}
        if o.get("o"):
            parts.append(OBJ_HEAD[lang] + ":\n" +
                         "\n".join("- " + x for x in o["o"]))
        out[lang] = "\n\n".join(parts)
    return out


# --- build ------------------------------------------------------------------
out = {}
stats = {"script": 0, "derived": 0, "kid": 0, "derived_no_body": []}
for v in videos:
    entry = {"area": v["area"], "les": les.get(v["id"]),
             "title": v["title"]}
    kid_stem = kidv.get(v["id"], v["stem"])
    kid = scripts.get((kid_stem, "kid"))
    adult = scripts.get((v["stem"], "adult"))
    if not adult and kid and "-kid-" in v["src_en"]:
        # a kids-only video narrates the kids script, so that is its transcript
        adult, kid = kid, None
    if adult:
        entry.update(en=adult["en"], ar=adult["ar"], src="script")
        stats["script"] += 1
    else:
        d = derived(v["id"])
        if not d["en"] or not d["ar"]:
            sys.exit("no transcript source for " + v["id"])
        entry.update(en=d["en"], ar=d["ar"], src="derived")
        stats["derived"] += 1
        if v["id"] != "vid-robotintro" and les.get(v["id"]) not in lessons:
            stats["derived_no_body"].append(v["id"])
    if kid:
        entry["kid"] = {"en": kid["en"], "ar": kid["ar"]}
        stats["kid"] += 1
    # stable key order: en, ar, src first for readability of the mapping
    out[v["id"]] = {k: entry[k] for k in
                    ("en", "ar", "src", "area", "les", "title", "kid")
                    if k in entry}

header = ("/* Generated by tools/gen_transcripts.py - do not edit by hand.\n"
          "   Lazy-loaded by videos.js (toggle) and hub.js (search); not in bundle.js.\n"
          "   src:\"script\" = verbatim narration from scripts/; "
          "src:\"derived\" = lesson body + objectives (no narration script on file). */\n")
body = "window.NJTRANSCRIPTS=" + json.dumps(out, ensure_ascii=False,
                                            separators=(",", ":")) + ";\n"
with open(os.path.join(ROOT, "transcripts.js"), "w", encoding="utf8") as f:
    f.write(header + body)

print("videos:", len(videos), "| script:", stats["script"],
      "| derived:", stats["derived"], "| with kids script:", stats["kid"],
      "| script pairs on file:", len(scripts))
if stats["derived_no_body"]:
    print("derived without lesson body (objectives only):",
          stats["derived_no_body"])
print("transcripts.js bytes:", os.path.getsize(
    os.path.join(ROOT, "transcripts.js")))
