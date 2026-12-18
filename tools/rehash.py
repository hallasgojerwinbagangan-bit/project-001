"""Refresh the manifest hashes in a reviewed checkout. This is a maintainer utility."""
from pathlib import Path
import hashlib
import fitz
import json
import re

root = Path(__file__).resolve().parents[1] / 'study-hub'
manifest = root / 'topics.json'
app = root / 'app.js'
data = json.loads(manifest.read_bytes())
seen = set()
for item in data:
    slug = item['id']
    if slug in seen or not re.fullmatch('[a-z0-9]+(-[a-z0-9]+)*', slug):
        raise ValueError('Invalid ID ' + slug)
    seen.add(slug)
    for field, dest, folder, suffix in [('path','sha256','content','.md'),('pdf','pdf_sha256','pdfs','.pdf')]:
        file = (root/item[field]).resolve()
        if not file.is_relative_to(root/folder) or file.suffix != suffix:
            raise ValueError('Invalid path ' + str(file))
        item[dest] = hashlib.sha256(file.read_bytes()).hexdigest()
        if field == 'pdf':
            item['pdf_bytes'] = file.stat().st_size
            with fitz.open(file) as book:
                item['pdf_pages'] = book.page_count
raw = json.dumps(data, ensure_ascii=False, separators=(',',':')).encode()
digest = hashlib.sha256(raw).hexdigest()
source, changed = re.subn("const manifestHash='[0-9a-f]{64}'", "const manifestHash='"+digest+"'", app.read_text(encoding='utf-8'))
if changed != 1:
    raise ValueError('Check the manifest digest declaration before updating')
manifest.write_bytes(raw)
app.write_bytes(source.encode())
print(len(data), 'entries checked', digest)
