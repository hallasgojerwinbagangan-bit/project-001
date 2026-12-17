"""Guard against known publication and editorial regressions."""

from seal_assets import sealed
from hashlib import sha256
import json
import re


def check_entry(entry, lesson, body):
    topic = entry["id"]
    formulas = lesson["formulas"]
    names = [item["name"] for item in formulas]
    if len({name.casefold() for name in names}) != len(names):
        raise ValueError(f"{topic}: duplicate formula name")
    if "Change across cases" in names or any("→" in f["expr"] for f in formulas):
        raise ValueError(f"{topic}: keep comparisons and workflows in the reading")
    keywords = " ".join(dict.fromkeys([term["term"] for term in lesson["key_terms"]] + names))
    if entry["keywords"] != keywords:
        raise ValueError(f"{topic}: keywords must use glossary terms and reference names")
    if "Use this model to find" in entry["summary"] or "The change attributable to this one input under the stated model" in body:
        raise ValueError(f"{topic}: generated instructional filler")
    for q in lesson.get("quiz", []):
        if q.get("choices") and re.search(r"\b(?:number|digits|numeric answer) only\b", q["question"], re.I):
            raise ValueError(f"{topic}/{q['id']}: multiple-choice prompt requests a typed answer")
        if topic.startswith("skills-english-") and re.search(r"The defining feature of .+ is the following\.", q["explanation"]):
            raise ValueError(f"{topic}/{q['id']}: explain the evidence in the given example")


def check_assets(root, catalog):
    html = (root / "index.html").read_text()
    app = (root / "app.js").read_text()
    css = (root / "style.css").read_text()
    if re.search(r"https?://[^\s\"]+\.github\.io", html):
        raise ValueError("Keep the account-specific deployment address out of source metadata")
    if sealed(root, html) != html:
        raise ValueError("Frontend integrity digest mismatch")
    if html.count("<script defer src=") != 3 or html.count('<link rel="stylesheet"') != 1:
        raise ValueError("Unexpected frontend assets")
    tokens = [re.search(pattern, source) for pattern, source in (
        (r"const RELEASE = '([^']+)'", app),
        (r"--p001-release:\s*([^;\s]+)", css),
        (r"const expected = '([^']+)'", html),
        (r'src="\./app\.js\?v=([^"]+)"', html),
        (r'href="\./style\.css\?v=([^"]+)"', html))]
    if not all(tokens) or len({token[1] for token in tokens}) != 1:
        raise ValueError("Release tokens differ")
    approved = {
        "math-functions": "printCost",
        "production-planning": "linePace",
        "business-turn-ideas-alive-unit-economics-and-pilot-launch": "lunchMargin",
    }
    sidecars = list((root / "guided-cases").glob("*.json"))
    if {file.stem for file in sidecars} != set(approved):
        raise ValueError("Guided-case scope changed")
    digests = {entry["id"]: entry["sha256"] for entry in catalog}
    for file in sidecars:
        raw = file.read_bytes()
        case = json.loads(raw)
        path = file.relative_to(root).as_posix()
        expected = digests[file.stem]
        binding = rf'lessonSha256: "{expected}",\s*path: "{re.escape(path)}",\s*sha256: "{sha256(raw).hexdigest()}"'
        if (case["id"] != file.stem or case["schemaVersion"] != 1 or
                case["model"] != approved[file.stem] or case["lessonSha256"] != expected or
                not re.search(binding, app)):
            raise ValueError(f"{path}: invalid release binding")


def check_book(book, topic):
    if book.metadata.get("author") != "KitePorch":
        raise ValueError(f"{topic}: unexpected PDF author")
    for page in book:
        if f"#topic={topic}" not in page.get_text():
            raise ValueError(f"{topic}: missing topic reference")
        if any("github.io" in link.get("uri", "").casefold() for link in page.get_links()):
            raise ValueError(f"{topic}: account-specific link in a booklet")
        if any(image["bbox"][1] >= page.rect.height - 66 for image in page.get_image_info()):
            raise ValueError(f"{topic}: keep host-specific QR codes out of the booklet footer")


def print_questions(lesson):
    """Use curated examples where specified and preserve earlier booklet choices elsewhere."""
    quiz = lesson["quiz"]
    difficulties = ["easy", "medium", "hard"]
    if "booklet_quiz" in lesson:
        by_id = {item["id"]: item for item in quiz}
        items = [by_id[key] for key in lesson["booklet_quiz"]]
        if [item["difficulty"] for item in items] != difficulties:
            raise ValueError(lesson["id"] + " booklet difficulty sequence")
        return items
    return [next(item for item in quiz if item["difficulty"] == d and item.get("variant"))
            for d in difficulties]
