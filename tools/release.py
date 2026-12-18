"""Verify the runtime inventory and optionally stage the exact files for Pages."""
import argparse
import hashlib
import json
import re
import shutil
from booklet_index import render as booklet_index
from seal_assets import offline_map, policy, sealed
from pathlib import Path
from tempfile import NamedTemporaryFile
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


def legacy_downloads(repo, names, sync=False):
    """Verify branch mirrors, including the single pinned historical edition."""
    mirrors = []
    # On branch-based hosts the old Programming download and its catalog
    # remain a consistent snapshot. Staging always publishes current bytes
    # at both URLs. Reject any third version of the archived lesson.
    old_path = "content/bsie/programming.md"
    old_digest = "2cc9fb9e87028a977881d79d1bf399aa9fd509b1d7c73e41ab44117fc4d9a55a"
    legacy_path = repo / old_path
    current_digest = "0680564ce8b598ec4b5cba66fd9e8a0716de16d39ad246ba5ee73df351f4c7c0"
    current_path = repo / "study-hub" / old_path
    historical = (old_path in names and legacy_path.resolve() == legacy_path
                  and current_path.resolve() == current_path and current_path.is_file()
                  and hashlib.sha256(current_path.read_bytes()).hexdigest() == current_digest
                  and legacy_path.is_file()
                  and hashlib.sha256(legacy_path.read_bytes()).hexdigest() == old_digest)
    for name in sorted(names):
        if name not in {"topics.json", "catalog-worker.js", "assets/jerwin-hallasgo.webp"} and not name.startswith(("content/", "pdfs/")):
            continue
        rel = Path(name)
        src, target = repo / "study-hub" / rel, repo / rel
        if (rel.is_absolute() or ".." in rel.parts or src.resolve() != src or not src.is_file()
                or target.resolve() != target or (target.exists() and not target.is_file())):
            raise ValueError(f"Unsafe legacy download path {name}")
        mirrors.append((src, target))
    for src, target in mirrors:
        expected = src.read_bytes()
        if historical and target == legacy_path:
            continue  # verified by digest above
        if historical and target == repo / "topics.json":
            catalog = json.loads(expected)
            entry = next(item for item in catalog if item["path"] == old_path)
            entry["sha256"] = old_digest
            expected = json.dumps(catalog, ensure_ascii=False, separators=(",", ":")).encode()
        if sync and (not target.exists() or target.read_bytes() != expected):
            target.parent.mkdir(parents=True, exist_ok=True)
            # Replace a generated file without writing through a hard link.
            with NamedTemporaryFile(dir=target.parent, delete=False) as out:
                out.write(expected)
            tmp = Path(out.name)
            tmp.chmod(0o644)
            tmp.replace(target)
        if not target.is_file() or target.read_bytes() != expected:
            raise ValueError(f"Missing or stale {target.relative_to(repo)}. Run python -B tools/release.py --sync-legacy")
    return len(mirrors)


def check(online, destination, sync_legacy=False):
    topics = json.loads((ROOT / "topics.json").read_bytes())
    ids = sorted(t["id"] for t in topics)
    measured = sorted(t["id"] for t in topics if t["capabilities"]["assessments"])
    for names, expected in [(ids, "c8f92da874a89014050830f0e0a80879aed5e3cd933e80205fe2e90963321251"), (measured, "2196746eb38b4421083321eacdc28725486dac2d5899f354b1ea8640c9001523")]:
        if hashlib.sha256("\n".join(names).encode()).hexdigest() != expected:
            raise ValueError("Published topic inventory or assessment eligibility changed")
    home_html = (REPO / "index.html").read_text()
    hub_html = (ROOT / "index.html").read_text()
    if policy(home_html) != home_html or sealed(ROOT, hub_html) != hub_html:
        raise ValueError("Review script policy and integrity hashes before staging")
    app = (ROOT / "app.js").read_text()
    for switch in ("GUIDED_CASE_PILOT", "HOME_STARTER_ENABLED"):
        if f"const {switch} = false;" not in app:
            raise ValueError(f"Unapproved pilot switch {switch}")
    if (ROOT / "offline-map.js").read_text() != offline_map(ROOT):
        raise ValueError("Stale offline release inventory")
    if (REPO / "booklets.html").read_text(encoding="utf-8") != booklet_index(topics):
        raise ValueError("Stale booklet index. Run python -B tools/booklet_index.py")
    home = set("""booklets.html index.html home.css home.js icon.svg apple-touch-icon.png
        assets/print-cat-324.avif assets/print-cat-432.avif assets/print-cat-648.avif assets/print-cat.jpg
        fonts/manrope.woff2 fonts/spacegrotesk.woff2 fonts/italic.woff2
        fonts/manrope-OFL.txt fonts/spacegrotesk-OFL.txt fonts/newsreader-OFL.txt
        .nojekyll LICENSING.md README.md COVERAGE.csv CURRICULUM.md
        ASSESSMENT-QUALITY.md VERIFICATION.md ARCHITECTURE.md CHANGELOG.md CONTENT-ADAPTER.md""".split())
    names = set("""index.html style.css app.js catalog-worker.js topics.json icon.svg apple-touch-icon.png
        LESSON-AUDIT.csv icon-192.png icon-512.png manifest.webmanifest sw.js offline-map.js
        hallweng.manifest.schema.json hallweng_taxonomy.json vendor/js-yaml-LICENSE.txt
        vendor/marked-LICENSE.md content/apple-touch-icon.png""".split())
    # The two display faces only render fixed lettering in Study Hub.
    subsets = {
        "fonts/italic.woff2": "5674c05226fc0afbcba6cc7145b54d039bb7af14fce16e331b9aa6be30371174",
        "fonts/spacegrotesk.woff2": "23b87c014099b7ddc7362057e803ab90b2bb01d6b5b4aeea3c4bf449c5f4efe8",
    }
    for font in sorted(f for f in home if f.startswith("fonts/")):
        expected = subsets.get(font) or hashlib.sha256((REPO / font).read_bytes()).hexdigest()
        if hashlib.sha256((ROOT / font).read_bytes()).hexdigest() != expected:
            raise ValueError(f"Check Study Hub font or license {font}")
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
    # Home-only fixed lettering. Keep these separate from the Hub font inventory.
    home.update({"fonts/home-italic.woff2", "fonts/home-display.woff2"})
    # The only source of truth is the nested folder. Publish legacy direct
    # paths for existing downloads, bookmarks and already running old tabs.
    inventory = {name: REPO / name for name in home}
    for name in names:
        inventory["study-hub/" + name] = ROOT / name
        if name not in home and name not in {"sw.js", "offline-map.js", "manifest.webmanifest",
                                           "icon-192.png", "icon-512.png"}:
            inventory[name] = ROOT / name
    for name, original in sorted(inventory.items()):
        src = original.resolve()
        if not src.is_relative_to(REPO) or src != original or not src.is_file():
            raise ValueError(f"Invalid release path {name}")
        if src.suffix not in {".png", ".pdf"} and SECRETS.search(src.read_bytes()):
            raise ValueError(f"Review possible credential in {name}")
    count = legacy_downloads(REPO, names, sync_legacy)
    if destination:
        destination.mkdir(parents=True, exist_ok=False)
        for name, src in sorted(inventory.items()):
            target = destination / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, target)
            if target.read_bytes() != src.read_bytes():
                raise ValueError(f"Staging mismatch for {name}")
    print(f"{len(inventory)} public files, {count} legacy downloads, {len(ids)} topics, {len(measured)} graded, both pilots off")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--online", action="store_true", help="Require a clean advisory response for both pins")
    output = parser.add_mutually_exclusive_group()
    output.add_argument("--sync-legacy", action="store_true", help="Refresh generated root downloads after editing Study Hub")
    output.add_argument("--stage", type=Path, help="New directory for the deployment artifact")
    args = parser.parse_args()
    check(args.online, args.stage, args.sync_legacy)
