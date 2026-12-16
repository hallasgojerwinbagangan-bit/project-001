# HALLWENG · 2026.12.16-r4b

A free, static study site for phones and desktop browsers. Start with a subject or use the search box to find a concept, a study group or an action. No account, server application, installation or payment is required.

## Reading depth and limits

All 144 published IDs have companion PDFs, at least six key terms and revised teaching material. The 25 lessons meeting the 1,500-instructional-word editorial threshold include 15 extended original foundation lessons, three extended English readings, six extended Socialism and Economics readings, and the extended Reputation and strategic boundaries guide. The remaining 119 lessons are below the threshold. This is an interim curriculum release and the full library depth target remains open.

See [the per-lesson audit](LESSON-AUDIT.csv), [test notes](VERIFICATION.md) and [the curriculum map](CURRICULUM.md). No assessment completion constitutes a credential or an official exam prediction.

## Publish the site

1. Keep a release branch and export local study progress before switching versions. The pre-r4 branch is `backup/pre-astra-deep-rewrite`.
2. Publish the repository root from the selected GitHub Pages branch. Include the hidden .nojekyll and .gitattributes files. Avoid adding a second HALLWENG subdirectory.
3. Publish the release together. The manifest and lesson files are checked against SHA-256 hashes. A partial upload can block a lesson or the catalog.
4. Visit the HTTPS address. Test the three pillars, then open #topic=production-planning in a fresh tab. Reload should return to the three-pillar greeting. Test #topic=skills-english-grammar-for-clear-meaning for the exception to ungraded Skills.
5. Add ?qa=1 to the site URL, expand Pilot QA and choose Check library. This optional diagnostic downloads all lesson text and checks companion headers. Run it on Wi-Fi. Export its report before clearing the tab.

Local preview from this directory uses `python -m http.server 8000 --bind 127.0.0.1` and http://127.0.0.1:8000/. Use HTTPS for remote phones. Opening index.html directly from the file manager will not run the fetch and integrity workflow. The two CDN libraries require connectivity on a cold load.

## Student guide

- On a phone, open the menu to browse the shelf. On a larger display, the sidebar opens by default. The study-level filter applies to the academic shelf. Search and review work across levels.
- Choose Full Reader, Quick Review, Flip Cards, Cram Mode or Book. Book offers a printable companion after a header check. If a server fails to respond, use Retry booklet. A PDF can also be opened directly from the pdfs folder without running the site.
- Use the top search box, Ctrl/Cmd+K or slash. Try “takt”, “ppc”, “exam”, “English practice group”, “review plan”, “impact” or “restore”. Commands that require an open topic appear inside the reader.
- Review Plan uses item history to recommend what to study. A mixed timed drill has six questions and no score penalty. Complete any pending diagnosis before leaving a batch if you want the level to unlock.
- In the menu, export progress before leaving a shared device. An import replaces local progress after saving one previous snapshot. Restore is available in the same menu. The Trust Charter offers a confirmed local data reset.
- A study pack is a selection of topics. Create a code in the Impact Ledger and open it through the menu. Score sharing is optional. A pack does not import scores. Use Share to pass a public link through the device share sheet or copy it into Messenger, Viber or Discord.

## Scope

The release contains 81 Academic topics, 30 Skills lessons and 33 Business lessons. Only the three English Skills lessons and Academics have assessment. Each of the 144 lessons has a black-and-white PDF. This is a review library with focused lessons. A semester course usually has many additional units and outcomes.

Consult CURRICULUM.md for scope, VERIFICATION.md for tested behavior, COVERAGE.csv for counts, CONTENT-ADAPTER.md for editing and ARCHITECTURE.md for design decisions and risks. Review LICENSING.md before redistributing the material.

## Deployment address and privacy

The supplied public GitHub Pages address remains in social metadata, copied URLs, linked booklet footers and QR codes. The printed link label uses the topic ID. That address contains the repository owner's username. Normal deep links use the installed site root. Regenerate PDF links and change the social metadata if the public address changes. The UI uses HALLWENG as the editorial label. The source license retains attribution.

Progress codes are readable Base64, not secrets. Hosting and CDN providers can see routine requests. The app has no identity fields, ad integration or remote progress service. Local browser storage can be cleared by browser policy. Keep a separate backup.
