---
id: engineering-management
title: Engineering Management · Earned value
subject: Industrial Engineering
pillar: academics
summary: Value completed is measured at budgeted rates. Dividing earned value by cost compares scope delivered against spending without rewarding unfinished work.
objectives:
- Interpret schedule and cost signals from the same reporting date.
- Calculate the cost performance index.
formulas:
- name: Cost efficiency
  expr: R = x/y
  when: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Earned value
  definition: Budgeted cost assigned to work actually completed.
- term: Actual cost
  definition: Recorded spending for the work performed.
- term: Planned value
  definition: Budgeted amount for work scheduled by the status date.
- term: Cost variance
  definition: Earned value minus actual cost.
- term: Schedule variance
  definition: Earned value minus planned value in budget units.
- term: Work package
  definition: Defined portion of a project with assigned scope and budget.
worked_problems:
- id: case-1
  problem: Find the cost performance index. Budgeted value of completed work = 6. Actual cost in the same currency = 3.
  given: x = 6, y = 3
  required: cost performance index
  steps:
  - Value completed is measured at budgeted rates. Dividing earned value by cost compares scope delivered against spending without rewarding unfinished work.
  - x = budgeted value of completed work. y = actual cost in the same currency.
  - Substitute into R = x/y.
  - Calculate R = 6/3 = 2.
  answer: '2'
  common_mistakes: A ratio above one indicates favorable cost performance for recorded scope. It says nothing by itself about the finish date.
- id: case-2
  problem: Find the cost performance index. Budgeted value of completed work = 4. Actual cost in the same currency = 5.
  given: x = 4, y = 5
  required: cost performance index
  steps:
  - Value completed is measured at budgeted rates. Dividing earned value by cost compares scope delivered against spending without rewarding unfinished work.
  - x = budgeted value of completed work. y = actual cost in the same currency.
  - Substitute into R = x/y.
  - Calculate R = 4/5 = 0.8.
  - Check against the first case. The signed change is 0.8 − (2) = -1.2.
  answer: '0.8'
  common_mistakes: A ratio above one indicates favorable cost performance for recorded scope. It says nothing by itself about the finish date.
- id: case-9
  problem: Earned value is 90, actual cost 100 and planned value 120 in identical units. Find the schedule performance index.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Schedule performance compares earned and planned scope.
  - Divide 90 by 120.
  - The result is below one, indicating less scope completed than planned at the observation date.
  answer: '0.75'
  common_mistakes: Using 100 as the denominator computes cost performance.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Earned value is 90, actual cost 100 and planned value 120 in identical units. Find the schedule performance index. Give a number only.
  answer: '0.75'
  explanation: Schedule performance compares earned and planned scope. Divide 90 by 120. The result is below one, indicating less scope completed than planned at the observation
    date. Using 100 as the denominator computes cost performance.
  variant: true
  concept: Engineering Management
- id: model-1
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 5 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. 5/8 = 0.625
  concept: Cost efficiency
  variant: true
  choices:
  - A. 13
  - B. 0.625
  - C. 1.6
  - D. 1.625
- id: model-2
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 2 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. 2/3 = 0.667
  concept: Cost efficiency
  variant: true
  choices:
  - A. 6
  - B. 0.667
  - C. -0.333
  - D. 2.667
- id: model-3
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 4 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. 4/5 = 0.8
  concept: Cost efficiency
  variant: true
  choices:
  - A. 0.8
  - B. 1.2
  - C. -0.2
  - D. 4.8
- id: model-4
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 3 and y = 1. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. 3/1 = 3
  concept: Cost efficiency
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 6
  - D. 0.333
- id: model-5
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 4 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Cost efficiency. R = x/y. 4/8 = 0.5
  concept: Cost efficiency
  variant: true
  choices:
  - A. 2
  - B. 3.5
  - C. -0.5
  - D. 0.5
- id: model-6
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 5 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. 5/2 = 2.5
  concept: Cost efficiency
  variant: true
  choices:
  - A. 4.5
  - B. 2.5
  - C. 3.5
  - D. 1.5
- id: model-7
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 8 and y = 6. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. 8/6 = 1.333
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1.333
  - B. 4.333
  - C. 2.333
  - D. 1.667
- id: model-8
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 8 and y = 7. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. 8/7 = 1.143
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1.143
  - B. 1.429
  - C. 5.143
  - D. 15
- id: model-9
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 2 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. 2/4 = 0.5
  concept: Cost efficiency
  variant: true
  choices:
  - A. 0.5
  - B. 1
  - C. 6
  - D. 2.5
- id: model-10
  difficulty: easy
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. Use x = 2 and y = 1. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Cost efficiency. R = x/y. 2/1 = 2
  concept: Cost efficiency
  variant: true
  choices:
  - A. 4
  - B. 5
  - C. 1
  - D. 2
- id: model-11
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 3. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. Correct x to 11 − 2 = 9. Then 9/3 = 3.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 3
  - B. 6
  - C. 4
  - D. 0.333
- id: model-12
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 9. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. Correct x to 11 − 2 = 9. Then 9/9 = 1.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1
  - B. 4
  - C. 2
  - D. 81
- id: model-13
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 4. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. Correct x to 6 − 2 = 4. Then 4/4 = 1.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 5
  - B. 1
  - C. 4
  - D. 3
- id: model-14
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 3. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost efficiency. R = x/y. Correct x to 3 − 2 = 1. Then 1/3 = 0.333.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 3.333
  - B. 1.333
  - C. 2.333
  - D. 0.333
- id: model-15
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 6. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost efficiency. R = x/y. Correct x to 6 − 2 = 4. Then 4/6 = 0.667.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1.667
  - B. 2.667
  - C. 0.667
  - D. 1
- id: model-16
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 3. The original x of 8 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost efficiency. R = x/y. Correct x to 8 − 2 = 6. Then 6/3 = 2.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 4
  - B. 5
  - C. 2
  - D. 0.5
- id: model-17
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 4. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost efficiency. R = x/y. Correct x to 3 − 2 = 1. Then 1/4 = 0.25.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 0.75
  - B. 4
  - C. 0.25
  - D. 5
- id: model-18
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 9. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost efficiency. R = x/y. Correct x to 5 − 2 = 3. Then 3/9 = 0.333.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 0.556
  - B. 1.333
  - C. 3.333
  - D. 0.333
- id: model-19
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 2. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost efficiency. R = x/y. Correct x to 9 − 2 = 7. Then 7/2 = 3.5.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 0.286
  - B. 9
  - C. 6.5
  - D. 3.5
- id: model-20
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 6. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost efficiency. R = x/y. Correct x to 9 − 2 = 7. Then 7/6 = 1.167.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1.5
  - B. 0.167
  - C. 13
  - D. 1.167
- id: model-21
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 8. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost efficiency. R = x/y. Correct x to 10 − 2 = 8. Then 8/8 = 1.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 2
  - B. 64
  - C. 1
  - D. 1.25
- id: model-22
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 6. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost efficiency. R = x/y. Correct x to 5 − 2 = 3. Then 3/6 = 0.5.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 2
  - B. 4.5
  - C. 3.5
  - D. 0.5
- id: model-23
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 5. The original x of 7 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost efficiency. R = x/y. Correct x to 7 − 2 = 5. Then 5/5 = 1.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 2
  - B. 1.4
  - C. 1
  - D. 5
- id: model-24
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 8. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. Correct x to 9 − 2 = 7. Then 7/8 = 0.875.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1.875
  - B. 0.875
  - C. 4.875
  - D. 3.875
- id: model-25
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 5. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost efficiency. R = x/y. Correct x to 3 − 2 = 1. Then 1/5 = 0.2.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 5
  - B. 0.6
  - C. 0.2
  - D. 4.2
- id: model-26
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 2. The original x of 8 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. Correct x to 8 − 2 = 6. Then 6/2 = 3.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 5
  - D. 6
- id: model-27
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 5. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost efficiency. R = x/y. Correct x to 5 − 2 = 3. Then 3/5 = 0.6.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 2.6
  - B. 4.6
  - C. 0.6
  - D. 3.6
- id: model-28
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 1. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost efficiency. R = x/y. Correct x to 11 − 2 = 9. Then 9/1 = 9.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 8
  - B. 9
  - C. 12
  - D. 11
- id: model-29
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 5. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. Correct x to 10 − 2 = 8. Then 8/5 = 1.6.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1.6
  - B. 5.6
  - C. 2.6
  - D. 0.625
- id: model-30
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 2. The original x of 4 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost efficiency. R = x/y. Correct x to 4 − 2 = 2. Then 2/2 = 1.
  concept: Cost efficiency
  variant: true
  choices:
  - A. 1
  - B. 5
  - C. 3
  - D. 2
- id: model-31
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 7. The original x of 7 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.714'
  explanation: Cost efficiency. R = x/y. Correct x to 7 − 2 = 5. Then 5/7 = 0.714.
  concept: Cost efficiency
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 8. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.375'
  explanation: Cost efficiency. R = x/y. Correct x to 5 − 2 = 3. Then 3/8 = 0.375.
  concept: Cost efficiency
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 1. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Cost efficiency. R = x/y. Correct x to 3 − 2 = 1. Then 1/1 = 1.
  concept: Cost efficiency
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 9. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.778'
  explanation: Cost efficiency. R = x/y. Correct x to 9 − 2 = 7. Then 7/9 = 0.778.
  concept: Cost efficiency
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency. The recorded y is 6. The original x of 7 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.833'
  explanation: Cost efficiency. R = x/y. Correct x to 7 − 2 = 5. Then 5/6 = 0.833.
  concept: Cost efficiency
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (6, 9) and
    B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.333'
  explanation: Cost efficiency. R = x/y. A gives 6/9 = 0.667. B gives 8/1 = 8. Subtract using unrounded values to obtain 7.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (6, 1) and
    B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.8'
  explanation: Cost efficiency. R = x/y. A gives 6/1 = 6. B gives 6/5 = 1.2. Subtract using unrounded values to obtain -4.8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (9, 6) and
    B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.25'
  explanation: Cost efficiency. R = x/y. A gives 9/6 = 1.5. B gives 7/4 = 1.75. Subtract using unrounded values to obtain 0.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (7, 3) and
    B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.111'
  explanation: Cost efficiency. R = x/y. A gives 7/3 = 2.333. B gives 2/9 = 0.222. Subtract using unrounded values to obtain -2.111.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (3, 3) and
    B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.6'
  explanation: Cost efficiency. R = x/y. A gives 3/3 = 1. B gives 2/5 = 0.4. Subtract using unrounded values to obtain -0.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (8, 2) and
    B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.25'
  explanation: Cost efficiency. R = x/y. A gives 8/2 = 4. B gives 3/4 = 0.75. Subtract using unrounded values to obtain -3.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (4, 7) and
    B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.429'
  explanation: Cost efficiency. R = x/y. A gives 4/7 = 0.571. B gives 1/7 = 0.143. Subtract using unrounded values to obtain -0.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (9, 5) and
    B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.3'
  explanation: Cost efficiency. R = x/y. A gives 9/5 = 1.8. B gives 6/4 = 1.5. Subtract using unrounded values to obtain -0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (8, 9) and
    B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.603'
  explanation: Cost efficiency. R = x/y. A gives 8/9 = 0.889. B gives 2/7 = 0.286. Subtract using unrounded values to obtain -0.603.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (6, 8) and
    B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.65'
  explanation: Cost efficiency. R = x/y. A gives 6/8 = 0.75. B gives 7/5 = 1.4. Subtract using unrounded values to obtain 0.65.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (8, 4) and
    B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.875'
  explanation: Cost efficiency. R = x/y. A gives 8/4 = 2. B gives 9/8 = 1.125. Subtract using unrounded values to obtain -0.875.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (1, 2) and
    B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.071'
  explanation: Cost efficiency. R = x/y. A gives 1/2 = 0.5. B gives 3/7 = 0.429. Subtract using unrounded values to obtain -0.071.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (4, 1) and
    B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.444'
  explanation: Cost efficiency. R = x/y. A gives 4/1 = 4. B gives 5/9 = 0.556. Subtract using unrounded values to obtain -3.444.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (8, 1) and
    B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7.556'
  explanation: Cost efficiency. R = x/y. A gives 8/1 = 8. B gives 4/9 = 0.444. Subtract using unrounded values to obtain -7.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (6, 5) and
    B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.2'
  explanation: Cost efficiency. R = x/y. A gives 6/5 = 1.2. B gives 6/6 = 1. Subtract using unrounded values to obtain -0.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (7, 4) and
    B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.75'
  explanation: Cost efficiency. R = x/y. A gives 7/4 = 1.75. B gives 7/7 = 1. Subtract using unrounded values to obtain -0.75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (2, 9) and
    B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.278'
  explanation: Cost efficiency. R = x/y. A gives 2/9 = 0.222. B gives 9/2 = 4.5. Subtract using unrounded values to obtain 4.278.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (2, 5) and
    B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.067'
  explanation: Cost efficiency. R = x/y. A gives 2/5 = 0.4. B gives 2/6 = 0.333. Subtract using unrounded values to obtain -0.067.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (3, 4) and
    B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Cost efficiency. R = x/y. A gives 3/4 = 0.75. B gives 5/4 = 1.25. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (1, 7) and
    B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.024'
  explanation: Cost efficiency. R = x/y. A gives 1/7 = 0.143. B gives 1/6 = 0.167. Subtract using unrounded values to obtain 0.024.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (6, 4) and
    B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5.5'
  explanation: Cost efficiency. R = x/y. A gives 6/4 = 1.5. B gives 7/1 = 7. Subtract using unrounded values to obtain 5.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (2, 7) and
    B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.381'
  explanation: Cost efficiency. R = x/y. A gives 2/7 = 0.286. B gives 5/3 = 1.667. Subtract using unrounded values to obtain 1.381.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (7, 5) and
    B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.6'
  explanation: Cost efficiency. R = x/y. A gives 7/5 = 1.4. B gives 5/1 = 5. Subtract using unrounded values to obtain 3.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (9, 8) and
    B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.161'
  explanation: Cost efficiency. R = x/y. A gives 9/8 = 1.125. B gives 9/7 = 1.286. Subtract using unrounded values to obtain 0.161.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (3, 7) and
    B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.821'
  explanation: Cost efficiency. R = x/y. A gives 3/7 = 0.429. B gives 9/4 = 2.25. Subtract using unrounded values to obtain 1.821.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (5, 9) and
    B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.444'
  explanation: Cost efficiency. R = x/y. A gives 5/9 = 0.556. B gives 4/2 = 2. Subtract using unrounded values to obtain 1.444.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (4, 9) and
    B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.222'
  explanation: Cost efficiency. R = x/y. A gives 4/9 = 0.444. B gives 8/3 = 2.667. Subtract using unrounded values to obtain 2.222.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (6, 6) and
    B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Cost efficiency. R = x/y. A gives 6/6 = 1. B gives 3/2 = 1.5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (7, 7) and
    B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.889'
  explanation: Cost efficiency. R = x/y. A gives 7/7 = 1. B gives 1/9 = 0.111. Subtract using unrounded values to obtain -0.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the cost performance index, find the signed change from A to B. x = budgeted value of completed work. y = actual cost in the same currency. A uses (9, 2) and
    B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.25'
  explanation: Cost efficiency. R = x/y. A gives 9/2 = 4.5. B gives 2/8 = 0.25. Subtract using unrounded values to obtain -4.25.
  concept: Change across cases
  variant: true
  type: identification
order: 15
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
- engineering-economy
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

## A project can spend less and still be over budget for completed work

A project planned ₱80,000 worth of work by Friday. Completed deliverables were budgeted at ₱60,000, while actual spending was ₱72,000. The cost performance index is 60,000/72,000 ≈ 0.833. Schedule performance is 60,000/80,000 = 0.75. Both compare earned work with different reference quantities.

Spending is ₱8,000 below the planned amount, yet completed work cost ₱12,000 more than its own budget. Check whether deliverables meet the original completion rules before discussing recovery. A schedule index of 0.75 alone does not mean the finish date will be exactly 25 percent late. Remaining dependencies affect calendar time.

Cost performance compares earned value with actual cost. Schedule performance compares earned value with planned value. A project can be under budget for work completed while still behind schedule.

## Cost efficiency · earned value

{{Earned value|Budgeted cost assigned to work actually completed}}. Find the cost performance index. x = budgeted value of completed work. y = actual cost in the same currency.

With x = 6 and y = 3, the calculation gives `6/3 = 2`. Hold y at 3 and raise x to 7. The result becomes `7/3 = 2.333`. The change attributable to this one input under the stated model is **0.333**.

A ratio above one indicates favorable cost performance for recorded scope. It says nothing by itself about the finish date.

Earned value is 90, actual cost 100 and planned value 120 in identical units. Find the schedule performance index.

Schedule performance compares earned and planned scope. Divide 90 by 120. The result is below one, indicating less scope completed than planned at the observation date. Using 100 as the denominator computes cost performance.
