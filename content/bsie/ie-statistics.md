---
id: ie-statistics
title: Statistical Analysis for IE · Paired differences
subject: Industrial Engineering
pillar: academics
summary: Pairing observations from the same job can remove persistent differences among jobs. Compute one signed difference per pair before summarizing across pairs.
objectives:
- Calculate a mean reduction while retaining the individual before-and-after matches.
- Calculate the signed minutes saved for the same job.
formulas:
- name: Paired contrast
  expr: R = x-y
  when: Find the signed minutes saved for the same job. x = before time in min. y = after time in min.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Matched pair
  definition: Observations linked by a shared experimental unit.
- term: Within-pair variation
  definition: Change between related measurements on the same unit.
- term: Mean difference
  definition: Sum of the signed paired differences divided by the number of pairs.
- term: Difference score
  definition: Signed change for one matched pair.
- term: Pair identifier
  definition: Stable label linking observations of the same unit.
- term: Practice effect
  definition: Change attributable to familiarity gained through repetition.
worked_problems:
- id: case-1
  problem: Find the signed minutes saved for the same job. Before time in min = 6. After time in min = 3.
  given: x = 6, y = 3
  required: signed minutes saved for the same job
  steps:
  - Pairing observations from the same job can remove persistent differences among jobs. Compute one signed difference per pair before summarizing across pairs.
  - x = before time in min. y = after time in min.
  - Substitute into R = x-y.
  - Calculate R = 6-3 = 3.
  answer: '3'
  common_mistakes: A negative saving is a slowdown. Pairing unrelated jobs by row order creates a misleading comparison.
- id: case-2
  problem: Find the signed minutes saved for the same job. Before time in min = 4. After time in min = 5.
  given: x = 4, y = 5
  required: signed minutes saved for the same job
  steps:
  - Pairing observations from the same job can remove persistent differences among jobs. Compute one signed difference per pair before summarizing across pairs.
  - x = before time in min. y = after time in min.
  - Substitute into R = x-y.
  - Calculate R = 4-5 = -1.
  - Check against the first case. The signed change is -1 − (3) = -4.
  answer: '-1'
  common_mistakes: A negative saving is a slowdown. Pairing unrelated jobs by row order creates a misleading comparison.
- id: case-9
  problem: Paired before and after waits are (9,6), (10,12) and (8,3) in minutes. Find mean saving.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Compute before minus after within pairs. Savings are 3, −2 and 5.
  - Add them to obtain 6.
  - Divide by three pairs.
  answer: '2'
  common_mistakes: Taking absolute differences conceals the slowdown.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Paired before and after waits are (9,6), (10,12) and (8,3) in minutes. Find mean saving. Give a number only.
  answer: '2'
  explanation: Compute before minus after within pairs. Savings are 3, −2 and 5. Add them to obtain 6. Divide by three pairs. Taking absolute differences conceals the slowdown.
  variant: true
  concept: Statistical Analysis for IE
- id: model-1
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 9 and y = 5. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. 9-5 = 4
  concept: Paired contrast
  variant: true
  choices:
  - A. 45
  - B. -4
  - C. 4
  - D. 3
- id: model-2
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 1 and y = 7. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. 1-7 = -6
  concept: Paired contrast
  variant: true
  choices:
  - A. -3
  - B. -5
  - C. 7
  - D. -6
- id: model-3
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 1 and y = 9. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Paired contrast. R = x-y. 1-9 = -8
  concept: Paired contrast
  variant: true
  choices:
  - A. -6
  - B. -8
  - C. -9
  - D. 9
- id: model-4
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 6 and y = 5. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Paired contrast. R = x-y. 6-5 = 1
  concept: Paired contrast
  variant: true
  choices:
  - A. 1
  - B. 2
  - C. 30
  - D. 3
- id: model-5
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 8 and y = 3. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Paired contrast. R = x-y. 8-3 = 5
  concept: Paired contrast
  variant: true
  choices:
  - A. 5
  - B. 11
  - C. 8
  - D. 6
- id: model-6
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 7 and y = 2. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. 7-2 = 5
  concept: Paired contrast
  variant: true
  choices:
  - A. 8
  - B. 6
  - C. 7
  - D. 5
- id: model-7
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 2 and y = 9. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Paired contrast. R = x-y. 2-9 = -7
  concept: Paired contrast
  variant: true
  choices:
  - A. -4
  - B. -7
  - C. -3
  - D. -8
- id: model-8
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 6 and y = 1. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. 6-1 = 5
  concept: Paired contrast
  variant: true
  choices:
  - A. 4
  - B. 9
  - C. 5
  - D. 6
- id: model-9
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 3 and y = 8. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. 3-8 = -5
  concept: Paired contrast
  variant: true
  choices:
  - A. -1
  - B. -6
  - C. -5
  - D. -2
- id: model-10
  difficulty: easy
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. Use x = 4 and y = 3. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. 4-3 = 1
  concept: Paired contrast
  variant: true
  choices:
  - A. 3
  - B. 7
  - C. 1
  - D. 5
- id: model-11
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 9. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. Correct x to 10 − 2 = 8. Then 8-9 = -1.
  concept: Paired contrast
  variant: true
  choices:
  - A. 2
  - B. 0
  - C. -1
  - D. 17
- id: model-12
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 6. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Paired contrast. R = x-y. Correct x to 5 − 2 = 3. Then 3-6 = -3.
  concept: Paired contrast
  variant: true
  choices:
  - A. -3
  - B. -2
  - C. -1
  - D. 1
- id: model-13
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 5. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Paired contrast. R = x-y. Correct x to 10 − 2 = 8. Then 8-5 = 3.
  concept: Paired contrast
  variant: true
  choices:
  - A. 5
  - B. 3
  - C. 13
  - D. 2
- id: model-14
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 2. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. Correct x to 8 − 2 = 6. Then 6-2 = 4.
  concept: Paired contrast
  variant: true
  choices:
  - A. 6
  - B. 12
  - C. 4
  - D. 7
- id: model-15
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 8. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Paired contrast. R = x-y. Correct x to 10 − 2 = 8. Then 8-8 = 0.
  concept: Paired contrast
  variant: true
  choices:
  - A. 3
  - B. 0
  - C. 4
  - D. 16
- id: model-16
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 5. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Paired contrast. R = x-y. Correct x to 6 − 2 = 4. Then 4-5 = -1.
  concept: Paired contrast
  variant: true
  choices:
  - A. 0
  - B. -1
  - C. 3
  - D. 1
- id: model-17
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 1. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. Correct x to 3 − 2 = 1. Then 1-1 = 0.
  concept: Paired contrast
  variant: true
  choices:
  - A. 1
  - B. 2
  - C. 4
  - D. 0
- id: model-18
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 6. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. Correct x to 8 − 2 = 6. Then 6-6 = 0.
  concept: Paired contrast
  variant: true
  choices:
  - A. 1
  - B. -1
  - C. 4
  - D. 0
- id: model-19
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 6. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. Correct x to 6 − 2 = 4. Then 4-6 = -2.
  concept: Paired contrast
  variant: true
  choices:
  - A. 2
  - B. 1
  - C. -3
  - D. -2
- id: model-20
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 1. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. Correct x to 4 − 2 = 2. Then 2-1 = 1.
  concept: Paired contrast
  variant: true
  choices:
  - A. 4
  - B. 0
  - C. 1
  - D. 3
- id: model-21
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 4. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. Correct x to 6 − 2 = 4. Then 4-4 = 0.
  concept: Paired contrast
  variant: true
  choices:
  - A. 3
  - B. -1
  - C. 0
  - D. 4
- id: model-22
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 1. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. Correct x to 7 − 2 = 5. Then 5-1 = 4.
  concept: Paired contrast
  variant: true
  choices:
  - A. 6
  - B. 7
  - C. 3
  - D. 4
- id: model-23
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 7. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Paired contrast. R = x-y. Correct x to 4 − 2 = 2. Then 2-7 = -5.
  concept: Paired contrast
  variant: true
  choices:
  - A. -5
  - B. -1
  - C. -2
  - D. 9
- id: model-24
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 1. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Paired contrast. R = x-y. Correct x to 10 − 2 = 8. Then 8-1 = 7.
  concept: Paired contrast
  variant: true
  choices:
  - A. 7
  - B. -7
  - C. 6
  - D. 8
- id: model-25
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 9. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Paired contrast. R = x-y. Correct x to 5 − 2 = 3. Then 3-9 = -6.
  concept: Paired contrast
  variant: true
  choices:
  - A. 12
  - B. 27
  - C. -6
  - D. -2
- id: model-26
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 2. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. Correct x to 10 − 2 = 8. Then 8-2 = 6.
  concept: Paired contrast
  variant: true
  choices:
  - A. 5
  - B. 8
  - C. -6
  - D. 6
- id: model-27
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 5. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Paired contrast. R = x-y. Correct x to 3 − 2 = 1. Then 1-5 = -4.
  concept: Paired contrast
  variant: true
  choices:
  - A. -4
  - B. 6
  - C. 0
  - D. -1
- id: model-28
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 7. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Paired contrast. R = x-y. Correct x to 10 − 2 = 8. Then 8-7 = 1.
  concept: Paired contrast
  variant: true
  choices:
  - A. 1
  - B. 5
  - C. 3
  - D. -1
- id: model-29
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 6. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Paired contrast. R = x-y. Correct x to 7 − 2 = 5. Then 5-6 = -1.
  concept: Paired contrast
  variant: true
  choices:
  - A. 3
  - B. 30
  - C. 0
  - D. -1
- id: model-30
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 6. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Paired contrast. R = x-y. Correct x to 9 − 2 = 7. Then 7-6 = 1.
  concept: Paired contrast
  variant: true
  choices:
  - A. 42
  - B. 1
  - C. 13
  - D. 4
- id: model-31
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 8. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Paired contrast. R = x-y. Correct x to 6 − 2 = 4. Then 4-8 = -4.
  concept: Paired contrast
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 9. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Paired contrast. R = x-y. Correct x to 9 − 2 = 7. Then 7-9 = -2.
  concept: Paired contrast
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 3. The original x of 11 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Paired contrast. R = x-y. Correct x to 11 − 2 = 9. Then 9-3 = 6.
  concept: Paired contrast
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 3. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Paired contrast. R = x-y. Correct x to 8 − 2 = 6. Then 6-3 = 3.
  concept: Paired contrast
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the signed minutes saved for the same job. x = before time in min. y = after time in min. The recorded y is 9. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Paired contrast. R = x-y. Correct x to 8 − 2 = 6. Then 6-9 = -3.
  concept: Paired contrast
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (5, 2) and B uses (9, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Paired contrast. R = x-y. A gives 5-2 = 3. B gives 9-5 = 4. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (7, 3) and B uses (9, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Paired contrast. R = x-y. A gives 7-3 = 4. B gives 9-4 = 5. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (8, 4) and B uses (4, 1)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Paired contrast. R = x-y. A gives 8-4 = 4. B gives 4-1 = 3. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (3, 1) and B uses (3, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Paired contrast. R = x-y. A gives 3-1 = 2. B gives 3-5 = -2. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (5, 9) and B uses (5, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Paired contrast. R = x-y. A gives 5-9 = -4. B gives 5-5 = 0. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (5, 3) and B uses (3, 3)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Paired contrast. R = x-y. A gives 5-3 = 2. B gives 3-3 = 0. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (1, 2) and B uses (9, 7)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Paired contrast. R = x-y. A gives 1-2 = -1. B gives 9-7 = 2. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (3, 7) and B uses (6, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Paired contrast. R = x-y. A gives 3-7 = -4. B gives 6-4 = 2. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (2, 2) and B uses (4, 2)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Paired contrast. R = x-y. A gives 2-2 = 0. B gives 4-2 = 2. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (1, 6) and B uses (7, 7)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Paired contrast. R = x-y. A gives 1-6 = -5. B gives 7-7 = 0. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (2, 6) and B uses (2, 3)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Paired contrast. R = x-y. A gives 2-6 = -4. B gives 2-3 = -1. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (2, 5) and B uses (9, 1)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Paired contrast. R = x-y. A gives 2-5 = -3. B gives 9-1 = 8. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (7, 8) and B uses (3, 2)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Paired contrast. R = x-y. A gives 7-8 = -1. B gives 3-2 = 1. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (7, 4) and B uses (4, 7)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Paired contrast. R = x-y. A gives 7-4 = 3. B gives 4-7 = -3. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (9, 4) and B uses (5, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Paired contrast. R = x-y. A gives 9-4 = 5. B gives 5-4 = 1. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (4, 1) and B uses (4, 9)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Paired contrast. R = x-y. A gives 4-1 = 3. B gives 4-9 = -5. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (3, 5) and B uses (9, 9)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Paired contrast. R = x-y. A gives 3-5 = -2. B gives 9-9 = 0. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (5, 5) and B uses (9, 2)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Paired contrast. R = x-y. A gives 5-5 = 0. B gives 9-2 = 7. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (3, 3) and B uses (2, 8)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Paired contrast. R = x-y. A gives 3-3 = 0. B gives 2-8 = -6. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (9, 7) and B uses (2, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Paired contrast. R = x-y. A gives 9-7 = 2. B gives 2-4 = -2. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (6, 4) and B uses (9, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Paired contrast. R = x-y. A gives 6-4 = 2. B gives 9-5 = 4. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (4, 2) and B uses (9, 8)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Paired contrast. R = x-y. A gives 4-2 = 2. B gives 9-8 = 1. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (7, 7) and B uses (8, 6)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Paired contrast. R = x-y. A gives 7-7 = 0. B gives 8-6 = 2. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (2, 3) and B uses (9, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Paired contrast. R = x-y. A gives 2-3 = -1. B gives 9-5 = 4. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (9, 1) and B uses (3, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Paired contrast. R = x-y. A gives 9-1 = 8. B gives 3-4 = -1. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (3, 2) and B uses (9, 6)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Paired contrast. R = x-y. A gives 3-2 = 1. B gives 9-6 = 3. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (4, 7) and B uses (9, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Paired contrast. R = x-y. A gives 4-7 = -3. B gives 9-5 = 4. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (5, 4) and B uses (5, 7)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Paired contrast. R = x-y. A gives 5-4 = 1. B gives 5-7 = -2. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (4, 9) and B uses (1, 3)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Paired contrast. R = x-y. A gives 4-9 = -5. B gives 1-3 = -2. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the signed minutes saved for the same job, find the signed change from A to B. x = before time in min. y = after time in min. A uses (9, 9) and B uses (7, 1)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Paired contrast. R = x-y. A gives 9-9 = 0. B gives 7-1 = 6. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
order: 19
track: BSIE
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: CHED CMO 96 s. 2017
semester: Flexible review
minutes: 12
prerequisites:
- stats-descriptive
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://ched.gov.ph/wp-content/uploads/2018/04/CMO-96-s.-2017-BS-Industrial-Engineering.pdf
- https://qcu.edu.ph/academics/colleges-and-courses-offered/college-of-engineering/
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Preserve the direction of a paired change

Four tasks take 12, 9, 15 and 10 minutes before a layout change. Their corresponding later times are 10, 10, 11 and 9. Define a positive reduction as before minus after. The four reductions are 2, −1, 4 and 1 minute. Their sum is six and their mean is 1.5 minutes.

One task became slower despite the positive mean. The squared deviations from 1.5 sum to 0.25 + 6.25 + 6.25 + 0.25 = 13. Divide by three to obtain a sample variance of about 4.33 square minutes. Sorting each list independently could preserve the means while destroying the pairing and changing the variance.

Build a difference column, then calculate its mean and spread. A paired comparison uses the number of complete pairs as the sample size. Missing one side leaves an incomplete pair.

## Paired contrast · matched pair

{{Matched pair|Observations linked by a shared experimental unit}}. Find the signed minutes saved for the same job. x = before time in min. y = after time in min.

With x = 6 and y = 3, the calculation gives `6-3 = 3`. Hold y at 3 and raise x to 7. The result becomes `7-3 = 4`. The change attributable to this one input under the stated model is **1**.

A negative saving is a slowdown. Pairing unrelated jobs by row order creates a misleading comparison.

Paired before and after waits are (9,6), (10,12) and (8,3) in minutes. Find mean saving.

Compute before minus after within pairs. Savings are 3, −2 and 5. Add them to obtain 6. Divide by three pairs. Taking absolute differences conceals the slowdown.
