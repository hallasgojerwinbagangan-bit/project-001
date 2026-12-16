---
id: drrr
title: Disaster Readiness and Risk Reduction · Exposure mapping
subject: STEM
pillar: academics
summary: Overlay a hypothetical hazard footprint on an occupancy map. Count people whose locations intersect the footprint at the time represented by the map.
objectives:
- Calculate separate daytime and evening occupancy estimates without counting a building twice.
- Calculate the exposed occupants assuming ten occupants per building.
formulas:
- name: Scenario inventory
  expr: R = 10 × x × y
  when: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Exposure
  definition: People or assets situated where a hazard may occur.
- term: Hazard
  definition: Potentially damaging event or process.
- term: Vulnerability
  definition: Conditions increasing susceptibility to harm.
- term: Footprint
  definition: Area affected under a defined scenario.
- term: Occupancy
  definition: Number of people present at a stated time.
- term: Capacity
  definition: Resources and abilities available to manage adverse conditions.
worked_problems:
- id: case-1
  problem: Find the exposed occupants assuming ten occupants per building. Mapped blocks inside a scenario footprint = 6. Occupied buildings per block = 3.
  given: x = 6, y = 3
  required: exposed occupants assuming ten occupants per building
  steps:
  - Overlay a hypothetical hazard footprint on an occupancy map. Count people whose locations intersect the footprint at the time represented by the map.
  - x = mapped blocks inside a scenario footprint. y = occupied buildings per block.
  - Substitute into R = 10 × x × y.
  - Calculate R = 10 × 6 × 3 = 180.
  answer: '180'
  common_mistakes: An exposed person is not a predicted casualty. Vulnerability, timing and map uncertainty change the interpretation.
- id: case-2
  problem: Find the exposed occupants assuming ten occupants per building. Mapped blocks inside a scenario footprint = 4. Occupied buildings per block = 5.
  given: x = 4, y = 5
  required: exposed occupants assuming ten occupants per building
  steps:
  - Overlay a hypothetical hazard footprint on an occupancy map. Count people whose locations intersect the footprint at the time represented by the map.
  - x = mapped blocks inside a scenario footprint. y = occupied buildings per block.
  - Substitute into R = 10 × x × y.
  - Calculate R = 10 × 4 × 5 = 200.
  - Check against the first case. The signed change is 200 − (180) = 20.
  answer: '200'
  common_mistakes: An exposed person is not a predicted casualty. Vulnerability, timing and map uncertainty change the interpretation.
- id: case-9
  problem: A mapping exercise counts 180 people inside zone A, 110 in B and 40 in both. How many distinct people appear in either zone?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The two lists contain 290 entries.
  - Each of the 40 shared entries represents one duplicate.
  - Deduplicate to obtain 290 − 40.
  answer: '250'
  common_mistakes: This count estimates exposure only.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A mapping exercise counts 180 people inside zone A, 110 in B and 40 in both. How many distinct people appear in either zone? Give a number only.
  answer: '250'
  explanation: The two lists contain 290 entries. Each of the 40 shared entries represents one duplicate. Deduplicate to obtain 290 − 40. This count estimates exposure only.
  variant: true
  concept: Disaster Readiness and Risk Reduction
- id: model-1
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 6 and y
    = 9. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Scenario inventory. R = 10 × x × y. 10 × 6 × 9 = 540
  concept: Scenario inventory
  variant: true
  choices:
  - A. 540
  - B. 544
  - C. 720
  - D. 15
- id: model-2
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 1 and y
    = 1. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Scenario inventory. R = 10 × x × y. 10 × 1 × 1 = 10
  concept: Scenario inventory
  variant: true
  choices:
  - A. 14
  - B. 10
  - C. 9
  - D. 12
- id: model-3
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 8 and y
    = 2. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Scenario inventory. R = 10 × x × y. 10 × 8 × 2 = 160
  concept: Scenario inventory
  variant: true
  choices:
  - A. 160
  - B. 159
  - C. 161
  - D. 163
- id: model-4
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 1 and y
    = 3. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Scenario inventory. R = 10 × x × y. 10 × 1 × 3 = 30
  concept: Scenario inventory
  variant: true
  choices:
  - A. 33
  - B. 30
  - C. 29
  - D. 3
- id: model-5
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 3 and y
    = 2. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. 10 × 3 × 2 = 60
  concept: Scenario inventory
  variant: true
  choices:
  - A. 100
  - B. 64
  - C. 59
  - D. 60
- id: model-6
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 2 and y
    = 1. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. 10 × 2 × 1 = 20
  concept: Scenario inventory
  variant: true
  choices:
  - A. 2
  - B. 21
  - C. 40
  - D. 20
- id: model-7
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 4 and y
    = 4. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. 10 × 4 × 4 = 160
  concept: Scenario inventory
  variant: true
  choices:
  - A. 240
  - B. 161
  - C. 16
  - D. 160
- id: model-8
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 7 and y
    = 5. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Scenario inventory. R = 10 × x × y. 10 × 7 × 5 = 350
  concept: Scenario inventory
  variant: true
  choices:
  - A. 350
  - B. 354
  - C. 12
  - D. 351
- id: model-9
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 6 and y
    = 1. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. 10 × 6 × 1 = 60
  concept: Scenario inventory
  variant: true
  choices:
  - A. 80
  - B. 64
  - C. 60
  - D. 63
- id: model-10
  difficulty: easy
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. Use x = 6 and y
    = 6. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Scenario inventory. R = 10 × x × y. 10 × 6 × 6 = 360
  concept: Scenario inventory
  variant: true
  choices:
  - A. 359
  - B. 360
  - C. 363
  - D. 36
- id: model-11
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 2. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 4 − 2 = 2. Then 10 × 2 × 2 = 40.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 41
  - B. 40
  - C. 44
  - D. 43
- id: model-12
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 8. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 10 − 2 = 8. Then 10 × 8 × 8 = 640.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 16
  - B. 642
  - C. 640
  - D. 639
- id: model-13
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 7. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 3 − 2 = 1. Then 10 × 1 × 7 = 70.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 73
  - B. 69
  - C. 70
  - D. 71
- id: model-14
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 6. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 9 − 2 = 7. Then 10 × 7 × 6 = 420.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 42
  - B. 13
  - C. 420
  - D. 423
- id: model-15
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 7. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 11 − 2 = 9. Then 10 × 9 × 7 = 630.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 770
  - B. 630
  - C. 631
  - D. 629
- id: model-16
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 5. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 6 − 2 = 4. Then 10 × 4 × 5 = 200.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 202
  - B. 204
  - C. 20
  - D. 200
- id: model-17
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 7. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 6 − 2 = 4. Then 10 × 4 × 7 = 280.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 28
  - B. 283
  - C. 280
  - D. 420
- id: model-18
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 5. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 4 − 2 = 2. Then 10 × 2 × 5 = 100.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 102
  - B. 101
  - C. 100
  - D. 104
- id: model-19
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 4. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 11 − 2 = 9. Then 10 × 9 × 4 = 360.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 362
  - B. 13
  - C. 364
  - D. 360
- id: model-20
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 8. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 11 − 2 = 9. Then 10 × 9 × 8 = 720.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 720
  - B. 880
  - C. 723
  - D. 724
- id: model-21
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 3. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 7 − 2 = 5. Then 10 × 5 × 3 = 150.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 15
  - B. 149
  - C. 154
  - D. 150
- id: model-22
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 9. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 10 − 2 = 8. Then 10 × 8 × 9 = 720.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 17
  - B. 721
  - C. 900
  - D. 720
- id: model-23
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 9. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 3 − 2 = 1. Then 10 × 1 × 9 = 90.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 93
  - B. 91
  - C. 90
  - D. 270
- id: model-24
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 6. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 7 − 2 = 5. Then 10 × 5 × 6 = 300.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 300
  - B. 30
  - C. 303
  - D. 302
- id: model-25
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 2. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 3 − 2 = 1. Then 10 × 1 × 2 = 20.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 20
  - B. 22
  - C. 60
  - D. 3
- id: model-26
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 7. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 4 − 2 = 2. Then 10 × 2 × 7 = 140.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 144
  - B. 142
  - C. 140
  - D. 143
- id: model-27
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 3. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 4 − 2 = 2. Then 10 × 2 × 3 = 60.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 5
  - B. 63
  - C. 60
  - D. 62
- id: model-28
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 5. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 10 − 2 = 8. Then 10 × 8 × 5 = 400.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 500
  - B. 399
  - C. 13
  - D. 400
- id: model-29
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 6. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 6 − 2 = 4. Then 10 × 4 × 6 = 240.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 240
  - B. 244
  - C. 10
  - D. 241
- id: model-30
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 4. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 10 − 2 = 8. Then 10 × 8 × 4 = 320.
  concept: Scenario inventory
  variant: true
  choices:
  - A. 324
  - B. 323
  - C. 322
  - D. 320
- id: model-31
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 9. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '360'
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 6 − 2 = 4. Then 10 × 4 × 9 = 360.
  concept: Scenario inventory
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 7. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '420'
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 8 − 2 = 6. Then 10 × 6 × 7 = 420.
  concept: Scenario inventory
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 4. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '200'
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 7 − 2 = 5. Then 10 × 5 × 4 = 200.
  concept: Scenario inventory
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 3. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '240'
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 10 − 2 = 8. Then 10 × 8 × 3 = 240.
  concept: Scenario inventory
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block. The recorded y
    is 4. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '280'
  explanation: Scenario inventory. R = 10 × x × y. Correct x to 9 − 2 = 7. Then 10 × 7 × 4 = 280.
  concept: Scenario inventory
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (4, 8) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '240'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 4 × 8 = 320. B gives 10 × 7 × 8 = 560. Subtract using unrounded values to obtain 240.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (3, 3) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '720'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 3 × 3 = 90. B gives 10 × 9 × 9 = 810. Subtract using unrounded values to obtain 720.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (6, 2) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-90'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 6 × 2 = 120. B gives 10 × 3 × 1 = 30. Subtract using unrounded values to obtain -90.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (6, 4) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-160'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 6 × 4 = 240. B gives 10 × 2 × 4 = 80. Subtract using unrounded values to obtain -160.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (6, 3) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '360'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 6 × 3 = 180. B gives 10 × 9 × 6 = 540. Subtract using unrounded values to obtain 360.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (5, 9) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-330'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 5 × 9 = 450. B gives 10 × 2 × 6 = 120. Subtract using unrounded values to obtain -330.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (1, 6) and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '210'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 1 × 6 = 60. B gives 10 × 3 × 9 = 270. Subtract using unrounded values to obtain 210.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (4, 1) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '170'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 4 × 1 = 40. B gives 10 × 7 × 3 = 210. Subtract using unrounded values to obtain 170.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (3, 5) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 3 × 5 = 150. B gives 10 × 9 × 2 = 180. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (6, 5) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-180'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 6 × 5 = 300. B gives 10 × 4 × 3 = 120. Subtract using unrounded values to obtain -180.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (7, 1) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '410'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 7 × 1 = 70. B gives 10 × 6 × 8 = 480. Subtract using unrounded values to obtain 410.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (3, 4) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '280'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 3 × 4 = 120. B gives 10 × 5 × 8 = 400. Subtract using unrounded values to obtain 280.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (3, 6) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-140'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 3 × 6 = 180. B gives 10 × 1 × 4 = 40. Subtract using unrounded values to obtain -140.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (7, 8) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-210'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 7 × 8 = 560. B gives 10 × 5 × 7 = 350. Subtract using unrounded values to obtain -210.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (9, 9) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-670'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 9 × 9 = 810. B gives 10 × 7 × 2 = 140. Subtract using unrounded values to obtain -670.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (3, 1) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '600'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 3 × 1 = 30. B gives 10 × 7 × 9 = 630. Subtract using unrounded values to obtain 600.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (2, 4) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 2 × 4 = 80. B gives 10 × 1 × 5 = 50. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (9, 6) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-440'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 9 × 6 = 540. B gives 10 × 5 × 2 = 100. Subtract using unrounded values to obtain -440.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (2, 6) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '130'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 2 × 6 = 120. B gives 10 × 5 × 5 = 250. Subtract using unrounded values to obtain 130.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (3, 9) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-180'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 3 × 9 = 270. B gives 10 × 9 × 1 = 90. Subtract using unrounded values to obtain -180.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (7, 3) and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '280'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 7 × 3 = 210. B gives 10 × 7 × 7 = 490. Subtract using unrounded values to obtain 280.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (9, 2) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-100'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 9 × 2 = 180. B gives 10 × 1 × 8 = 80. Subtract using unrounded values to obtain -100.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (4, 3) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 4 × 3 = 120. B gives 10 × 2 × 8 = 160. Subtract using unrounded values to obtain 40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (6, 8) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '80'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 6 × 8 = 480. B gives 10 × 8 × 7 = 560. Subtract using unrounded values to obtain 80.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (5, 8) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '80'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 5 × 8 = 400. B gives 10 × 8 × 6 = 480. Subtract using unrounded values to obtain 80.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (1, 4) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '200'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 1 × 4 = 40. B gives 10 × 3 × 8 = 240. Subtract using unrounded values to obtain 200.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (5, 7) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-140'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 5 × 7 = 350. B gives 10 × 3 × 7 = 210. Subtract using unrounded values to obtain -140.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (7, 2) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-90'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 7 × 2 = 140. B gives 10 × 5 × 1 = 50. Subtract using unrounded values to obtain -90.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (7, 9) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-550'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 7 × 9 = 630. B gives 10 × 8 × 1 = 80. Subtract using unrounded values to obtain -550.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the exposed occupants assuming ten occupants per building, find the signed change from A to B. x = mapped blocks inside a scenario footprint. y = occupied buildings
    per block. A uses (1, 5) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '220'
  explanation: Scenario inventory. R = 10 × x × y. A gives 10 × 1 × 5 = 50. B gives 10 × 9 × 3 = 270. Subtract using unrounded values to obtain 220.
  concept: Change across cases
  variant: true
  type: identification
order: 4
track: STEM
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

## Why two exposure maps disagree

A fictional flood footprint crosses three blocks containing four occupied buildings each. At ten people per building the first estimate is 3 × 4 × 10 = 120. A second map marks two buildings in both a school zone and a commercial zone. Counting zone entries instead of unique buildings would add twenty people to that estimate.

Use a building identifier to remove overlapping entries. If six buildings hold eight people each in the evening and six hold three, the evening estimate becomes 48 + 18 = 66. These are planning scenarios. An occupancy estimate alone cannot determine injuries, safe routes or a real-time evacuation decision.

Contrast a daytime school map with an evening residential map. Building locations can stay fixed while the number of exposed people changes. Record the time window with every estimate.

## Scenario inventory · exposure

{{Exposure|People or assets situated where a hazard may occur}}. Find the exposed occupants assuming ten occupants per building. x = mapped blocks inside a scenario footprint. y = occupied buildings per block.

With x = 6 and y = 3, the calculation gives `10 × 6 × 3 = 180`. Hold y at 3 and raise x to 7. The result becomes `10 × 7 × 3 = 210`. The change attributable to this one input under the stated model is **30**.

An exposed person is not a predicted casualty. Vulnerability, timing and map uncertainty change the interpretation.

A mapping exercise counts 180 people inside zone A, 110 in B and 40 in both. How many distinct people appear in either zone?

The two lists contain 290 entries. Each of the 40 shared entries represents one duplicate. Deduplicate to obtain 290 − 40. This count estimates exposure only.
