# Easy Level 1 assessment standard

Apply this gate to each proposed starter before adding the lesson to `tools/starters.test.cjs`. The current pilot covers Functions and Their Graphs, Systems of Linear Equations, General Mathematics, Production Planning and Control, and Descriptive Statistics. The optional homepage question is controlled separately by `HOME_STARTER_ENABLED`, which defaults to false. Due reviews take priority when the switch is enabled. Guided cases have their own disabled switch.

## Design and review

1. Map ten questions to ten specific decisions taught or supported by the lesson. Write a short explanation of the reasoning required for each. Changing the names, numbers, word order or context around the same decision still counts as one decision.
2. Include at least two questions in each of four categories. Use `starter: concept` for interpreting a rule or representation, `application` for choosing a method or action in context, `error` for diagnosing a plausible mistake, and `calculation` for obtaining a quantity with appropriate units. Use the other two slots for the highest priority misconceptions.
3. Give four distinct choices with exactly one defensible answer. Use distractors that reflect specific mistakes. Check that the answer follows from the stated information. Recompute values, units, rounding and domain limits independently of the stored answer letter. For an error item, explain how to repair the reasoning.
4. Review the set side by side. Reject a pair whose solution differs only in wording or numerical substitution. The automated screen allows at most three occurrences of a stem after lowercasing, collapsing whitespace and replacing numbers. A passing screen alone cannot establish conceptual variety. Keep numerical repetitions available for fluency practice.
5. Append the ten tagged entries with new stable IDs, `difficulty: easy` and distinct `concept` values. Keep every existing ID, answer, variant and order. Verify all old progress links, later rotations and eligibility. Refresh lesson hashes and any matching guided-case bindings without enabling the pilot. Record the independently checked answer key in the test.

## Release checks

Run `node --test tools/*.test.cjs` and `python -B tools/check_content.py`. Check Easy Level 1 in a fresh browser and on a returning profile. Confirm that a wrong first answer followed by a correct immediate retry leaves one recorded attempt, zero correct, the original due date and no level unlock. A later scheduled review may update item history. It must leave the best full-quiz grade unchanged.

Before wider rollout, use a voluntary, supervised learner test with unseen transfer questions. Record first-attempt accuracy, the distractors chosen, retry success and delayed transfer accuracy separately. Review ambiguous wording and distractors with learners. Report sample sizes and uncertainty. Avoid inferring learning gains from stem counts or retry scores. No telemetry is required.

## 17 December 2026 review

Regenerate the per-topic evidence with `python -B tools/check_content.py --audit > tools/curriculum-audit.csv`. The report uses the actual Study Hub question selector. Each peak is the highest number of first-round questions with identical wording after lowercasing, replacing numbers and collapsing whitespace. Empty peaks mean a reading-only topic. A peak above three triggers editorial review. A peak of one cannot rule out repetitive reasoning.

The first round contains ten Easy items, twenty multiple-choice and five typed Medium items, and thirty typed Hard items. Before this batch, 49 Easy and 19 Hard rounds had a single normalized stem. That narrow measure misses rounds where 29 of 30 prompts use the same template. After the Systems starter, 61 Easy, 65 Medium and 65 Hard rounds exceed the three-use screen. The counts of entirely uniform Easy and Hard rounds are unchanged. General Mathematics now has a second revision described below.

## General Mathematics follow-up

For `general-math`, compare one receipt with two, distinguish charges per file, page and sheet, and test whether a whole-number order crosses a strict or inclusive threshold. The lesson develops these decisions before practice. The four-page booklet uses a setup error, a changing average and a minimum saving. Existing questions stay available in the bank. The ten Easy starters and 55 Medium and Hard application items replace only the first round in each difficulty. No previous score is regraded.

The General Mathematics peaks fell from 10, 20 and 29 to one in each round. Across the catalog, 48 Easy and 19 Hard sets still use just one normalized stem. The broader review queue includes 60 Easy, 64 Medium and 64 Hard rounds. Keep these counts separate. Some questions test a shared idea even with distinct wording. At this checkpoint all 30 first Hard prompts for Functions and Their Graphs still matched one pattern.

The Node test compares the previous and current order at levels two through ten and derives the 35 typed answers from the constraints. The phone test uses a fresh profile to answer all 65 questions and checks level records after reload. A separate test verifies an immediate retry cannot raise the original score or change the review date.

The gate checks all authored quiz IDs, choice uniqueness, response acceptance and ten rounds per difficulty. Separate equations recompute 4,225 numerical keys, their final explanation values and 130 worked results. The comparison allows half a unit in the last displayed decimal for three-place rounding. It never reads the lesson formula as executable code. This tolerance is for editorial checking only. The app still requires the requested rounded value. The 950 paired classifications are compared with their component cases. Fixed reference keys catch unintended changes to the other reviewed items. These checks cannot settle ambiguity or validate every claim. The CSV records a next review for every topic.

Corrections to a worked prompt can change its generated practice, diagnostic and review identifiers. The affected lessons carry exact mappings from generated IDs to the earlier IDs. Check all prior IDs and modes on every content edit. Existing canonical quiz IDs stay fixed. The print check compares titles, headings, objectives, summaries, terms, equations, worked solutions and three selected practice questions with answers. It does not certify all visual rendering.

References for this batch include the [NIST SI tables](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes), [OpenStax on collisions](https://openstax.org/books/physics/pages/8-3-elastic-and-inelastic-collisions) and the [IES practice guide](https://ies.ed.gov/ncee/WWC/PracticeGuide/1) on alternating worked solutions and practice. Learning outcomes for KitePorch users remain unmeasured.

## Functions and Their Graphs · imprint6

The Medium round asks students to choose a rule or representation, then type five results. The Hard round mixes thirty short answers. A student may need to restore a missing domain restriction, translate a graph, reverse an operation, compare two bills, or test an endpoint. Each answer includes reasoning. The questions are part of the online practice bank. The existing six-page booklet stays unchanged.

The first-round peak count for a normalized prompt changed from 1, 17 and 30 to 1, 1 and 1 for Easy, Medium and Hard. The broader three-use screen flags 60 Easy, 63 Medium and 63 Hard sets. Forty-eight Easy and eighteen Hard sets use just one normalized prompt. Recheck the Quadratics set next. Its peaks are 8, 17 and 30.

`tools/functions-rounds.cjs` holds the expected choice text and uses equations, enumeration and boundary checks to verify all 35 typed results. `tools/starters.test.cjs` checks the choice positions, identifiers, malformed input, old bank, Easy set and levels 2 through 10. These checks were prepared with the questions. An independent subject review and trials with learners remain open.

### Why mix problems and delay showing definitions?

| Options considered | Choice | Evidence and confidence |
| --- | --- | --- |
| Repeat one solution pattern or ask students to choose among several | Mix decisions in the first rounds, preserve later drills | Moderate for practice design. The previous Hard round repeated one prompt 30 times. Interleaving research concerns distinguishing strategies over time. One mixed round does not reproduce the full intervention. |
| Display both definitions immediately or let students attempt a distinction first | Let the student choose when to check both definitions | Moderate for encouraging retrieval, low for the exact interface. No claim about local learning gains. |

- [Agarwal, Nunes and Blunt, 2021](https://pdf.poojaagarwal.com/Agarwal_etal_2021_EDPR.pdf) systematically reviewed 50 classroom experiments involving 5,374 learners. The authors found 49 effect sizes. Only 6% of experiments took place outside the group of Western, educated, industrialized, rich and democratic countries. Funding could not be established from the open paper.
- [Rohrer, Dedrick, Hartwig and Cheung, 2020](https://gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf) tested interleaving over four months in 54 US seventh-grade mathematics classes in a cluster randomized trial. The final analysis included 787 of 856 students. The US Institute of Education Sciences supported the research through R305A160263. The context differs from Philippine students using a phone independently.

These older studies address the same learning tasks of selecting a strategy and retrieving a response before feedback. They cannot predict current Philippine usage or show that KitePorch improves retention. Use voluntary trials with unseen problems after a delay before making that claim.
