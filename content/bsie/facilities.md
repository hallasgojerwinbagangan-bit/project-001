---
id: facilities
title: Facilities Planning · Load and distance
subject: Industrial Engineering
pillar: academics
summary: Weight each route length by its trip count. Sum route contributions to compare layouts under the same volume assumptions.
objectives:
- Compare two layouts with directed flows and actual aisle distances.
- Calculate the daily load-distance in trip metres.
formulas:
- name: Load-distance score
  expr: R = x × y
  when: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: From-to chart
  definition: Matrix of directed flows between locations.
- term: Aisle distance
  definition: Distance along the available route through the layout.
- term: Flow intensity
  definition: Movement volume per defined period.
- term: Load-distance
  definition: Sum of movement frequency multiplied by corresponding travel distance.
- term: Directed flow
  definition: Trips counted separately for each origin and destination.
- term: Sensitivity analysis
  definition: Checking how a decision changes when uncertain inputs vary.
worked_problems:
- id: case-1
  problem: Find the daily load-distance in trip metres. Trips per day = 6. Distance in metres per trip = 3.
  given: x = 6, y = 3
  required: daily load-distance in trip metres
  steps:
  - Weight each route length by its trip count. Sum route contributions to compare layouts under the same volume assumptions.
  - x = trips per day. y = distance in metres per trip.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: Straight-line distance can underestimate travel along aisles. Include return trips consistently.
- id: case-2
  problem: Find the daily load-distance in trip metres. Trips per day = 4. Distance in metres per trip = 5.
  given: x = 4, y = 5
  required: daily load-distance in trip metres
  steps:
  - Weight each route length by its trip count. Sum route contributions to compare layouts under the same volume assumptions.
  - x = trips per day. y = distance in metres per trip.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: Straight-line distance can underestimate travel along aisles. Include return trips consistently.
- id: case-9
  problem: A route carries 20 trips over 8 m and another 5 over 30 m. A proposal changes the distances to 10 and 18 m. Find the daily reduction in trip metres.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Baseline is 20 × 8 + 5 × 30 = 310.
  - Proposal is 20 × 10 + 5 × 18 = 290.
  - Subtract the proposal from baseline.
  answer: '20'
  common_mistakes: An improvement on the longest path alone need not improve the whole layout.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A route carries 20 trips over 8 m and another 5 over 30 m. A proposal changes the distances to 10 and 18 m. Find the daily reduction in trip metres. Give a number
    only.
  answer: '20'
  explanation: Baseline is 20 × 8 + 5 × 30 = 310. Proposal is 20 × 10 + 5 × 18 = 290. Subtract the proposal from baseline. An improvement on the longest path alone need not
    improve the whole layout.
  variant: true
  concept: Facilities Planning
- id: model-1
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 5 and y = 1. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. 5 × 1 = 5
  concept: Load-distance score
  variant: true
  choices:
  - A. 8
  - B. 6
  - C. 9
  - D. 5
- id: model-2
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 7 and y = 8. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. 7 × 8 = 56
  concept: Load-distance score
  variant: true
  choices:
  - A. 56
  - B. 55
  - C. 15
  - D. 58
- id: model-3
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 9 and y = 1. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. 9 × 1 = 9
  concept: Load-distance score
  variant: true
  choices:
  - A. 12
  - B. 9
  - C. 8
  - D. 11
- id: model-4
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 7 and y = 7. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. 7 × 7 = 49
  concept: Load-distance score
  variant: true
  choices:
  - A. 50
  - B. 49
  - C. 51
  - D. 52
- id: model-5
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 7 and y = 6. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. 7 × 6 = 42
  concept: Load-distance score
  variant: true
  choices:
  - A. 42
  - B. 45
  - C. 13
  - D. 43
- id: model-6
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 8 and y = 7. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. 8 × 7 = 56
  concept: Load-distance score
  variant: true
  choices:
  - A. 56
  - B. 58
  - C. 15
  - D. 70
- id: model-7
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 6 and y = 4. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Load-distance score. R = x × y. 6 × 4 = 24
  concept: Load-distance score
  variant: true
  choices:
  - A. 23
  - B. 32
  - C. 24
  - D. 27
- id: model-8
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 7 and y = 2. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. 7 × 2 = 14
  concept: Load-distance score
  variant: true
  choices:
  - A. 14
  - B. 15
  - C. 17
  - D. 16
- id: model-9
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 1 and y = 8. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Load-distance score. R = x × y. 1 × 8 = 8
  concept: Load-distance score
  variant: true
  choices:
  - A. 7
  - B. 24
  - C. 8
  - D. 10
- id: model-10
  difficulty: easy
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. Use x = 4 and y = 1. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. 4 × 1 = 4
  concept: Load-distance score
  variant: true
  choices:
  - A. 3
  - B. 4
  - C. 6
  - D. 8
- id: model-11
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 6. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 6 = 6.
  concept: Load-distance score
  variant: true
  choices:
  - A. 6
  - B. 18
  - C. 9
  - D. 10
- id: model-12
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 3. The original x of 11 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 3 = 27.
  concept: Load-distance score
  variant: true
  choices:
  - A. 28
  - B. 26
  - C. 31
  - D. 27
- id: model-13
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 4. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Load-distance score. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 4 = 4.
  concept: Load-distance score
  variant: true
  choices:
  - A. 7
  - B. 5
  - C. 4
  - D. 3
- id: model-14
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 7. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 7 = 28.
  concept: Load-distance score
  variant: true
  choices:
  - A. 30
  - B. 42
  - C. 31
  - D. 28
- id: model-15
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 1. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 1 = 6.
  concept: Load-distance score
  variant: true
  choices:
  - A. 9
  - B. 7
  - C. 5
  - D. 6
- id: model-16
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 6. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 6 = 48.
  concept: Load-distance score
  variant: true
  choices:
  - A. 51
  - B. 48
  - C. 49
  - D. 50
- id: model-17
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 2. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Load-distance score. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 2 = 12.
  concept: Load-distance score
  variant: true
  choices:
  - A. 15
  - B. 11
  - C. 12
  - D. 14
- id: model-18
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 5. The original x of 11 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 5 = 45.
  concept: Load-distance score
  variant: true
  choices:
  - A. 44
  - B. 45
  - C. 48
  - D. 46
- id: model-19
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 8. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 8 = 64.
  concept: Load-distance score
  variant: true
  choices:
  - A. 63
  - B. 64
  - C. 68
  - D. 16
- id: model-20
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 3. The original x of 10 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 3 = 24.
  concept: Load-distance score
  variant: true
  choices:
  - A. 30
  - B. 24
  - C. 11
  - D. 27
- id: model-21
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 1. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Load-distance score
  variant: true
  choices:
  - A. 6
  - B. 3
  - C. 1
  - D. 2
- id: model-22
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 5. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 5 = 20.
  concept: Load-distance score
  variant: true
  choices:
  - A. 23
  - B. 9
  - C. 30
  - D. 20
- id: model-23
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 4. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Load-distance score. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 4 = 16.
  concept: Load-distance score
  variant: true
  choices:
  - A. 8
  - B. 16
  - C. 20
  - D. 17
- id: model-24
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 3. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Load-distance score. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 3 = 9.
  concept: Load-distance score
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 9
  - D. 6
- id: model-25
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 9. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 9 = 54.
  concept: Load-distance score
  variant: true
  choices:
  - A. 54
  - B. 58
  - C. 55
  - D. 72
- id: model-26
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 3. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 3 = 12.
  concept: Load-distance score
  variant: true
  choices:
  - A. 12
  - B. 16
  - C. 14
  - D. 13
- id: model-27
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 9. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 9 = 63.
  concept: Load-distance score
  variant: true
  choices:
  - A. 63
  - B. 62
  - C. 66
  - D. 16
- id: model-28
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 6. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Load-distance score. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 6 = 30.
  concept: Load-distance score
  variant: true
  choices:
  - A. 30
  - B. 29
  - C. 32
  - D. 34
- id: model-29
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 3. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 3 = 21.
  concept: Load-distance score
  variant: true
  choices:
  - A. 10
  - B. 27
  - C. 20
  - D. 21
- id: model-30
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 7. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Load-distance score. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Load-distance score
  variant: true
  choices:
  - A. 46
  - B. 43
  - C. 13
  - D. 42
- id: model-31
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 2. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Load-distance score. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 2 = 4.
  concept: Load-distance score
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 6. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Load-distance score. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 6 = 24.
  concept: Load-distance score
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 6. The original x of 11 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '54'
  explanation: Load-distance score. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 6 = 54.
  concept: Load-distance score
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 7. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Load-distance score. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 7 = 7.
  concept: Load-distance score
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip. The recorded y is 7. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '35'
  explanation: Load-distance score. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 7 = 35.
  concept: Load-distance score
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (2, 4) and B uses (3,
    5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Load-distance score. R = x × y. A gives 2 × 4 = 8. B gives 3 × 5 = 15. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (8, 1) and B uses (9,
    9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '73'
  explanation: Load-distance score. R = x × y. A gives 8 × 1 = 8. B gives 9 × 9 = 81. Subtract using unrounded values to obtain 73.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (1, 1) and B uses (8,
    4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '31'
  explanation: Load-distance score. R = x × y. A gives 1 × 1 = 1. B gives 8 × 4 = 32. Subtract using unrounded values to obtain 31.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (9, 8) and B uses (7,
    4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-44'
  explanation: Load-distance score. R = x × y. A gives 9 × 8 = 72. B gives 7 × 4 = 28. Subtract using unrounded values to obtain -44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (5, 3) and B uses (4,
    2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Load-distance score. R = x × y. A gives 5 × 3 = 15. B gives 4 × 2 = 8. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (5, 2) and B uses (3,
    9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Load-distance score. R = x × y. A gives 5 × 2 = 10. B gives 3 × 9 = 27. Subtract using unrounded values to obtain 17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (7, 1) and B uses (6,
    6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Load-distance score. R = x × y. A gives 7 × 1 = 7. B gives 6 × 6 = 36. Subtract using unrounded values to obtain 29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (3, 4) and B uses (2,
    5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Load-distance score. R = x × y. A gives 3 × 4 = 12. B gives 2 × 5 = 10. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (1, 9) and B uses (3,
    8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Load-distance score. R = x × y. A gives 1 × 9 = 9. B gives 3 × 8 = 24. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (9, 2) and B uses (8,
    2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Load-distance score. R = x × y. A gives 9 × 2 = 18. B gives 8 × 2 = 16. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (9, 4) and B uses (5,
    8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Load-distance score. R = x × y. A gives 9 × 4 = 36. B gives 5 × 8 = 40. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (3, 6) and B uses (3,
    1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Load-distance score. R = x × y. A gives 3 × 6 = 18. B gives 3 × 1 = 3. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (7, 5) and B uses (1,
    5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Load-distance score. R = x × y. A gives 7 × 5 = 35. B gives 1 × 5 = 5. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (3, 5) and B uses (2,
    9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Load-distance score. R = x × y. A gives 3 × 5 = 15. B gives 2 × 9 = 18. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (9, 9) and B uses (3,
    7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-60'
  explanation: Load-distance score. R = x × y. A gives 9 × 9 = 81. B gives 3 × 7 = 21. Subtract using unrounded values to obtain -60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (8, 4) and B uses (5,
    5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Load-distance score. R = x × y. A gives 8 × 4 = 32. B gives 5 × 5 = 25. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (7, 4) and B uses (2,
    8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Load-distance score. R = x × y. A gives 7 × 4 = 28. B gives 2 × 8 = 16. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (4, 2) and B uses (2,
    6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Load-distance score. R = x × y. A gives 4 × 2 = 8. B gives 2 × 6 = 12. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (3, 9) and B uses (2,
    7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Load-distance score. R = x × y. A gives 3 × 9 = 27. B gives 2 × 7 = 14. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (6, 6) and B uses (8,
    5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Load-distance score. R = x × y. A gives 6 × 6 = 36. B gives 8 × 5 = 40. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (2, 5) and B uses (6,
    8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '38'
  explanation: Load-distance score. R = x × y. A gives 2 × 5 = 10. B gives 6 × 8 = 48. Subtract using unrounded values to obtain 38.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (3, 8) and B uses (6,
    5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Load-distance score. R = x × y. A gives 3 × 8 = 24. B gives 6 × 5 = 30. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (8, 2) and B uses (1,
    2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14'
  explanation: Load-distance score. R = x × y. A gives 8 × 2 = 16. B gives 1 × 2 = 2. Subtract using unrounded values to obtain -14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (5, 8) and B uses (1,
    3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-37'
  explanation: Load-distance score. R = x × y. A gives 5 × 8 = 40. B gives 1 × 3 = 3. Subtract using unrounded values to obtain -37.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (3, 1) and B uses (5,
    4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Load-distance score. R = x × y. A gives 3 × 1 = 3. B gives 5 × 4 = 20. Subtract using unrounded values to obtain 17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (1, 5) and B uses (5,
    9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Load-distance score. R = x × y. A gives 1 × 5 = 5. B gives 5 × 9 = 45. Subtract using unrounded values to obtain 40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (2, 9) and B uses (3,
    2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Load-distance score. R = x × y. A gives 2 × 9 = 18. B gives 3 × 2 = 6. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (3, 7) and B uses (2,
    3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Load-distance score. R = x × y. A gives 3 × 7 = 21. B gives 2 × 3 = 6. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (5, 5) and B uses (9,
    7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '38'
  explanation: Load-distance score. R = x × y. A gives 5 × 5 = 25. B gives 9 × 7 = 63. Subtract using unrounded values to obtain 38.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the daily load-distance in trip metres, find the signed change from A to B. x = trips per day. y = distance in metres per trip. A uses (2, 8) and B uses (8,
    9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '56'
  explanation: Load-distance score. R = x × y. A gives 2 × 8 = 16. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 56.
  concept: Change across cases
  variant: true
  type: identification
order: 23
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
- or-1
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

## A shorter path for one department lengthens another

Each day thirty loads move from receiving to inspection and ten from inspection to storage. In layout A the paths are twelve and eight meters. Load-distance is 30 × 12 + 10 × 8 = 440 load-meters per day. Layout B changes the paths to nine and fourteen meters.

The new total is 270 + 140 = 410, an improvement of thirty load-meters. If the second flow doubles to twenty, A becomes 520 and B becomes 550. The preferred layout reverses. Include return paths when they consume movement and check actual route constraints before treating a distance reduction as a cost saving.

Compare layouts using the same origin and destination flows, route assumptions and time period. Include only the distance associated with each trip definition. Separately check constraints such as access and space.

## Load-distance score · from-to chart

{{From-to chart|Matrix of directed flows between locations}}. Find the daily load-distance in trip metres. x = trips per day. y = distance in metres per trip.

With x = 6 and y = 3, the calculation gives `6 × 3 = 18`. Hold y at 3 and raise x to 7. The result becomes `7 × 3 = 21`. The change attributable to this one input under the stated model is **3**.

Straight-line distance can underestimate travel along aisles. Include return trips consistently.

A route carries 20 trips over 8 m and another 5 over 30 m. A proposal changes the distances to 10 and 18 m. Find the daily reduction in trip metres.

Baseline is 20 × 8 + 5 × 30 = 310. Proposal is 20 × 10 + 5 × 18 = 290. Subtract the proposal from baseline. An improvement on the longest path alone need not improve the whole layout.
