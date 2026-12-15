# Release checks · 16 December 2026

## What ran

Tests used local Linux Chromium 131 through Playwright. The interaction tests used release JavaScript. A second test harness exposed the same closure functions in memory to inspect catalogs, question banks and reader state. The release contains no instrumentation hooks. The browser harness provided site files and downloaded copies of the pinned CDN scripts at their expected request URLs. The live GitHub Pages origin was outside this test.

| Check | Result and interpretation |
|---|---|
| File integrity | Node syntax checks on app.js and catalog-worker.js. SHA-384 digests matched the two downloaded CDN assets. SHA-256 matched the catalog and all lesson and PDF files. Rehashing produced identical application and catalog bytes. |
| Catalog | Valid JSON Schema and unique IDs, paths and PDF paths. YAML identifiers, titles, subjects, pillars, capabilities, contexts of use and manifest relationships inspected. Prerequisite graph sorted without cycles. All 78 original topic IDs retained. |
| Documents | 144 named A4 companions, 419 pages. Each page contained an embedded image for the QR footer. All assessed booklets contained the worked-example and answer-key headings. Extracted text checked for replacement characters. Representative pages inspected visually. |
| Assessment separation | 81 Academic and 3 English Skills lessons with assessment controls. All remaining 60 readers lacked the quiz trigger. The browser pilot reported 144 topic entries, no failed lessons, no missing PDF headers and no Level 1 count gaps. |
| Selection | Across 84 assessed topics, 3 difficulties, 3 modes and 10 rounds, the bank probe checked 7,560 selections with 71,760 item appearances. Every selection reached its configured size and had distinct item IDs within that selection. Multiple-choice keys were present, identification keys were accepted, the sentinel wrong response was rejected, and spot items had an indexed line and correction. Appearances include repeated retrieval. |
| Level 1 | 84 × 65 = 5,460 quiz slots. The 252 topic-by-difficulty combinations met their format targets. Source YAML has 5,638 quiz entries and 286 worked examples. The figures include procedural variants, classification pairs and existing authored questions. |
| Arithmetic | A separate Python verifier parsed the numerical stems and evaluated the stored formula via an arithmetic syntax tree. All 4,225 model keys matched at the stated rounding precision. This verifies consistency with the formula. Whether the formula faithfully models a real situation requires domain review. |
| Learning flows | A 10/10 Production Planning quiz unlocked Level 2 and persisted after reload. A Functions practice run scored 2/6, followed by a four-question retake. An English response survived reload in Review Plan. A hard English misclassification supported a saved diagnosis. A six-question timed drill completed and displayed results. |
| Responsive layout | All 144 full readers checked at 320, 390, 820, 821 and 1280 CSS pixels for page and reader width overflow. Quick, Flip and Cram transitions also checked at 320. No overflow was observed in the final run. |
| Interaction | Emulated touch at 320, 360, 390, 430 and 820 pixels, with desktop input at 821 and 1366. Tested pillar selection, study-level change, shelf navigation, topic selection, quiz choice, Spot panel, Flip and opening a Skills reading. No visible button, select or summary under 44 × 44 CSS pixels in the sampled mobile states. This is a sample, not a WCAG audit. |
| Navigation and tools | Catalog landing without lesson body requests. New direct link opening, refresh to greeting, Ctrl+K alias and fuzzy lookup, Book command and on-demand link, import of a legacy score, malformed-code rejection, snapshot restore, classroom code opening and full versus compact print extraction. |
| Failure handling | Intentionally missing PDF produced the unavailable state. Corrupt lesson bytes were rejected, then a valid retry opened the lesson. A deliberately changed Marked script was blocked by Chromium SRI and the reload control appeared. That fault injection intentionally generates a browser security diagnostic. No uncaught page exceptions in the final normal sweep. |

## Extracted archive check

The archive passed its ZIP integrity test and its extracted contents matched the build folder. The extracted site also ran through a local HTTP server in a /HALLWENG/ subdirectory, using the pinned script snapshots. A direct Calculus 2 link, its Book URL, refresh to the greeting and the English quiz trigger worked.

## What still needs a real pilot

1. Publish to the intended GitHub Pages project path. Confirm case-sensitive paths, HTTPS, worker MIME, CDN CORS, cold load, partial updates and recovery on weak mobile data.
2. Use an actual low-memory Android phone and an iPhone. Check rotation, on-screen keyboard, native back, drawer gestures, text zoom, screen readers, reduced motion and storage pressure. Repeat core paths on Safari and Firefox.
3. Print and photocopy representative formula-heavy booklets. Check real paper margins, glyphs and QR scanning. Verify the destination after deployment.
4. Try native Share, clipboard permissions and classroom links through the intended chat apps. Test expired permissions and a shared device with limited quota.
5. Have subject teachers check the course crosswalk, worked assumptions, editorial examples, accepted answers, distractors, difficulty and local language coverage. A finite rotation of introductory exercises cannot validate exam readiness. No psychometric calibration, formal security audit, user learning study or official school endorsement was performed.
