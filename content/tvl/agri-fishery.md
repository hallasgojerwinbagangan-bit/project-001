---
id: agri-fishery
title: Agri-Fishery Arts · Marketable yield records
subject: Technical-Vocational
pillar: academics
summary: Account for every lot in the same unit before calculating a grade share. Record the grade definition and time of weighing for comparability.
objectives:
- Weight lot percentages by incoming mass before estimating combined yield.
- Calculate the marketable percentage by mass.
formulas:
- name: Grading yield
  expr: R = 100 × x/(x+y)
  when: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Lot
  definition: Group of items tracked as one batch.
- term: Grade
  definition: Category defined by stated quality criteria.
- term: Weighted mean
  definition: Average in which observations contribute in proportion to size.
- term: Tare
  definition: Container mass deducted from the gross measurement.
- term: Net mass
  definition: Product mass after subtracting the container.
- term: Reject fraction
  definition: Share excluded under the stated acceptance standard.
worked_problems:
- id: case-1
  problem: Find the marketable percentage by mass. Marketable mass in kg = 6. Rejected mass in kg = 3.
  given: x = 6, y = 3
  required: marketable percentage by mass
  steps:
  - Account for every lot in the same unit before calculating a grade share. Record the grade definition and time of weighing for comparability.
  - x = marketable mass in kg. y = rejected mass in kg.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: A count of items and a mass of items cannot be added. Moisture changes can also shift the measured ratio.
- id: case-2
  problem: Find the marketable percentage by mass. Marketable mass in kg = 4. Rejected mass in kg = 5.
  given: x = 4, y = 5
  required: marketable percentage by mass
  steps:
  - Account for every lot in the same unit before calculating a grade share. Record the grade definition and time of weighing for comparability.
  - x = marketable mass in kg. y = rejected mass in kg.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: A count of items and a mass of items cannot be added. Moisture changes can also shift the measured ratio.
- id: case-9
  problem: Two lots yield 9 of 10 and 24 of 30 kg of marketable product. Find the combined marketable percentage.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Combine usable mass to get 33 kg.
  - Combine all input mass to get 40 kg.
  - Compute 100 × 33/40.
  answer: '82.5'
  common_mistakes: A simple average of percentages ignores different lot sizes.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Two lots yield 9 of 10 and 24 of 30 kg of marketable product. Find the combined marketable percentage. Give a number only.
  answer: '82.5'
  explanation: Combine usable mass to get 33 kg. Combine all input mass to get 40 kg. Compute 100 × 33/40. A simple average of percentages ignores different lot sizes.
  variant: true
  concept: Agri-Fishery Arts
- id: model-1
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 9 and y = 6. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 9/(9+6) = 60
  concept: Grading yield
  variant: true
  choices:
  - A. 60
  - B. 40
  - C. 64.706
  - D. 54
- id: model-2
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 1 and y = 6. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 1/(1+6) = 14.286
  concept: Grading yield
  variant: true
  choices:
  - A. 7
  - B. 18.286
  - C. 13.286
  - D. 14.286
- id: model-3
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 7 and y = 7. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 7/(7+7) = 50
  concept: Grading yield
  variant: true
  choices:
  - A. 50
  - B. 52
  - C. 53
  - D. 56.25
- id: model-4
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 6 and y = 2. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 6/(6+2) = 75
  concept: Grading yield
  variant: true
  choices:
  - A. 79
  - B. 77
  - C. 78
  - D. 75
- id: model-5
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 4 and y = 4. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 4/(4+4) = 50
  concept: Grading yield
  variant: true
  choices:
  - A. 60
  - B. 49
  - C. 8
  - D. 50
- id: model-6
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 7 and y = 5. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 7/(7+5) = 58.333
  concept: Grading yield
  variant: true
  choices:
  - A. 60.333
  - B. 35
  - C. 58.333
  - D. 62.333
- id: model-7
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 9 and y = 4. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 9/(9+4) = 69.231
  concept: Grading yield
  variant: true
  choices:
  - A. 30.769
  - B. 69.231
  - C. 68.231
  - D. 70.231
- id: model-8
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 1 and y = 5. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 1/(1+5) = 16.667
  concept: Grading yield
  variant: true
  choices:
  - A. 37.5
  - B. 18.667
  - C. 16.667
  - D. 19.667
- id: model-9
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 3 and y = 6. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 3/(3+6) = 33.333
  concept: Grading yield
  variant: true
  choices:
  - A. 33.333
  - B. 18
  - C. 35.333
  - D. 9
- id: model-10
  difficulty: easy
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. Use x = 4 and y = 8. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). 100 × 4/(4+8) = 33.333
  concept: Grading yield
  variant: true
  choices:
  - A. 33.333
  - B. 36.333
  - C. 32
  - D. 32.333
- id: model-11
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 7. The original x of 6 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+7) = 36.364.
  concept: Grading yield
  variant: true
  choices:
  - A. 36.364
  - B. 40.364
  - C. 35.364
  - D. 11
- id: model-12
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 3. The original x of 8 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+3) = 66.667.
  concept: Grading yield
  variant: true
  choices:
  - A. 72.727
  - B. 9
  - C. 66.667
  - D. 70.667
- id: model-13
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 3. The original x of 6 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+3) = 57.143.
  concept: Grading yield
  variant: true
  choices:
  - A. 56.143
  - B. 59.143
  - C. 57.143
  - D. 42.857
- id: model-14
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 7. The original x of 4 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+7) = 22.222.
  concept: Grading yield
  variant: true
  choices:
  - A. 36.364
  - B. 14
  - C. 22.222
  - D. 23.222
- id: model-15
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 2. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+2) = 81.818.
  concept: Grading yield
  variant: true
  choices:
  - A. 18.182
  - B. 84.818
  - C. 18
  - D. 81.818
- id: model-16
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 9. The original x of 9 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+9) = 43.75.
  concept: Grading yield
  variant: true
  choices:
  - A. 42.75
  - B. 56.25
  - C. 43.75
  - D. 63
- id: model-17
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 4. The original x of 9 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+4) = 63.636.
  concept: Grading yield
  variant: true
  choices:
  - A. 69.231
  - B. 36.364
  - C. 63.636
  - D. 65.636
- id: model-18
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 2. The original x of 5 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+2) = 60.
  concept: Grading yield
  variant: true
  choices:
  - A. 60
  - B. 5
  - C. 61
  - D. 62
- id: model-19
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 4. The original x of 3 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+4) = 20.
  concept: Grading yield
  variant: true
  choices:
  - A. 5
  - B. 80
  - C. 24
  - D. 20
- id: model-20
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 7. The original x of 8 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+7) = 46.154.
  concept: Grading yield
  variant: true
  choices:
  - A. 46.154
  - B. 53.846
  - C. 50.154
  - D. 53.333
- id: model-21
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 4. The original x of 8 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+4) = 60.
  concept: Grading yield
  variant: true
  choices:
  - A. 63
  - B. 10
  - C. 60
  - D. 59
- id: model-22
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 7. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+7) = 53.333.
  concept: Grading yield
  variant: true
  choices:
  - A. 15
  - B. 53.333
  - C. 52.333
  - D. 58.824
- id: model-23
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 4. The original x of 7 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+4) = 55.556.
  concept: Grading yield
  variant: true
  choices:
  - A. 56.556
  - B. 55.556
  - C. 9
  - D. 63.636
- id: model-24
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 9. The original x of 7 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+9) = 35.714.
  concept: Grading yield
  variant: true
  choices:
  - A. 37.714
  - B. 64.286
  - C. 35.714
  - D. 45
- id: model-25
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 3. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+3) = 72.727.
  concept: Grading yield
  variant: true
  choices:
  - A. 24
  - B. 72.727
  - C. 73.727
  - D. 76.727
- id: model-26
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 7. The original x of 3 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+7) = 12.5.
  concept: Grading yield
  variant: true
  choices:
  - A. 7
  - B. 14.5
  - C. 16.5
  - D. 12.5
- id: model-27
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 1. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+1) = 90.
  concept: Grading yield
  variant: true
  choices:
  - A. 91.667
  - B. 92
  - C. 90
  - D. 10
- id: model-28
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 1. The original x of 6 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+1) = 80.
  concept: Grading yield
  variant: true
  choices:
  - A. 81
  - B. 80
  - C. 82
  - D. 5
- id: model-29
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 7. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+7) = 56.25.
  concept: Grading yield
  variant: true
  choices:
  - A. 56.25
  - B. 16
  - C. 43.75
  - D. 63
- id: model-30
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 1. The original x of 3 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+1) = 50.
  concept: Grading yield
  variant: true
  choices:
  - A. 51
  - B. 50
  - C. 54
  - D. 75
- id: model-31
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 5. The original x of 8 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '54.545'
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+5) = 54.545.
  concept: Grading yield
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 9. The original x of 6 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '30.769'
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+9) = 30.769.
  concept: Grading yield
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 7. The original x of 7 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '41.667'
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+7) = 41.667.
  concept: Grading yield
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 9. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '47.059'
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+9) = 47.059.
  concept: Grading yield
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg. The recorded y is 3. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '75'
  explanation: Grading yield. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+3) = 75.
  concept: Grading yield
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (9, 5) and B uses (1, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-39.286'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 9/(9+5) = 64.286. B gives 100 × 1/(1+3) = 25. Subtract using unrounded values to obtain -39.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (2, 5) and B uses (5, 2) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '42.857'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 2/(2+5) = 28.571. B gives 100 × 5/(5+2) = 71.429. Subtract using unrounded values to obtain 42.857.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (8, 2) and B uses (2, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 8/(8+2) = 80. B gives 100 × 2/(2+3) = 40. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (4, 2) and B uses (9, 6) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.667'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 4/(4+2) = 66.667. B gives 100 × 9/(9+6) = 60. Subtract using unrounded values to obtain -6.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (2, 6) and B uses (9, 9) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '25'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 2/(2+6) = 25. B gives 100 × 9/(9+9) = 50. Subtract using unrounded values to obtain 25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (6, 9) and B uses (6, 6) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 6/(6+9) = 40. B gives 100 × 6/(6+6) = 50. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (5, 1) and B uses (7, 6) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-29.487'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 5/(5+1) = 83.333. B gives 100 × 7/(7+6) = 53.846. Subtract using unrounded values to obtain -29.487.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (4, 6) and B uses (2, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 4/(4+6) = 40. B gives 100 × 2/(2+8) = 20. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (3, 9) and B uses (3, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.273'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 3/(3+9) = 25. B gives 100 × 3/(3+8) = 27.273. Subtract using unrounded values to obtain 2.273.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (1, 9) and B uses (3, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27.5'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 1/(1+9) = 10. B gives 100 × 3/(3+5) = 37.5. Subtract using unrounded values to obtain 27.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (2, 1) and B uses (7, 1) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20.833'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 2/(2+1) = 66.667. B gives 100 × 7/(7+1) = 87.5. Subtract using unrounded values to obtain 20.833.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (2, 2) and B uses (9, 6) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 2/(2+2) = 50. B gives 100 × 9/(9+6) = 60. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (5, 6) and B uses (7, 2) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '32.323'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 5/(5+6) = 45.455. B gives 100 × 7/(7+2) = 77.778. Subtract using unrounded values to obtain 32.323.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (1, 3) and B uses (3, 7) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 1/(1+3) = 25. B gives 100 × 3/(3+7) = 30. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (5, 2) and B uses (5, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.929'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 5/(5+2) = 71.429. B gives 100 × 5/(5+3) = 62.5. Subtract using unrounded values to obtain -8.929.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (2, 3) and B uses (8, 1) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '48.889'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 2/(2+3) = 40. B gives 100 × 8/(8+1) = 88.889. Subtract using unrounded values to obtain 48.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (8, 4) and B uses (8, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5.128'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 8/(8+4) = 66.667. B gives 100 × 8/(8+5) = 61.538. Subtract using unrounded values to obtain -5.128.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (9, 9) and B uses (1, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-38.889'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 9/(9+9) = 50. B gives 100 × 1/(1+8) = 11.111. Subtract using unrounded values to obtain -38.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (6, 6) and B uses (5, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11.538'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 6/(6+6) = 50. B gives 100 × 5/(5+8) = 38.462. Subtract using unrounded values to obtain -11.538.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (7, 6) and B uses (4, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9.402'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 7/(7+6) = 53.846. B gives 100 × 4/(4+5) = 44.444. Subtract using unrounded values to obtain -9.402.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (2, 8) and B uses (5, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 2/(2+8) = 20. B gives 100 × 5/(5+5) = 50. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (3, 8) and B uses (3, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22.727'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 3/(3+8) = 27.273. B gives 100 × 3/(3+3) = 50. Subtract using unrounded values to obtain 22.727.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (3, 5) and B uses (8, 6) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '19.643'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 3/(3+5) = 37.5. B gives 100 × 8/(8+6) = 57.143. Subtract using unrounded values to obtain 19.643.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (7, 1) and B uses (7, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17.5'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 7/(7+1) = 87.5. B gives 100 × 7/(7+3) = 70. Subtract using unrounded values to obtain -17.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (8, 8) and B uses (2, 4) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16.667'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 8/(8+8) = 50. B gives 100 × 2/(2+4) = 33.333. Subtract using unrounded values to obtain -16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (7, 2) and B uses (3, 4) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-34.921'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 7/(7+2) = 77.778. B gives 100 × 3/(3+4) = 42.857. Subtract using unrounded values to obtain -34.921.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (3, 7) and B uses (2, 9) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11.818'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 3/(3+7) = 30. B gives 100 × 2/(2+9) = 18.182. Subtract using unrounded values to obtain -11.818.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (5, 3) and B uses (1, 2) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-29.167'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 5/(5+3) = 62.5. B gives 100 × 1/(1+2) = 33.333. Subtract using unrounded values to obtain -29.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (8, 1) and B uses (9, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-35.948'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 8/(8+1) = 88.889. B gives 100 × 9/(9+8) = 52.941. Subtract using unrounded values to obtain -35.948.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the marketable percentage by mass, find the signed change from A to B. x = marketable mass in kg. y = rejected mass in kg. A uses (8, 5) and B uses (6, 1) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24.176'
  explanation: Grading yield. R = 100 × x/(x+y). A gives 100 × 8/(8+5) = 61.538. B gives 100 × 6/(6+1) = 85.714. Subtract using unrounded values to obtain 24.176.
  concept: Change across cases
  variant: true
  type: identification
order: 5
track: TVL
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 12
prerequisites: []
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- https://www.tesda.gov.ph/About/TESDA/85
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Combine marketable harvest weights correctly

A ten-kilogram lot has nine marketable kilograms. A forty-kilogram lot has twenty-four. The separate yields are 90 and 60 percent. Adding marketable mass gives 33 kg from 50 kg. The combined yield is 66 percent. An unweighted average would give 75 percent and overrepresent the smaller lot.

Record the grade definition beside each lot. A buyer accepting smaller pieces changes the numerator even if physical output stays constant. Compare records using the same moisture basis, packaging tare and rejection criteria. A high marketable yield can coexist with a low selling price for the accepted grade.

For two lots with different masses, pooling the marketable kilograms and dividing by pooled total kilograms automatically gives the larger lot greater weight.

## Grading yield · lot

{{Lot|Group of items tracked as one batch}}. Find the marketable percentage by mass. x = marketable mass in kg. y = rejected mass in kg.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

A count of items and a mass of items cannot be added. Moisture changes can also shift the measured ratio.

Two lots yield 9 of 10 and 24 of 30 kg of marketable product. Find the combined marketable percentage.

Combine usable mass to get 33 kg. Combine all input mass to get 40 kg. Compute 100 × 33/40. A simple average of percentages ignores different lot sizes.
