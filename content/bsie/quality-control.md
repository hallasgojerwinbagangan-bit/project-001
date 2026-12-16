---
id: quality-control
title: Quality Control · Fraction nonconforming
subject: Industrial Engineering
pillar: academics
summary: Classify each inspected unit once. The p chart follows the fraction of units with at least one nonconformity. Its sampling variability depends on subgroup size.
objectives:
- Choose the correct denominator when a single item can have multiple defects.
- Calculate the sample fraction nonconforming.
formulas:
- name: Attribute proportion
  expr: R = x/(x+y)
  when: Find the sample fraction nonconforming. x = rejected units. y = accepted units.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Nonconforming unit
  definition: Item that fails at least one specified requirement.
- term: Common-cause variation
  definition: Variation inherent in the current process system.
- term: Special cause
  definition: Identifiable change outside the routine pattern of variation.
- term: Defect
  definition: One failure to meet a specified requirement.
- term: Inspection unit
  definition: Object classified as conforming or nonconforming.
- term: Defects per unit
  definition: Total observed defects divided by units examined.
worked_problems:
- id: case-1
  problem: Find the sample fraction nonconforming. Rejected units = 6. Accepted units = 3.
  given: x = 6, y = 3
  required: sample fraction nonconforming
  steps:
  - Classify each inspected unit once. The p chart follows the fraction of units with at least one nonconformity. Its sampling variability depends on subgroup size.
  - x = rejected units. y = accepted units.
  - Substitute into R = x/(x+y).
  - Calculate R = 6/(6+3) = 0.667.
  answer: '0.667'
  common_mistakes: Multiple flaws on one unit do not create multiple rejected units. Customer specification limits and process control limits answer different questions.
- id: case-2
  problem: Find the sample fraction nonconforming. Rejected units = 4. Accepted units = 5.
  given: x = 4, y = 5
  required: sample fraction nonconforming
  steps:
  - Classify each inspected unit once. The p chart follows the fraction of units with at least one nonconformity. Its sampling variability depends on subgroup size.
  - x = rejected units. y = accepted units.
  - Substitute into R = x/(x+y).
  - Calculate R = 4/(4+5) = 0.444.
  - Check against the first case. The signed change is 0.444 − (0.667) = -0.222.
  answer: '0.444'
  common_mistakes: Multiple flaws on one unit do not create multiple rejected units. Customer specification limits and process control limits answer different questions.
- id: case-9
  problem: For a binomial p chart with center 0.10 and independent subgroups of 100, find the upper three-sigma limit.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The sampling variance is 0.10 × 0.90 / 100 = 0.0009.
  - Its square root is 0.03.
  - Add three standard errors to 0.10.
  answer: '0.19'
  common_mistakes: A control limit describes process behavior under a model. It is not a customer tolerance.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: For a binomial p chart with center 0.10 and independent subgroups of 100, find the upper three-sigma limit. Give a number only.
  answer: '0.19'
  explanation: The sampling variance is 0.10 × 0.90 / 100 = 0.0009. Its square root is 0.03. Add three standard errors to 0.10. A control limit describes process behavior under
    a model. It is not a customer tolerance.
  variant: true
  concept: Quality Control
- id: model-1
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 2 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). 2/(2+2) = 0.5
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.667
  - B. 4
  - C. 0.5
  - D. -0.5
- id: model-2
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 2 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Attribute proportion. R = x/(x+y). 2/(2+1) = 0.667
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.667
  - B. 3.667
  - C. 3
  - D. 0.333
- id: model-3
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 9 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Attribute proportion. R = x/(x+y). 9/(9+1) = 0.9
  concept: Attribute proportion
  variant: true
  choices:
  - A. 9
  - B. 0.917
  - C. 1.9
  - D. 0.9
- id: model-4
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 7 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Attribute proportion. R = x/(x+y). 7/(7+9) = 0.438
  concept: Attribute proportion
  variant: true
  choices:
  - A. 3.438
  - B. 0.438
  - C. 0.5
  - D. 2.438
- id: model-5
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 8 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). 8/(8+9) = 0.471
  concept: Attribute proportion
  variant: true
  choices:
  - A. 17
  - B. 0.529
  - C. 0.471
  - D. 3.471
- id: model-6
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 5 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Attribute proportion. R = x/(x+y). 5/(5+6) = 0.455
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.538
  - B. 3.455
  - C. -0.545
  - D. 0.455
- id: model-7
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 9 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). 9/(9+6) = 0.6
  concept: Attribute proportion
  variant: true
  choices:
  - A. 4.6
  - B. -0.4
  - C. 0.6
  - D. 0.4
- id: model-8
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 7 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Attribute proportion. R = x/(x+y). 7/(7+1) = 0.875
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.9
  - B. 0.875
  - C. 2.875
  - D. 8
- id: model-9
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 8 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). 8/(8+2) = 0.8
  concept: Attribute proportion
  variant: true
  choices:
  - A. 2.8
  - B. 0.833
  - C. 0.8
  - D. 1.8
- id: model-10
  difficulty: easy
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. Use x = 2 and y = 7. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). 2/(2+7) = 0.222
  concept: Attribute proportion
  variant: true
  choices:
  - A. 1.222
  - B. -0.778
  - C. 0.222
  - D. 3.222
- id: model-11
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 9. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Attribute proportion. R = x/(x+y). Correct x to 8 − 2 = 6. Then 6/(6+9) = 0.4.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 3.4
  - B. 0.4
  - C. 0.471
  - D. -0.6
- id: model-12
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 1. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Attribute proportion. R = x/(x+y). Correct x to 3 − 2 = 1. Then 1/(1+1) = 0.5.
  concept: Attribute proportion
  variant: true
  choices:
  - A. -0.5
  - B. 2.5
  - C. 1
  - D. 0.5
- id: model-13
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 5. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Attribute proportion. R = x/(x+y). Correct x to 11 − 2 = 9. Then 9/(9+5) = 0.643.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 2.643
  - B. 0.643
  - C. 0.357
  - D. 4.643
- id: model-14
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 1. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+1) = 0.833.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 3.833
  - B. 1.833
  - C. 0.833
  - D. 6
- id: model-15
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 7. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Attribute proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+7) = 0.417.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.417
  - B. -0.583
  - C. 0.5
  - D. 12
- id: model-16
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 8. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Attribute proportion. R = x/(x+y). Correct x to 8 − 2 = 6. Then 6/(6+8) = 0.429.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.429
  - B. 0.571
  - C. 0.5
  - D. 1.429
- id: model-17
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 3. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Attribute proportion. R = x/(x+y). Correct x to 10 − 2 = 8. Then 8/(8+3) = 0.727.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.727
  - B. 3.727
  - C. 1.727
  - D. 2.727
- id: model-18
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 1. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Attribute proportion. R = x/(x+y). Correct x to 6 − 2 = 4. Then 4/(4+1) = 0.8.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 4.8
  - B. 5
  - C. -0.2
  - D. 0.8
- id: model-19
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 4. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Attribute proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+4) = 0.556.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 1.556
  - B. 4.556
  - C. -0.444
  - D. 0.556
- id: model-20
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 1. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). Correct x to 8 − 2 = 6. Then 6/(6+1) = 0.857.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 4.857
  - B. 1.857
  - C. 0.857
  - D. 7
- id: model-21
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 6. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Attribute proportion. R = x/(x+y). Correct x to 8 − 2 = 6. Then 6/(6+6) = 0.5.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 4.5
  - B. 0.5
  - C. 36
  - D. 3.5
- id: model-22
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 9. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). Correct x to 6 − 2 = 4. Then 4/(4+9) = 0.308.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 13
  - B. 2.308
  - C. 0.308
  - D. 0.4
- id: model-23
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 2. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Attribute proportion. R = x/(x+y). Correct x to 11 − 2 = 9. Then 9/(9+2) = 0.818.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 18
  - B. 0.846
  - C. 2.818
  - D. 0.818
- id: model-24
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 6. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). Correct x to 4 − 2 = 2. Then 2/(2+6) = 0.25.
  concept: Attribute proportion
  variant: true
  choices:
  - A. -0.75
  - B. 0.75
  - C. 0.25
  - D. 3.25
- id: model-25
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 8. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Attribute proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+8) = 0.385.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.615
  - B. 2.385
  - C. 1.385
  - D. 0.385
- id: model-26
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 5. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Attribute proportion. R = x/(x+y). Correct x to 9 − 2 = 7. Then 7/(7+5) = 0.583.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.583
  - B. 35
  - C. 0.643
  - D. 4.583
- id: model-27
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 2. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). Correct x to 9 − 2 = 7. Then 7/(7+2) = 0.778.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 14
  - B. 2.778
  - C. 0.778
  - D. 9
- id: model-28
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 5. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). Correct x to 10 − 2 = 8. Then 8/(8+5) = 0.615.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 2.615
  - B. 13
  - C. 0.615
  - D. 0.385
- id: model-29
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 7. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Attribute proportion. R = x/(x+y). Correct x to 8 − 2 = 6. Then 6/(6+7) = 0.462.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 0.462
  - B. 1.462
  - C. 3.462
  - D. 2.462
- id: model-30
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 4. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Attribute proportion. R = x/(x+y). Correct x to 6 − 2 = 4. Then 4/(4+4) = 0.5.
  concept: Attribute proportion
  variant: true
  choices:
  - A. 8
  - B. -0.5
  - C. 0.5
  - D. 16
- id: model-31
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 7. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Attribute proportion. R = x/(x+y). Correct x to 9 − 2 = 7. Then 7/(7+7) = 0.5.
  concept: Attribute proportion
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 2. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '0.6'
  explanation: Attribute proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+2) = 0.6.
  concept: Attribute proportion
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 4. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '0.667'
  explanation: Attribute proportion. R = x/(x+y). Correct x to 10 − 2 = 8. Then 8/(8+4) = 0.667.
  concept: Attribute proportion
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 3. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '0.667'
  explanation: Attribute proportion. R = x/(x+y). Correct x to 8 − 2 = 6. Then 6/(6+3) = 0.667.
  concept: Attribute proportion
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the sample fraction nonconforming. x = rejected units. y = accepted units. The recorded y is 4. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '0.2'
  explanation: Attribute proportion. R = x/(x+y). Correct x to 3 − 2 = 1. Then 1/(1+4) = 0.2.
  concept: Attribute proportion
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (8, 6) and B uses (2, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.371'
  explanation: Attribute proportion. R = x/(x+y). A gives 8/(8+6) = 0.571. B gives 2/(2+8) = 0.2. Subtract using unrounded values to obtain -0.371.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (9, 7) and B uses (2, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.229'
  explanation: Attribute proportion. R = x/(x+y). A gives 9/(9+7) = 0.562. B gives 2/(2+4) = 0.333. Subtract using unrounded values to obtain -0.229.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (9, 3) and B uses (2, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.25'
  explanation: Attribute proportion. R = x/(x+y). A gives 9/(9+3) = 0.75. B gives 2/(2+2) = 0.5. Subtract using unrounded values to obtain -0.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (1, 7) and B uses (1, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.014'
  explanation: Attribute proportion. R = x/(x+y). A gives 1/(1+7) = 0.125. B gives 1/(1+8) = 0.111. Subtract using unrounded values to obtain -0.014.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (2, 3) and B uses (5, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.1'
  explanation: Attribute proportion. R = x/(x+y). A gives 2/(2+3) = 0.4. B gives 5/(5+5) = 0.5. Subtract using unrounded values to obtain 0.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (7, 3) and B uses (5, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.343'
  explanation: Attribute proportion. R = x/(x+y). A gives 7/(7+3) = 0.7. B gives 5/(5+9) = 0.357. Subtract using unrounded values to obtain -0.343.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (1, 3) and B uses (4, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.194'
  explanation: Attribute proportion. R = x/(x+y). A gives 1/(1+3) = 0.25. B gives 4/(4+5) = 0.444. Subtract using unrounded values to obtain 0.194.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (2, 5) and B uses (4, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.114'
  explanation: Attribute proportion. R = x/(x+y). A gives 2/(2+5) = 0.286. B gives 4/(4+6) = 0.4. Subtract using unrounded values to obtain 0.114.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (9, 9) and B uses (8, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.389'
  explanation: Attribute proportion. R = x/(x+y). A gives 9/(9+9) = 0.5. B gives 8/(8+1) = 0.889. Subtract using unrounded values to obtain 0.389.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (1, 6) and B uses (6, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.403'
  explanation: Attribute proportion. R = x/(x+y). A gives 1/(1+6) = 0.143. B gives 6/(6+5) = 0.545. Subtract using unrounded values to obtain 0.403.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (3, 6) and B uses (9, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.196'
  explanation: Attribute proportion. R = x/(x+y). A gives 3/(3+6) = 0.333. B gives 9/(9+8) = 0.529. Subtract using unrounded values to obtain 0.196.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (7, 4) and B uses (5, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.078'
  explanation: Attribute proportion. R = x/(x+y). A gives 7/(7+4) = 0.636. B gives 5/(5+2) = 0.714. Subtract using unrounded values to obtain 0.078.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (4, 7) and B uses (3, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.011'
  explanation: Attribute proportion. R = x/(x+y). A gives 4/(4+7) = 0.364. B gives 3/(3+5) = 0.375. Subtract using unrounded values to obtain 0.011.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (2, 8) and B uses (3, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.3'
  explanation: Attribute proportion. R = x/(x+y). A gives 2/(2+8) = 0.2. B gives 3/(3+3) = 0.5. Subtract using unrounded values to obtain 0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (2, 4) and B uses (8, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.167'
  explanation: Attribute proportion. R = x/(x+y). A gives 2/(2+4) = 0.333. B gives 8/(8+8) = 0.5. Subtract using unrounded values to obtain 0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (3, 1) and B uses (3, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.45'
  explanation: Attribute proportion. R = x/(x+y). A gives 3/(3+1) = 0.75. B gives 3/(3+7) = 0.3. Subtract using unrounded values to obtain -0.45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (1, 8) and B uses (7, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.356'
  explanation: Attribute proportion. R = x/(x+y). A gives 1/(1+8) = 0.111. B gives 7/(7+8) = 0.467. Subtract using unrounded values to obtain 0.356.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (5, 5) and B uses (6, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.1'
  explanation: Attribute proportion. R = x/(x+y). A gives 5/(5+5) = 0.5. B gives 6/(6+4) = 0.6. Subtract using unrounded values to obtain 0.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (5, 9) and B uses (3, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.071'
  explanation: Attribute proportion. R = x/(x+y). A gives 5/(5+9) = 0.357. B gives 3/(3+4) = 0.429. Subtract using unrounded values to obtain 0.071.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (4, 5) and B uses (1, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.344'
  explanation: Attribute proportion. R = x/(x+y). A gives 4/(4+5) = 0.444. B gives 1/(1+9) = 0.1. Subtract using unrounded values to obtain -0.344.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (4, 6) and B uses (6, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.35'
  explanation: Attribute proportion. R = x/(x+y). A gives 4/(4+6) = 0.4. B gives 6/(6+2) = 0.75. Subtract using unrounded values to obtain 0.35.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (8, 1) and B uses (1, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.722'
  explanation: Attribute proportion. R = x/(x+y). A gives 8/(8+1) = 0.889. B gives 1/(1+5) = 0.167. Subtract using unrounded values to obtain -0.722.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (6, 5) and B uses (3, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.295'
  explanation: Attribute proportion. R = x/(x+y). A gives 6/(6+5) = 0.545. B gives 3/(3+9) = 0.25. Subtract using unrounded values to obtain -0.295.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (9, 8) and B uses (7, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.009'
  explanation: Attribute proportion. R = x/(x+y). A gives 9/(9+8) = 0.529. B gives 7/(7+6) = 0.538. Subtract using unrounded values to obtain 0.009.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (5, 2) and B uses (4, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.048'
  explanation: Attribute proportion. R = x/(x+y). A gives 5/(5+2) = 0.714. B gives 4/(4+2) = 0.667. Subtract using unrounded values to obtain -0.048.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (3, 5) and B uses (4, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.196'
  explanation: Attribute proportion. R = x/(x+y). A gives 3/(3+5) = 0.375. B gives 4/(4+3) = 0.571. Subtract using unrounded values to obtain 0.196.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (3, 3) and B uses (3, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.227'
  explanation: Attribute proportion. R = x/(x+y). A gives 3/(3+3) = 0.5. B gives 3/(3+8) = 0.273. Subtract using unrounded values to obtain -0.227.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (8, 8) and B uses (4, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.167'
  explanation: Attribute proportion. R = x/(x+y). A gives 8/(8+8) = 0.5. B gives 4/(4+8) = 0.333. Subtract using unrounded values to obtain -0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (3, 7) and B uses (9, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.392'
  explanation: Attribute proportion. R = x/(x+y). A gives 3/(3+7) = 0.3. B gives 9/(9+4) = 0.692. Subtract using unrounded values to obtain 0.392.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the sample fraction nonconforming, find the signed change from A to B. x = rejected units. y = accepted units. A uses (7, 8) and B uses (8, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.067'
  explanation: Attribute proportion. R = x/(x+y). A gives 7/(7+8) = 0.467. B gives 8/(8+7) = 0.533. Subtract using unrounded values to obtain 0.067.
  concept: Change across cases
  variant: true
  type: identification
order: 11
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

## Count defective units and defects separately

Inspect one hundred forms. Four have a missing date, three lack a signature and two have both faults. The number of distinct nonconforming forms is 4 + 3 − 2 = five. The fraction nonconforming is 5/100 = 0.05. The count of observed defects is seven, giving 0.07 defects per form.

A second sample of fifty forms contains another five nonconforming forms. Combine the samples as 10/150 = 6.67 percent if the inspection rules match. Averaging five and ten percent directly would overrepresent the smaller sample. A change in inspection intensity may change observed counts even if underlying work stays similar.

For a stable binomial process with fraction p and subgroup size n, the estimated standard error is √[p(1−p)/n]. The conventional limits use p plus or minus three standard errors within zero and one. Investigate signals before changing settings.

## Attribute proportion · nonconforming unit

{{Nonconforming unit|Item that fails at least one specified requirement}}. Find the sample fraction nonconforming. x = rejected units. y = accepted units.

With x = 6 and y = 3, the calculation gives `6/(6+3) = 0.667`. Hold y at 3 and raise x to 7. The result becomes `7/(7+3) = 0.7`. The change attributable to this one input under the stated model is **0.033**.

Multiple flaws on one unit do not create multiple rejected units. Customer specification limits and process control limits answer different questions.

For a binomial p chart with center 0.10 and independent subgroups of 100, find the upper three-sigma limit.

The sampling variance is 0.10 × 0.90 / 100 = 0.0009. Its square root is 0.03. Add three standard errors to 0.10. A control limit describes process behavior under a model. It is not a customer tolerance.
