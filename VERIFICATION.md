# HALLWENG Imprint · Step 4 · 17 December 2026

This branch is a candidate for independent review. The following record supersedes the older status notes for this branch only. No release approval is implied.

## Reproduce the checks

Use a clean checkout, Node 24, Python 3.12 and an isolated browser profile.

```sh
python -m pip install -r tools/requirements.txt
python -m playwright install chromium
node --check home.js
node --check study-hub/app.js
node --check study-hub/catalog-worker.js
node --check study-hub/sw.js
node --check study-hub/offline-map.js
node --test tools/*.test.cjs
python -B tools/check_content.py
python -B tools/browser_test.py
python -B tools/release.py --online --stage _site
python -B tools/site_test.py
```

The browser suite can use installed Chrome instead by setting CHROME_BIN to the executable. The stage directory must be new. Do not commit it. Run `python -B tools/seal_assets.py` after authorized edits to a pinned file. Read the actual diff before accepting new hashes. Change the release marker in HTML, CSS, JavaScript and the two asset URLs together for the next release. Never recompute hashes to make a failed verification pass without explaining the byte changes.

## Current branch evidence

Production reference and recovery branch `backup/before-imprint-59aaf23` both pointed to `59aaf23dd792ba114e37ffbc0b2f6fc694c7e309` at preflight. The prior repair is preserved at `backup/study-hub-r4g-6ef2591`. These are code snapshots. They cannot recover an individual browser's erased records.

- 14 Node checks, 24 Chrome checks and 8 staged-site checks passed locally. The first browser suite bypasses service workers so corrupt responses reach the loader. The staged suite enables them. It checks both entry points, old links and downloads, actual offline reload, unavailable lessons, reconnection, cache repair, a broken upgrade and a simulated rollback to the staged release after an older tab closes.
- With one tab running the old profile release at the root, a second tab completed the Functions quiz through the new interface and closed. The older tab then bookmarked Quadratics. Its write lost the score from the old record. Selecting the protected version in the new Hub restored the 100% score, bookmark and level 2. This was a disposable local test. There is no estimate of affected students.
- All 144 source lessons, 144 PDFs and 451 PDF pages passed the content and digest checks. The staged browser scan reported zero missing or unconfirmed PDF headers, failed lessons, assessment gaps or runtime errors. All 84 graded IDs remained eligible. This does not certify individual answer accuracy.
- The catalog, content, PDFs, profile assets and guided-case files match the Git objects on the reference commit byte for byte. The historical js-yaml 4.1.0 script is deliberately absent. Its old integrity pin cannot accept the 4.3.3 replacement. In a separate local trial, an old root document served once against the staged site displayed the earlier mixed-release warning. Using **Reload website files** opened the correct Functions lesson under study-hub. No browser data was cleared.
- GitHub advisory checks for the two pinned runtime libraries and the release inventory's credential patterns passed locally. These checks do not prove absence of every security issue.
- The two landing screens passed automated axe checks at 320, 390, 820 and 1320 CSS pixels. Reviewed keyboard navigation and dialog dismissal, focus return, reduced motion and blocked homepage script behavior. Physical Android and iOS shortcuts, TalkBack, VoiceOver, full manual WCAG 2.2 AA and field data remain open.

### Current phone simulation

Lighthouse 13.8.0 ran three cold mobile simulations per page on a local gzip server under the project path. Settings were 150 ms RTT, 1,638.4 kbps and 4× CPU slowdown. Values show the median with range where useful.

| Page | LCP seconds | Total blocking time ms | Maximum CLS |
|---|---|---|---|
| Imprint | 0.75 (0.75–0.76) | 0 | 0.0003 |
| Study Hub | 2.04 (2.01–2.06) | 42 (0–76) | 0 |
| Functions | 2.01 (2.01–2.01) | 129 (106–146) | 0 |

This is a lab result. Real visitor INP and 75th percentile metrics are unknown. No analytics were added. The independent reviewer should compare against the profile reference above, including both legacy builds, repeat the phone and rollback checks and review the publishing controls below. The owner selected Imprint. The Leaf trademark screen is still preliminary.

## Historical evidence for the earlier reliability branch only

- Production reference at audit time was `7b808e34f335fb5c3ba9059395fab5f658f846a1`. The pre-edit recovery branch is `backup/study-hub-before-reliability-7b808e3`. Its tree is `dec7686ccdaf78178c5c54b0b9a155d141359aa8`.
- Local checks passed 14 Node tests and 19 Chrome tests. The additional browser cases include simultaneous saves, an old tab after import, invalidated previews, quota failure, a retired checklist, keyboard focus, five modes at five widths, a real printed PDF, a quiz transfer, a damaged catalog and a second refresh after retry. A deliberate stale asset never enabled progress writes. Persistent failure kept a retry control.
- All 144 lesson files and 144 companion PDFs passed integrity checks. The browser scan found no failed lessons, assessment gaps or unconfirmed PDF headers. There are 84 measured topics and 451 A4 pages. The optional 1,500-word editorial target remains unmet by 123 lessons. Independent subject accuracy and learner retention need separate study.
- The js-yaml 4.3.3 npm tarball matched its registry SHA-512. Parsed outputs for all 144 files matched 4.1.0, with identical license text. GitHub Advisory Database queries for the exact npm versions returned five entries for 4.1.0 and zero for 4.3.3 and Marked 12.0.2 on the test date. The release check repeats both current queries. Advisory and credential-pattern screens have limited coverage.
- On the unpublished branch, workflow run `49927646640` failed the intentional release-marker mismatch. The upload and deployment steps did not run. Restoring the exact previous tree `e761ad8d787b28bd684b388c85dadaf19985547d` produced successful run `49927693326`, also without publishing. This demonstrates the verification failure and recovery paths. The owner-only deployment path remains unexecuted.
- axe-core 4.14.1 reported no automated violations in 11 sampled states at 390 and 1280 CSS pixels. Keyboard opening and dismissal of the mobile drawer were checked at 320, 390 and 820 pixels. Manual assistive technology testing, physical phones, native share, Safari and Firefox remain open. This sample cannot establish WCAG 2.2 AA conformance.

### Historical phone lab results

Lighthouse 13.8.0 and Chrome 151 ran three times per route on a local, gzip-compressed static server at the project subpath. Mobile simulation used a 412 × 823 viewport, 150 ms latency, 1,638 kbps and 4× CPU slowdown. The table shows medians and ranges. The original plain, uncompressed test server sent over 600 KB on a lesson and gave roughly 4.3 seconds LCP. Compression matters. Check actual Pages responses before accepting production performance.

| Page | LCP in seconds | Total blocking time in ms | CLS |
|---|---|---|---|
| Home | 2.01 (1.98–2.03) | 61 (21–70) | 0 |
| Functions | 2.01 (1.93–2.05) | 177 (127–232) | 0 |

The slowest blocking-time sample warrants a real-phone check. Lab blocking time does not measure field INP. No visitor tracking was added. Production 75th percentiles remain unknown.

## Owner controls and rollback

1. Before merging, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Leaving Pages on automatic branch publishing could release a merge outside this workflow.
2. Protect **main** under **Settings → Branches** or a ruleset. Require a pull request and **Study Hub verification**. Apply checks to administrators and keep force pushes off. The owner should retain deployment authority. A fresh reviewer can review without repository write access.
3. Under **Settings → Environments → github-pages**, restrict deployment to main. Add the owner as required reviewer. A sole owner who also starts deployments must be able to approve that run. Test these settings before relying on them.
4. Review the exact final tree independently. Recheck manual accessibility, speed, storage recovery and device behavior. Only after explicit owner approval, the owner can run **Actions → Study Hub → Run workflow** on main with the full approved main SHA. Pull requests and pushes run tests only. The workflow checks the current main SHA again before deploying the verified artifact. Check the resulting Pages URL, lesson links, restore and Book.
5. If live checks fail, pause further releases. Follow the nested worker rollback instructions in [Architecture](ARCHITECTURE.md). Use a new branch and a reviewed revert of the faulty change, keeping later unrelated commits and all student storage. Restore a previously verified runtime and its matching hashes together. Keep the release workflow and current security checks. Never force-push, downgrade a storage schema, or overwrite a newer record to restore an older UI. If the old runtime cannot read the newer record safely, ship a forward repair instead. Recheck the resulting revision and obtain rollback approval before manual publication.

## Independent review request

Compare the proposed branch against the profile reference at the start of this record in a fresh, read-only session. Reproduce the commands and failures independently. Check alias collisions, preservation of previous snapshots, disabled storage, stale tabs, quiz unlocks, recovery after two reloads, keyboard focus and release authorization. Confirm unchanged lesson IDs, eligibility, print files and pilot switches. Return PASS, FAIL or NOT EXECUTED per check with evidence and release blockers. Do not edit, merge, deploy or change settings.

## Decision references

- WHATWG, 2026, [Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html) and W3C, accessed 2026, [Web Locks](https://www.w3.org/TR/web-locks/). The failing two-tab example motivated serialized writes and preservation of conflicts.
- Fielding, Nottingham and Reschke, 2022, [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html#section-2) and MDN contributors, 2026, [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching). Changing only the document address left the cached stylesheet intact. The retry test covers the replacement asset URLs.
- js-yaml maintainers, [2025](https://github.com/nodeca/js-yaml/security/advisories/GHSA-mh29-5h37-fv8m) and [2026](https://github.com/nodeca/js-yaml/security/advisories/GHSA-52cp-r559-cp3m), and Snyk, accessed 2026, [4.1.0 version report](https://security.snyk.io/package/npm/js-yaml/4.1.0). Snyk is a commercial index that can include the same upstream reports. Parser equivalence was tested locally.
- GitHub, accessed 2026, [custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [deployment environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments). Owner approval is a project rule. The live configuration still requires verification.

---

# r4b verification record

This report covers the release files in a local Linux test environment. It does not certify the live deployment or the accuracy of every teaching claim. The comparison point is Git commit `077b53fce3df4843f43135378dc2fecb8cce31a2`.

## Content and coverage

All 144 published lesson paths and 144 PDF paths were retained. The 81 Academic and three English Skills lessons use measured readers. The remaining 27 Skills and 33 Business guides are ungraded. The 15 original IDs retain the exact 10, 15 and 12 study-level memberships. Across all Academics the corresponding overlapping counts are 49, 38 and 16. CURRICULUM.md gives the subject inventory.

LESSON-AUDIT.csv records 76,581 instructional words before and 97,974 after, and 371 glossary entries before and 938 after. Word totals exclude the question bank. We removed repeated generic objectives and examples. Thirty-two readings became shorter by this measure. The three prohibited objective patterns did not appear in the 144 revised files. Twenty-four lessons reach 1,500 words. The remaining 120 fall below the target. A focused guide is not an entire semester or an official examination syllabus.

COVERAGE.csv lists the per-topic Level 1 counts. For 84 measured topics the quiz selections reached 10 easy multiple choice, 20 medium multiple choice plus 5 identification, and 30 hard identification, totaling 5,460 slots. The source banks contain 5,638 quiz items and 286 worked problems. The original authored quiz and worked-problem arrays compare equal after parsing. Ten rounds rotate a finite bank. These counts include variations and repeated retrieval. They do not establish ten independent exams or external answer verification.

## Executed checks

| Area | Observed result |
|---|---|
| Code | Node syntax checks on both scripts. Seven Node regression groups passed, including unit prefixes, negative values, factorials, aliases, nested imports, quota errors, route selection, queue failures, booklet states and cached search. |
| Content | JSON Schema, hashes, identity and policy fields, prerequisite ordering and lesson paths checked. SHA-384 matched the downloaded CDN scripts. Independent evaluation matched 4,225 numerical answer keys to their stored arithmetic model. This cannot test the model’s domain assumptions. |
| Booklets | 144 files and 450 A4 pages. Checked glossary terms, section headings, black text, text bounds, extractable text and footer images. Inspected sample pages of the market structure, supply and demand, socialist traditions, quadratic and English comprehension booklets. |
| Browser | Playwright ran Chromium 131 on Linux. Local requests used a GitHub Pages-style subpath and downloaded CDN scripts supplied to the browser at their expected URLs. Pilot QA found no missing PDF headers, failed lessons, count gaps or runtime exceptions in its completed scan. |
| Assessment | An in-memory test harness checked 7,560 mode, level and difficulty combinations with 71,760 item appearances, including repeats. Checked the quiz trigger on every reader and compared it with the capability rule. A completed 10/10 attempt persisted its Level 2 unlock. Tested English review persistence, retake, diagnosis and a timed mixed drill. |
| Layout | All 144 full readers checked for width overflow at 320, 390, 820, 821 and 1280 CSS pixels. Quick Review, Flip Cards and Cram transitions checked at 320. Emulated touch through 820 and desktop interaction above the breakpoint. No visible sampled mobile button, select or summary below 44 by 44 pixels in the sampled states. The ungraded Socialism reading also traversed all five modes including Book at five widths. |
| Recovery | Checked fresh links, historic aliases, unknown IDs, rapid navigation, reload to greeting, no initial lesson-body fetch, delayed Book loading, missing booklet state, legacy import and rollback, forced storage failure, malformed and cyclic YAML, Markdown filtering, corrupt content and retry. The deliberately modified CDN script was rejected by browser integrity enforcement and the page offered reload. This negative test produces an expected browser diagnostic. |
| Print | Chromium generated full and compact output for Functions. Extracted text contained the expected heading differences. This cannot establish physical print quality. |

## Book checks on slow connections

An earlier reader could show a temporary problem as a missing file. In Chromium a successful worker HEAD request could also end with a canceled request event. Reproduced the event using a local HTTP server and the Quadratics PDF. With the revised worker, that request returned HTTP 200 and the browser recorded no failed requests. In a separate test at 320 pixels, the same lesson received a simulated 503 response, a 200 HTML response, a 404 response and a valid PDF header. Only the 404 displayed the missing message. The final retry enabled the correct link. A second visit to Book reused the positive result. These tests do not predict every mobile connection.

The two additional economics cases were checked against their arithmetic using exact fractions and direct calculations. They are fictional, including all quoted prices and order volumes.

## Remaining work

Physical Android and iOS devices, Safari, Firefox, keyboard and assistive technology review, low-memory long sessions, print and photocopy output, QR scanning, native sharing and clipboard permissions require manual checks. Monitor cache freshness under real GitHub Pages and CDN delivery. Any public GitHub Pages link necessarily exposes its public host. Local data can be lost through device cleanup or storage policy. Keep an export. Before calling the curriculum complete, extend the shorter readings and review the independent exercises and alignment with subject specialists.

## Curriculum pilot HW-CURR-001 — local candidate

Verified on 2026-12-16 19:03 PHT in a clean, isolated checkout of main at baseline `baf54af7c8dd67bb680d9ff0508605e56689ea0c`. Remote main matched the baseline. Candidate topic `skills-laws-of-power-reputation-and-strategic-boundaries` expanded from 160 to 1,939 instructional words. The six glossary terms remain in their original order. The 11-minute study estimate is editorial. The library totals 99,753 instructional words and 938 glossary entries. There are 144 lessons, including 84 measured lessons. Of those 144, 25 meet the 1,500-word threshold, and 119 remain below it (53 ungraded guides and 66 Academic reviews).

| Check | Local result |
|---|---|
| Baseline and integrity | Verified all 144 Markdown files and all 144 companion PDFs against their baseline digests before editing. The ordinary content checker verified the JSON schema, catalog digest, lesson and PDF digests, assessment policy and audit counts for the candidate. |
| Runtime and content | `node --check app.js`, `node --check catalog-worker.js`, `node --test tools/core.test.cjs`, `python -B tools/check_content.py` and `git diff --check` exited 0. All seven Node test groups passed. |
| Strict global depth | `python -B tools/check_content.py --require-depth` exited 1 with “Editorial target outstanding. See LESSON-AUDIT.csv.” The 119 remaining readings account for the expected incomplete-library result. |
| Browser reader and routing | Sandboxed headless Chromium 151.0.7922.34 passed Full Reader, Quick Review, Flip Cards, Cram Mode and Book at 320, 390, 820, 821 and 1280 CSS pixels in an isolated local subdirectory. The checks covered overflow, controls, recall, glossary bookmarks through reload, fresh deep links, greeting on reload, alias resolution, unknown-topic recovery, measured controls and the absence of graded progress for the guide. |
| Browser negative tests | Fresh contexts reported missing states for PDF HEAD 404 and 410 and unconfirmed states for 503 and 200 text/html. Retrying with a genuine 200 application/pdf enabled the correct link in each case. The lesson worker and page fallback both rejected altered response bytes. An unrelated lesson stayed accessible and retry loaded the genuine target. |
| Pilot QA | Verified manifest and 144 topics. Failed lessons, missing PDFs, unconfirmed PDFs and assessment gaps were all empty. Runtime errors totaled 0. |
| Print | The target grew from one to five A4 pages. The checker remeasured 454 A4 pages across the site, up from 450. Visual and extracted-text checks covered each page's black text, embedded fonts, layout, headings, glossary, cases, numerical answers, transfer tasks before model reasoning, source references, verification date, canonical hyperlink and QR image. |

The lesson examples are fictional. NSPE sections II.5.a, III.3, III.4 and III.9 serve as an illustrative engineering ethics reference. The Australian Bureau of Statistics supports the distinction between observed relationships and causal conclusions. Editorial verification covers the lesson's reasoning and arithmetic. Subject-specialist review and learner validation remain outstanding. Browser testing used pinned CDN bytes verified against the existing integrity attributes. Physical devices, camera scanning and physical prints were outside this local run.

## Curriculum pilot HW-CURR-001-R2 — AT-03 correction

Rechecked on 2026-12-16 19:34 PHT against baseline `baf54af7c8dd67bb680d9ff0508605e56689ea0c`. This candidate supersedes the prior curriculum pilot candidate. Independent QA identified misleading causal wording at lesson line 97 and on booklet page 3. The corrected text explains why gross revenue rose proportionally less than units sold and states that the observations cannot establish whether the price reduction caused sales or revenue to increase. The arithmetic, examples, objectives, six glossary terms and ungraded status are preserved.

The repository checker measured 1,961 instructional words for the guide and 99,775 across the library. There are still 144 lessons, 84 measured lessons, 938 glossary entries and 454 A4 pages. The booklet remains five pages. Page 3 was visually and textually rechecked. Pages 1, 2, 4 and 5 rendered identically to the prior candidate. The audit row, target file digests and generated manifest digest were refreshed. Node syntax checks, seven Node tests, the ordinary content checker, the 25 browser layout and reader-mode combinations, browser failure and recovery tests, Pilot QA and the scoped diff checks passed. Strict depth still exits with 119 lessons below the threshold.

### Unresolved accessibility issue — mobile menu opening focus

At 320, 390 and 820 CSS pixels, pressing Enter on Menu opened the modal drawer with `aria-modal="true"` while keyboard focus stayed on `BODY` outside the drawer. Escape closed the drawer and restored focus to Menu. The same opening-focus failure was reproduced on the pinned baseline and on R2 in sandboxed Chromium. Accessibility remains unresolved. Application logic is byte-identical after normalizing the generated manifest digest.
