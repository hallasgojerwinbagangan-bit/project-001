# Architecture and risk register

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
| Medium | Link and print identity can reveal a repository username. | The editorial label is HALLWENG. Booklets use a host-independent topic reference. Shared site links still include the browsing origin. |

## Module boundaries

The reader is a series of named closures in app.js. Assessment handles symbolic comparisons, stable IDs and answer choices. StudyState normalizes progress and bookmarks. Transfer handles codes, imports and share messages. CatalogSearch prepares and ranks the in-memory fields. ContentAdapter checks the manifest and parses front matter. LessonLoader provides request, digest and queue functions. Navigation resolves historical IDs and confines PDF URLs to the site. ReaderMarkup builds sanitized browser nodes. Node loads the rule modules without initializing the page, so the test suite exercises the same definitions used on the website.

## Implementation

The shell loads js-yaml 4.1.0 and marked 12.0.2 from the local vendor directory. The browser checks each file against its pinned SHA-384 digest. YAML uses JSON_SCHEMA. Static catalog metadata supplies the sidebar, conditional study levels and cross-pillar search. Name, summary, term, formula, alias and track fields are lowercased once. Fuzzy matching accepts a single insertion, deletion or substitution in longer words. The full lesson bodies are outside the initial index.

The page validates topics.json, preserves entry order, and hydrates a selected topic on demand. catalog-worker.js fetches and hashes lesson bytes. A four-job queue shares in-flight work. The page retries a failed fetch after backoff and parses verified YAML under a per-lesson error boundary. Selecting a different route invalidates stale rendering work. Hashed files detect accidental mismatch. Their trust boundary is still the published origin and app.js. The worker is a regular Web Worker, with no installation or persistent network interception.

Book uses an on-demand HEAD request. It completes the empty response before reporting a result. Status 404 or 410 indicates a missing file. A 200 response with a PDF media type enables the link. Other results offer a retry. Pilot QA records these as unconfirmed. Pilot QA is the explicit exception. It also inspects lesson availability, stored bytes and available browser-reported quota. An origin quota does not promise that localStorage can hold that amount. The packaged PDF hashes support offline integrity checks. Book mode does not download entire PDFs to hash them.

The DOM controller coordinates the reader, modal controls and sidebar with the rule modules. A catalog Map provides ID lookup. Assessment banks are cached per hydrated lesson. Opening or reloading a topic URL restores the lesson identified by its fragment. No lesson state is embedded in HTML from a URL. Assessment rendering is batched. Referenced lessons stay in memory while the tab remains open. The pilot scan can therefore increase memory use. No memory ceiling or frame-rate guarantee was measured.

## Data and recovery

The p001_progress key stores schema version 4 with existing score, question, level and activity structures. Earlier entries are normalized and unknown assessment fields are discarded. Theme, study level, bookmarks, selected pillar, visit and reduced-data preferences keep their p001 keys. Progress writes are coalesced for 150 ms and flushed on page hide and when the tab becomes hidden.

Import validates the envelope, checks the version and normalizes the nested structures. It saves p001_preimport before replacing progress. If a local write fails the interface reports failure. Separate browser storage keys cannot provide database transactions across tabs. Restore is a single-device snapshot and can itself run out of quota. Prefer one editing tab and a separate exported copy. Clear data removes the saved snapshot.

## Residual risks

- Browser compatibility depends on modern dialogs, Workers, fetch and Web Crypto on a secure origin. The page has a fetch fallback when a worker request fails. It does not bypass digest checks.
- Repeated retrieval improves access to practice. It cannot certify competence. Scheduled reviews use the device clock. Imported scores are editable.
- Most numerical variants differ in values or require comparing two cases. Language cases include repeated classification patterns. The finite banks do not represent ten independent exams.
- Physical print margins, mobile browser resource limits and third-party sharing still require pilot checks.
