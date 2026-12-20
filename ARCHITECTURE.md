# Architecture and risk register

## Current IE pilot

The static homepage links to the Study Hub shelf and a script-free PDF directory. The Hub loads 38 catalog entries. Scores and bookmarks stay in the browser. A lesson report uses the clipboard or the device share menu and has no server endpoint. The offline worker covers the Hub and previously opened lessons. See [release and recovery](VERIFICATION.md) for the current checks.

## Historical decisions · 17 December 2026

The entries below predate the IE pilot and describe retired sections as well as retained features.

The root and Study Hub are independent static entries. The header link returns to the Hub landing page. The menu and Hub landing page also offer KitePorch home. A fixed path handles old fragments. The root never reads the study database. All registration URLs, the manifest identity, the scope and Hub assets resolve inside the Hub folder.

### Decision log

| Options | Decision and confidence | Evidence and limits |
|---|---|---|
| Replace the old URL, split across hosts or use a subfolder | Same-origin subfolder and old-path aliases, high | [GitHub Docs, accessed 2026](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [MDN contributors, accessed 2026](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) and same-profile navigation checks. Bare-root shortcuts cannot be distinguished from new visits. |
| Trust the last write or retain both versions | Checkpoint with explicit choice, high for the reproduced failure | [WHATWG, 2026](https://html.spec.whatwg.org/multipage/webstorage.html), [W3C, accessed 2026](https://www.w3.org/TR/web-locks/) and the mixed-release quiz test. Old code cannot be made to acquire a lock retroactively. |
| Cache every file, depend on normal HTTP caching or save verified files on demand | Hub startup files and opened lessons, medium until phone testing | [MDN contributors, accessed 2026](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers), [Google web.dev, accessed 2026](https://web.dev/learn/pwa/service-workers) and staged network failure tests. This limits the first download. |
| Imprint, Folio or Signal | Imprint and Leaf, owner preference | The owner selected the simpler composition. No claim of better retention or demand follows from this choice. |

The technical documents describe platform behavior. They are not student studies and have no applicable participant count. Engineering confidence comes from tests in one Chromium environment.

### Maintainer notes

- Keep source lessons, catalog and PDF pairs under study-hub. For runtime changes, coordinate the release tokens, run `python -B tools/seal_assets.py` and review the resulting integrity hashes and offline map. Checks never regenerate them. Stage with `tools/release.py`. Only staged files belong in Pages.
- The nested worker verifies every startup file before installation. Old tabs retain the prior worker until closed. A broken update cannot activate over it. Lessons are cached after parsing and independent byte verification. Cache names include the scope. Activation removes obsolete project cache entries without touching progress. A worker cannot guarantee storage availability, survive eviction or provide a first-ever offline visit.
- The old progress and bookmark keys remain readable. New writes are compared against their initial values and checked against a separate checkpoint under a shared lock. On disagreement, further ordinary writes pause. Selecting a version requires confirmation and a verified copy of the unselected version. Local storage is not a transactional database. Keep private exports, especially before a release, browser reset or phone change.
- To roll back after installing the worker, serve a reviewed last-good nested version with its matching worker, map and inventory, even when restoring the older root. Reverting to a pre-worker tree alone can leave existing browsers running an old cached release. Keep the nested address reachable, close old tabs, reconnect, verify the active version, and retest offline before resuming publication.

## Phase 0 · 16 December 2026

Start with the audited static revision. Retain the existing five-mode reader and native dialogs. Work in batches with a content build, application integration, print build and independent release checks. A failed QA gate stays visible in the report.

| Risk | Control | Release evidence |
|---|---|---|
| Misrepresenting a school or examination | Separate review strands from official courses, record source scope, avoid invented codes | Curriculum crosswalk |
| Invented mastery | Count question types, preserve stable IDs and distinguish repeated review from new items | Per-topic coverage |
| Losing English history | Use one explicit capability predicate in manifest, loader, review and storage | Submit and reload a measured item |
| Stale mixed files | Version root assets, validate paths, bind manifest and lesson digests | Damaged-response check |
| Data loss during import | Validate first, retain a previous local snapshot, flush queued writes before exit | Restore previous state |
| Overloading small phones | Keep a compact catalog, fetch only requested bodies, limit concurrency and render batches | Initial request counts and viewport checks |
| Broken paper copies | Embedded fonts, A4 text layout, black ink, separate PDF paths | Parse all files and inspect representative pages |
| Curriculum drift | Label illustrative exercises, sources and release date, require instructor review before adoption | Verification record |

The site runs directly from an HTTPS directory, including a GitHub Pages subpath. No accounts, build runtime, remote analytics, grading service, PWA installation or database are needed. Static files and browser storage are readable to anyone with access to them. Use only reviewed repository content. Store no student identifiers.

## r4 engineering review

The audit baseline is commit `077b53f`. The published repository contains five older duplicate Math files under Skills and two text files outside the catalog. No route uses them, and the release preserves all seven. The working catalog lists only one path per ID.

| Severity | Finding | Change and remaining risk |
|---|---|---|
| High | Case folding allowed an incorrect metric prefix to receive credit. | Grading preserves symbol case, signs and factorials. Prose handles articles and case separately. Symbolic equivalence remains limited to explicit forms and aliases. |
| High | Ungraded guides each had one term and recurring generic objectives. | Individual learning goals, cases and at least six glossary entries per guide. Most are still short. |
| Medium | An import could proceed after a failed pending write. | Reject the import on failed flush. Validate nested records, bound UTF-8 size and restore the bookmark mirror on a failed progress write. Multiple tabs remain a risk. |
| Medium | Repeated word splitting and an unused full-body index increased browser work. | Cache lower-case search fields and their token arrays once. Retain catalog order and defer hydration. |
| Medium | One controller mixed rule code with UI side effects. | Seven isolated rule modules and a reader markup module share one download. UI event handling still lives in the page controller. |
| Medium | Catalog references and capability conflicts could be accepted too early. | Check duplicate paths, PDF hashes, prerequisite cycles, policy flags and per-file identity. Digest checks detect accidental drift on a trusted origin. |
| Medium | Link and print identity can reveal a repository username. | The editorial label is KitePorch. Booklets use a host-independent topic reference. Shared site links still include the browsing origin. |

## Module boundaries

The reader is a series of named closures in app.js. Assessment handles symbolic comparisons, stable IDs and answer choices. StudyState normalizes progress and bookmarks. Transfer handles codes, imports and share messages. CatalogSearch prepares and ranks the in-memory fields. ContentAdapter checks the manifest and parses front matter. LessonLoader provides request, digest and queue functions. Navigation resolves historical IDs and confines PDF URLs to the site. ReaderMarkup builds sanitized browser nodes. Node loads the rule modules without initializing the page, so the test suite exercises the same definitions used on the website.

## Implementation

The shell loads js-yaml 4.3.3 and marked 12.0.2 from the local vendor directory. The browser checks each file against its pinned SHA-384 digest. YAML uses JSON_SCHEMA. Static catalog metadata supplies the sidebar, conditional study levels and cross-pillar search. The first text query indexes catalog metadata once per topic. Opening a lesson never changes the search index. Fuzzy matching accepts a single insertion, deletion or substitution in longer words. The full lesson bodies are outside the initial index.

An inert HTML template lists the stylesheet, app and two vendor scripts. The bootstrap requests the four files together. The browser checks SHA-384 before use. A single readiness event starts the app after version agreement. Failure or timeout leaves retry available. An explicit retry changes the asset URLs. A verified replacement counter in p001_asset_repair is scoped to the release and reused on refresh. It contains no learner information. Regenerate reviewed asset hashes with `python -B tools/seal_assets.py` after editing these files, including after rehashing the manifest. CI only verifies hashes.

The page validates topics.json, preserves entry order, and hydrates a selected topic on demand. catalog-worker.js fetches and hashes lesson bytes. A four-job queue shares in-flight work. The page retries a failed fetch after backoff and parses verified YAML under a per-lesson error boundary. Selecting a different route invalidates stale rendering work. Hashed files detect accidental mismatch. Their trust boundary is still the published origin and app.js. The worker is a regular Web Worker, with no installation or persistent network interception.

Book uses an on-demand HEAD request. It completes the empty response before reporting a result. Status 404 or 410 indicates a missing file. A 200 response with a PDF media type enables the link. Other results offer a retry. Pilot QA records these as unconfirmed. Pilot QA is the explicit exception. It also inspects lesson availability, stored bytes and available browser-reported quota. An origin quota does not promise that localStorage can hold that amount. The packaged PDF hashes support offline integrity checks. Book mode does not download entire PDFs to hash them.

The DOM controller coordinates the reader, modal controls and sidebar with the rule modules. A catalog Map provides ID lookup. Assessment banks are cached per hydrated lesson. Opening or reloading a topic URL restores the lesson identified by its fragment. No lesson state is embedded in HTML from a URL. Assessment rendering is batched. Referenced lessons stay in memory while the tab remains open. The pilot scan can therefore increase memory use. No memory ceiling or frame-rate guarantee was measured.

## Data and recovery

The p001_progress key retains version 4. Its bookmark copy and p001_bookmarks are written together under an origin-scoped Web Lock. If Web Locks are unavailable, overlapping IndexedDB read/write transactions serialize the same critical section. The lock database contains no learner data. A storage event can update an idle tab. A tab with unsaved changes or an active assessment cannot silently replace another tab's snapshot. Each write compares both raw values under the lock. A conflict pauses writes to the main pair and offers export. When possible a separate p001_recovery_ record preserves the tab's work across reload. A browser that denies storage access can still support session work and export.

An import requires a preview and explicit replacement. Edits to the input and intervening changes invalidate consent. p001_preimport retains one undo snapshot. Restore also backs up the outgoing session. Failed writes attempt to restore all touched keys in reverse order, including a prior backup. Separate localStorage keys cannot provide crash-atomic transactions if the browser process dies or storage access changes during a write. Already-open older releases do not participate in the new lock. Keep a separate private export, especially on shared devices.

All nine historic aliases resolve against the verified catalog. A real current ID wins. Conflicting old and new entries stay in the exported maps. Unknown study-pack IDs reject the whole selection. Retired version 3 checklists remain available for re-export without activating retired activities. Graded views use the measured-topic predicate. The catalog, lesson files, PDFs, assessment eligibility and both disabled pilot switches are unchanged.

## Residual risks

- Browser compatibility depends on modern dialogs, Workers, fetch and Web Crypto on a secure origin. The page has a fetch fallback when a worker request fails. It does not bypass digest checks.
- Repeated retrieval improves access to practice. It cannot certify competence. Scheduled reviews use the device clock. Imported scores are editable.
- Most numerical variants differ in values or require comparing two cases. Language cases include repeated classification patterns. The finite banks do not represent ten independent exams.
- Physical print margins, mobile browser resource limits and third-party sharing still require pilot checks.
