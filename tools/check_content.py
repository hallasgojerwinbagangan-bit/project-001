"""Read-only content release gate. Run in a reviewed local checkout."""

import collections, csv, graphlib, hashlib, json, re, sys
from pathlib import Path
import fitz
import yaml
import jsonschema
from editorial import check_assets, check_book, check_entry, print_questions
import subprocess
import unicodedata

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
    if "--audit" in sys.argv:
        audit = {row["id"]: row for row in json.loads(subprocess.check_output(
            ["node", str(root.parent / "tools/audit.cjs")]))}
        writer = csv.writer(sys.stdout, lineterminator="\n")
        writer.writerow(["Topic ID", "Version", "Words", "Prerequisites", "PDF pages",
                         "Formulas", "Worked examples", "Quiz keys", "Recomputed variants",
                         "Recomputed examples", "Paired keys", "Easy peak", "Medium peak",
                         "Hard peak", "PDF text checks", "Next review"])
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
        require(e["verified_by"] == "KitePorch", name + " attribution")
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
            require(len(book) == e["pdf_pages"], name + " incorrect PDF page count")
            require((root / e["pdf"]).stat().st_size == e["pdf_bytes"], name + " incorrect PDF size")
            check_book(book, name)
            plain = []
            for page in book:
                pages += 1
                plain.append(page.get_text())
                require(
                    abs(page.rect.width - 595) < 1 and abs(page.rect.height - 842) < 1,
                    name + " paper size",
                )
                require("KitePorch" in plain[-1], name + " footer")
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

            def compact(s):
                clean = re.sub(r"\{\{([^|]+)\|[^}]+\}\}", r"\1", str(s))
                clean = clean.replace("**", "").replace(chr(96), "")
                return re.sub(r"\s+", "", unicodedata.normalize("NFKC", clean))

            full = key(" ".join(plain))
            printed = compact("".join(plain))
            require(book.metadata["title"] == m["title"] and "�" not in printed, name + " PDF title or glyph")
            parts = [m["title"], m["summary"], *m["objectives"]]
            parts += [t["definition"] for t in terms]
            parts += [f[k] for f in m["formulas"] for k in ("name", "expr", "when")]
            examples = m.get("worked_problems", [])
            parts += [value for w in examples for value in [w["problem"], *w["steps"], w["answer"]]]
            if measured:
                for number, q in enumerate(print_questions(m), 1):
                    parts.extend([q["question"], *q.get("choices", []),
                                  f'{number}. {q["answer"]} {q["explanation"]}'])
            for part in parts:
                require(compact(part) in printed, name + " PDF mismatch " + str(part)[:90])
            if "--audit" in sys.argv:
                row = audit[name]
                peaks = row["peaks"]
                flag = ("Review round variety" if max(peaks, default=0) > 3 else
                        "Review distractors and feedback" if measured else "Review claims and examples")
                writer.writerow([name, m["version"], count, len(m["prerequisites"]), len(book),
                                 len(m["formulas"]), len(examples), row["questions"], row["calculated"],
                                 row["worked"], row["pairs"], *(peaks or [""]*3), "PASS", flag])
            for label in [k["term"] for k in terms] + re.findall("^## (.*)$", body, re.M):
                require(key(label) in full, name + " missing print text " + label)
    if "--audit" in sys.argv:
        return
    print(
        f"{len(catalog)} lessons, {graded} measured, {pages} A4 pages. {len(depth)} below 1,500 words."
    )
    if "--require-depth" in sys.argv and depth:
        sys.exit("Editorial target outstanding. See LESSON-AUDIT.csv.")


if __name__ == "__main__":
    check()
