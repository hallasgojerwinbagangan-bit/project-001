# Content contract · r4e

## Editing a lesson

Use an existing file of the same subject and pillar as the model. Source files begin with YAML between lines containing three hyphens. Markdown follows. Use UTF-8, LF line endings and quoted scalars for strings containing a colon followed by whitespace. Use {{term|definition}} only in prose. Never put a private student record or a credential into a static file.

Maintain a unique lowercase hyphenated ID. Keep published IDs stable because bookmarks and progress refer to them. Keep question IDs tied to the same skill and task. A materially different question needs a new ID. Changes to derived question text can change the associated derived item ID.

The catalog is a JSON array in teaching order. The browser checks the release digest before accepting it. Each entry lists id, path, title, subject, pillar, track, contexts, order, status, pdf, capabilities, version, minutes, semester, curriculum_code, sources, license, prerequisites, aliases, keywords, summary, verification_scope, verified_by, last_verified, changelog, sha256 and pdf_sha256. Use hallweng.manifest.schema.json as the JSON Schema. Old path-only manifests must be upgraded before use.

Content uses the same identifiers and controls. The body adds objectives, key_terms with term and definition, formulas with name, expr and when, and worked_problems with problem, given, required, steps, answer and common_mistakes. Keep front matter below 256,000 UTF-16 code units and 25 levels. Use plain values and lists without shared object aliases. Markdown rendering uses an element and attribute allowlist. Content editors still need to review external links, images and expressions.

## Assessment

Academics and the Skills subject English with a skills-english- ID require capabilities.assessments set to true. Set it to false everywhere else. Add quiz, worked_problems and optional practice_problems and spot_the_mistake arrays only to assessed lessons. Other guides do not award progress, grades or diagnoses. Ordinary bookmarks and last-opened navigation are available for every lesson.

Multiple-choice entries use id, question, difficulty, four distinct choices prefixed A. through D., answer as a letter, explanation and concept. Identification uses type identification, a text answer and optional aliases. Applied items use variant true. Number-only model items reserve the model- prefix and use three-decimal final rounding when necessary. Contrast pairs reserve contrast- and require both terms in order. Do not use those prefixes for ordinary authored text.

Each quiz round requests 10 easy multiple choice, 20 medium multiple choice plus 5 medium identification, or 30 hard identification items. Ten rounds rotate the bank in each mode. Questions can recur across rounds. Practice and Spot the Mistake use smaller batches based on available worked cases. No more than five cards are shown per batch. A full verified perfect attempt with all required diagnoses resolved qualifies for advancement. A targeted retake, a partial bank or self-reported success alone cannot promote a level.

Review timing follows the local clock. A wrong response resets the box. Correct answers move through approximately 1, 3 and 7 days. An item needs two consecutive successes and diagnosis clearance to clear. Weak Spots also uses cumulative accuracy below 80 percent. These metrics are learning aids.

## Updating and checking a release

1. Update YAML and the matching entry together. Keep prerequisites acyclic. Maintain keywords, aliases and formula names for search before a lesson is opened. Record which source actually supports each new claim.
2. Export a matching A4 booklet to pdfs/<id>.pdf or an explicitly listed site-relative PDF path. Use embedded fonts, selectable black type and a host-independent `#topic=<id>` footer. Recheck answers before release.
3. Run `python tools/rehash.py` from the site folder after reviewing the changes. It calculates byte hashes and updates the manifest digest in app.js. The script does not validate academic content. No script runs at deployment.
4. Validate the schema, check JavaScript syntax, test a fresh deep link and run ?qa=1. When updating a local dependency, update its vendor file, license notice, SHA-384 digest in index.html and pinned filename in tools/editorial.py. Change cache tokens in HTML, CSS and JavaScript together for a new app release.
5. Publish all files as a unit. If a release fails, restore the entire previous site together. Do not reset local progress to fix a mismatched deployment.


## Editorial controls

Record each lesson revision in both the source and the manifest. For a guided case, also update the lesson digest in its JSON file and both digests in the app.js registry. Keep the current asset version synchronized in HTML, CSS and JavaScript. Use new cache tokens at the next release. A same-name PDF must be regenerated if a printed explanation changes.

The release audit counts words in summaries, objectives, glossary terms and definitions, formulas, worked problems, and the Markdown narrative including headings. The quiz bank, governance fields, URLs, recall definitions and item IDs do not count. Multi-part numeric tokens and hyphenated expressions are counted once. Every row names its reading type. Word counts are an editorial signal, never a claim of instructional quality. Aim for 1,500 or more words, including substantive reasoning and independent applications. Never add duplicated prose to reach that threshold.

Preserve the distinction between SI symbols and ordinary prose. Use aliases for additional valid notations. When updating quantitative items, check dimensions, signs, limiting cases and the meaning of each supplied value. Respect the published ID of an existing question. If a task is replaced, assign a new ID. Derived items may change when a glossary or a formula changes.

## Local checks

Run `node --test tools/core.test.cjs` with a modern Node runtime. The optional maintainer check `python tools/check_content.py` uses PyYAML, PyMuPDF and jsonschema. It checks the schema, file digests, assessment inventory, editorial boilerplate, choice prompts, local script pins, case bindings and booklet metadata and text. Neither command runs for students. With `--require-depth` the check deliberately exits unsuccessfully until every topic reaches the word target.

For a new booklet install ReportLab, PyYAML, PyMuPDF, and DejaVu Sans and Serif. The example tool uses Linux DejaVu font paths. Run `python tools/print_lesson.py math-quadratics` to regenerate one title or supply several published IDs. Use `--all` after changing the shared template. The footer uses the topic ID, license and verification date. Review the output and run the rehash utility afterward.
