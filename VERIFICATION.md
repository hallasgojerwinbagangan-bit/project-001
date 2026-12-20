# IE pilot release and recovery

## Check the release

Use a clean checkout of the current main revision on Linux with Node 24, Python 3.12 and Chrome. Run the following from the repository root. Choose a fresh staging directory for every run.

```bash
python -m pip install -r tools/requirements.txt
export CHROME_BIN="$(command -v google-chrome)"
export PAGES_DIR="$(mktemp -d)/site"
node --check home.js
node --check study-hub/app.js
node --check study-hub/sw.js
node --check study-hub/catalog-worker.js
node --check study-hub/offline-map.js
node --test tools/*.test.cjs
python -B tools/check_content.py
python -B tools/release.py --stage "$PAGES_DIR"
python -B tools/browser_test.py
python -B tools/site_test.py
python -B tools/measure.py
```

The expected catalog has 23 IE and 15 supporting lessons with 38 matching PDFs. Both experimental switches stay off. If a check fails, inspect the first failure before changing any reference values.

For an approved lesson edit, regenerate its PDF with `python tools/print_lesson.py TOPIC_ID` using ReportLab and the DejaVu system fonts. Run `python tools/rehash.py` after reviewing the lesson and the PDF. For a shell change, update the same release marker in the Hub HTML, JavaScript and CSS. Rebuild with `python tools/booklet_index.py`, `python tools/seal_assets.py` and `python tools/release.py --sync-legacy` as applicable. Review the diff, then repeat the checks. Never regenerate hashes during verification.

## Publishing and rollback

In repository **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**. Branch publishing runs independently and can publish a failed revision. The Study Hub workflow checks the actual source. A branch publishing warning means verification alone cannot block deployment.

With the Actions source selected, a main push runs the checks, checks the dependencies and staged files, then publishes the verified artifact only if main still points to that revision. The owner can also run **Study Hub** manually on main with its full current commit SHA. Check both the verification and publish jobs. A skipped publish job is not evidence of a protected deployment.

After release, open the homepage, bookshelf and Production Planning lesson in a clean browser. Check its quiz and PDF. Open a lesson online and retry it offline in the same profile. If a release breaks, revert only the faulty changes with a new commit on main, preserving later edits. Repeat the checks and confirm the Pages deployment. Avoid clearing student data.

## Support

During a pilot, tell students who will receive reports before they begin. Open **Found a mistake?** and add the section, problem and expected answer. Copy the report or choose a recipient in the device share menu. Reports include the public lesson link, version and entered note. They do not automatically reach the maintainer. Never request progress codes or personal information in public issues.

For a broken lesson, collect the lesson link, release marker, browser and steps. Reproduce in a clean profile, then check the catalog and offline inventory. For a disputed answer, follow the [review procedure](CURRICULUM.md). Record the resolution and tell the reporter which version fixes it.

For a stale page, reconnect, close old Hub tabs and use **Reload website files**. For conflicting progress, keep a private export of each session before importing anything. Check the preview and use **Restore pre-import snapshot** if needed. If local data has already been erased and no export exists, there is no server copy to restore.

## Performance and field checks

The measurement script runs five cold starts per route at 390 × 844 with touch emulation, 4× CPU slowdown, 80 ms latency, 500,000 bytes/s down and service workers blocked. The median ready time measures navigation through the route-specific ready selector. Paint timing, layout shifts and one interaction are lab observations. Compare like-for-like runs before changing the site.

The [first benchmark run](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/50579715343) at commit `3f7e8d1` measured median ready times of 0.48 seconds on the homepage, 1.33 seconds on the shelf and 1.73 seconds for Production Planning. These measurements precede the updated correction form.

On a physical entry-level Android phone, record model, Android and Chrome versions and network conditions. Use a separate test profile. Repeat the three routes five times, timing until the primary control responds. Check keyboard focus, quiz submission, offline reopening and PDF download. Keep raw timings and report failures alongside medians. This field check and the [student pilot](CURRICULUM.md) require real participants or hardware.

---

## Historical checks

The following entries document earlier releases. Their catalog counts, routes and commands may differ from the current pilot.

# KitePorch · 18 December 2026

Runtime marker `kiteporch-20261218-brand1`. Checked locally against [the preceding release](https://github.com/hallasgojerwinbagangan-bit/project-001/tree/9eddc6711f159c7f20c1a5dc68342faef43931f2).

- Content checks retained 144 topics, including 84 measured topics. Compared the text of all 451 PDF pages to the preceding release after normalizing whitespace, the publisher name and the initials. All matched.
- Passed 23 Node tests, 30 Study Hub browser tests and 27 staged site tests. Chromium 158 ran the browser checks, including both classroom code formats and the return animation. Checked layouts at 320, 390 and 1280 CSS pixels.
- In a separate upgrade test, opened and bookmarked Functions on the previous release. Served the new release on the same origin, updated the service worker and closed the old tab. The bookmark and checkpoint were unchanged. The lesson reopened offline under KitePorch.

# Study Hub · Checkpoint 242 · 17 December 2026

## Imprint8 · Study Hub information controls

Previous runtime marker `hallweng-20261217-imprint8`. The sidebar test in `tools/site_test.py` checks both controls at 320, 390 and 1280 CSS pixels, including keyboard focus, the profile dialog, charter navigation and browser Back. The original [sidebar revision](https://github.com/hallasgojerwinbagangan-bit/project-001/commit/30b2c25f650bd4b1b9b9386810aaa986d87eece9) had a mismatched stylesheet digest. Regenerate the integrity and offline files together with `python -B tools/seal_assets.py` after changing the shell.

The existing `test_brand_settles_before_main_home` failed in Chrome 151 both on the previous layout with only the integrity files regenerated and on Imprint8. The logo and its test are unchanged.

## Imprint7 · Study Hub logo

Previous runtime marker `hallweng-20261217-imprint7`. The [pre-animation release](https://github.com/hallasgojerwinbagangan-bit/project-001/tree/5351eb3676e8f2e7ec8b2b826d9ada97b075d986) is the rollback point. Check the return to the main homepage with motion enabled and disabled. The internal Back to home controls and Escape still return to the Hub landing.

## Imprint6 · release record

Previous runtime marker `hallweng-20261217-imprint6`. Start from the actual current main SHA. The [last pre-change commit](https://github.com/hallasgojerwinbagangan-bit/project-001/tree/22552b9835911f6fc71f75cdc412d6c3ca9ef47a) is a restorable reference. The five incoming commits after the approved Imprint design already covered storage recovery, 17 lessons and booklets, Systems, saved navigation, keyboard fixes and General Mathematics. The pre-change checkout passed 22 Node tests, 28 browser tests and 13 staged tests. Those corrections are retained.

### Checks on the new build

- **PASS** 23 Node tests, 29 browser tests and 16 staged tests including negative checks for legacy files and asynchronous test conditions. Tested in a disposable Chrome 151 environment. Reproduce with the commands below. Regenerating the audit with `python -B tools/check_content.py --audit` matched `tools/curriculum-audit.csv`. Workflow syntax and JavaScript syntax passed locally.
- **Regression found during repeat verification** One offline rollback run saw the simulated newer screen. On Playwright 1.62 a test predicate returning a Promise resolved to false on its first call even though the third call was required. Instrumentation showed that the old cache could still be present after the test had supposedly waited for it to disappear. Eight waits for service workers, saved lessons, clipboard data and storage locks now explicitly require a resolved true result. Both a delayed success and a persistent false result have regression checks. The service worker and original rollback assertions are unchanged.
- **PASS** Compared the previous generated banks to the candidate, item by item. All 12,251 prior records matched. The 55 additions bring the total to 12,306. No changes to 144 IDs, 84 graded topics or any of the 144 PDF files. Source text for 143 lessons is byte-identical. All 451 PDF pages were checked by the existing gate. Both pilots are disabled.
- **PASS** The per-topic audit covers 5,798 quiz keys, 4,225 recalculated variants, 130 worked results and 950 paired keys. The new Functions checks also validate 20 choices and 35 typed results. At 320 CSS pixels the browser completed both first rounds and recovered the unlocked levels on reload. Tested malformed input, code import, interrupted saves, conflicting tabs, damaged downloads, old links, offline use and rollback. See [the editorial decision log and remaining rounds](ASSESSMENT-QUALITY.md).
- **PASS** Keyboard comparison in a graded and an ungraded lesson preserved the card, returned focus and left saved progress unchanged. The first axe scan found low contrast on the selected desktop subject. The corrected build had zero automated findings and no page overflow in 25 checks across 320, 390, 820, 821 and 1280 CSS pixels. Five views per width covered Hub entry, Academics, Functions, term comparison and its warm theme.
- **PASS in the lab** Three cold Lighthouse 13.8 mobile simulations per route on a local gzip server with 150 ms latency, 1,638.4 kbps throughput and 4× CPU slowdown. Fixed-letter font subsets reduced two transfers from 58,980 to 3,816 bytes. The original simulated median Functions LCP of 2.512 s prompted the change.

| Route | Median LCP | Median total blocking time | Largest CLS in these runs |
| --- | ---: | ---: | ---: |
| Home | 0.754 s | 39 ms | 0.0003 |
| Hub | 2.323 s | 28 ms | 0 |
| Functions | 2.316 s | 173 ms | 0 |

**Open checks** include independent review, the remaining topic-by-topic teaching and distractor review, real Android and iOS shortcut updates, assistive technology, full WCAG 2.2 AA, field performance including INP, trademark clearance and delayed learner outcomes. The 1,500-word diagnostic still flags 123 readings. It is not a completion test. There is no analytics collection.

### Publishing and recovery

The staged release previously contained working old URLs while two direct live requests returned 404. Until the owner switches publishing sources, keep 299 generated downloads in the root of the repository. The branch and staged copies must match the standalone Hub. Use `python -B tools/release.py --sync-legacy` only after reviewed source edits. The read-only verification command fails on missing, stale or linked copies. It never regenerates a file. Do not start another worker at the root.

The existing branch publisher runs separately from verification. A passing run does not enforce the order. The owner must choose GitHub Actions in [Pages settings](https://github.com/hallasgojerwinbagangan-bit/project-001/settings/pages) and run [Study Hub](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/workflows/study-hub.yml) on main with its current full SHA to use the gated publisher. Confirm that a separate branch deployment no longer appears. See [GitHub, publishing sources, accessed 2026](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [GitHub, custom workflows, accessed 2026](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

After a deployment, compare the actual Hub, catalog and old book URLs to the checked bytes. If a regression occurs, make a targeted forward correction on the current main, preserving subsequent edits. Keep the app, HTML, CSS, offline inventory, catalog and lessons in sync. Run the rollback and persistence tests. Never reset main or clear a learner’s storage.

---

## Earlier release · imprint5

The latest verified runtime is `hallweng-20261217-imprint5`, commit `3613035b54d3a1b2a5177fa865f8fefdcdbc3c7a`. Resolve the checkout with `git rev-parse HEAD`. This evidence update changes documentation only. Check for newer work before modifying main.

| Change on main | Local tests | GitHub verification | Pages build and deployment | Live checks |
| --- | --- | --- | --- | --- |
| [Progress and import recovery](https://github.com/hallasgojerwinbagangan-bit/project-001/commit/6dd9ae8bc26c9a0956584932147a916f5f624ce0) | PASS 17 + 26 + 8 | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49962608571) | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49962607024) | PASS 9 current paths |
| [17 lessons and booklets, assessment audit](https://github.com/hallasgojerwinbagangan-bit/project-001/commit/9062adfc9d0e9ab14f170c03482f3e6581f92d0a) | PASS 20 + 26 + 8 | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49965042784) | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49965041203) | PASS all 34 revised files, search, quiz launch, reload and offline |
| [Resume, offline copies and corrections](https://github.com/hallasgojerwinbagangan-bit/project-001/commit/82fd60315dd95901f856433934eafcbc53444266) | PASS 20 + 26 + 13 | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49966072138) | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49966070905) | PASS search, resume, quiz, Book mode disconnect and offline reload |
| [General Mathematics](https://github.com/hallasgojerwinbagangan-bit/project-001/commit/3613035b54d3a1b2a5177fa865f8fefdcdbc3c7a) | PASS 22 + 28 + 13 | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/50012590839) | [PASS](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/50012590035) | PASS current assets and booklet, Easy and Hard responses, resume and offline reload at 320 and 1280 CSS pixels |

The rows are consecutive fast-forwards from `d6e0f500720747ba99defbfb97336a098b17b201`, the approved Imprint tree `a46625de0363ce64b9672686125363f4b0e9eab6`. Test counts are Node, Chromium and staged browser cases, in order. The source of truth is Git. Three named historical checkpoint files and the precise AC01–AC18 definitions were unavailable. The earlier evidence below remains historical.

### Deployment findings on imprint5

- **FAIL** The built-in Pages publisher ran separately from Study Hub verification. At the baseline [verification failed](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49959580665) on the simultaneous-write warning while [Pages deployed](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/runs/49959579759). Later green runs do not prevent a repeat. The owner-only publish job was skipped on pushes. No changes were made to its safeguards.
- **FAIL** Direct requests for `/project-001/topics.json` and `/project-001/pdfs/math-functions.pdf` returned HTTP 404. Old tabs or direct bookmarks can lose those resources. The staged 651-file release includes both paths. The active catalog and booklets under `study-hub/` work. Fragment forwarding is tested separately.
- **BLOCKED** The available GitHub integration cannot change Pages settings or dispatch an owner-only workflow. **First action** for the repository owner is to verify [Pages source](https://github.com/hallasgojerwinbagangan-bit/project-001/settings/pages), use **GitHub Actions** and dispatch [Study Hub](https://github.com/hallasgojerwinbagangan-bit/project-001/actions/workflows/study-hub.yml) on main with the complete reviewed current SHA. The check rejects an older SHA. Confirm that verification precedes publication, recheck both 404s against staged bytes and confirm the separate publisher no longer runs. If the revision has advanced, repeat the checks on that revision.

## Scope and evidence

- **PASS** The storage fixes in `study-hub/app.js` guard intervening writes and preserve the previous undo through an interrupted import. Added negative cases in `tools/reliability.test.cjs` and `tools/browser_test.py`. The two-tab test waits for both lock requests before release. The historical CI timeout was not reproduced locally. A persistent Chromium restart in `tools/site_test.py` retained both conflicting versions for recovery. Conflicts still require a choice. Browser storage is not a durable off-device backup.
- **PASS** The nested Hub keeps Imprint, 144 lesson IDs, 144 companion PDFs, 451 A4 pages and 84 graded topics. Both pilots stay disabled. All 12,176 previous assessment IDs retained their mode, difficulty and type among 12,251 current items. The catalog, matching lesson and PDF digests, release markers and offline map passed. All 288 current lesson and PDF paths were compared with production across the rollout. The General Mathematics pair was rechecked after its update. The local online release check screened both pinned dependencies and produced the same staged bytes as the offline check.
- **PASS** The Hub can resume graded and reading-only lessons. The service worker acknowledges successful lesson writes. A dropped connection hides the PDF link. Missing lessons offer a retry and a list of possible local copies. Copies can be evicted. Printing and Book mode remain available. Correction templates use a clean link, topic, title, view and version without progress. No report is transmitted.
- **PASS** The [topic audit](https://github.com/hallasgojerwinbagangan-bit/project-001/blob/main/tools/curriculum-audit.csv) and [assessment notes](ASSESSMENT-QUALITY.md) explain the 5,743 quiz entries, 4,225 recalculated variants, 130 example results, 950 case-pair comparisons and 2,520 round checks. Run `python -B tools/check_content.py --audit` to reproduce the CSV. Each of the new 65 General Mathematics first-round prompts was answered at 320 pixels. Tests cover all 35 typed calculations, later rotations, retries, due reviews and saved levels.
- **PASS** Keyboard and reflow checks included the 820/821 boundary, drawer containment, Escape, focus return, dialogs and five reading modes. An axe-core sample of 27 states at 320, 390, 820 and 1280 CSS pixels found zero automated violations or horizontal overflow across the Systems reader, drawer, quiz, return screen, warm theme and search.
- **PASS** Three cold Chromium 149 runs per path on a local gzip server at 412 × 823, 4× CPU slowdown, 150 ms latency and 1,638.4 kbps yielded median LCP of 0.580 s for the homepage, 1.428 s for the Hub and 1.928 s for Functions. Observed layout shift was zero in all nine traces. This used browser protocol throttling and a short observation window. Comparisons with historical Lighthouse simulations are approximate. INP was not measured.
- **NOT EXECUTED** Independent human review, a subject expert check of every claim and distractor, learner transfer studies, real phones and shortcuts, manual TalkBack or VoiceOver, full WCAG conformance, field performance and trademark clearance. Review here consisted of adversarial self-review and a separate GitHub runner.

### Editorial queue on imprint5

The catalog still has 123 lessons below the diagnostic 1,500-word target. Forty-eight Easy rounds and nineteen Hard rounds still repeat a single normalized prompt. A broader three-use screen flags 60 Easy, 64 Medium and 64 Hard rounds. The first 30 Hard questions for Functions and Their Graphs were next at this checkpoint. Preserve old IDs, later rotations, the disabled guided-case binding and the companion booklet. Independently check reasoning, units, accepted answers and distractors before expanding. Keep Freelancing out of scope.

If a release regresses, preserve student records and make a targeted correction or revert on top of the latest main. Run the staged rollback and restart tests, wait for old tabs to close and verify the deployed version. Never reset main to a historical snapshot or clear browser data as a repair.

---


## Historical Imprint branch review · 17 December 2026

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

## Earlier branch evidence

Production reference and recovery branch `backup/before-imprint-59aaf23` both pointed to `59aaf23dd792ba114e37ffbc0b2f6fc694c7e309` at preflight. The prior repair is preserved at `backup/study-hub-r4g-6ef2591`. These are code snapshots. They cannot recover an individual browser's erased records.

- 14 Node checks, 24 Chrome checks and 8 staged-site checks passed locally. The first browser suite bypasses service workers so corrupt responses reach the loader. The staged suite enables them. It checks both entry points, old links and downloads, actual offline reload, unavailable lessons, reconnection, cache repair, a broken upgrade and a simulated rollback to the staged release after an older tab closes.
- With one tab running the old profile release at the root, a second tab completed the Functions quiz through the new interface and closed. The older tab then bookmarked Quadratics. Its write lost the score from the old record. Selecting the protected version in the new Hub restored the 100% score, bookmark and level 2. This was a disposable local test. There is no estimate of affected students.
- All 144 source lessons, 144 PDFs and 451 PDF pages passed the content and digest checks. The staged browser scan reported zero missing or unconfirmed PDF headers, failed lessons, assessment gaps or runtime errors. All 84 graded IDs remained eligible. This does not certify individual answer accuracy.
- The catalog, content, PDFs, profile assets and guided-case files match the Git objects on the reference commit byte for byte. The historical js-yaml 4.1.0 script is deliberately absent. Its old integrity pin cannot accept the 4.3.3 replacement. In a separate local trial, an old root document served once against the staged site displayed the earlier mixed-release warning. Using **Reload website files** opened the correct Functions lesson under study-hub. No browser data was cleared.
- GitHub advisory checks for the two pinned runtime libraries and the release inventory's credential patterns passed locally. These checks do not prove absence of every security issue.
- The two landing screens passed automated axe checks at 320, 390, 820 and 1320 CSS pixels. Reviewed keyboard navigation and dialog dismissal, focus return, reduced motion and blocked homepage script behavior. Physical Android and iOS shortcuts, TalkBack, VoiceOver, full manual WCAG 2.2 AA and field data remain open.

### Earlier phone simulation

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
