---
id: cat-math
title: Entrance Mathematics · Ratios under time pressure
subject: Entrance Exam Review
pillar: academics
summary: Convert a part-to-part ratio into a share by summing both components. A ratio of two to three gives two of five, so a quick bound is below half.
objectives:
- Recover an original price after unequal successive percentage changes.
- Calculate the percentage selected from the combined pool.
formulas:
- name: Part to whole
  expr: R = 100 × x/(x+y)
  when: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Complement
  definition: Members of the specified universe outside a selected set.
- term: Ratio
  definition: Multiplicative comparison of two quantities.
- term: Percentage point
  definition: Unit for an absolute difference between percentages.
- term: Multiplier
  definition: Factor remaining after a proportional change.
- term: Reference quantity
  definition: Amount to which a fraction or percentage applies.
- term: Inverse operation
  definition: Operation undoing a previous step under its valid conditions.
worked_problems:
- id: case-1
  problem: Find the percentage selected from the combined pool. Selected candidates = 6. Remaining candidates = 3.
  given: x = 6, y = 3
  required: percentage selected from the combined pool
  steps:
  - Convert a part-to-part ratio into a share by summing both components. A ratio of two to three gives two of five, so a quick bound is below half.
  - x = selected candidates. y = remaining candidates.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: If groups overlap, addition double counts shared members. Check disjointness before computing a total.
- id: case-2
  problem: Find the percentage selected from the combined pool. Selected candidates = 4. Remaining candidates = 5.
  given: x = 4, y = 5
  required: percentage selected from the combined pool
  steps:
  - Convert a part-to-part ratio into a share by summing both components. A ratio of two to three gives two of five, so a quick bound is below half.
  - x = selected candidates. y = remaining candidates.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: If groups overlap, addition double counts shared members. Check disjointness before computing a total.
- id: case-9
  problem: A price rises 25% then falls 20%. Find the overall percentage change.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Use a base of 100.
  - After the increase the value is 125.
  - The decrease is 0.20 × 125 = 25. The price returns to 100.
  answer: '0'
  common_mistakes: Successive percentages use different bases.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A price rises 25% then falls 20%. Find the overall percentage change. Give a number only.
  answer: '0'
  explanation: Use a base of 100. After the increase the value is 125. The decrease is 0.20 × 125 = 25. The price returns to 100. Successive percentages use different bases.
  variant: true
  concept: Entrance Mathematics
- id: model-1
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 2 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 2/(2+6) = 25
  concept: Part to whole
  variant: true
  choices:
  - A. 28
  - B. 12
  - C. 25
  - D. 75
- id: model-2
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 8 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 8/(8+7) = 53.333
  concept: Part to whole
  variant: true
  choices:
  - A. 53.333
  - B. 15
  - C. 46.667
  - D. 56.333
- id: model-3
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 2 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 2/(2+7) = 22.222
  concept: Part to whole
  variant: true
  choices:
  - A. 22.222
  - B. 21.222
  - C. 23.222
  - D. 36.364
- id: model-4
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 5 and y = 4. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 5/(5+4) = 55.556
  concept: Part to whole
  variant: true
  choices:
  - A. 55.556
  - B. 9
  - C. 44.444
  - D. 63.636
- id: model-5
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 7 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 7/(7+8) = 46.667
  concept: Part to whole
  variant: true
  choices:
  - A. 48.667
  - B. 53.333
  - C. 46.667
  - D. 56
- id: model-6
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 5 and y = 3. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 5/(5+3) = 62.5
  concept: Part to whole
  variant: true
  choices:
  - A. 61.5
  - B. 65.5
  - C. 66.5
  - D. 62.5
- id: model-7
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 8 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 8/(8+6) = 57.143
  concept: Part to whole
  variant: true
  choices:
  - A. 59.143
  - B. 14
  - C. 57.143
  - D. 60.143
- id: model-8
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 8 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 8/(8+9) = 47.059
  concept: Part to whole
  variant: true
  choices:
  - A. 46.059
  - B. 47.059
  - C. 17
  - D. 52.941
- id: model-9
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 3 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 3/(3+7) = 30
  concept: Part to whole
  variant: true
  choices:
  - A. 31
  - B. 32
  - C. 30
  - D. 41.667
- id: model-10
  difficulty: easy
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. Use x = 5 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). 100 × 5/(5+9) = 35.714
  concept: Part to whole
  variant: true
  choices:
  - A. 37.714
  - B. 36.714
  - C. 35.714
  - D. 34.714
- id: model-11
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 9. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+9) = 25.
  concept: Part to whole
  variant: true
  choices:
  - A. 27
  - B. 25
  - C. 75
  - D. 28
- id: model-12
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 2. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+2) = 71.429.
  concept: Part to whole
  variant: true
  choices:
  - A. 28.571
  - B. 70.429
  - C. 10
  - D. 71.429
- id: model-13
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 1. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+1) = 90.
  concept: Part to whole
  variant: true
  choices:
  - A. 9
  - B. 10
  - C. 93
  - D. 90
- id: model-14
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 4. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+4) = 66.667.
  concept: Part to whole
  variant: true
  choices:
  - A. 66.667
  - B. 33.333
  - C. 67.667
  - D. 12
- id: model-15
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 8. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+8) = 52.941.
  concept: Part to whole
  variant: true
  choices:
  - A. 52.941
  - B. 54.941
  - C. 72
  - D. 53.941
- id: model-16
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 2. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+2) = 50.
  concept: Part to whole
  variant: true
  choices:
  - A. 49
  - B. 4
  - C. 52
  - D. 50
- id: model-17
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 6. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+6) = 53.846.
  concept: Part to whole
  variant: true
  choices:
  - A. 56.846
  - B. 13
  - C. 53.846
  - D. 57.846
- id: model-18
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 8. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+8) = 50.
  concept: Part to whole
  variant: true
  choices:
  - A. 16
  - B. 50
  - C. 55.556
  - D. 53
- id: model-19
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 1. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+1) = 85.714.
  concept: Part to whole
  variant: true
  choices:
  - A. 7
  - B. 87.714
  - C. 14.286
  - D. 85.714
- id: model-20
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 2. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+2) = 60.
  concept: Part to whole
  variant: true
  choices:
  - A. 60
  - B. 40
  - C. 64
  - D. 63
- id: model-21
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 3. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+3) = 40.
  concept: Part to whole
  variant: true
  choices:
  - A. 40
  - B. 60
  - C. 43
  - D. 39
- id: model-22
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 4. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+4) = 42.857.
  concept: Part to whole
  variant: true
  choices:
  - A. 57.143
  - B. 43.857
  - C. 42.857
  - D. 7
- id: model-23
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 4. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+4) = 69.231.
  concept: Part to whole
  variant: true
  choices:
  - A. 69.231
  - B. 73.333
  - C. 71.231
  - D. 70.231
- id: model-24
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 1. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+1) = 87.5.
  concept: Part to whole
  variant: true
  choices:
  - A. 91.5
  - B. 89.5
  - C. 87.5
  - D. 12.5
- id: model-25
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 2. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+2) = 81.818.
  concept: Part to whole
  variant: true
  choices:
  - A. 82.818
  - B. 18.182
  - C. 81.818
  - D. 11
- id: model-26
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 5. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+5) = 54.545.
  concept: Part to whole
  variant: true
  choices:
  - A. 56.545
  - B. 58.545
  - C. 53.545
  - D. 54.545
- id: model-27
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 4. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+4) = 33.333.
  concept: Part to whole
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 66.667
  - D. 33.333
- id: model-28
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 2. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+2) = 75.
  concept: Part to whole
  variant: true
  choices:
  - A. 75
  - B. 77
  - C. 76
  - D. 80
- id: model-29
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 1. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+1) = 75.
  concept: Part to whole
  variant: true
  choices:
  - A. 75
  - B. 83.333
  - C. 4
  - D. 74
- id: model-30
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 4. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+4) = 20.
  concept: Part to whole
  variant: true
  choices:
  - A. 19
  - B. 22
  - C. 20
  - D. 23
- id: model-31
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 6. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+6) = 60.
  concept: Part to whole
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 6. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '45.455'
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+6) = 45.455.
  concept: Part to whole
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 5. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '28.571'
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+5) = 28.571.
  concept: Part to whole
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 8. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '38.462'
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+8) = 38.462.
  concept: Part to whole
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates. The recorded y is 3. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '70'
  explanation: Part to whole. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+3) = 70.
  concept: Part to whole
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 5) and B uses
    (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-31.944'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+5) = 44.444. B gives 100 × 1/(1+7) = 12.5. Subtract using unrounded values to obtain -31.944.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 6) and B uses
    (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+6) = 40. B gives 100 × 4/(4+4) = 50. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (1, 5) and B uses
    (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10.606'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 1/(1+5) = 16.667. B gives 100 × 3/(3+8) = 27.273. Subtract using unrounded values to obtain 10.606.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (2, 9) and B uses
    (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.182'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 2/(2+9) = 18.182. B gives 100 × 1/(1+9) = 10. Subtract using unrounded values to obtain -8.182.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (6, 8) and B uses
    (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.297'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 6/(6+8) = 42.857. B gives 100 × 6/(6+7) = 46.154. Subtract using unrounded values to obtain 3.297.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 9) and B uses
    (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '49.231'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+9) = 30.769. B gives 100 × 8/(8+2) = 80. Subtract using unrounded values to obtain 49.231.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (1, 2) and B uses
    (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '39.394'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 1/(1+2) = 33.333. B gives 100 × 8/(8+3) = 72.727. Subtract using unrounded values to obtain 39.394.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 1) and B uses
    (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-36.25'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+1) = 80. B gives 100 × 7/(7+9) = 43.75. Subtract using unrounded values to obtain -36.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (3, 6) and B uses
    (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.333'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 3/(3+6) = 33.333. B gives 100 × 2/(2+6) = 25. Subtract using unrounded values to obtain -8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (1, 6) and B uses
    (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 1/(1+6) = 14.286. B gives 100 × 9/(9+5) = 64.286. Subtract using unrounded values to obtain 50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (6, 3) and B uses
    (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-25'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 6/(6+3) = 66.667. B gives 100 × 5/(5+7) = 41.667. Subtract using unrounded values to obtain -25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (8, 5) and B uses
    (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-41.538'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 8/(8+5) = 61.538. B gives 100 × 2/(2+8) = 20. Subtract using unrounded values to obtain -41.538.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (6, 4) and B uses
    (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 6/(6+4) = 60. B gives 100 × 6/(6+9) = 40. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (1, 7) and B uses
    (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '37.5'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 1/(1+7) = 12.5. B gives 100 × 1/(1+1) = 50. Subtract using unrounded values to obtain 37.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 4) and B uses
    (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16.667'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+4) = 50. B gives 100 × 4/(4+2) = 66.667. Subtract using unrounded values to obtain 16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (3, 8) and B uses
    (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22.727'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 3/(3+8) = 27.273. B gives 100 × 3/(3+3) = 50. Subtract using unrounded values to obtain 22.727.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (1, 9) and B uses
    (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26.364'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 1/(1+9) = 10. B gives 100 × 4/(4+7) = 36.364. Subtract using unrounded values to obtain 26.364.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (6, 7) and B uses
    (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28.846'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 6/(6+7) = 46.154. B gives 100 × 9/(9+3) = 75. Subtract using unrounded values to obtain 28.846.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (8, 2) and B uses
    (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-55'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 8/(8+2) = 80. B gives 100 × 1/(1+3) = 25. Subtract using unrounded values to obtain -55.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (8, 3) and B uses
    (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16.162'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 8/(8+3) = 72.727. B gives 100 × 8/(8+1) = 88.889. Subtract using unrounded values to obtain 16.162.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (7, 9) and B uses
    (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22.917'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 7/(7+9) = 43.75. B gives 100 × 2/(2+1) = 66.667. Subtract using unrounded values to obtain 22.917.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 8) and B uses
    (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '23.81'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+8) = 33.333. B gives 100 × 4/(4+3) = 57.143. Subtract using unrounded values to obtain 23.81.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (9, 5) and B uses
    (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26.786'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 9/(9+5) = 64.286. B gives 100 × 3/(3+5) = 37.5. Subtract using unrounded values to obtain -26.786.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (5, 7) and B uses
    (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8.333'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 5/(5+7) = 41.667. B gives 100 × 9/(9+9) = 50. Subtract using unrounded values to obtain 8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (2, 8) and B uses
    (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '63.333'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 2/(2+8) = 20. B gives 100 × 5/(5+1) = 83.333. Subtract using unrounded values to obtain 63.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (6, 9) and B uses
    (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 6/(6+9) = 40. B gives 100 × 7/(7+7) = 50. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (1, 1) and B uses
    (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8.333'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 1/(1+1) = 50. B gives 100 × 7/(7+5) = 58.333. Subtract using unrounded values to obtain 8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 2) and B uses
    (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11.111'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+2) = 66.667. B gives 100 × 7/(7+2) = 77.778. Subtract using unrounded values to obtain 11.111.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (3, 3) and B uses
    (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.25'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 3/(3+3) = 50. B gives 100 × 9/(9+7) = 56.25. Subtract using unrounded values to obtain 6.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the percentage selected from the combined pool, find the signed change from A to B. x = selected candidates. y = remaining candidates. A uses (4, 7) and B uses
    (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-25.253'
  explanation: Part to whole. R = 100 × x/(x+y). A gives 100 × 4/(4+7) = 36.364. B gives 100 × 1/(1+8) = 11.111. Subtract using unrounded values to obtain -25.253.
  concept: Change across cases
  variant: true
  type: identification
order: 1
track: Entrance
contexts:
- review_college
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 13
prerequisites:
- general-math
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://upcat.up.edu.ph/htmls/aboutupcat.html
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Reverse a percentage without reversing the wrong base

An item rises by twenty percent, then falls by twenty percent of the new price. Its final price is ₱480. Let p be the starting price. The two adjustments multiply p by 1.20 and then 0.80, giving 0.96p = 480. Dividing by 0.96 yields ₱500.

Check the forward path. The first move adds ₱100 and the second removes 0.20 × ₱600 = ₱120. Equal percentages have unequal bases. During a timed test, try a starting value of one hundred to expose the four percent loss quickly. To recover from 96 to 100 requires an increase of 4/96, about 4.17 percent.

A change from 20% to 25% is five percentage points. Dividing that five-point increase by the original 20 gives 25% relative growth. Identify the reference before choosing an option.

## Part to whole · complement

{{Complement|Members of the specified universe outside a selected set}}. Find the percentage selected from the combined pool. x = selected candidates. y = remaining candidates.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

If groups overlap, addition double counts shared members. Check disjointness before computing a total.

A price rises 25% then falls 20%. Find the overall percentage change.

Use a base of 100. After the increase the value is 125. The decrease is 0.20 × 125 = 25. The price returns to 100. Successive percentages use different bases.

A second discount problem starts with a ₱720 receipt after a ten percent reduction. Ninety percent of the original amount remains, so dividing 720 by 0.90 recovers ₱800. Adding ten percent to the receipt gives only ₱792. The difference is eight pesos because that addition used the smaller base. Test any proposed original by applying the advertised reduction again.
