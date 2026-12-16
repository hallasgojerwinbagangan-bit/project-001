---
id: production-planning
title: Production Planning and Control · Takt and demand
subject: Industrial Engineering
pillar: academics
summary: Translate net available time into a required pace. If effective cycle time is consistently longer, the line cannot cover demand with that configuration.
objectives:
- Distinguish pace required by demand from capacity available at the slowest operation.
- Calculate the takt in minutes per unit.
formulas:
- name: Takt time
  expr: R = 60 × x/y
  when: Find the takt in minutes per unit. x = available hours. y = demand in units.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Cycle time
  definition: Observed interval between successive completions at a process.
- term: Bottleneck
  definition: Resource limiting sustainable output of a system.
- term: Capacity
  definition: Maximum sustainable output under specified conditions.
- term: Takt time
  definition: Net time available divided by required good units.
- term: Line balance
  definition: Distribution of tasks among stations subject to precedence and capacity.
- term: Throughput gap
  definition: Difference between required and achievable completed output.
worked_problems:
- id: case-1
  problem: Find the takt in minutes per unit. Available hours = 6. Demand in units = 3.
  given: x = 6, y = 3
  required: takt in minutes per unit
  steps:
  - Translate net available time into a required pace. If effective cycle time is consistently longer, the line cannot cover demand with that configuration.
  - x = available hours. y = demand in units.
  - Substitute into R = 60 × x/y.
  - Calculate R = 60 × 6/3 = 120.
  answer: '120'
  common_mistakes: Subtract planned breaks before using available time. Takt describes demand pace while cycle time describes actual performance.
- id: case-2
  problem: Find the takt in minutes per unit. Available hours = 4. Demand in units = 5.
  given: x = 4, y = 5
  required: takt in minutes per unit
  steps:
  - Translate net available time into a required pace. If effective cycle time is consistently longer, the line cannot cover demand with that configuration.
  - x = available hours. y = demand in units.
  - Substitute into R = 60 × x/y.
  - Calculate R = 60 × 4/5 = 48.
  - Check against the first case. The signed change is 48 − (120) = -72.
  answer: '48'
  common_mistakes: Subtract planned breaks before using available time. Takt describes demand pace while cycle time describes actual performance.
- id: case-9
  problem: A shift lasts 480 minutes, including 60 planned break minutes. Demand is 140 units. A station needs 3.5 min/unit. Find the unit shortfall with no losses beyond those
    stated.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Net time is 420 minutes. Required takt is 420/140 = 3 minutes.
  - Station capacity is 420/3.5 = 120 units.
  - Subtract capacity from demand.
  answer: '20'
  common_mistakes: Rounding takt before comparing it with cycle time can hide a bottleneck.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A shift lasts 480 minutes, including 60 planned break minutes. Demand is 140 units. A station needs 3.5 min/unit. Find the unit shortfall with no losses beyond
    those stated. Give a number only.
  answer: '20'
  explanation: Net time is 420 minutes. Required takt is 420/140 = 3 minutes. Station capacity is 420/3.5 = 120 units. Subtract capacity from demand. Rounding takt before comparing
    it with cycle time can hide a bottleneck.
  variant: true
  concept: Production Planning and Control
- id: model-1
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 5 and y = 7. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Takt time. R = 60 × x/y. 60 × 5/7 = 42.857
  concept: Takt time
  variant: true
  choices:
  - A. 46.857
  - B. 42.857
  - C. 60
  - D. 35
- id: model-2
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 1 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. 60 × 1/9 = 6.667
  concept: Takt time
  variant: true
  choices:
  - A. 6.667
  - B. 8.667
  - C. 20
  - D. 540
- id: model-3
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 1 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. 60 × 1/1 = 60
  concept: Takt time
  variant: true
  choices:
  - A. 180
  - B. 2
  - C. 62
  - D. 60
- id: model-4
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 4 and y = 5. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. 60 × 4/5 = 48
  concept: Takt time
  variant: true
  choices:
  - A. 48
  - B. 20
  - C. 72
  - D. 75
- id: model-5
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 7 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. 60 × 7/6 = 70
  concept: Takt time
  variant: true
  choices:
  - A. 70
  - B. 74
  - C. 51.429
  - D. 71
- id: model-6
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 9 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. 60 × 9/9 = 60
  concept: Takt time
  variant: true
  choices:
  - A. 64
  - B. 61
  - C. 81
  - D. 60
- id: model-7
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 5 and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Takt time. R = 60 × x/y. 60 × 5/3 = 100
  concept: Takt time
  variant: true
  choices:
  - A. 102
  - B. 99
  - C. 100
  - D. 140
- id: model-8
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 2 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Takt time. R = 60 × x/y. 60 × 2/6 = 20
  concept: Takt time
  variant: true
  choices:
  - A. 23
  - B. 8
  - C. 20
  - D. 24
- id: model-9
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 8 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. 60 × 8/6 = 80
  concept: Takt time
  variant: true
  choices:
  - A. 80
  - B. 82
  - C. 81
  - D. 100
- id: model-10
  difficulty: easy
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. Use x = 4 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. 60 × 4/1 = 240
  concept: Takt time
  variant: true
  choices:
  - A. 241
  - B. 243
  - C. 244
  - D. 240
- id: model-11
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 6. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. Correct x to 3 − 2 = 1. Then 60 × 1/6 = 10.
  concept: Takt time
  variant: true
  choices:
  - A. 10
  - B. 6
  - C. 30
  - D. 9
- id: model-12
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 8. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Takt time. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/8 = 22.5.
  concept: Takt time
  variant: true
  choices:
  - A. 23.5
  - B. 22.5
  - C. 37.5
  - D. 160
- id: model-13
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 6. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Takt time. R = 60 × x/y. Correct x to 7 − 2 = 5. Then 60 × 5/6 = 50.
  concept: Takt time
  variant: true
  choices:
  - A. 30
  - B. 50
  - C. 52
  - D. 49
- id: model-14
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 5. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. Correct x to 4 − 2 = 2. Then 60 × 2/5 = 24.
  concept: Takt time
  variant: true
  choices:
  - A. 27
  - B. 28
  - C. 10
  - D. 24
- id: model-15
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 9. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. Correct x to 6 − 2 = 4. Then 60 × 4/9 = 26.667.
  concept: Takt time
  variant: true
  choices:
  - A. 29.667
  - B. 30.667
  - C. 13
  - D. 26.667
- id: model-16
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 1. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Takt time. R = 60 × x/y. Correct x to 4 − 2 = 2. Then 60 × 2/1 = 120.
  concept: Takt time
  variant: true
  choices:
  - A. 2
  - B. 120
  - C. 240
  - D. 119
- id: model-17
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 9. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. Correct x to 8 − 2 = 6. Then 60 × 6/9 = 40.
  concept: Takt time
  variant: true
  choices:
  - A. 44
  - B. 53.333
  - C. 43
  - D. 40
- id: model-18
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 6. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. Correct x to 6 − 2 = 4. Then 60 × 4/6 = 40.
  concept: Takt time
  variant: true
  choices:
  - A. 40
  - B. 90
  - C. 42
  - D. 39
- id: model-19
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 4. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. Correct x to 10 − 2 = 8. Then 60 × 8/4 = 120.
  concept: Takt time
  variant: true
  choices:
  - A. 121
  - B. 150
  - C. 122
  - D. 120
- id: model-20
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 3. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. Correct x to 3 − 2 = 1. Then 60 × 1/3 = 20.
  concept: Takt time
  variant: true
  choices:
  - A. 20
  - B. 3
  - C. 4
  - D. 19
- id: model-21
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 1. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Takt time. R = 60 × x/y. Correct x to 7 − 2 = 5. Then 60 × 5/1 = 300.
  concept: Takt time
  variant: true
  choices:
  - A. 301
  - B. 302
  - C. 300
  - D. 420
- id: model-22
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 8. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. Correct x to 4 − 2 = 2. Then 60 × 2/8 = 15.
  concept: Takt time
  variant: true
  choices:
  - A. 15
  - B. 10
  - C. 240
  - D. 18
- id: model-23
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 5. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Takt time. R = 60 × x/y. Correct x to 9 − 2 = 7. Then 60 × 7/5 = 84.
  concept: Takt time
  variant: true
  choices:
  - A. 86
  - B. 88
  - C. 84
  - D. 12
- id: model-24
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 4. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Takt time. R = 60 × x/y. Correct x to 7 − 2 = 5. Then 60 × 5/4 = 75.
  concept: Takt time
  variant: true
  choices:
  - A. 48
  - B. 75
  - C. 20
  - D. 79
- id: model-25
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 2. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Takt time. R = 60 × x/y. Correct x to 8 − 2 = 6. Then 60 × 6/2 = 180.
  concept: Takt time
  variant: true
  choices:
  - A. 182
  - B. 180
  - C. 12
  - D. 179
- id: model-26
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 9. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Takt time. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/9 = 20.
  concept: Takt time
  variant: true
  choices:
  - A. 12
  - B. 22
  - C. 180
  - D. 20
- id: model-27
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 4. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. Correct x to 11 − 2 = 9. Then 60 × 9/4 = 135.
  concept: Takt time
  variant: true
  choices:
  - A. 135
  - B. 137
  - C. 134
  - D. 36
- id: model-28
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 7. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Takt time. R = 60 × x/y. Correct x to 9 − 2 = 7. Then 60 × 7/7 = 60.
  concept: Takt time
  variant: true
  choices:
  - A. 60
  - B. 49
  - C. 59
  - D. 77.143
- id: model-29
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 4. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Takt time. R = 60 × x/y. Correct x to 6 − 2 = 4. Then 60 × 4/4 = 60.
  concept: Takt time
  variant: true
  choices:
  - A. 63
  - B. 60
  - C. 62
  - D. 90
- id: model-30
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 4. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Takt time. R = 60 × x/y. Correct x to 9 − 2 = 7. Then 60 × 7/4 = 105.
  concept: Takt time
  variant: true
  choices:
  - A. 109
  - B. 28
  - C. 105
  - D. 34.286
- id: model-31
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 4. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Takt time. R = 60 × x/y. Correct x to 3 − 2 = 1. Then 60 × 1/4 = 15.
  concept: Takt time
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 7. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '77.143'
  explanation: Takt time. R = 60 × x/y. Correct x to 11 − 2 = 9. Then 60 × 9/7 = 77.143.
  concept: Takt time
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 3. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Takt time. R = 60 × x/y. Correct x to 4 − 2 = 2. Then 60 × 2/3 = 40.
  concept: Takt time
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 6. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Takt time. R = 60 × x/y. Correct x to 8 − 2 = 6. Then 60 × 6/6 = 60.
  concept: Takt time
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the takt in minutes per unit. x = available hours. y = demand in units. The recorded y is 7. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '25.714'
  explanation: Takt time. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/7 = 25.714.
  concept: Takt time
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (9, 1) and B uses (3, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-510'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 9/1 = 540. B gives 60 × 3/6 = 30. Subtract using unrounded values to obtain -510.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (6, 8) and B uses (6, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 6/8 = 45. B gives 60 × 6/5 = 72. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (2, 9) and B uses (1, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.333'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 2/9 = 13.333. B gives 60 × 1/5 = 12. Subtract using unrounded values to obtain -1.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (3, 3) and B uses (9, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '48'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 3/3 = 60. B gives 60 × 9/5 = 108. Subtract using unrounded values to obtain 48.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (8, 2) and B uses (7, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-100'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 8/2 = 240. B gives 60 × 7/3 = 140. Subtract using unrounded values to obtain -100.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (8, 7) and B uses (6, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '21.429'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 8/7 = 68.571. B gives 60 × 6/4 = 90. Subtract using unrounded values to obtain 21.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (8, 3) and B uses (9, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 8/3 = 160. B gives 60 × 9/3 = 180. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (3, 2) and B uses (5, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-52.5'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 3/2 = 90. B gives 60 × 5/8 = 37.5. Subtract using unrounded values to obtain -52.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (5, 5) and B uses (9, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.5'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 5/5 = 60. B gives 60 × 9/8 = 67.5. Subtract using unrounded values to obtain 7.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (6, 3) and B uses (2, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-60'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 6/3 = 120. B gives 60 × 2/2 = 60. Subtract using unrounded values to obtain -60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (4, 7) and B uses (8, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '25.714'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 4/7 = 34.286. B gives 60 × 8/8 = 60. Subtract using unrounded values to obtain 25.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (7, 2) and B uses (4, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-180'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 7/2 = 210. B gives 60 × 4/8 = 30. Subtract using unrounded values to obtain -180.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (1, 8) and B uses (4, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '112.5'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 1/8 = 7.5. B gives 60 × 4/2 = 120. Subtract using unrounded values to obtain 112.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (3, 6) and B uses (8, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '66'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 3/6 = 30. B gives 60 × 8/5 = 96. Subtract using unrounded values to obtain 66.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (6, 5) and B uses (9, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '198'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 6/5 = 72. B gives 60 × 9/2 = 270. Subtract using unrounded values to obtain 198.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (1, 5) and B uses (5, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '21.333'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 1/5 = 12. B gives 60 × 5/9 = 33.333. Subtract using unrounded values to obtain 21.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (9, 5) and B uses (9, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 9/5 = 108. B gives 60 × 9/6 = 90. Subtract using unrounded values to obtain -18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (7, 3) and B uses (1, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-131.429'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 7/3 = 140. B gives 60 × 1/7 = 8.571. Subtract using unrounded values to obtain -131.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (6, 4) and B uses (4, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 6/4 = 90. B gives 60 × 4/3 = 80. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (9, 3) and B uses (1, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-150'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 9/3 = 180. B gives 60 × 1/2 = 30. Subtract using unrounded values to obtain -150.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (5, 8) and B uses (6, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '13.929'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 5/8 = 37.5. B gives 60 × 6/7 = 51.429. Subtract using unrounded values to obtain 13.929.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (9, 8) and B uses (2, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-50.357'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 9/8 = 67.5. B gives 60 × 2/7 = 17.143. Subtract using unrounded values to obtain -50.357.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (2, 2) and B uses (6, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '300'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 2/2 = 60. B gives 60 × 6/1 = 360. Subtract using unrounded values to obtain 300.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (8, 8) and B uses (2, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 8/8 = 60. B gives 60 × 2/4 = 30. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (4, 8) and B uses (5, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '120'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 4/8 = 30. B gives 60 × 5/2 = 150. Subtract using unrounded values to obtain 120.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (4, 2) and B uses (3, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-84'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 4/2 = 120. B gives 60 × 3/5 = 36. Subtract using unrounded values to obtain -84.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (8, 5) and B uses (8, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-42.667'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 8/5 = 96. B gives 60 × 8/9 = 53.333. Subtract using unrounded values to obtain -42.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (9, 2) and B uses (7, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-217.5'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 9/2 = 270. B gives 60 × 7/8 = 52.5. Subtract using unrounded values to obtain -217.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (5, 9) and B uses (3, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11.667'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 5/9 = 33.333. B gives 60 × 3/4 = 45. Subtract using unrounded values to obtain 11.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the takt in minutes per unit, find the signed change from A to B. x = available hours. y = demand in units. A uses (9, 6) and B uses (7, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '330'
  explanation: Takt time. R = 60 × x/y. A gives 60 × 9/6 = 90. B gives 60 × 7/1 = 420. Subtract using unrounded values to obtain 330.
  concept: Change across cases
  variant: true
  type: identification
order: 13
track: BSIE
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: CHED CMO 96 s. 2017
semester: Flexible review
minutes: 13
prerequisites:
- math-functions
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

## Demand changes during a production day

A line has 420 scheduled minutes after planned breaks and a demand of 210 acceptable units. Takt is 420/210 = two minutes per unit, or 120 seconds. The three serial stations take 100, 135 and 90 seconds respectively. The middle station needs fifteen seconds more than the demand pace.

Even under an ideal steady supply, that station can complete at most 25,200/135 = 186 whole units within the window. A proposed transfer of twenty seconds of compatible work to the third station creates times of 100, 115 and 110 seconds. Confirm precedence, skills and quality before calling the plan feasible. Start-up losses can still reduce actual output.

With net available minutes A and effective cycle time c, capacity is A/c before rounding to complete units. For sequential stations compare rates after allowing for parallel resources and rework.

## Takt time · cycle time

{{Cycle time|Observed interval between successive completions at a process}}. Find the takt in minutes per unit. x = available hours. y = demand in units.

With x = 6 and y = 3, the calculation gives `60 × 6/3 = 120`. Hold y at 3 and raise x to 7. The result becomes `60 × 7/3 = 140`. The change attributable to this one input under the stated model is **20**.

Subtract planned breaks before using available time. Takt describes demand pace while cycle time describes actual performance.

A shift lasts 480 minutes, including 60 planned break minutes. Demand is 140 units. A station needs 3.5 min/unit. Find the unit shortfall with no losses beyond those stated.

Net time is 420 minutes. Required takt is 420/140 = 3 minutes. Station capacity is 420/3.5 = 120 units. Subtract capacity from demand. Rounding takt before comparing it with cycle time can hide a bottleneck.
