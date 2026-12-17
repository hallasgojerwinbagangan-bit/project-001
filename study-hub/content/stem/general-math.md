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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 4 and y = 9. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 5 and y = 2. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 5 and y = 5. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 1 and y = 2. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 3 and y = 4. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 1 and y = 1. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 7 and y = 6. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 8 and y = 5. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 9 and y = 1. Choose the best answer. Round to three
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
  question: Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos. Use x = 6 and y = 7. Choose the best answer. Round to three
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
- id: quote-mc-1
  difficulty: easy
  starter: concept
  concept: Fixed fee
  question: A print shop quotes 18 + 3n pesos for n pages in one order. What is the 18?
  choices:
  - A. Price per page
  - B. Total after three pages
  - C. Number of pages
  - D. Setup fee for the order
  answer: D
  explanation: It appears once in the bill and stays the same as the page count changes.
- id: quote-mc-2
  difficulty: easy
  starter: application
  concept: Build a quote
  question: A shop charges ₱12 per order plus ₱4 per page. Which expression gives the peso cost for n pages?
  choices:
  - A. 12 + 4n
  - B. 16n
  - C. 12n + 4
  - D. 4(n + 12)
  answer: A
  explanation: Multiply the rate by n. Add the setup fee once.
- id: quote-mc-3
  difficulty: easy
  starter: calculation
  concept: Price an order
  question: How much is a seven-page order with ₱5 setup and ₱3 per page?
  choices:
  - A. ₱21
  - B. ₱26
  - C. ₱15
  - D. ₱56
  answer: B
  explanation: Seven pages cost ₱21 to print. The single setup fee adds ₱5.
- id: quote-mc-4
  difficulty: easy
  starter: error
  concept: Repeated setup
  question: A classmate uses 8(10 + 2) to price eight pages with ₱10 per order and ₱2 per page. What went wrong?
  choices:
  - A. They omitted all page charges
  - B. They charged for ten pages
  - C. They charged setup eight times
  - D. They forgot setup
  answer: C
  explanation: Only the ₱2 page charge repeats. The total is ₱10 + 8 × ₱2 = ₱26.
- id: quote-mc-5
  difficulty: easy
  starter: concept
  concept: Discrete domain
  question: Which value can represent a positive number of whole printed pages?
  choices:
  - A. −3
  - B. 2.5
  - C. 6
  - D. 0
  answer: C
  explanation: A positive whole count starts at one. A fraction of a page is excluded here.
- id: quote-mc-6
  difficulty: easy
  starter: application
  concept: Billing unit
  question: The setup fee applies per file. Two files arrive with a single payment. How many setup fees apply?
  choices:
  - A. One
  - B. Two
  - C. None
  - D. As many as there are pages
  answer: B
  explanation: Count the files because the fee applies to each file separately.
- id: quote-mc-7
  difficulty: easy
  starter: calculation
  concept: Extra pages
  question: Under the same order, a quote of 15 + 4n pesos grows from five to eight pages. How much is added?
  choices:
  - A. ₱12
  - B. ₱15
  - C. ₱3
  - D. ₱27
  answer: A
  explanation: Only the three extra pages matter. Three times ₱4 is ₱12.
- id: quote-mc-8
  difficulty: easy
  starter: error
  concept: Tie at a boundary
  question: Two offers each cost ₱90 at 24 pages. A student says B is strictly cheaper there. What should they conclude?
  choices:
  - A. A is cheaper there
  - B. B must have a lower setup fee
  - C. Every order size costs ₱90
  - D. The offers tie at 24 pages
  answer: D
  explanation: Strictly cheaper requires a smaller total. Equal bills are a tie.
- id: quote-mc-9
  difficulty: easy
  starter: concept
  concept: Slope units
  question: On a graph of cost in pesos against pages, what are the units of slope?
  choices:
  - A. Pages per peso
  - B. Pesos per page
  - C. Pesos per order
  - D. Pages squared
  answer: B
  explanation: Slope divides a change in pesos by the corresponding change in pages.
- id: quote-mc-10
  difficulty: easy
  starter: calculation
  concept: Average price
  question: The total for ten pages including setup is ₱45. What is the average per page?
  choices:
  - A. ₱4.50
  - B. ₱35
  - C. ₱45
  - D. ₱5.50
  answer: A
  explanation: Divide the whole bill by ten. No extra setup charge should be added.
- id: quote-mc-11
  difficulty: medium
  transfer: true
  concept: Recover a rate
  question: Two orders under one pricing rule cost ₱30 for 5 pages and ₱54 for 13. What is the page rate?
  choices:
  - A. ₱2
  - B. ₱4
  - C. ₱3
  - D. ₱6
  answer: C
  explanation: The fixed fee cancels. Eight additional pages cost ₱24, so the rate is ₱3.
- id: quote-mc-12
  difficulty: medium
  transfer: true
  concept: Infer setup
  question: A shop charges a constant ₱4 per page and one setup fee. A nine-page order costs ₱51. Find the setup fee.
  choices:
  - A. ₱47
  - B. ₱15
  - C. ₱36
  - D. ₱5
  answer: B
  explanation: Subtract the ₱36 page charge from ₱51.
- id: quote-mc-13
  difficulty: medium
  transfer: true
  concept: Use a break point
  question: Offer A costs 18 + 3n and B costs 42 + 2n pesos. Which wins at 30 pages?
  choices:
  - A. B by ₱6
  - B. A by ₱6
  - C. B by ₱24
  - D. They tie
  answer: A
  explanation: A costs ₱108. B costs ₱102. B has recovered the larger setup fee.
- id: quote-mc-14
  difficulty: medium
  transfer: true
  concept: Compare parallel lines
  question: A charges 9 + 3n and B charges 15 + 3n pesos. Which statement holds for each positive whole n?
  choices:
  - A. They tie at 6 pages
  - B. B eventually costs less
  - C. The saving grows with n
  - D. A is always ₱6 cheaper
  answer: D
  explanation: Each extra page costs the same at both shops. Their setup fees differ by ₱6.
- id: quote-mc-15
  difficulty: medium
  transfer: true
  concept: Maximum affordable quantity
  question: A budget of ₱70 covers a ₱12 fee and ₱4 per page. What is the largest possible order?
  choices:
  - A. 15 pages
  - B. 17 pages
  - C. 13 pages
  - D. 14 pages
  answer: D
  explanation: There is ₱58 left after setup. Fourteen pages cost ₱56 and fifteen cost ₱60.
- id: quote-mc-16
  difficulty: medium
  transfer: true
  concept: Separate files
  question: One fee of ₱8 applies per file plus ₱3 per page. Which prices files of 6 and 9 pages together, in pesos?
  choices:
  - A. 8 + 3(6 + 9)
  - B. 2(8) + 3(6 + 9)
  - C. 15(8 + 3)
  - D. 2(8 + 3 × 15)
  answer: B
  explanation: Pay two fees and charge each of the fifteen pages once.
- id: quote-mc-17
  difficulty: medium
  transfer: true
  concept: Identify an impossible invoice
  question: For a bill of 7 + 4n pesos with positive whole n, which total is impossible?
  choices:
  - A. ₱24
  - B. ₱15
  - C. ₱27
  - D. ₱35
  answer: A
  explanation: Subtracting ₱7 from ₱24 leaves ₱17, which is not divisible by four. The other orders have 2, 5 and 7 pages.
- id: quote-mc-18
  difficulty: medium
  transfer: true
  concept: Average versus marginal
  question: A quote is 20 + 2n pesos. As n rises above zero, what happens to average cost per page?
  choices:
  - A. It stays at ₱2
  - B. It increases by ₱2 per page
  - C. It falls toward ₱2
  - D. It falls toward zero
  answer: C
  explanation: The average is 2 + 20/n. Only the setup share shrinks.
- id: quote-mc-19
  difficulty: medium
  transfer: true
  concept: Change an intercept
  question: An extra ₱6 delivery fee applies once per order regardless of size. How does the cost line change?
  choices:
  - A. It shifts up by ₱6
  - B. Its slope rises by 6
  - C. The intercept falls by ₱6
  - D. It rotates about the intercept
  answer: A
  explanation: The same ₱6 is added at every order size, leaving the page rate unchanged.
- id: quote-mc-20
  difficulty: medium
  transfer: true
  concept: Check an assumption
  question: Which change makes a single fixed fee plus one constant page rate inadequate across all order sizes?
  choices:
  - A. A higher fixed setup fee
  - B. A fixed pickup fee
  - C. A lower rate only for pages beyond 20
  - D. A single new constant rate for all pages
  answer: C
  explanation: After page 20 the extra price per page changes. Two rate ranges are needed.
- id: quote-mc-21
  difficulty: medium
  transfer: true
  concept: Set up a strict comparison
  question: A costs 20 + 2n, B costs 5 + 3n. Which condition makes A cheaper than B?
  choices:
  - A. n ≥ 15
  - B. n > 15
  - C. n < 15
  - D. n = 15
  answer: B
  explanation: A starts ₱15 higher and saves ₱1 per page. It needs more than 15 pages to win.
- id: quote-mc-22
  difficulty: medium
  transfer: true
  concept: Graph intersection
  question: Two cost lines intersect at (12, 48) with pages on the horizontal axis. What does this mean?
  choices:
  - A. Both charge ₱12 for 48 pages
  - B. Both have ₱12 setup
  - C. Both charge ₱4 for every extra page
  - D. Both charge ₱48 for 12 pages
  answer: D
  explanation: Read pages first and total cost second. A shared point alone does not fix either slope.
- id: quote-mc-23
  difficulty: medium
  transfer: true
  concept: Distinguish evidence
  question: A receipt shows only that ten pages cost ₱50. What can be inferred if setup and rate are both unknown?
  choices:
  - A. Setup is zero
  - B. The page rate must be ₱5
  - C. The rate must be ₱4
  - D. Several fee and rate pairs could fit
  answer: D
  explanation: Zero plus ten times five works. Ten plus ten times four also works. A second order size can distinguish them.
- id: quote-mc-24
  difficulty: medium
  transfer: true
  concept: Double an order
  question: A ten-page order costs ₱40 including ₱10 setup. Under the same rule what would one 20-page order cost?
  choices:
  - A. ₱80
  - B. ₱60
  - C. ₱70
  - D. ₱90
  answer: C
  explanation: Only the original ₱30 variable part doubles. Add ₱10 once.
- id: quote-mc-25
  difficulty: medium
  transfer: true
  concept: Residual
  question: A quote predicts 12 + 3n pesos. At 8 pages the receipt shows ₱41. How much higher is the receipt than predicted?
  choices:
  - A. ₱5
  - B. ₱12
  - C. ₱17
  - D. ₱29
  answer: A
  explanation: The model gives ₱36. The unexplained difference is ₱41 minus ₱36.
- id: quote-mc-26
  difficulty: medium
  transfer: true
  concept: Per-page discount
  question: A shop reduces the page rate by ₱1 and keeps setup unchanged. How much does a 19-page order save?
  choices:
  - A. ₱1
  - B. ₱19
  - C. ₱18
  - D. It depends on setup
  answer: B
  explanation: The saving applies on each of the nineteen pages. Identical setup charges cancel.
- id: quote-mc-27
  difficulty: medium
  transfer: true
  concept: Check consistency
  question: Which three bills for 2, 4 and 6 pages cannot follow one constant page rate plus a fixed fee?
  choices:
  - A. ₱8, ₱12, ₱16
  - B. ₱9, ₱15, ₱23
  - C. ₱10, ₱20, ₱30
  - D. ₱14, ₱16, ₱18
  answer: B
  explanation: Equal page increments must have equal cost increments. Here the increases are ₱6 and ₱8.
- id: quote-mc-28
  difficulty: medium
  transfer: true
  concept: Billing by sheet
  question: A printer bills per sheet and fits two pages on each sheet. How many sheets are billed for nine pages?
  choices:
  - A. 4
  - B. 4.5
  - C. 9
  - D. 5
  answer: D
  explanation: Four sheets hold eight pages. The ninth page uses a fifth sheet.
- id: quote-mc-29
  difficulty: medium
  transfer: true
  concept: Solve a target inequality
  question: For n positive pages a quote is 24 + 2n pesos. What condition keeps the average at most ₱5 per page?
  choices:
  - A. n ≥ 8
  - B. n > 8
  - C. n ≤ 8
  - D. n ≥ 12
  answer: A
  explanation: Multiply by positive n to get 24 + 2n ≤ 5n. At eight pages the average is exactly ₱5.
- id: quote-mc-30
  difficulty: medium
  transfer: true
  concept: Rounding a crossing
  question: A higher-setup shop has the lower page rate. The lines cross at 12.4 pages. When is that shop first strictly cheaper for whole
    pages?
  choices:
  - A. 12
  - B. 12.4
  - C. 13
  - D. 14
  answer: C
  explanation: Above the crossing the lower rate wins. The smallest whole number above 12.4 is 13.
- id: quote-id-1
  type: identification
  difficulty: medium
  transfer: true
  concept: Remove setup
  question: A shop bills ₱69 including ₱24 setup and ₱3 per page. How many pages were printed? Enter the number only.
  answer: '15'
  explanation: Remove ₱24, then divide ₱45 by ₱3 per page.
- id: quote-id-2
  type: identification
  difficulty: medium
  transfer: true
  concept: Decompose a bill
  question: Thirteen pages at ₱4 each plus a fixed fee cost ₱76. Find the fee in pesos. Enter the number only.
  answer: '24'
  explanation: The pages cost ₱52. Subtract that from ₱76.
- id: quote-id-3
  type: identification
  difficulty: medium
  transfer: true
  concept: Find the slope
  question: Under one linear rule, 9 pages cost ₱55 and 21 cost ₱91. Find the price per additional page in pesos. Enter the number only.
  answer: '3'
  explanation: Twelve extra pages cost ₱36. Divide the two changes.
- id: quote-id-4
  type: identification
  difficulty: medium
  transfer: true
  concept: Discrete budget
  question: After a ₱16 fee, each page costs ₱5. With ₱100, how many whole pages can you afford at most? Enter the number only.
  answer: '16'
  explanation: ₱84 buys 16 whole pages. A seventeenth brings the bill to ₱101.
- id: quote-id-5
  type: identification
  difficulty: medium
  transfer: true
  concept: Combine orders
  question: Two orders each include ₱15 setup. They can be combined into one order at the same page rate. How many pesos are saved? Enter
    the number only.
  answer: '15'
  explanation: The total page charge stays the same. One of the two fees disappears.
- id: quote-id-6
  type: identification
  difficulty: hard
  transfer: true
  concept: Strict crossing
  question: A costs 18 + 3n and B costs 42 + 2n pesos. At what smallest whole page count is B strictly cheaper? Enter the number only.
  answer: '25'
  explanation: The difference B minus A is 24 − n. It must be negative, so 24 is a tie and 25 is the first win.
- id: quote-id-7
  type: identification
  difficulty: hard
  transfer: true
  concept: Inclusive crossing
  question: When does 37 + 2n first cost no more than 12 + 5n pesos? Give the smallest whole page count. Enter the number only.
  answer: '9'
  explanation: Rearranging gives 25 ≤ 3n. At eight pages the gap is still ₱1. Nine works.
- id: quote-id-8
  type: identification
  difficulty: hard
  transfer: true
  concept: Savings target
  question: A costs 18 + 3n and B costs 42 + 2n pesos. What is the fewest pages for B to save at least ₱12 relative to A? Enter the number
    only.
  answer: '36'
  explanation: A minus B equals n − 24. Require n − 24 ≥ 12.
- id: quote-id-9
  type: identification
  difficulty: hard
  transfer: true
  concept: Budget remainder
  question: An order costs ₱22 plus ₱4 per page. What is the maximum whole page count within ₱155? Enter the number only.
  answer: '33'
  explanation: After setup, ₱133 buys 33 pages with ₱1 left. The next page exceeds the budget.
- id: quote-id-10
  type: identification
  difficulty: hard
  transfer: true
  concept: Average cost ceiling
  question: An order costs 30 + 3n pesos. What is the least positive page count that brings the average down to ₱4 or less per page? Enter
    the number only.
  answer: '30'
  explanation: Divide by n to get 30/n + 3 ≤ 4. The setup share must be at most ₱1.
- id: quote-id-11
  type: identification
  difficulty: hard
  transfer: true
  concept: Strict average
  question: A shop quotes 24 + 2n pesos for n pages. At what first positive whole count is the average strictly below ₱3? Enter the number
    only.
  answer: '25'
  explanation: The setup share must be below ₱1. At n = 24 it is still exactly ₱1.
- id: quote-id-12
  type: identification
  difficulty: hard
  transfer: true
  concept: Recover the marginal cost
  question: Two orders at one shop have totals of ₱40 for 10 pages and ₱88 for 26 pages. With a constant rate and setup, how many pesos does
    an extra page cost? Enter the number only.
  answer: '3'
  explanation: Dividing the ₱48 increase by 16 more pages gives the rate.
- id: quote-id-13
  type: identification
  difficulty: hard
  transfer: true
  concept: Recover the intercept
  question: Bills follow one fixed fee plus a constant page rate. Ten pages cost ₱40 and 26 pages cost ₱88. How many pesos are charged for
    setup? Enter the number only.
  answer: '10'
  explanation: The rate is (88 − 40)/16 = 3. Remove 10 × ₱3 from the first bill.
- id: quote-id-14
  type: identification
  difficulty: hard
  transfer: true
  concept: Interpolate
  question: A fixed-fee printer quotes ₱40 for 10 pages and ₱88 for 26. At the same constant rate, find the bill in pesos for 17 pages. Enter
    the number only.
  answer: '61'
  explanation: The rate is ₱3. The new order has seven pages beyond the smaller quote, adding ₱21.
- id: quote-id-15
  type: identification
  difficulty: hard
  transfer: true
  concept: Identical copies
  question: One order of five identical handouts costs ₱105 including ₱15 setup. At ₱3 per printed page, how many pages are in one handout?
    Enter the number only.
  answer: '6'
  explanation: The variable charge buys 90/3 = 30 printed pages. Divide across five copies.
- id: quote-id-16
  type: identification
  difficulty: hard
  transfer: true
  concept: Duplicate charges
  question: A receipt charges the ₱18 order fee three times and ₱3 for each of 42 pages. The fee should apply just once. How many pesos should
    be refunded? Enter the number only.
  answer: '36'
  explanation: There are two excess fees of ₱18 each. Page charges are unaffected.
- id: quote-id-17
  type: identification
  difficulty: hard
  transfer: true
  concept: File consolidation
  question: Two separate eight-page files each cost ₱12 setup plus ₱4 per page. Merging them removes one fee but requires a new paid separator
    page. What is the net saving in pesos? Enter the number only.
  answer: '8'
  explanation: Separate bills total ₱88. The merged bill is ₱12 + 17 × ₱4 = ₱80.
- id: quote-id-18
  type: identification
  difficulty: hard
  transfer: true
  concept: Net advantage
  question: Shop A asks for 18 + 3n pesos and B asks for 42 + 2n. For 32 pages, how much cheaper in pesos is B after both fees are counted?
    Enter the number only.
  answer: '8'
  explanation: A charges ₱114 and B charges ₱106. The ₱32 page saving offsets ₱24 more setup.
- id: quote-id-19
  type: identification
  difficulty: hard
  transfer: true
  concept: Negotiate setup
  question: You need 16 pages and can spend ₱75. The rate is ₱3 per page. What is the greatest setup fee in whole pesos you could accept?
    Enter the number only.
  answer: '27'
  explanation: Allow ₱48 for pages. The remaining ₱27 can cover setup.
- id: quote-id-20
  type: identification
  difficulty: hard
  transfer: true
  concept: First unaffordable count
  question: The fee is ₱25 plus ₱3 per page. What is the smallest whole page count that exceeds a ₱100 budget? Enter the number only.
  answer: '26'
  explanation: At 25 pages the bill exactly equals ₱100. One more page is the first overrun.
- id: quote-id-21
  type: identification
  difficulty: hard
  transfer: true
  concept: Pack constraint
  question: Each booklet has four printed pages. You have ₱91 for one order at ₱10 setup plus ₱3 per page. What is the maximum number of pages
    in complete booklets? Enter the number only.
  answer: '24'
  explanation: The budget could buy 27 individual pages. Only six complete four-page booklets fit, giving 24 pages.
- id: quote-id-22
  type: identification
  difficulty: hard
  transfer: true
  concept: Two-sided billing
  question: A printer charges ₱12 setup plus ₱3 per sheet. Each sheet holds at most two printed pages. What is the minimum bill in pesos for
    51 pages? Enter the number only.
  answer: '90'
  explanation: The last page needs a sheet of its own. There are 26 sheets, so pay ₱12 + ₱78.
- id: quote-id-23
  type: identification
  difficulty: hard
  transfer: true
  concept: Maximum two-sided output
  question: With ₱88, a ₱13 setup fee and ₱5 per sheet, how many printed pages can you buy if each sheet holds two pages? Enter the number
    only.
  answer: '30'
  explanation: After setup, ₱75 buys 15 sheets. Use both sides for 30 pages.
- id: quote-id-24
  type: identification
  difficulty: hard
  transfer: true
  concept: Delivery scope
  question: Two 14-page files have ₱9 setup per file and ₱3 per page. There is also one ₱6 delivery fee for the whole order. What is the total
    in pesos? Enter the number only.
  answer: '108'
  explanation: Both files together cost ₱84 for pages and ₱18 for setup. Add ₱6 for delivery once.
- id: quote-id-25
  type: identification
  difficulty: hard
  transfer: true
  concept: Mixed billing units
  question: Seven copies of a four-page reviewer cost ₱10 setup per order, ₱3 per printed page and ₱2 binding per copy. Find the total in
    pesos. Enter the number only.
  answer: '108'
  explanation: There are 28 printed pages and seven bindings. Add ₱10 + ₱84 + ₱14.
- id: quote-id-26
  type: identification
  difficulty: hard
  transfer: true
  concept: Signed difference
  question: Shop A quotes 20 + 2n and B quotes 5 + 3n pesos. At 23 pages, find A minus B in pesos. Preserve the sign. Enter the number only.
  answer: '-8'
  explanation: A charges ₱66 and B charges ₱74. A minus B is negative because A is cheaper.
- id: quote-id-27
  type: identification
  difficulty: hard
  transfer: true
  concept: Break point with a two-peso rate gap
  question: Shop A asks 55 + 2n and B asks 19 + 4n pesos. A offers a ₱6 coupon per order. Find the smallest whole page count where A wins
    strictly after the coupon. Enter the number only.
  answer: '16'
  explanation: After the coupon, A starts ₱30 higher but saves ₱2 per page. Fifteen pages tie. A wins at sixteen.
- id: quote-id-28
  type: identification
  difficulty: hard
  transfer: true
  concept: Rate cap
  question: Your club can spend ₱85 on 20 pages. Setup costs ₱25 once. What is the maximum page rate in whole pesos? Enter the number only.
  answer: '3'
  explanation: ₱60 remains for 20 pages. Divide to find the largest allowable rate.
- id: quote-id-29
  type: identification
  difficulty: hard
  transfer: true
  concept: Infer original order
  question: A final bill of ₱129 includes ₱9 setup and a constant ₱4 per page. Six extra pages were added before printing. How many pages
    were originally requested? Enter the number only.
  answer: '24'
  explanation: The final order has (129 − 9)/4 = 30 pages. Remove the six additions.
- id: quote-id-30
  type: identification
  difficulty: hard
  transfer: true
  concept: Cover sheets
  question: A booklet has n inside pages plus two printed cover pages. The shop charges ₱12 setup and ₱3 per printed page. What is the smallest
    number of inside pages making the bill at least ₱75? Enter the number only.
  answer: '19'
  explanation: Requiring 12 + 3(n + 2) ≥ 75 gives n ≥ 19. The two cover pages already contribute ₱6.
- id: quote-id-31
  type: identification
  difficulty: hard
  transfer: true
  concept: Wrong supplier
  question: A quotes 35 + 2n and B quotes 10 + 3n pesos. Someone picks A purely for its lower rate. At 20 pages, how many extra pesos do they
    pay compared with B? Enter the number only.
  answer: '5'
  explanation: A costs ₱75 and B costs ₱70. Twenty pages do not offset A’s extra ₱25 setup.
- id: quote-id-32
  type: identification
  difficulty: hard
  transfer: true
  concept: Feasible interval
  question: Shop A quotes 30 + 2n and B quotes 6 + 3n pesos. What is the smallest whole n for which A is cheaper and A costs at most ₱90?
    Enter the number only.
  answer: '25'
  explanation: A wins for n > 24. The budget imposes n ≤ 30, so 25 is feasible.
- id: quote-id-33
  type: identification
  difficulty: hard
  transfer: true
  concept: Unknown fee per file
  question: Two files contain 12 pages in total. Printing costs ₱4 per page and each file has the same setup fee. The combined bill is ₱76.
    Find the setup fee per file in pesos. Enter the number only.
  answer: '14'
  explanation: Remove ₱48 for pages and divide the remaining ₱28 between the two files.
- id: quote-id-34
  type: identification
  difficulty: hard
  transfer: true
  concept: Shared budget
  question: Two separate orders must each pay ₱16 setup plus ₱3 per page. Together they must cost at most ₱146. Find the maximum total number
    of pages. Enter the number only.
  answer: '38'
  explanation: Two fees consume ₱32. The remaining ₱114 buys 38 pages across the orders.
- id: quote-id-35
  type: identification
  difficulty: hard
  transfer: true
  concept: Break-even sales
  question: A club makes one order of single-page flyers at ₱15 setup and ₱2 each. It sells every flyer at ₱5. With no other costs, how many
    must it sell at minimum to avoid a loss? Enter the number only.
  answer: '5'
  explanation: Income is 5n and cost is 15 + 2n. Require 3n ≥ 15. Five sales exactly cover costs.
booklet_quiz: [quote-mc-4, quote-mc-18, quote-id-8]
order: 1
track: STEM
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 13
prerequisites:
- math-functions
verified_by: KitePorch
last_verified: '2026-12-17'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- KitePorch original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Added pricing decisions, budget checks and three application rounds
---

## The page where a second offer wins

Quote A is ₱18 plus ₱3 per page. Quote B is ₱42 plus ₱2 per page. B charges ₱24 more before printing but recovers one peso per page. Equating the quotes gives 18 + 3n = 42 + 2n, hence n = 24. Each bill is ₱90 at that size. At 25 pages A costs ₱93 and B costs ₱92.

If a customer submits two separate twelve-page orders, A collects its opening fee twice and earns 2 × ₱54 = ₱108. Combining the pages changes what counts as one transaction. A supplier that charges per file may still bill two fees even when the customer makes a single payment.

Subtract the two bills in a fixed order. B minus A equals 24 − n pesos. A positive result means B costs more. At 24 pages the difference is zero. For larger orders the difference is negative, so B is cheaper. To save at least ₱10 with B, set A minus B ≥ 10. This gives n − 24 ≥ 10, or n ≥ 34. Check the boundary with one fewer page too.

## Work backward from a receipt

A shop with a fixed fee and one constant page rate quotes ₱33 for 5 pages and ₱57 for 13 pages. Subtract the receipts to cancel setup. The extra ₱24 covers 8 more pages, so the rate is ₱3 per page. The first order then leaves ₱33 − 5 × ₱3 = ₱18 for setup. Verify the second bill with 18 + 3 × 13 = 57. A single receipt alone cannot identify both charges.

With a budget of ₱80, the same shop leaves ₱62 for printing after setup. Twenty pages fit. A twenty-first would cost ₱81. If the printer sells only complete three-page handouts, six copies use 18 pages. The two extra pages in the budget cannot buy another complete copy.

Check the billing unit before rounding. If printing costs ₱3 per sheet and a sheet holds two pages, 19 printed pages need 10 sheets. At ₱18 setup, pay ₱48. If the quote is per printed page, those same pages instead cost ₱75.

## Affine cost · marginal cost

{{Marginal cost|Extra spending caused by one additional page}}. Find the total in pesos at three pesos per page plus setup. x = billable pages. y = setup fee in pesos.

Average price per page also includes a share of setup. For n positive pages, the average under quote A is 3 + 18/n pesos per page. To pay at most ₱5 per page on average, require 18/n ≤ 2, so n ≥ 9. A strict target below ₱5 requires at least ten pages.

If the class sells each printed page for ₱5, income is 5n pesos when every page sells. With no other costs, avoiding a loss requires 5n ≥ 18 + 3n. This yields the same nine-page threshold. Check the assumption about unsold copies before using that result.

Two printing shops quote 20 + 2n and 5 + 3n pesos for n pages. When is the first cheaper?

Compare totals using 20 + 2n < 5 + 3n. Subtract 2n and then 5 to obtain 15 < n. A page count is a whole number. Check n = 16, where the quotes are 52 and 53. At 15 pages the totals tie.
