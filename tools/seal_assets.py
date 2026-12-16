"""Update the four reviewed frontend hashes. Never run this in the verification job."""
import base64
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = {"style.css", "app.js", "vendor/js-yaml-4.3.3.min.js", "vendor/marked-12.0.2.min.js"}
PATTERN = re.compile(r'((?:src|href)="\./([^"?]+)(?:\?[^"]*)?" integrity="sha384-)([^"]+)"')


def sealed(root, html):
    names = [name for _, name, _ in PATTERN.findall(html)]
    if len(names) != len(FILES) or set(names) != FILES:
        raise ValueError("Expected exactly the four pinned local assets")

    def replace(match):
        data = (root / match[2]).read_bytes()
        digest = base64.b64encode(hashlib.sha384(data).digest()).decode()
        return match[1] + digest + '"'

    return PATTERN.sub(replace, html)


if __name__ == "__main__":
    page = ROOT / "index.html"
    page.write_text(sealed(ROOT, page.read_text(encoding="utf8")), encoding="utf8")
