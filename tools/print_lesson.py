from pathlib import Path
from datetime import date
from reportlab import rl_config

rl_config.invariant = 1
import json, yaml, html, re, io, fitz, qrcode
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    KeepTogether,
    PageBreak,
    HRFlowable,
)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.lib.colors import black
import sys

root = Path(__file__).resolve().parents[1]
base = re.search(
    r'id="canonical-link" rel="canonical" href="([^"]+)"',
    (root / "index.html").read_text(encoding="utf8"),
).group(1)
for name, path in [("R", "Sans"), ("B", "Sans-Bold"), ("S", "Serif-Bold")]:
    pdfmetrics.registerFont(
        TTFont(name, "/usr/share/fonts/truetype/dejavu/DejaVu" + path + ".ttf")
    )
styles = {
    k: ParagraphStyle(
        k,
        fontName=f,
        fontSize=z,
        leading=l,
        spaceAfter=sp,
        spaceBefore=b,
        keepWithNext=int(k in ["h", "title", "tag"]),
    )
    for k, f, z, l, sp, b in [
        ("h", "B", 13, 17, 6, 10),
        ("title", "S", 21, 26, 10, 2),
        ("text", "R", 10.25, 14.6, 6, 0),
        ("tiny", "R", 8, 11, 3, 0),
        ("lead", "R", 11, 16, 9, 0),
        ("tag", "B", 8.5, 12, 6, 0),
        ("label", "B", 10, 14, 4, 4),
    ]
}


def p(s, k="text"):
    s = (
        re.sub(r"\{\{([^|]+)\|[^}]+\}\}", r"\1", str(s))
        .replace("**", "")
        .replace("`", "")
        .strip()
    )
    if compact and k == "text":
        k = "compact"
    return Paragraph(html.escape(s), styles[k])


def hr():
    return HRFlowable(width="100%", color=black, thickness=0.6, spaceBefore=4, spaceAfter=6)


styles["compact"] = ParagraphStyle(
    "compact", fontName="R", fontSize=9.7, leading=13.1, spaceAfter=4
)


def book(e):
    global compact
    compact = not e["capabilities"]["assessments"] and e["minutes"] <= 4
    path = root / e["pdf"]
    out = io.BytesIO()
    m, body = (root / e["path"]).read_text(encoding="utf-8").split("---", 2)[1:]
    m = yaml.safe_load(m)
    uri = base + "#topic=" + m["id"]
    qr = qrcode.make(uri)
    buf = io.BytesIO()
    qr.save(buf, format="PNG")
    buf.seek(0)
    image = ImageReader(buf)

    def footer(c, d):
        c.setFont("B", 9)
        c.drawString(45, 803, "HW   /   HALLWENG     •     STUDY COMPANION")
        c.drawRightString(
            550, 803, str(e["track"]).upper() + "     /     " + str(d.page).zfill(2)
        )
        c.line(45, 795, 550, 795)
        c.line(45, 66, 550, 66)
        c.setFont("B", 8)
        c.drawString(
            45,
            46,
            "HALLWENG    /    "
            + e["license"]
            + "    /    "
            + __import__("datetime")
            .date.fromisoformat(e["last_verified"])
            .strftime("%d %b %Y")
            .upper(),
        )
        c.setFont("R", 7)
        c.drawString(45, 31, "Open online     /     #topic=" + m["id"])
        c.linkURL(uri, (45, 26, 480, 55))
        c.drawImage(image, 499, 8, 53, 53)

    doc = SimpleDocTemplate(
        out,
        pagesize=A4,
        topMargin=55,
        bottomMargin=77,
        leftMargin=41,
        rightMargin=41,
        title=e["title"],
        author="HALLWENG",
    )
    story = [
        p(e["subject"].upper() + "    /    " + str(e["minutes"]) + " MIN STUDY GUIDE", "tag"),
        p(m["title"], "title"),
        p(m["summary"], "lead"),
        hr(),
        p("Reading goals", "h"),
    ]
    story += [p("•   " + x) for x in m["objectives"]]
    story += [p("Key terms", "h")]
    for x in m["key_terms"]:
        story.append(KeepTogether([p(x["term"], "label"), p(x["definition"])]))
    if m["formulas"]:
        story.append(p("Reference", "h"))
    for x in m["formulas"]:
        story.append(KeepTogether([p(x["name"], "label"), p(x["expr"], "lead"), p(x["when"])]))
    for line in body.splitlines():
        if not line.strip() or line.startswith("## Applied extension"):
            continue
        if line.strip().startswith("{{") and line.strip().endswith("}}"):
            continue
        story.append(
            p(
                line.lstrip("# ").replace("- **", "• **"),
                "h" if line.startswith("#") else "text",
            )
        )
    for i, x in enumerate(m.get("worked_problems", [])):
        story.append(
            KeepTogether(
                [
                    hr(),
                    p("WORKED EXAMPLE    /    " + str(i + 1).zfill(2), "tag"),
                    p(x["problem"], "label"),
                ]
                + [p(str(j + 1) + ".   " + str(z)) for j, z in enumerate(x["steps"])]
                + [
                    p("Answer   " + str(x["answer"]), "label"),
                    p("Watch for this   " + str(x.get("common_mistakes", ""))),
                ]
            )
        )
    if e["capabilities"]["assessments"]:
        story.extend(
            [
                PageBreak(),
                p("Independent practice", "title"),
                p(
                    "Cover the answer key below. Write the reasoning for each choice. For numerical questions, round only the final answer."
                ),
            ]
        )
        checks = [
            next(i for i in m["quiz"] if i["difficulty"] == d and i.get("variant"))
            for d in ["easy", "medium", "hard"]
        ]
        for i, q in enumerate(checks):
            story.append(
                KeepTogether(
                    [p(str(i + 1) + "   " + q["question"], "label")]
                    + [p(v) for v in q.get("choices", [])]
                    + [Spacer(0, 14)]
                )
            )
        story.extend(
            [hr(), p("Answer key", "h")]
            + [
                p(str(i + 1) + ".   " + str(q["answer"]) + "    " + q["explanation"])
                for i, q in enumerate(checks)
            ]
        )
    if len(e["sources"]) > 1:
        story.append(
            KeepTogether(
                [hr(), p("References", "label")] + [p(s, "tiny") for s in e["sources"]]
            )
        )
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    with fitz.open(stream=out.getvalue(), filetype="pdf") as doc:
        assert all("HALLWENG" in page.get_text() for page in doc)
        assert len(doc) >= 1
        pages = len(doc)
    path.write_bytes(out.getvalue())
    return pages


if __name__ == "__main__":
    topics = {e["id"]: e for e in json.loads((root / "topics.json").read_bytes())}
    ids = sys.argv[1:]
    if not ids or not all(k in topics for k in ids):
        raise SystemExit("Specify one or more valid topic IDs.")
    for k in ids:
        print(k, book(topics[k]), "pages")
