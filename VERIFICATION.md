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
