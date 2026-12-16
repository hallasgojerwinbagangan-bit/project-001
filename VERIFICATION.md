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
