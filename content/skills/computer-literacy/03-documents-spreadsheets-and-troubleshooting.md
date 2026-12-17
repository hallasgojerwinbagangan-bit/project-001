---
id: skills-computer-literacy-documents-spreadsheets-and-troubleshooting
pillar: skills
subject: Computer Literacy
title: Documents, spreadsheets and troubleshooting
summary: A reliable digital workflow separates inputs, transformations and outputs and checks changes systematically. A spreadsheet total changes after a row is added.
objectives:
- Reproduce a spreadsheet discrepancy with a tiny dataset.
- Verify that a corrected formula includes the intended rows.
prerequisites:
- skills-computer-literacy-internet-safety-and-account-hygiene
license: CC BY-NC-SA 4.0
sources:
- KitePorch original examples and exercises
order: 3
capabilities:
  assessments: false
formulas: []
key_terms:
- term: Reproducible test
  definition: A repeatable procedure used to verify a suspected problem or fix.
- term: Range
  definition: Group of cells referenced by an expression.
- term: Formula
  definition: Expression evaluated to calculate a result.
- term: Data type
  definition: Kind of value stored in a cell.
- term: Regression
  definition: Failure of behavior that worked before an edit.
- term: Minimal example
  definition: Smallest dataset that still reproduces a problem.
quiz: []
worked_problems: []
track: Skills
contexts: []
version: 2026.12.16-r4
curriculum_code: KitePorch independent review
semester: Flexible review
minutes: 3
verified_by: KitePorch
last_verified: '2026-12-16'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
changelog: Revised objectives, worked case and glossary
---

## Find the row missing from a total

Put 10, 15 and 20 into B2 through B4. The hand total is 45. Add 5 in B5. If the result remains 45, inspect whether the expression still ends at B4. In a copy, test SUM(B2:B5) and expect 50. If the result differs, check whether the new value was stored as text. Save a revision before applying the change to the full sheet.

{{Reproducible test|A repeatable procedure used to verify a suspected problem or fix.}}

Check the formula range and input types, save a version, test one change at a time and verify with a small hand calculation. Avoid reinstalling software before identifying the actual cause of a problem.
