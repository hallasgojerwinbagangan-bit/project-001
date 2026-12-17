"""Read-only content release gate. Run in a reviewed local checkout."""

import collections, csv, graphlib, hashlib, json, re, sys
from pathlib import Path
import fitz
import yaml
import jsonschema
from editorial import check_assets, check_book, check_entry

root = Path(__file__).resolve().parents[1] / 'study-hub'


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def words(m, b):
    def flat(v):
        if isinstance(v, dict):
            return sum(
                flat(z)
                for k, z in v.items()
                if k
                not in ("id", "difficulty", "source", "concept", "variant", "type", "aliases")
            )
        if isinstance(v, list):
            return sum(flat(z) for z in v)
        return len(re.findall(r"[^\W_]+(?:[’'.,-][^\W_]+)*", str(v), flags=re.U))

    b = re.sub(r"\{\{([^|]+)\|[^}]+\}\}", r"\1", b)
    b = re.sub(r"https?://\S+", "", b)
    return sum(
        flat(m.get(k, []))
        for k in ("summary", "objectives", "key_terms", "formulas", "worked_problems")
    ) + flat(b)


def check():
    manifest = (root / "topics.json").read_bytes()
    catalog = json.loads(manifest)
    jsonschema.validate(
        catalog, json.loads((root / "hallweng.manifest.schema.json").read_bytes())
    )
    digest = hashlib.sha256(manifest).hexdigest()
    require(
        "const manifestHash='" + digest + "'" in (root / "app.js").read_text(encoding="utf8"),
        "Manifest digest",
    )
    for key in ("id", "path", "pdf"):
        require(len({e[key] for e in catalog}) == len(catalog), "Duplicate " + key)
    ordered = tuple(
        graphlib.TopologicalSorter(
            {e["id"]: e["prerequisites"] for e in catalog}
        ).static_order()
    )
    require(len(ordered) == len(catalog), "Unknown prerequisite")
    with (root / "LESSON-AUDIT.csv").open(encoding="utf-8-sig") as stream:
        report = {r["ID"]: r for r in csv.DictReader(stream)}
    require(set(ordered) == set(report), "Audit inventory")
    check_assets(root, catalog)
    depth = []
    pages = graded = 0
    for e in catalog:
        name = e["id"]
        for field, key in [("path", "sha256"), ("pdf", "pdf_sha256")]:
            file = (root / e[field]).resolve()
            require(file.is_relative_to(root), name + " path")
            require(hashlib.sha256(file.read_bytes()).hexdigest() == e[key], name + " " + key)
        source = (root / e["path"]).read_text(encoding="utf-8")
        require(
            not re.search(
                r"Apply the practical sequence|Recognize the stated limitation|Explain [^\n]{1,100} in context\.",
                source,
                re.I,
            ),
            name + " generic objectives",
        )
        front, body = source.split("---", 2)[1:]
        m = yaml.load(front, Loader=getattr(yaml, "CSafeLoader", yaml.SafeLoader))
        for k in (
            "id",
            "subject",
            "title",
            "track",
            "version",
            "last_verified",
            "verified_by",
            "summary",
            "order",
            "sources",
            "minutes",
            "prerequisites",
            "contexts",
            "pillar",
            "capabilities",
            "changelog",
            "license",
        ):
            require(e[k] == m[k], name + " " + k)
        require(e["verified_by"] == "HALLWENG", name + " attribution")
        check_entry(e, m, body)
        count = words(m, body)
        terms = m["key_terms"]
        require(count == int(report[name]["Words after"]), name + " editorial count")
        require(
            len(terms) == int(report[name]["Terms after"]) and len(terms) >= 6,
            name + " glossary",
        )
        if count < 1500:
            depth.append(name)
        measured = e["pillar"] == "academics" or (
            e["pillar"] == "skills"
            and e["subject"] == "English"
            and name.startswith("skills-english-")
        )
        require(measured == e["capabilities"]["assessments"], name + " policy")
        if measured:
            graded += 1
            bank = collections.Counter(
                (q["difficulty"], q.get("type", "mc")) for q in m["quiz"]
            )
            for mode, t, n in [
                ("easy", "mc", 10),
                ("medium", "mc", 20),
                ("medium", "identification", 5),
                ("hard", "identification", 30),
            ]:
                require(bank[(mode, t)] >= n, name + " " + mode + " " + t)
        else:
            require(
                all(
                    not m.get(k)
                    for k in (
                        "quiz",
                        "worked_problems",
                        "practice_problems",
                        "spot_the_mistake",
                    )
                ),
                name + " assessment leak",
            )
        with fitz.open(root / e["pdf"]) as book:
            require(len(book) > 0, name + " empty booklet")
            check_book(book, name)
            plain = []
            for page in book:
                pages += 1
                plain.append(page.get_text())
                require(
                    abs(page.rect.width - 595) < 1 and abs(page.rect.height - 842) < 1,
                    name + " paper size",
                )
                require("HALLWENG" in plain[-1], name + " footer")
                require(
                    all(
                        s["color"] == 0
                        for b in page.get_text("dict", flags=0)["blocks"]
                        for l in b.get("lines", [])
                        for s in l["spans"]
                    ),
                    name + " text color",
                )
                require(
                    all(
                        b[6] != 0 or b[0] >= 28 and b[2] < 570 and b[1] >= 20 and b[3] <= 825
                        for b in page.get_text("blocks")
                    ),
                    name + " margins",
                )

            def key(s):
                return re.sub("[^a-z0-9]", "", s.lower())

            full = key(" ".join(plain))
            for label in [k["term"] for k in terms] + re.findall("^## (.*)$", body, re.M):
                require(key(label) in full, name + " missing print text " + label)
    print(
        f"{len(catalog)} lessons, {graded} measured, {pages} A4 pages. {len(depth)} below 1,500 words."
    )
    if "--require-depth" in sys.argv and depth:
        sys.exit("Editorial target outstanding. See LESSON-AUDIT.csv.")


if __name__ == "__main__":
    check()
