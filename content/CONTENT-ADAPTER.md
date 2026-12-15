# HALLWENG — release notes and content adapter contract

Release: `hallweng-20261215-suite-r1`

## Deploy

Replace `index.html`, `style.css` and `app.js` together. Upload `icon.svg` and `apple-touch-icon.png` beside them. Keep `topics.json` and all existing Markdown files unchanged. This document is optional maintainer documentation, not an app dependency. The production application remains static HTML/CSS/JS and uses its existing js-yaml 4.1.0 and marked 12.0.2 CDN dependencies. No build or account is required.

The canonical and Open Graph base URL is the existing GitHub Pages address observed in the supplied screenshot; update the static head tags if moving to another domain. The JavaScript canonical link, topic share URLs and printed URLs resolve against the current installation.

## Content integrity

- The manifest remains an array of relative Markdown paths or entries with a `path` field and optional `pillar`. Legacy topics belong to Academics. The original 10/15/12 context mapping uses the exact real IDs.
- Topic front matter must contain a unique nonempty ID and title. Optional `key_terms`, `formulas`, `worked_problems`, `quiz`, `practice_problems`, and `spot_the_mistake` are arrays of objects. Worked steps must be arrays; MC questions require a recognizable single correct answer. Quoted and folded YAML scalars handle colon-containing content. Invalid files are isolated and reported without blocking the rest of the library.
- Explicit future authored MC/identification/practice/diagnostic items are preferred. Keep stable authored question IDs to preserve bookmarks and review history.
- Derived term and formula recognition is grounded in the source fields. Original worked problems are reused with different scaffolds. Derived diagnostics clearly identify intentionally flawed claims and provide the source-grounded correction. These are not an externally validated examination bank.
- The finite calculated momentum/impulse family activates only if the topic includes the recognized expressions for linear momentum and change of momentum. It creates distinct integer-valued cart scenarios with signed velocities and an exact contact time of 0.2 seconds. Compute initial and final momentum, change in momentum, then average force. The answer key is recomputed rather than inferred from changed text. No arbitrary formula evaluation or unsupported parameter substitution is used. Other topics rely on authored and safely derived items unless a recognized family is added.
- Identification accepts normalized formatting, explicit aliases and numeric tolerance for compatible scalar units; it deliberately preserves meaningful signs, operators, units and directions. It does not prove symbolic equivalence or evaluate arbitrary algebra. Future authors should provide accepted alternative forms explicitly.
- Review flags and assessment levels are local learning aids, not credentials. Level targets double according to `base × 2^(level−1)`. Level progression requires every item in the full target to be independently checked and correct, with outstanding diagnoses resolved. No promotion from a rounded percentage, targeted retake, incomplete bank or self-reported practice solution. If a source-supported bank falls short, it displays the actual count and does not silently repeat filler. Practice/diagnostic base targets are bounded to the available original items (up to five). Assessments render at most five items per batch; review lists paginate.
- Existing `p001_*` keys remain compatible. Schema 3 adds levels, root-cause counts, playbook checkpoints and activity to progress. Old progress codes remain valid. Exported progress includes normalized bookmarks; importing a legacy code without bookmark data keeps current bookmarks. All grading, review scheduling and portfolio data are local. Diagnosis free text is not persisted. The 6M classifications and playbook checks are learner self-reports.

## Verification and publication workflow

1. Review subject accuracy, accepted aliases, explanations, distractor quality and source licenses before publication.
2. Validate the YAML and IDs; open the complete topic in the runtime; test every authored answer and every procedural family. Independently recompute quantitative variants. Check print layout, accessibility and mobile touch use.
3. Submit reviewed changes via a GitHub pull request; update verification and license metadata only after review. Do not use the HALLWENG display alias to imply that independent subject-matter verification has taken place.
4. Inspect the deployed version identifiers and test the real CDN requests, fresh deep links and browser reloads on actual target devices.

The optional standalone Node validator is not included; runtime checks require no extra dependencies. No PWA, APK, analytics provider, account, server or telemetry is installed. The optional analytics hook is disabled and has no endpoint. The public repository, its original Markdown, URLs and commit history may reveal authorship; the rendered verifier alias is not repository anonymity. Respect original license and attribution obligations. Native sharing, external hosting and PDF viewing depend on browser capabilities. Missing companion PDFs are handled without embedding a viewer. No PDF booklets are generated by this release.

## Current verification scope

The local Chromium harness used the supplied Momentum and Collisions lesson (parsed with PyYAML) and representative content carrying the other 14 real IDs. It simulated network requests, storage, navigation timing and PDF availability, and used a locally available Marked parser. It completed 222 assertions, including all Level 1 quiz targets for the sample, a perfect-score unlock, five-item batching, diagnostics, old import compatibility, reader modes, playbooks, packs, trust/portfolio UI, print visibility, missing-PDF handling and eight viewport widths. No uncaught JavaScript or console errors were recorded in that run. This is not a certification of the live site, CDN behavior, every actual topic, physical Android performance, real PDF printing, WCAG 2.2 AA conformance or full higher-level exam rigor. Full Level 10 content coverage remains incomplete and requires expanded validated source material.

## Post-launch V2 gate

Defer offline PWA/APK, community contributions and expanded tracks until content correctness, learner outcomes, device performance and actual usage establish the need. No personal-data analytics are required for local impact exports.
