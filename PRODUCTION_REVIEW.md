# KitePorch production review

18 December 2026 · [Baseline 6befd33](https://github.com/hallasgojerwinbagangan-bit/project-001/commit/6befd33b88976d94d88957331a40c9beff8e4032) · [Research ledger](RESEARCH_LEDGER.md) · [Study Hub](https://hallasgojerwinbagangan-bit.github.io/project-001/study-hub/)

## Ready with caveats

KitePorch can serve public, self-directed study with local progress. The tested build keeps all 144 topic IDs, 84 assessment-eligible topics, 144 companion PDFs and both disabled pilots. It prevents the reproduced overlapping-save overwrite, recovers from broken lesson requests and offers the print library without scripting. The biggest remaining release risk is that the public site can track branch changes separately from the verified-artifact workflow. Hosted response headers, real assistive technology, device-specific workflows and field performance still need independent checks. Avoid relying on a browser profile as the only copy of important records. This review covers a static learning site with no sign-in, backend, payments or institutional grade storage.

## What changed and why

Severity reflects potential loss of work or access first, then reading effort and visual polish. No unresolved critical defect was reproduced. Each range links to the paper-by-paper decisions. The latest commit links in the table identify code, including its generated digests and regression checks.

| Focus | Priority | Change and trade-off | Change set | Evidence |
| --- | --- | --- | --- | --- |
| 1 · Graphic design | Medium | Preserve the kite, printed-paper palette, illustration and familiar menu. Strengthen the heading, increase secondary type and align section controls. Use solid code surfaces, tabular figures and explicit labels on mobile. | [9015a73][reader] | [V01–V12, V17–V29][V], [A09, A19][A] |
| 1 · Graphic design | Low | Carry the dark foreground into the Book heading and wrap long Cram formulas. Keep PDF format labels together on narrow screens. | [0e7f7ee][paint], [c6edb30][label] | [V13–V16, V21][V], [A08–A10, A19–A20][A] |
| 2 · Production | High | Restrict scripts and network access on both entry pages, hash three inline bootstrap scripts, block inline event attributes and form submissions, limit framing of child documents, suppress referrers and keep the Markdown sanitizer and pinned local libraries. Permit inline styles for current rendering and data images only where used. | [fbd08ea][policy], [39f4aa8][speed] | [S01–S13][S], [T01–T05][T] |
| 2 · Production | Medium | Make every booklet discoverable by a plain link. Generate from the catalog, escape each title, check for drift at build time and leave all PDF downloads on demand. Existing topic fragments still share one HTML entry page. | [20468c3][directory] | [S11][S], [A03, A05, A11][A], [P11][P] |
| 3 · Functionality | High | Protect simultaneous saves before comparing potentially stale browser storage. A conflicting tab retains a separate recovery copy even if both tabs initially see empty records. This conservative policy can show an extra warning. Preserve the original transactions, older browser fallback and data format. | [b648778][race] | [T04, T07][T], [S05][S] |
| 3 · Functionality | High | Simulate a real 503 for the offline miss. Keep the policy enabled in automated tests. Observe the actual navigation before reading a restored session. | [fbd08ea][policy], [2287749][restore] | [T01–T06][T], [S04–S07][S] |
| 3 · Functionality | Medium | Distinguish empty or sanitized-away notes from a failed request. Offer a named shelf action for the former and retain the last good lesson and retry path for the latter. Add a working escape route when scripts fail. | [9015a73][reader], [20468c3][directory] | [A01–A07, A17][A], [T05–T06][T] |
| 4 · Reference lesson | Medium | Rewrite the explanatory body of one Programming lesson. Keep its metadata, assessments, topic route and print companion. Pin the old direct-download pair narrowly to respect the one-file scope. | [52a448b][lesson] | [L01–L27][L], [A11, A16][A], [P12][P] |
| 5 · Performance | Medium | Subset only fixed home lettering, overlap catalog fetch with script loading, defer two parsers on the plain Hub route and remove a measured loader shift. Keep the full reading font, worker, integrity checks, deep-link startup and offline shell. | [39f4aa8][speed], [0e7f7ee][paint] | [P01–P12][P] |
| 6 · Comfort and access | Medium | Make Light, Warm Paper and Dark persistent in the Hub. Use system preference initially, retain reduced motion, distinguish focus, and let a single Notes action restore Full mode and move focus past reference material. Provide focusable code and table regions. | [9015a73][reader], [0e7f7ee][paint] | [V08–V29][V], [A08–A20][A] |

## Measured results

### Loading and resource use

Five cold runs per page per build, median shown. [Measurement script](tools/measure.py) uses a fresh Chromium 131.0.6778.0 context, 390 × 844 CSS px, reduced motion, 80 ms simulated latency and 500,000 / 200,000 bytes per second down / up. The test serves uncompressed staged files over loopback. It blocks service workers to isolate initial route traffic. It samples through font readiness plus 650 ms and one scripted interaction per page. These are lab samples. There are no population percentiles or field INP measurements.

| Page | First contentful paint, ms | Largest contentful paint, ms | Recorded body bytes | Requests | Interaction sample, ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home | 455.5 → 412.5 | 455.5 → 412.5 | 131,508 → 78,027 | 7 → 7 | About 72 → 40 |
| Study Hub | 1,010.8 → 247.3 | 1,909.6 → 1,608.1 | 774,565 → 702,834 | 9 → 7 | Search 48 → 56 |
| Programming deep link | 887.4 → 239.1 | 2,098.3 → 2,050.6 | 775,996 → 783,747 | 10 → 10 | Theme 32 → 32 |

- **Home** saved 40.7% in the sampled load. The fixed lettering fonts together fell from 58,980 to 4,276 bytes. The full files stay available for existing clients. A smaller subset has a maintenance cost if the lettering changes.
- **Hub** saved 9.3% and two requests at entry. The catalog now overlaps startup, so earlier paint can include the loading state. Search was one 8 ms timing step slower. No speedup is claimed for search. Both parsers are still needed for a lesson. Service-worker installation can fetch them in the background, so these figures cannot be extrapolated to offline installation.
- **Programming** grew 7,751 bytes with the new material, styles, access and recovery code. This cost buys the worked example and safer behavior. Its median LCP difference is small relative to the observed spread. Observed layout-shift sums excluding recent input were about 0.00030 on home and 0 on both reader routes before and after. An intermediate reader build shifted by 0.00934, which led to the loader correction.
- **Build** took a median 1.221 → 1.122 seconds for five alternating pairs of local staging runs into empty directories, before the final label-only adjustment. Run times overlapped under shared load. There is no demonstrated build-time win. Complete staged size grew from 30,203,980 to 30,245,151 bytes including the final README and legacy copies. No site-wide bundler or new production dependency was introduced.

[Evidence for the measurement design][P]. To reproduce, use Node 24 and Python 3.12 with the pinned [test dependencies](tools/requirements.txt). Point CHROME_BIN at Chromium. Stage into a new directory each time. Use the same benchmark driver against both staged trees.

```sh
node --check home.js
for file in study-hub/app.js study-hub/sw.js study-hub/catalog-worker.js study-hub/offline-map.js
do
  node --check "$file"
done
git diff --check
node --test tools/*.test.cjs
python -B tools/check_content.py
python -B tools/release.py --online --stage _checked
export PAGES_DIR="$PWD/_checked"
python -B tools/browser_test.py
python -B tools/site_test.py
python -B tools/measure.py
```

### Usability and functional checks

| Area | Before | Verified result |
| --- | --- | --- |
| Study controls | Two Hub reading palettes, no direct Notes jump | Three choices, restored on reload. Enter from Quick moves to Full and focuses the heading below the sticky bar. Section targets are at least 44 × 44 CSS px. |
| Reading | Small metadata and long lines at wider sizes | Metadata 11 → 13 px at default size. Reading text 17–18 px with a 68ch cap, 1.75 line height and browser text-spacing overrides tested. Home uses its existing light paper or dark palette. |
| Contrast | Selected shelf control measured 4.47:1. An intermediate dark Book label measured 1.45:1. | Shelf control 5.30:1. Book uses its theme surface. The affected scans passed after correction. |
| Missing script or notes | No script-free PDF index. An empty render could leave no explanation. | 144 links grouped by subject with no automatic PDF downloads. Blank and stripped output show a heading and a working bookshelf control. |
| Competing saves | A controlled stale read replaced the first saved lesson with the second. | Normal and deliberately stale concurrent cases preserved both topic IDs. A persistent-profile test closed and restarted Chromium, then verified the separate recovery session. |

These are observed interface and test outcomes. No student outcomes, satisfaction, eye-strain reduction or human task times were measured.

- **Verification gate.** JavaScript syntax and whitespace checks, the content validator, staging, 24 Node tests, 33 browser tests and 36 staged-site tests passed on the final application build with Chromium 158. Online checks found no matching GitHub advisories for js-yaml 4.3.3 or marked 12.0.2 at check time. The online and regular stages matched byte-for-byte. The check covers those exact browser pins. It cannot establish the absence of unknown defects or audit every transitive development dependency.
- **Flow coverage.** Verified the sample order, quote and clipboard fallback, help and trust, site return, all three study areas, levels, bookshelf filters, search and history, topic deep links, modes, bookmarks, quiz and review, exam simulation, pack codes, progress export, import, undo and corruption handling. Checked privacy-sensitive diagnostics, reconnect, cache repair, bad digests, blocked storage, quota, competing tabs, prior release recovery and failed updates. See the [browser cases](tools/browser_test.py) and [staging cases](tools/site_test.py) for the executable assertions. The original offline test reached the worker's origin during emulated disconnection. A controlled origin failure now makes that path reproducible.
- **Scope.** The library audit checked all 144 topics and their companions, with zero runtime errors, missing PDFs or integrity failures. The content validator checked 451 A4 pages. A separate 320 px sweep visited five modes for every topic (720 views) before the reference edit. The changed lesson was then tested directly. Short or unfinished lessons are an expected authoring state.
- **Accessibility.** Checked layouts at 320, 390, 768, 820, 821, 1024, 1280, 1366 and 1440 CSS px across tests. Verified keyboard traversal, dialog return, drawer breakpoint changes, reduced motion and enlarged text. Axe 4.10.3 returned no violations for the selected A/AA rules across 24 width/theme/view combinations and 14 additional mobile states after fixes. A virtual screen reader and Chromium accessibility tree exposed the heading levels, code region, table headers, rows and recall control. These checks cannot certify WCAG 2.2 AA or replace real screen-reader speech and user trials.
- **Other engines.** Twelve targeted checks each passed on Playwright Firefox 153 and WebKit 26.5. The six Hub cases covered reader controls and missing notes, failure and retry, normal and delayed storage conflicts, quiz export/import and parser recovery. The six stage cases covered the script-free directory, keyboard receipt and home, menu focus, shelf sizes, Programming markup and script policy. The harness used each engine's own launcher. Firefox rejected Chromium's clipboard-read permission setup. Both non-Chromium runs used the app's manual-copy dialog with clipboard access disabled for the quiz transfer. Native clipboard permission UX remains untested there.
- **Published bytes.** For [the final application revision][label], ordinary and version-query HTTPS requests returned 200 and matching bytes for home HTML, home JS, the booklet index, Hub HTML, JS, CSS, catalog, offline map and Programming Markdown. All three HTML pages returned HSTS and a 600-second cache lifetime. These checks sampled nine paths. The entire 664-file artifact was verified during staging. Direct Chromium access could not validate the test environment's proxy certificate. For a separate smoke test, the host fetched the public responses over verified HTTPS and supplied them to Chromium with service workers blocked. Home → Hub → Programming → Notes reached the correct heading and final trace row, and the directory listed all 144 links. This does not test the browser's own TLS chain or a live offline upgrade.

## One lesson as a reusable reference

[Computer Programming · Loop counts and tracing](study-hub/content/bsie/programming.md) exercises the same YAML, recall markup, PDF, reader and assessment pipeline as other topics. It provides checkable state changes and two related counting rules, so it tests both prose layout and technical notation. Compare [the original](https://github.com/hallasgojerwinbagangan-bit/project-001/blob/6befd33b88976d94d88957331a40c9beff8e4032/study-hub/content/bsie/programming.md) with the [rendered lesson](https://hallasgojerwinbagangan-bit.github.io/project-001/study-hub/#topic=programming).

| What made the original harder to use | What the reference now demonstrates | Evidence |
| --- | --- | --- |
| Two H2s gave the right top level beneath the reader's H1. A heading scan could not locate a boundary check or distinguish fixed and changing row lengths. | Keep two H2s and use four task-specific H3s. Put the prediction before the worked answer. | [A16–A17][A], [L01–L04, L16, L18][L] |
| The two longest paragraphs packed together indices, totals, the invariant and incorrect guards. Learners had to hold earlier states in memory. | Shorten the longest prose paragraph from 59 to 36 whitespace-separated words. Separate the last read (2) from the exit index (3). Name the invariant and check one intermediate sum. | [L02, L05, L14, L19–L20][L] |
| Operator choices were spelled out in prose. With no code block, there was no way to compare guard, update and increment line by line. | Use a fenced C excerpt with matching inline names and a four-row trace immediately below. Keep the example as selectable text. There was no missing media asset to repair and a screenshot would duplicate the code. | [V10, V18, V29][V], [L15, L25–L26][L] |
| In the old rendered notes, a reader had no structural way to navigate across index and total values or to skip to a particular error. | Use three real column headers, labeled focusable regions and a list of specific guard mistakes. At 320 px, Enter on Notes reaches the heading, then Tab reaches code and the table. The last row reads Add 9, 3, 20. The existing recall button remains operable. | [A08, A11, A15–A17][A], [L11, L13, L19][L] |
| The variable-bound question was followed immediately by the solution. The surrounding text gave little guidance for choosing between a product and a sum. | Ask for a prediction, check the result, cover the table, then explain the rule. Compare six rows of three (18) with one through five (15). Explain why 25 fails and leave one independent review task. | [L06–L12, L17–L18, L21–L24, L27][L] |

**Apply this pattern.** Leave front matter, IDs and scoring untouched. State one checkable goal. Show the smallest complete example for that goal. Put the result next to it, label the error at its cause and end with a question the learner can answer unaided. Use tables for genuinely tabular state, give meaningful alternatives to necessary media, and let the reader supply the page title. Compile or work through examples before sealing. Inspect the rendered notes, keyboard order, text spacing, narrow layouts and companion separately.

**Scope and verification.** Only the canonical Programming lesson changed. Its YAML stayed byte-identical. A C11 harness compiled the excerpt with warnings as errors and obtained totals 0, 4, 11 and 20 at lengths 0–3. No invalid array read was run. All PDFs retain their earlier text. The original root download and root catalog remain a matching older pair on branch hosting. The verifier accepts that single pair only at the pinned digests. The staged artifact serves the current canonical version on both paths. A future edit beyond the pinned edition returns to normal synchronization. Review the companion and legacy paths together at the next authorized content revision.

## Research coverage

[108 distinct checked papers](RESEARCH_LEDGER.md) cover 13 security decisions, seven testing studies, 12 performance studies, 29 visual and interaction studies, 20 accessibility studies and 27 learning studies. Each entry includes a source link, title, authors, year, venue, finding and local decision. I opened each cited publisher, conference or arXiv record and checked its bibliographic fields. Of these, 81 are publisher or conference records and 27 are identified as arXiv versions. I used the available record and abstract for verification, without assuming every full text was accessible or every deposit peer reviewed. Unconfirmed candidates are excluded. Related findings from different populations informed what to test. They cannot establish an exact optimal font size or a learning gain for KitePorch.

Supporting implementation references are outside that count. They include [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Web Vitals](https://web.dev/articles/vitals), [Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html), [Web Locks](https://www.w3.org/TR/web-locks/), [CSP framing rules](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors) and [Google's JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

## Ranked residual risks

1. **High · Publishing and rollback.** The public site changed after pushes while the [workflow](.github/workflows/study-hub.yml) reserves its publish job for an owner dispatch tied to the current SHA. A successful verification job alone cannot enforce what is served. Configure the host to use only the verified artifact, require a passing check before merging and confirm rollback in a staging environment. Recover by publishing a reviewed forward revert as one complete release. Do not clear students' storage. [S07, S10][S] and [P12][P].
2. **Medium · Host security and privacy.** Sampled HTML had no HTTP CSP or X-Frame-Options response header. The meta policy blocks child frames but cannot forbid another site from embedding this site. Where supported, send the reviewed policy as a response header plus `frame-ancestors 'none'`, `X-Frame-Options: DENY` and `X-Content-Type-Options: nosniff`. Verify them on each HTML route. Inline style permission remains. Avoid hosting unrelated, less-trusted scripts on the same origin. [S01–S09, S12–S13][S].
3. **Medium · Progress.** Profile loss, eviction, quota exhaustion, older tabs and offline clients can still disrupt local saving. A lock reservation protects overlapping saves on Web Locks browsers. It cannot provide a cross-device backup or eliminate every stale read in an older engine. Keep exports private. Codes are readable. Displayed results are self-study aids. [T04, T07][T], [S05, S12][S].
4. **Medium · Human access and performance.** Test a physical Android phone with TalkBack, iOS VoiceOver, and a desktop screen reader with keyboard navigation. Include zoom, reflow, custom spacing, sustained dark and light reading, print and PDF accessibility. Compare field LCP, CLS and INP at the 75th percentile when adequate traffic is available. Local QA reports and error counts provide no remote incident alert. Use public synthetic availability checks without personal records. [A02, A04, A08–A13, A19–A20][A], [P01, P05, P09][P], [S12–S13][S].
5. **Low · Discoverability and editions.** The script-free catalog improves crawl paths to print resources. It does not give each hash-routed interactive lesson unique server HTML. Search ranking, indexing, font coverage after future copy changes and editorial synchronization need follow-up. The Programming PDF and root source mirror still reflect the previous edition. [P07, P11–P12][P], [A11][A].

## Manual pre-launch checks

- [ ] Confirm the intended domain, DNS records and TLS certificate. Check the canonical public base path, HTTPS redirects, manifest scope and existing shared links under `/project-001/`.
- [ ] Use the verified artifact as the Pages source. Check the exact revision, response headers and one offline upgrade on a new device. The static runtime requires no environment variables or client-side secrets. `CHROME_BIN` and `PAGES_DIR` are test settings. Keep publish permissions scoped to the workflow.
- [ ] Review ownership, print editions, dates, links and licenses. Keep both pilots disabled. Preserve intentional placeholders. Confirm the separate older Programming download is acceptable until the next content revision.
- [ ] Run the Study Hub's `?qa=1` library check on Wi-Fi. Test reading, quiz, recovery and manual export with disposable data and confirm a private backup can be restored. Record assistive-technology findings and configure availability alerts.

[policy]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/fbd08ea7d99127e11744ffdad5f8fe58e7954346
[speed]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/39f4aa84c7be3570041616a659f66874834a1f3c
[reader]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/9015a7338c48ee04392ecb090f0f205db904e309
[lesson]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/52a448b2aad26c5900e0cfce0d4512eeea8d73d4
[restore]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/2287749d73592de3bd9b022f23d71f092bfc68b8
[paint]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/0e7f7eebf54ef39f25303696d49b0a7ab473fe71
[directory]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/20468c39eb38c50237f216c7898a667b4e7ba127
[race]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/b6487783d047786c5603c21f099e230e41d9efd2
[label]: https://github.com/hallasgojerwinbagangan-bit/project-001/commit/c6edb301de6c1552a7a4c7cabc84345e79afb306
[S]: RESEARCH_LEDGER.md#security-integrity-and-private-diagnostics
[T]: RESEARCH_LEDGER.md#repeatable-functional-verification
[P]: RESEARCH_LEDGER.md#load-time-transfer-and-caching
[V]: RESEARCH_LEDGER.md#visual-hierarchy-typography-themes-and-touch
[A]: RESEARCH_LEDGER.md#accessible-navigation-and-recovery
[L]: RESEARCH_LEDGER.md#teaching-loop-tracing-recall-and-feedback
