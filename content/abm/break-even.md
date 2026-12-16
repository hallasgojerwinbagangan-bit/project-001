---
id: break-even
title: Business Mathematics · Break-even analysis
subject: ABM
pillar: academics
summary: Revenue first covers variable cost. The remaining contribution from each unit recovers fixed expenses. At the break-even point total contribution equals fixed cost.
objectives:
- Check the neighboring integer sales volumes around a fractional threshold.
- Calculate the theoretical break-even volume in units before rounding.
formulas:
- name: Contribution model
  expr: R = 100 × x/y
  when: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Contribution margin
  definition: Selling price per unit less variable cost per unit.
- term: Fixed operating cost
  definition: Expense that remains constant across the specified range of activity.
- term: Variable cost
  definition: Expense attributable to each additional unit.
- term: Relevant range
  definition: Output interval over which the assumed cost structure applies.
- term: Step cost
  definition: Expense changing abruptly when a capacity threshold is crossed.
- term: Operating result
  definition: Revenue less the operating costs included in the analysis.
worked_problems:
- id: case-1
  problem: Find the theoretical break-even volume in units before rounding. Fixed cost in hundreds of pesos = 6. Positive contribution in pesos per unit = 3.
  given: x = 6, y = 3
  required: theoretical break-even volume in units before rounding
  steps:
  - Revenue first covers variable cost. The remaining contribution from each unit recovers fixed expenses. At the break-even point total contribution equals fixed cost.
  - x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit.
  - Substitute into R = 100 × x/y.
  - Calculate R = 100 × 6/3 = 200.
  answer: '200'
  common_mistakes: When units are indivisible round upward for the first volume without loss. A zero contribution cannot recover a positive fixed cost.
- id: case-2
  problem: Find the theoretical break-even volume in units before rounding. Fixed cost in hundreds of pesos = 4. Positive contribution in pesos per unit = 5.
  given: x = 4, y = 5
  required: theoretical break-even volume in units before rounding
  steps:
  - Revenue first covers variable cost. The remaining contribution from each unit recovers fixed expenses. At the break-even point total contribution equals fixed cost.
  - x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit.
  - Substitute into R = 100 × x/y.
  - Calculate R = 100 × 4/5 = 80.
  - Check against the first case. The signed change is 80 − (200) = -120.
  answer: '80'
  common_mistakes: When units are indivisible round upward for the first volume without loss. A zero contribution cannot recover a positive fixed cost.
quiz:
- id: model-1
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 9 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. 100 × 9/7 = 128.571
  concept: Contribution model
  variant: true
  choices:
  - A. 63
  - B. 132.571
  - C. 16
  - D. 128.571
- id: model-2
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 2 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Contribution model. R = 100 × x/y. 100 × 2/7 = 28.571
  concept: Contribution model
  variant: true
  choices:
  - A. 57.143
  - B. 29.571
  - C. 28.571
  - D. 31.571
- id: model-3
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 8 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Contribution model. R = 100 × x/y. 100 × 8/7 = 114.286
  concept: Contribution model
  variant: true
  choices:
  - A. 114.286
  - B. 113.286
  - C. 87.5
  - D. 117.286
- id: model-4
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 9 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. 100 × 9/6 = 150
  concept: Contribution model
  variant: true
  choices:
  - A. 152
  - B. 151
  - C. 149
  - D. 150
- id: model-5
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 4 and
    y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Contribution model. R = 100 × x/y. 100 × 4/8 = 50
  concept: Contribution model
  variant: true
  choices:
  - A. 53
  - B. 50
  - C. 12
  - D. 52
- id: model-6
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 9 and
    y = 9. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. 100 × 9/9 = 100
  concept: Contribution model
  variant: true
  choices:
  - A. 103
  - B. 81
  - C. 101
  - D. 100
- id: model-7
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 7 and
    y = 3. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. 100 × 7/3 = 233.333
  concept: Contribution model
  variant: true
  choices:
  - A. 21
  - B. 42.857
  - C. 237.333
  - D. 233.333
- id: model-8
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 3 and
    y = 9. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Contribution model. R = 100 × x/y. 100 × 3/9 = 33.333
  concept: Contribution model
  variant: true
  choices:
  - A. 27
  - B. 33.333
  - C. 37.333
  - D. 12
- id: model-9
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 2 and
    y = 4. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Contribution model. R = 100 × x/y. 100 × 2/4 = 50
  concept: Contribution model
  variant: true
  choices:
  - A. 52
  - B. 50
  - C. 8
  - D. 54
- id: model-10
  difficulty: easy
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. Use x = 3 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Contribution model. R = 100 × x/y. 100 × 3/6 = 50
  concept: Contribution model
  variant: true
  choices:
  - A. 49
  - B. 200
  - C. 50
  - D. 52
- id: model-11
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 4. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Contribution model. R = 100 × x/y. Correct x to 11 − 2 = 9. Then 100 × 9/4 = 225.
  concept: Contribution model
  variant: true
  choices:
  - A. 226
  - B. 44.444
  - C. 225
  - D. 227
- id: model-12
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 4. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Contribution model. R = 100 × x/y. Correct x to 6 − 2 = 4. Then 100 × 4/4 = 100.
  concept: Contribution model
  variant: true
  choices:
  - A. 100
  - B. 99
  - C. 8
  - D. 104
- id: model-13
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 7. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Contribution model. R = 100 × x/y. Correct x to 8 − 2 = 6. Then 100 × 6/7 = 85.714.
  concept: Contribution model
  variant: true
  choices:
  - A. 116.667
  - B. 85.714
  - C. 89.714
  - D. 84.714
- id: model-14
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 1. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Contribution model. R = 100 × x/y. Correct x to 4 − 2 = 2. Then 100 × 2/1 = 200.
  concept: Contribution model
  variant: true
  choices:
  - A. 200
  - B. 3
  - C. 50
  - D. 199
- id: model-15
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 3. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. Correct x to 11 − 2 = 9. Then 100 × 9/3 = 300.
  concept: Contribution model
  variant: true
  choices:
  - A. 12
  - B. 27
  - C. 302
  - D. 300
- id: model-16
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 1. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Contribution model. R = 100 × x/y. Correct x to 11 − 2 = 9. Then 100 × 9/1 = 900.
  concept: Contribution model
  variant: true
  choices:
  - A. 901
  - B. 900
  - C. 9
  - D. 11.111
- id: model-17
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 4. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Contribution model. R = 100 × x/y. Correct x to 3 − 2 = 1. Then 100 × 1/4 = 25.
  concept: Contribution model
  variant: true
  choices:
  - A. 28
  - B. 25
  - C. 75
  - D. 24
- id: model-18
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 1. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Contribution model. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/1 = 800.
  concept: Contribution model
  variant: true
  choices:
  - A. 1000
  - B. 799
  - C. 800
  - D. 803
- id: model-19
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 7. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. Correct x to 5 − 2 = 3. Then 100 × 3/7 = 42.857.
  concept: Contribution model
  variant: true
  choices:
  - A. 41.857
  - B. 46.857
  - C. 21
  - D. 42.857
- id: model-20
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 8. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. Correct x to 9 − 2 = 7. Then 100 × 7/8 = 87.5.
  concept: Contribution model
  variant: true
  choices:
  - A. 15
  - B. 112.5
  - C. 90.5
  - D. 87.5
- id: model-21
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 2. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Contribution model. R = 100 × x/y. Correct x to 11 − 2 = 9. Then 100 × 9/2 = 450.
  concept: Contribution model
  variant: true
  choices:
  - A. 450
  - B. 451
  - C. 452
  - D. 11
- id: model-22
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 3. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Contribution model. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/3 = 266.667.
  concept: Contribution model
  variant: true
  choices:
  - A. 11
  - B. 37.5
  - C. 266.667
  - D. 268.667
- id: model-23
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 1. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Contribution model. R = 100 × x/y. Correct x to 6 − 2 = 4. Then 100 × 4/1 = 400.
  concept: Contribution model
  variant: true
  choices:
  - A. 404
  - B. 403
  - C. 400
  - D. 402
- id: model-24
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 5. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Contribution model. R = 100 × x/y. Correct x to 8 − 2 = 6. Then 100 × 6/5 = 120.
  concept: Contribution model
  variant: true
  choices:
  - A. 119
  - B. 11
  - C. 120
  - D. 160
- id: model-25
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 8. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Contribution model. R = 100 × x/y. Correct x to 8 − 2 = 6. Then 100 × 6/8 = 75.
  concept: Contribution model
  variant: true
  choices:
  - A. 75
  - B. 76
  - C. 74
  - D. 14
- id: model-26
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 5. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/5 = 160.
  concept: Contribution model
  variant: true
  choices:
  - A. 163
  - B. 164
  - C. 62.5
  - D. 160
- id: model-27
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 8. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. Correct x to 4 − 2 = 2. Then 100 × 2/8 = 25.
  concept: Contribution model
  variant: true
  choices:
  - A. 50
  - B. 400
  - C. 27
  - D. 25
- id: model-28
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 1. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Contribution model. R = 100 × x/y. Correct x to 9 − 2 = 7. Then 100 × 7/1 = 700.
  concept: Contribution model
  variant: true
  choices:
  - A. 14.286
  - B. 700
  - C. 900
  - D. 704
- id: model-29
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 2. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Contribution model. R = 100 × x/y. Correct x to 4 − 2 = 2. Then 100 × 2/2 = 100.
  concept: Contribution model
  variant: true
  choices:
  - A. 102
  - B. 104
  - C. 4
  - D. 100
- id: model-30
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 8. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Contribution model. R = 100 × x/y. Correct x to 11 − 2 = 9. Then 100 × 9/8 = 112.5.
  concept: Contribution model
  variant: true
  choices:
  - A. 112.5
  - B. 137.5
  - C. 72
  - D. 88.889
- id: model-31
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 9. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '55.556'
  explanation: Contribution model. R = 100 × x/y. Correct x to 7 − 2 = 5. Then 100 × 5/9 = 55.556.
  concept: Contribution model
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 3. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '100'
  explanation: Contribution model. R = 100 × x/y. Correct x to 5 − 2 = 3. Then 100 × 3/3 = 100.
  concept: Contribution model
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 6. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '66.667'
  explanation: Contribution model. R = 100 × x/y. Correct x to 6 − 2 = 4. Then 100 × 4/6 = 66.667.
  concept: Contribution model
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 1. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '500'
  explanation: Contribution model. R = 100 × x/y. Correct x to 7 − 2 = 5. Then 100 × 5/1 = 500.
  concept: Contribution model
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit. The recorded
    y is 8. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '37.5'
  explanation: Contribution model. R = 100 × x/y. Correct x to 5 − 2 = 3. Then 100 × 3/8 = 37.5.
  concept: Contribution model
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (3, 5) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28.889'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 3/5 = 60. B gives 100 × 8/9 = 88.889. Subtract using unrounded values to obtain 28.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (4, 3) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '66.667'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 4/3 = 133.333. B gives 100 × 6/3 = 200. Subtract using unrounded values to obtain 66.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (5, 8) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '37.5'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 5/8 = 62.5. B gives 100 × 8/8 = 100. Subtract using unrounded values to obtain 37.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (8, 6) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '66.667'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 8/6 = 133.333. B gives 100 × 4/2 = 200. Subtract using unrounded values to obtain 66.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (1, 1) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-80'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 1/1 = 100. B gives 100 × 1/5 = 20. Subtract using unrounded values to obtain -80.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (3, 4) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '525'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 3/4 = 75. B gives 100 × 6/1 = 600. Subtract using unrounded values to obtain 525.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (5, 3) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-150'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 5/3 = 166.667. B gives 100 × 1/6 = 16.667. Subtract using unrounded values to obtain -150.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (3, 1) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-120'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 3/1 = 300. B gives 100 × 9/5 = 180. Subtract using unrounded values to obtain -120.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (2, 9) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44.444'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 2/9 = 22.222. B gives 100 × 6/9 = 66.667. Subtract using unrounded values to obtain 44.444.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (5, 4) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-110.714'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 5/4 = 125. B gives 100 × 1/7 = 14.286. Subtract using unrounded values to obtain -110.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (7, 4) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-91.667'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 7/4 = 175. B gives 100 × 5/6 = 83.333. Subtract using unrounded values to obtain -91.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (1, 8) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '65.278'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 1/8 = 12.5. B gives 100 × 7/9 = 77.778. Subtract using unrounded values to obtain 65.278.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (4, 9) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '55.556'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 4/9 = 44.444. B gives 100 × 5/5 = 100. Subtract using unrounded values to obtain 55.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (8, 9) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.889'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 8/9 = 88.889. B gives 100 × 4/5 = 80. Subtract using unrounded values to obtain -8.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (6, 3) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-128.571'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 6/3 = 200. B gives 100 × 5/7 = 71.429. Subtract using unrounded values to obtain -128.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (8, 8) and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '100'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 8/8 = 100. B gives 100 × 8/4 = 200. Subtract using unrounded values to obtain 100.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (4, 2) and B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-50'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 4/2 = 200. B gives 100 × 6/4 = 150. Subtract using unrounded values to obtain -50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (1, 5) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '330'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 1/5 = 20. B gives 100 × 7/2 = 350. Subtract using unrounded values to obtain 330.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (6, 1) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-460'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 6/1 = 600. B gives 100 × 7/5 = 140. Subtract using unrounded values to obtain -460.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (1, 6) and B uses (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '383.333'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 1/6 = 16.667. B gives 100 × 8/2 = 400. Subtract using unrounded values to obtain 383.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (9, 5) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-113.333'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 9/5 = 180. B gives 100 × 2/3 = 66.667. Subtract using unrounded values to obtain -113.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (6, 9) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-55.556'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 6/9 = 66.667. B gives 100 × 1/9 = 11.111. Subtract using unrounded values to obtain -55.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (1, 7) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '19.048'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 1/7 = 14.286. B gives 100 × 2/6 = 33.333. Subtract using unrounded values to obtain 19.048.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (5, 6) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16.667'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 5/6 = 83.333. B gives 100 × 6/6 = 100. Subtract using unrounded values to obtain 16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (7, 9) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20.635'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 7/9 = 77.778. B gives 100 × 4/7 = 57.143. Subtract using unrounded values to obtain -20.635.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (5, 5) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '150'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 5/5 = 100. B gives 100 × 5/2 = 250. Subtract using unrounded values to obtain 150.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (4, 5) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-46.667'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 4/5 = 80. B gives 100 × 1/3 = 33.333. Subtract using unrounded values to obtain -46.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (5, 7) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '78.571'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 5/7 = 71.429. B gives 100 × 3/2 = 150. Subtract using unrounded values to obtain 78.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (8, 4) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-83.333'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 8/4 = 200. B gives 100 × 7/6 = 116.667. Subtract using unrounded values to obtain -83.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the theoretical break-even volume in units before rounding, find the signed change from A to B. x = fixed cost in hundreds of pesos. y = positive contribution
    in pesos per unit. A uses (6, 4) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-110'
  explanation: Contribution model. R = 100 × x/y. A gives 100 × 6/4 = 150. B gives 100 × 2/5 = 40. Subtract using unrounded values to obtain -110.
  concept: Change across cases
  variant: true
  type: identification
order: 1
track: ABM
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 12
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

## Whole units change the break-even answer

A stall pays ₱700 per day in fixed costs. Each sold notebook brings ₱45 and incurs ₱27 of variable cost. The difference is ₱18. Dividing 700 by eighteen gives about 38.89 notebooks. The first whole number covering the stated costs is thirty-nine.

At thirty-eight units contribution is ₱684, leaving a ₱16 shortfall. At thirty-nine units contribution is ₱702, leaving ₱2. If reaching unit thirty-nine requires an extra shift costing ₱90, the old threshold fails. Recompute with ₱790 fixed costs in the new range and verify that forty-four units produce ₱792.

## Contribution model · contribution margin

{{Contribution margin|Selling price per unit less variable cost per unit}}. Find the theoretical break-even volume in units before rounding. x = fixed cost in hundreds of pesos. y = positive contribution in pesos per unit.

With x = 6 and y = 3, the calculation gives `100 × 6/3 = 200`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/3 = 233.333`. The change attributable to this one input under the stated model is **33.333**.

When units are indivisible round upward for the first volume without loss. A zero contribution cannot recover a positive fixed cost.

Suppose a second notebook sells for ₱60 with variable cost ₱36. One unit of each produces combined contribution of ₱18 + ₱24 = ₱42. With the original ₱700 fixed cost, sixteen pairs contribute ₱672 and seventeen contribute ₱714. The answer is seventeen pairs, or thirty-four notebooks, only under the equal-mix constraint. A different sales mix would change the relevant contribution per bundle.
