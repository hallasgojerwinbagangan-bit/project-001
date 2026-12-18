"""Generate the script-free booklet directory from the checked Hub catalog."""
from html import escape
import json
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]


def render(topics):
    parts = ['''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'">
  <meta name="referrer" content="no-referrer">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Find printable KitePorch lesson PDFs by subject in Academics, Skills and Business. No account or JavaScript needed.">
  <title>Lesson PDFs by subject · KitePorch</title>
  <link rel="icon" href="./icon.svg">
  <style>
    :root{color-scheme:light dark;--paper:#faf6ea;--ink:#17392f;--link:#983015;--line:#cdcdbd}
    @media(prefers-color-scheme:dark){:root{--paper:#11231f;--ink:#f4f4e7;--link:#ffac83;--line:#506a60}}
    body{max-width:56rem;margin:auto;padding:0 clamp(1rem,5vw,3rem) 4rem;background:var(--paper);color:var(--ink);font:1.05rem/1.55 system-ui,sans-serif;overflow-wrap:anywhere}
    header,nav{display:flex;align-items:center;gap:.25rem 1.2rem;flex-wrap:wrap}
    header{padding:1rem 0;border-bottom:1px solid var(--line);justify-content:space-between}
    header a:first-child{color:var(--ink);font-size:1.25rem;text-decoration:none}
    img{margin-right:.5rem}
    h1,h2,h3{line-height:1.18;letter-spacing:-.025em;text-wrap:balance}
    h1{font-size:clamp(2.15rem,6vw,3.6rem);margin:2.5rem 0 1rem}
    h2{border-top:2px solid var(--ink);padding-top:1rem;margin:2.75rem 0 1rem;font-size:1.8rem}
    h3{margin:1.75rem 0 .5rem}
    p{max-width:60ch}
    a{display:inline-flex;align-items:center;min-height:44px;font-weight:650;color:var(--link);text-underline-offset:.19em}
    a:focus-visible{outline:3px solid currentColor;outline-offset:3px}
    ul{list-style:none;padding:0}
    li{border-top:1px solid var(--line);padding:.25rem 0}
    li a{color:var(--ink);width:100%;justify-content:space-between;gap:1rem}
    li a::after{content:"PDF";flex:none;white-space:nowrap;font-size:.8rem;color:var(--link);letter-spacing:.04em}
  </style>
</head>
<body id="top">
<header><a href="./"><img src="./icon.svg" width="32" height="32" alt="">KitePorch</a><a href="./study-hub/">Open Study Hub</a></header>
<main>
<h1>Lesson PDFs by subject</h1>
<p>Choose a title to open its printable booklet. You need a connection to download it. Save a copy to read offline.</p>
<nav aria-label="Jump to a collection"><a href="#academics">Academics</a><a href="#skills">Skills</a><a href="#business">Business</a></nav>''']
    for pillar in ('academics', 'skills', 'business'):
        entries = [entry for entry in topics if entry['pillar'] == pillar]
        parts.append(f'<section><h2 id="{pillar}">{pillar.title()} ({len(entries)})</h2>')
        for subject in sorted({entry['subject'] for entry in entries}, key=str.casefold):
            parts.append(f'<h3>{escape(subject)}</h3><ul>')
            for entry in entries:
                if entry['subject'] == subject:
                    href = './study-hub/' + quote(entry['pdf'])
                    parts.append(f'<li><a href="{href}">{escape(entry["title"])}</a></li>')
            parts.append('</ul>')
        parts.append('<a href="#top">Back to top</a></section>')
    parts.append('</main></body></html>')
    return '\n'.join(parts) + '\n'


if __name__ == '__main__':
    entries = json.loads((ROOT / 'study-hub/topics.json').read_bytes())
    (ROOT / 'booklets.html').write_text(render(entries), encoding='utf-8')
