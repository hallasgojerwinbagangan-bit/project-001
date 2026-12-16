---
id: general-math
title: General Mathematics · Modeling a service bill
subject: STEM
pillar: academics
summary: A fixed charge creates a nonzero intercept. Each page adds the same marginal cost, so changes in a quote depend on page count alone when the fee stays fixed.
objectives:
- Locate the first whole order size for which a lower page rate offsets a higher setup fee.
- Calculate the total in pesos at three pesos per page plus setup.
formulas:
- name: Affine cost
  expr: R = 3 × x+y
  when: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Marginal cost
  definition: Extra spending caused by one additional page.
- term: Fixed cost
  definition: Charge incurred once for the whole order.
- term: Variable cost
  definition: Expense that changes with the number of items.
- term: Break point
  definition: Input at which the preferred pricing rule can change.
- term: Intercept
  definition: Charge predicted at zero pages under the specified rule.
- term: Discrete domain
  definition: Set of permissible whole page counts.
worked_problems:
- id: case-1
  problem: Find the total in pesos at three pesos per page plus setup. Billable pages = 6. Setup fee in pesos = 3.
  given: x = 6, y = 3
  required: total in pesos at three pesos per page plus setup
  steps:
  - A fixed charge creates a nonzero intercept. Each page adds the same marginal cost, so changes in a quote depend on page count alone when the fee stays fixed.
  - x = billable pages. y = setup fee in pesos.
  - Substitute into R = 3 × x+y.
  - Calculate R = 3 × 6+3 = 21.
  answer: '21'
  common_mistakes: Average price per page also includes a share of setup. It falls as a fixed fee is spread over more pages.
- id: case-2
  problem: Find the total in pesos at three pesos per page plus setup. Billable pages = 4. Setup fee in pesos = 5.
  given: x = 4, y = 5
  required: total in pesos at three pesos per page plus setup
  steps:
  - A fixed charge creates a nonzero intercept. Each page adds the same marginal cost, so changes in a quote depend on page count alone when the fee stays fixed.
  - x = billable pages. y = setup fee in pesos.
  - Substitute into R = 3 × x+y.
  - Calculate R = 3 × 4+5 = 17.
  - Check against the first case. The signed change is 17 − (21) = -4.
  answer: '17'
  common_mistakes: Average price per page also includes a share of setup. It falls as a fixed fee is spread over more pages.
- id: case-9
  problem: Two printing shops quote 20 + 2n and 5 + 3n pesos for n pages. When is the first cheaper?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Compare totals using 20 + 2n < 5 + 3n.
  - Subtract 2n and then 5 to obtain 15 < n.
  - A page count is a whole number. Check n = 16, where the quotes are 52 and 53.
  answer: '16'
  common_mistakes: At 15 pages the totals tie.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Two printing shops quote 20 + 2n and 5 + 3n pesos for n pages. When is the first cheaper? Give the minimum whole page count as a number.
  answer: '16'
  explanation: Compare totals using 20 + 2n < 5 + 3n. Subtract 2n and then 5 to obtain 15 < n. A page count is a whole number. Check n = 16, where the quotes are 52 and 53.
    At 15 pages the totals tie.
  variant: true
  concept: General Mathematics
- id: model-1
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 4 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Affine cost. R = 3 × x+y. 3 × 4+9 = 21
  concept: Affine cost
  variant: true
  choices:
  - A. 21
  - B. 13
  - C. 31
  - D. 20
- id: model-2
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 5 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. 3 × 5+2 = 17
  concept: Affine cost
  variant: true
  choices:
  - A. 18
  - B. 17
  - C. 11
  - D. 20
- id: model-3
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 5 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Affine cost. R = 3 × x+y. 3 × 5+5 = 20
  concept: Affine cost
  variant: true
  choices:
  - A. 19
  - B. 22
  - C. 24
  - D. 20
- id: model-4
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 1 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Affine cost. R = 3 × x+y. 3 × 1+2 = 5
  concept: Affine cost
  variant: true
  choices:
  - A. 3
  - B. 8
  - C. 11
  - D. 5
- id: model-5
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 3 and y = 4. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Affine cost. R = 3 × x+y. 3 × 3+4 = 13
  concept: Affine cost
  variant: true
  choices:
  - A. 13
  - B. 19
  - C. 15
  - D. 17
- id: model-6
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 1 and y = 1. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. 3 × 1+1 = 4
  concept: Affine cost
  variant: true
  choices:
  - A. 5
  - B. 4
  - C. 7
  - D. 2
- id: model-7
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 7 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. 3 × 7+6 = 27
  concept: Affine cost
  variant: true
  choices:
  - A. 28
  - B. 27
  - C. 42
  - D. 13
- id: model-8
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 8 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Affine cost. R = 3 × x+y. 3 × 8+5 = 29
  concept: Affine cost
  variant: true
  choices:
  - A. 35
  - B. 33
  - C. 40
  - D. 29
- id: model-9
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 9 and y = 1. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Affine cost. R = 3 × x+y. 3 × 9+1 = 28
  concept: Affine cost
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 28
  - D. 30
- id: model-10
  difficulty: easy
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 6 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. 3 × 6+7 = 25
  concept: Affine cost
  variant: true
  choices:
  - A. 27
  - B. 25
  - C. 13
  - D. 31
- id: model-11
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 5. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 9 − 2 = 7. Then 3 × 7+5 = 26.
  concept: Affine cost
  variant: true
  choices:
  - A. 12
  - B. 26
  - C. 30
  - D. 35
- id: model-12
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 8. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 3 − 2 = 1. Then 3 × 1+8 = 11.
  concept: Affine cost
  variant: true
  choices:
  - A. 9
  - B. 11
  - C. 10
  - D. 17
- id: model-13
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 4. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Affine cost. R = 3 × x+y. Correct x to 9 − 2 = 7. Then 3 × 7+4 = 25.
  concept: Affine cost
  variant: true
  choices:
  - A. 29
  - B. 11
  - C. 19
  - D. 25
- id: model-14
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 2. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 11 − 2 = 9. Then 3 × 9+2 = 29.
  concept: Affine cost
  variant: true
  choices:
  - A. 30
  - B. 29
  - C. 15
  - D. 32
- id: model-15
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 7. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Affine cost. R = 3 × x+y. Correct x to 7 − 2 = 5. Then 3 × 5+7 = 22.
  concept: Affine cost
  variant: true
  choices:
  - A. 23
  - B. 26
  - C. 22
  - D. 25
- id: model-16
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 8. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Affine cost. R = 3 × x+y. Correct x to 4 − 2 = 2. Then 3 × 2+8 = 14.
  concept: Affine cost
  variant: true
  choices:
  - A. 16
  - B. 18
  - C. 26
  - D. 14
- id: model-17
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 9. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Affine cost. R = 3 × x+y. Correct x to 9 − 2 = 7. Then 3 × 7+9 = 30.
  concept: Affine cost
  variant: true
  choices:
  - A. 34
  - B. 36
  - C. 30
  - D. 16
- id: model-18
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 7. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 5 − 2 = 3. Then 3 × 3+7 = 16.
  concept: Affine cost
  variant: true
  choices:
  - A. 21
  - B. 16
  - C. 24
  - D. 20
- id: model-19
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 3. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 8 − 2 = 6. Then 3 × 6+3 = 21.
  concept: Affine cost
  variant: true
  choices:
  - A. 24
  - B. 21
  - C. 23
  - D. 15
- id: model-20
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 7. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Affine cost. R = 3 × x+y. Correct x to 3 − 2 = 1. Then 3 × 1+7 = 10.
  concept: Affine cost
  variant: true
  choices:
  - A. 10
  - B. 16
  - C. 13
  - D. 9
- id: model-21
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 3. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 9 − 2 = 7. Then 3 × 7+3 = 24.
  concept: Affine cost
  variant: true
  choices:
  - A. 28
  - B. 24
  - C. 27
  - D. 21
- id: model-22
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 9. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Affine cost. R = 3 × x+y. Correct x to 3 − 2 = 1. Then 3 × 1+9 = 12.
  concept: Affine cost
  variant: true
  choices:
  - A. 15
  - B. 11
  - C. 12
  - D. 28
- id: model-23
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 2. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 8 − 2 = 6. Then 3 × 6+2 = 20.
  concept: Affine cost
  variant: true
  choices:
  - A. 21
  - B. 20
  - C. 8
  - D. 23
- id: model-24
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 2. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Affine cost. R = 3 × x+y. Correct x to 9 − 2 = 7. Then 3 × 7+2 = 23.
  concept: Affine cost
  variant: true
  choices:
  - A. 9
  - B. 23
  - C. 27
  - D. 13
- id: model-25
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 1. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Affine cost. R = 3 × x+y. Correct x to 5 − 2 = 3. Then 3 × 3+1 = 10.
  concept: Affine cost
  variant: true
  choices:
  - A. 16
  - B. 9
  - C. 10
  - D. 3
- id: model-26
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 4. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Affine cost. R = 3 × x+y. Correct x to 3 − 2 = 1. Then 3 × 1+4 = 7.
  concept: Affine cost
  variant: true
  choices:
  - A. 7
  - B. 13
  - C. 11
  - D. 5
- id: model-27
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 8. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Affine cost. R = 3 × x+y. Correct x to 10 − 2 = 8. Then 3 × 8+8 = 32.
  concept: Affine cost
  variant: true
  choices:
  - A. 32
  - B. 35
  - C. 34
  - D. 38
- id: model-28
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 5. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Affine cost. R = 3 × x+y. Correct x to 6 − 2 = 4. Then 3 × 4+5 = 17.
  concept: Affine cost
  variant: true
  choices:
  - A. 21
  - B. 20
  - C. 9
  - D. 17
- id: model-29
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 7. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Affine cost. R = 3 × x+y. Correct x to 4 − 2 = 2. Then 3 × 2+7 = 13.
  concept: Affine cost
  variant: true
  choices:
  - A. 23
  - B. 19
  - C. 12
  - D. 13
- id: model-30
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 1. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Affine cost. R = 3 × x+y. Correct x to 10 − 2 = 8. Then 3 × 8+1 = 25.
  concept: Affine cost
  variant: true
  choices:
  - A. 25
  - B. 9
  - C. 31
  - D. 11
- id: model-31
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 9. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '36'
  explanation: Affine cost. R = 3 × x+y. Correct x to 11 − 2 = 9. Then 3 × 9+9 = 36.
  concept: Affine cost
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 9. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '33'
  explanation: Affine cost. R = 3 × x+y. Correct x to 10 − 2 = 8. Then 3 × 8+9 = 33.
  concept: Affine cost
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 2. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Affine cost. R = 3 × x+y. Correct x to 6 − 2 = 4. Then 3 × 4+2 = 14.
  concept: Affine cost
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 5. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Affine cost. R = 3 × x+y. Correct x to 5 − 2 = 3. Then 3 × 3+5 = 14.
  concept: Affine cost
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. The recorded y is 4. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '31'
  explanation: Affine cost. R = 3 × x+y. Correct x to 11 − 2 = 9. Then 3 × 9+4 = 31.
  concept: Affine cost
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (8, 6) and B uses
    (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 8+6 = 30. B gives 3 × 9+5 = 32. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (7, 1) and B uses
    (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 7+1 = 22. B gives 3 × 4+7 = 19. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (6, 1) and B uses
    (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 6+1 = 19. B gives 3 × 3+2 = 11. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (9, 7) and B uses
    (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-19'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 9+7 = 34. B gives 3 × 4+3 = 15. Subtract using unrounded values to obtain -19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (8, 4) and B uses
    (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 8+4 = 28. B gives 3 × 5+9 = 24. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (4, 8) and B uses
    (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 4+8 = 20. B gives 3 × 1+6 = 9. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (2, 5) and B uses
    (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 2+5 = 11. B gives 3 × 3+3 = 12. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (5, 4) and B uses
    (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 5+4 = 19. B gives 3 × 5+3 = 18. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (8, 7) and B uses
    (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 8+7 = 31. B gives 3 × 9+8 = 35. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (2, 1) and B uses
    (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 2+1 = 7. B gives 3 × 8+2 = 26. Subtract using unrounded values to obtain 19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (6, 9) and B uses
    (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 6+9 = 27. B gives 3 × 2+6 = 12. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (1, 5) and B uses
    (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 1+5 = 8. B gives 3 × 6+4 = 22. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (2, 9) and B uses
    (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 2+9 = 15. B gives 3 × 2+3 = 9. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (9, 5) and B uses
    (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 9+5 = 32. B gives 3 × 4+4 = 16. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (4, 7) and B uses
    (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 4+7 = 19. B gives 3 × 3+6 = 15. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (3, 2) and B uses
    (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 3+2 = 11. B gives 3 × 4+1 = 13. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (4, 3) and B uses
    (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 4+3 = 15. B gives 3 × 3+9 = 18. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (5, 9) and B uses
    (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 5+9 = 24. B gives 3 × 9+3 = 30. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (1, 6) and B uses
    (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 1+6 = 9. B gives 3 × 9+6 = 33. Subtract using unrounded values to obtain 24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (3, 3) and B uses
    (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 3+3 = 12. B gives 3 × 8+3 = 27. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (5, 3) and B uses
    (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 5+3 = 18. B gives 3 × 4+9 = 21. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (9, 8) and B uses
    (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 9+8 = 35. B gives 3 × 6+5 = 23. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (8, 2) and B uses
    (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 8+2 = 26. B gives 3 × 5+8 = 23. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (2, 6) and B uses
    (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 2+6 = 12. B gives 3 × 3+8 = 17. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (6, 4) and B uses
    (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 6+4 = 22. B gives 3 × 2+2 = 8. Subtract using unrounded values to obtain -14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (2, 3) and B uses
    (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 2+3 = 9. B gives 3 × 1+3 = 6. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (4, 4) and B uses
    (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 4+4 = 16. B gives 3 × 7+7 = 28. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (3, 6) and B uses
    (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 3+6 = 15. B gives 3 × 6+6 = 24. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (4, 1) and B uses
    (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 4+1 = 13. B gives 3 × 5+1 = 16. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the total in pesos at three pesos per page plus setup, find the signed change from A to B. x = billable pages. y = setup fee in pesos. A uses (3, 9) and B uses
    (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Affine cost. R = 3 × x+y. A gives 3 × 3+9 = 18. B gives 3 × 6+8 = 26. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
order: 1
track: STEM
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 13
prerequisites:
- math-functions
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## The page where a second offer wins

Quote A is ₱18 plus ₱3 per page. Quote B is ₱42 plus ₱2 per page. B charges ₱24 more before printing but recovers one peso per page. Equating the quotes gives 18 + 3n = 42 + 2n, hence n = 24. Each bill is ₱90 at that size. At 25 pages A costs ₱93 and B costs ₱92.

If a customer submits two separate twelve-page orders, A collects its opening fee twice and earns 2 × ₱54 = ₱108. Combining the pages changes what counts as one transaction. A supplier that charges per file may still bill two fees even when the customer makes a single payment.

At the intersection of two cost lines both quotes are equal. On either side, the smaller slope favors larger orders when the fixed charge is higher.

## Affine cost · marginal cost

{{Marginal cost|Extra spending caused by one additional page}}. Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos.

With x = 6 and y = 3, the calculation gives `3 × 6+3 = 21`. Hold y at 3 and raise x to 7. The result becomes `3 × 7+3 = 24`. The change attributable to this one input under the stated model is **3**.

Average price per page also includes a share of setup. It falls as a fixed fee is spread over more pages.

Two printing shops quote 20 + 2n and 5 + 3n pesos for n pages. When is the first cheaper?

Compare totals using 20 + 2n < 5 + 3n. Subtract 2n and then 5 to obtain 15 < n. A page count is a whole number. Check n = 16, where the quotes are 52 and 53. At 15 pages the totals tie.
