"""Verify the runtime inventory and optionally stage the exact files for Pages."""
import argparse
import hashlib
import json
import re
import shutil
from seal_assets import offline_map
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

REPO = Path(__file__).resolve().parents[1]
ROOT = REPO / 'study-hub'
PINS = {
    "js-yaml": ("4.3.3", "51ab4b7f187cc9b410a061a2e28d5800cac6b43a69d4a5fa8f6ce6f02b2f83a1"),
    "marked": ("12.0.2", "15fabce5b65898b32b03f5ed25e9f891a729ad4c0d6d877110a7744aa847a894"),
}
SECRETS = re.compile(rb"-----BEGIN (?:[A-Z ]+)?PRIVATE KEY-----|"
                     rb"(?:github_pat_|gh[opusr]_|AKIA|ASIA|sk_live_|sk-proj-|AIza)[A-Za-z0-9_-]{16,}|"
                     rb"(?i:\b(?:api[_-]?key|client[_-]?secret|password|access[_-]?token)\b\s*[:=]\s*[\"'][^\"'\n]{8,})")


def check_advisories(package, version):
    query = urlencode({"ecosystem": "npm", "affects": f"{package}@{version}"})
    with urlopen("https://api.github.com/advisories?" + query, timeout=30) as response:
        rows = json.load(response)
    if not isinstance(rows, list) or rows:
        raise ValueError(f"Review GitHub advisories for {package}@{version} before publishing")


def check(online, destination):
    topics = json.loads((ROOT / "topics.json").read_bytes())
    ids = sorted(t["id"] for t in topics)
    measured = sorted(t["id"] for t in topics if t["capabilities"]["assessments"])
    for names, expected in [(ids, "c8f92da874a89014050830f0e0a80879aed5e3cd933e80205fe2e90963321251"), (measured, "2196746eb38b4421083321eacdc28725486dac2d5899f354b1ea8640c9001523")]:
        if hashlib.sha256("\n".join(names).encode()).hexdigest() != expected:
            raise ValueError("Published topic inventory or assessment eligibility changed")
    app = (ROOT / "app.js").read_text()
    for switch in ("GUIDED_CASE_PILOT", "HOME_STARTER_ENABLED"):
        if f"const {switch} = false;" not in app:
            raise ValueError(f"Unapproved pilot switch {switch}")
    if (ROOT / "offline-map.js").read_text() != offline_map(ROOT):
        raise ValueError("Stale offline release inventory")
    home = set("""index.html home.css home.js icon.svg apple-touch-icon.png
        fonts/manrope.woff2 fonts/spacegrotesk.woff2 fonts/italic.woff2
        fonts/manrope-OFL.txt fonts/spacegrotesk-OFL.txt fonts/newsreader-OFL.txt
        .nojekyll LICENSING.md README.md COVERAGE.csv CURRICULUM.md
        ASSESSMENT-QUALITY.md VERIFICATION.md ARCHITECTURE.md CHANGELOG.md CONTENT-ADAPTER.md""".split())
    names = set("""index.html style.css app.js catalog-worker.js topics.json icon.svg apple-touch-icon.png
        LESSON-AUDIT.csv icon-192.png icon-512.png manifest.webmanifest sw.js offline-map.js
        hallweng.manifest.schema.json hallweng_taxonomy.json vendor/js-yaml-LICENSE.txt
        vendor/marked-LICENSE.md content/apple-touch-icon.png""".split())
    for font in sorted(f for f in home if f.startswith("fonts/")):
        if (ROOT / font).read_bytes() != (REPO / font).read_bytes():
            raise ValueError(f"Study Hub must carry its own identical copy of {font}")
        names.add(font)
    # Preserve historical direct file URLs even outside the active catalog.
    names.update({"assets/jerwin-hallasgo.webp", "content/text.txt", "pdfs/test.txt"})
    names.update(f"content/skills/math/{n}.md" for n in (
        "01-functions", "02-quadratics", "03-systems-linear", "04-trigonometry", "05-limits-derivatives"))
    names.update(t[k] for t in topics for k in ("path", "pdf"))
    names.update(p.relative_to(ROOT).as_posix() for p in (ROOT / "guided-cases").glob("*.json"))
    for pkg, (version, digest) in PINS.items():
        name = f"vendor/{pkg}-{version}.min.js"
        if hashlib.sha256((ROOT / name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"Unexpected bytes in {name}")
        if online:
            check_advisories(pkg, version)
        names.add(name)
    # The only source of truth is the nested folder. Publish legacy direct
    # paths for existing downloads, bookmarks and already running old tabs.
    inventory = {name: REPO / name for name in home}
    for name in names:
        inventory["study-hub/" + name] = ROOT / name
        if name not in home and name not in {"sw.js", "offline-map.js", "manifest.webmanifest",
                                           "icon-192.png", "icon-512.png"}:
            inventory[name] = ROOT / name
    if destination:
        destination.mkdir(parents=True, exist_ok=False)
    for name, original in sorted(inventory.items()):
        src = original.resolve()
        if not src.is_relative_to(REPO) or src != original or not src.is_file():
            raise ValueError(f"Invalid release path {name}")
        if src.suffix not in {".png", ".pdf"} and SECRETS.search(src.read_bytes()):
            raise ValueError(f"Review possible credential in {name}")
        if destination:
            target = destination / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, target)
            if target.read_bytes() != src.read_bytes():
                raise ValueError(f"Staging mismatch for {name}")
    print(f"{len(inventory)} public files, {len(ids)} topics, {len(measured)} graded, both pilots off")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--online", action="store_true", help="Require a clean advisory response for both pins")
    parser.add_argument("--stage", type=Path, help="New directory for the deployment artifact")
    args = parser.parse_args()
    check(args.online, args.stage)
