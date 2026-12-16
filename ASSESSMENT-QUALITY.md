# Easy Level 1 assessment standard

Apply this gate to each proposed starter before adding the lesson to `tools/starters.test.cjs`. The current pilot covers Functions and Their Graphs, Production Planning and Control, and Descriptive Statistics. The optional homepage question is controlled separately by `HOME_STARTER_ENABLED`, which defaults to false. Due reviews take priority when the switch is enabled. Guided cases have their own disabled switch.

## Design and review

1. Map ten questions to ten specific decisions taught or supported by the lesson. Write a short explanation of the reasoning required for each. Changing the names, numbers, word order or context around the same decision still counts as one decision.
2. Include at least two questions in each of four categories. Use `starter: concept` for interpreting a rule or representation, `application` for choosing a method or action in context, `error` for diagnosing a plausible mistake, and `calculation` for obtaining a quantity with appropriate units. Use the other two slots for the highest priority misconceptions.
3. Give four distinct choices with exactly one defensible answer. Use distractors that reflect specific mistakes. Check that the answer follows from the stated information. Recompute values, units, rounding and domain limits independently of the stored answer letter. For an error item, explain how to repair the reasoning.
4. Review the set side by side. Reject a pair whose solution differs only in wording or numerical substitution. The automated screen allows at most three occurrences of a stem after lowercasing, collapsing whitespace and replacing numbers. A passing screen alone cannot establish conceptual variety. Keep numerical repetitions available for fluency practice.
5. Append the ten tagged entries with new stable IDs, `difficulty: easy` and distinct `concept` values. Keep every existing ID, answer, variant and order. Verify all old progress links, later rotations and eligibility. Refresh lesson hashes and any matching guided-case bindings without enabling the pilot. Record the independently checked answer key in the test.

## Release checks

Run `node --test tools/*.test.cjs` and `python -B tools/check_content.py`. Check Easy Level 1 in a fresh browser and on a returning profile. Confirm that a wrong first answer followed by a correct immediate retry leaves one recorded attempt, zero correct, the original due date and no level unlock. A later scheduled review may update item history. It must leave the best full-quiz grade unchanged.

Before wider rollout, use a voluntary, supervised learner test with unseen transfer questions. Record first-attempt accuracy, the distractors chosen, retry success and delayed transfer accuracy separately. Review ambiguous wording and distractors with learners. Report sample sizes and uncertainty. Avoid inferring learning gains from stem counts or retry scores. No telemetry is required.
