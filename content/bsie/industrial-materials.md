---
id: industrial-materials
title: Industrial Materials and Processes · Material utilization
subject: Industrial Engineering
pillar: academics
summary: Trace the boundary around one operation and account for each output. Dividing product mass by incoming mass makes yields comparable across batch sizes.
objectives:
- Reconcile incoming mass with usable output and inventory retained for a later job.
- Calculate the percentage of input retained in the product if no other losses occur.
formulas:
- name: Material balance
  expr: R = 100 × x/(x+y)
  when: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Offcut
  definition: Material left outside the finished shape after cutting.
- term: First-pass yield
  definition: Fraction meeting requirements without rework.
- term: Process boundary
  definition: Defined set of operations included in an accounting model.
- term: Mass balance
  definition: Reconciliation of inputs, outputs and changes in storage.
- term: Scrap
  definition: Material rejected from its intended production use.
- term: Recovery rate
  definition: Share of a defined stream reclaimed for a stated purpose.
worked_problems:
- id: case-1
  problem: Find the percentage of input retained in the product if no other losses occur. Finished mass in kg = 6. Offcut mass in kg = 3.
  given: x = 6, y = 3
  required: percentage of input retained in the product if no other losses occur
  steps:
  - Trace the boundary around one operation and account for each output. Dividing product mass by incoming mass makes yields comparable across batch sizes.
  - x = finished mass in kg. y = offcut mass in kg.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: Recovered scrap may have value but still sits outside the product yield. Avoid counting recycled material twice.
- id: case-2
  problem: Find the percentage of input retained in the product if no other losses occur. Finished mass in kg = 4. Offcut mass in kg = 5.
  given: x = 4, y = 5
  required: percentage of input retained in the product if no other losses occur
  steps:
  - Trace the boundary around one operation and account for each output. Dividing product mass by incoming mass makes yields comparable across batch sizes.
  - x = finished mass in kg. y = offcut mass in kg.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: Recovered scrap may have value but still sits outside the product yield. Avoid counting recycled material twice.
- id: case-9
  problem: Two consecutive operations retain 80% and 90% by mass respectively. Starting with 250 kg, find final mass in kg.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - After the first operation 250 × 0.8 = 200 kg remains.
  - The second loss applies to the smaller mass.
  - Compute 200 × 0.9.
  answer: '180'
  common_mistakes: Adding the two percentage losses gives an incorrect combined yield.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Two consecutive operations retain 80% and 90% by mass respectively. Starting with 250 kg, find final mass in kg. Give a number only.
  answer: '180'
  explanation: After the first operation 250 × 0.8 = 200 kg remains. The second loss applies to the smaller mass. Compute 200 × 0.9. Adding the two percentage losses gives
    an incorrect combined yield.
  variant: true
  concept: Industrial Materials and Processes
- id: model-1
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 2 and y = 1. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). 100 × 2/(2+1) = 66.667
  concept: Material balance
  variant: true
  choices:
  - A. 2
  - B. 68.667
  - C. 66.667
  - D. 67.667
- id: model-2
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 1 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). 100 × 1/(1+2) = 33.333
  concept: Material balance
  variant: true
  choices:
  - A. 2
  - B. 34.333
  - C. 35.333
  - D. 33.333
- id: model-3
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 3 and y = 5. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). 100 × 3/(3+5) = 37.5
  concept: Material balance
  variant: true
  choices:
  - A. 38.5
  - B. 50
  - C. 37.5
  - D. 36.5
- id: model-4
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 7 and y = 5. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). 100 × 7/(7+5) = 58.333
  concept: Material balance
  variant: true
  choices:
  - A. 64.286
  - B. 62.333
  - C. 58.333
  - D. 35
- id: model-5
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 2 and y = 3. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Material balance. R = 100 × x/(x+y). 100 × 2/(2+3) = 40
  concept: Material balance
  variant: true
  choices:
  - A. 40
  - B. 44
  - C. 60
  - D. 57.143
- id: model-6
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 2 and y = 5. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). 100 × 2/(2+5) = 28.571
  concept: Material balance
  variant: true
  choices:
  - A. 7
  - B. 44.444
  - C. 10
  - D. 28.571
- id: model-7
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 9 and y = 3. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). 100 × 9/(9+3) = 75
  concept: Material balance
  variant: true
  choices:
  - A. 78.571
  - B. 79
  - C. 77
  - D. 75
- id: model-8
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 6 and y = 8. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). 100 × 6/(6+8) = 42.857
  concept: Material balance
  variant: true
  choices:
  - A. 50
  - B. 57.143
  - C. 43.857
  - D. 42.857
- id: model-9
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 1 and y = 9. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Material balance. R = 100 × x/(x+y). 100 × 1/(1+9) = 10
  concept: Material balance
  variant: true
  choices:
  - A. 10
  - B. 9
  - C. 14
  - D. 12
- id: model-10
  difficulty: easy
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. Use x = 3 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). 100 × 3/(3+2) = 60
  concept: Material balance
  variant: true
  choices:
  - A. 63
  - B. 64
  - C. 60
  - D. 5
- id: model-11
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 9. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+9) = 25.
  concept: Material balance
  variant: true
  choices:
  - A. 24
  - B. 28
  - C. 25
  - D. 26
- id: model-12
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 2. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+2) = 80.
  concept: Material balance
  variant: true
  choices:
  - A. 10
  - B. 20
  - C. 83.333
  - D. 80
- id: model-13
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 4. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+4) = 69.231.
  concept: Material balance
  variant: true
  choices:
  - A. 71.231
  - B. 68.231
  - C. 69.231
  - D. 73.333
- id: model-14
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 5. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+5) = 44.444.
  concept: Material balance
  variant: true
  choices:
  - A. 47.444
  - B. 9
  - C. 44.444
  - D. 43.444
- id: model-15
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 9. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+9) = 18.182.
  concept: Material balance
  variant: true
  choices:
  - A. 22.182
  - B. 30.769
  - C. 18.182
  - D. 18
- id: model-16
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 4. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+4) = 63.636.
  concept: Material balance
  variant: true
  choices:
  - A. 69.231
  - B. 62.636
  - C. 64.636
  - D. 63.636
- id: model-17
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 2. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+2) = 77.778.
  concept: Material balance
  variant: true
  choices:
  - A. 77.778
  - B. 22.222
  - C. 9
  - D. 80.778
- id: model-18
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 9. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+9) = 43.75.
  concept: Material balance
  variant: true
  choices:
  - A. 63
  - B. 16
  - C. 46.75
  - D. 43.75
- id: model-19
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 8. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+8) = 27.273.
  concept: Material balance
  variant: true
  choices:
  - A. 29.273
  - B. 26.273
  - C. 38.462
  - D. 27.273
- id: model-20
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 7. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+7) = 50.
  concept: Material balance
  variant: true
  choices:
  - A. 14
  - B. 49
  - C. 50
  - D. 51
- id: model-21
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 9. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+9) = 35.714.
  concept: Material balance
  variant: true
  choices:
  - A. 36.714
  - B. 38.714
  - C. 34.714
  - D. 35.714
- id: model-22
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 8. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+8) = 38.462.
  concept: Material balance
  variant: true
  choices:
  - A. 37.462
  - B. 41.462
  - C. 61.538
  - D. 38.462
- id: model-23
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 7. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+7) = 30.
  concept: Material balance
  variant: true
  choices:
  - A. 31
  - B. 32
  - C. 21
  - D. 30
- id: model-24
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 1. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+1) = 50.
  concept: Material balance
  variant: true
  choices:
  - A. 53
  - B. 50
  - C. 2
  - D. 1
- id: model-25
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 3. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+3) = 72.727.
  concept: Material balance
  variant: true
  choices:
  - A. 71.727
  - B. 72.727
  - C. 73.727
  - D. 11
- id: model-26
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 6. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+6) = 14.286.
  concept: Material balance
  variant: true
  choices:
  - A. 16.286
  - B. 14.286
  - C. 13.286
  - D. 18.286
- id: model-27
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 6. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+6) = 25.
  concept: Material balance
  variant: true
  choices:
  - A. 25
  - B. 28
  - C. 29
  - D. 40
- id: model-28
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 3. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+3) = 62.5.
  concept: Material balance
  variant: true
  choices:
  - A. 62.5
  - B. 37.5
  - C. 15
  - D. 66.5
- id: model-29
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 4. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+4) = 66.667.
  concept: Material balance
  variant: true
  choices:
  - A. 71.429
  - B. 12
  - C. 66.667
  - D. 67.667
- id: model-30
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 4. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+4) = 33.333.
  concept: Material balance
  variant: true
  choices:
  - A. 33.333
  - B. 35.333
  - C. 50
  - D. 36.333
- id: model-31
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 1. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '80'
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+1) = 80.
  concept: Material balance
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 1. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '87.5'
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+1) = 87.5.
  concept: Material balance
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 6. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+6) = 50.
  concept: Material balance
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 7. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '46.154'
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+7) = 46.154.
  concept: Material balance
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg. The recorded y is 2. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '66.667'
  explanation: Material balance. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+2) = 66.667.
  concept: Material balance
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (4, 8) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.333'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 4/(4+8) = 33.333. B gives 100 × 1/(1+3) = 25. Subtract using unrounded values to obtain -8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (4, 6) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17.143'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 4/(4+6) = 40. B gives 100 × 4/(4+3) = 57.143. Subtract using unrounded values to obtain 17.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (9, 6) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-48.889'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 9/(9+6) = 60. B gives 100 × 1/(1+8) = 11.111. Subtract using unrounded values to obtain -48.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (5, 7) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.333'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 5/(5+7) = 41.667. B gives 100 × 3/(3+6) = 33.333. Subtract using unrounded values to obtain -8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (2, 2) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 2/(2+2) = 50. B gives 100 × 9/(9+1) = 90. Subtract using unrounded values to obtain 40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (7, 6) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29.487'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 7/(7+6) = 53.846. B gives 100 × 5/(5+1) = 83.333. Subtract using unrounded values to obtain 29.487.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (7, 3) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 7/(7+3) = 70. B gives 100 × 3/(3+3) = 50. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (6, 9) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 6/(6+9) = 40. B gives 100 × 9/(9+9) = 50. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (9, 2) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-28.485'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 9/(9+2) = 81.818. B gives 100 × 8/(8+7) = 53.333. Subtract using unrounded values to obtain -28.485.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (1, 7) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44.643'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 1/(1+7) = 12.5. B gives 100 × 8/(8+6) = 57.143. Subtract using unrounded values to obtain 44.643.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (7, 8) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 7/(7+8) = 46.667. B gives 100 × 6/(6+3) = 66.667. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (6, 4) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.286'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 6/(6+4) = 60. B gives 100 × 9/(9+5) = 64.286. Subtract using unrounded values to obtain 4.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (2, 7) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27.778'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 2/(2+7) = 22.222. B gives 100 × 5/(5+5) = 50. Subtract using unrounded values to obtain 27.778.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (1, 3) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5.769'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 1/(1+3) = 25. B gives 100 × 4/(4+9) = 30.769. Subtract using unrounded values to obtain 5.769.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (4, 3) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28.571'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 4/(4+3) = 57.143. B gives 100 × 6/(6+1) = 85.714. Subtract using unrounded values to obtain 28.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (1, 8) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '50.427'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 1/(1+8) = 11.111. B gives 100 × 8/(8+5) = 61.538. Subtract using unrounded values to obtain 50.427.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (3, 6) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16.667'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 3/(3+6) = 33.333. B gives 100 × 1/(1+5) = 16.667. Subtract using unrounded values to obtain -16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (9, 1) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 9/(9+1) = 90. B gives 100 × 8/(8+8) = 50. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (5, 1) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.333'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 5/(5+1) = 83.333. B gives 100 × 3/(3+1) = 75. Subtract using unrounded values to obtain -8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (3, 3) and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '25'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 3/(3+3) = 50. B gives 100 × 6/(6+2) = 75. Subtract using unrounded values to obtain 25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (9, 9) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 9/(9+9) = 50. B gives 100 × 1/(1+4) = 20. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (8, 7) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.333'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 8/(8+7) = 53.333. B gives 100 × 4/(4+4) = 50. Subtract using unrounded values to obtain -3.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (8, 6) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.587'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 8/(8+6) = 57.143. B gives 100 × 5/(5+4) = 55.556. Subtract using unrounded values to obtain -1.587.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (6, 3) and B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13.725'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 6/(6+3) = 66.667. B gives 100 × 9/(9+8) = 52.941. Subtract using unrounded values to obtain -13.725.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (9, 5) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-27.922'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 9/(9+5) = 64.286. B gives 100 × 4/(4+7) = 36.364. Subtract using unrounded values to obtain -27.922.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (5, 5) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7.143'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 5/(5+5) = 50. B gives 100 × 3/(3+4) = 42.857. Subtract using unrounded values to obtain -7.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (4, 9) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10.769'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 4/(4+9) = 30.769. B gives 100 × 2/(2+8) = 20. Subtract using unrounded values to obtain -10.769.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (6, 1) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.175'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 6/(6+1) = 85.714. B gives 100 × 8/(8+1) = 88.889. Subtract using unrounded values to obtain 3.175.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (8, 5) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.993'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 8/(8+5) = 61.538. B gives 100 × 6/(6+5) = 54.545. Subtract using unrounded values to obtain -6.993.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the percentage of input retained in the product if no other losses occur, find the signed change from A to B. x = finished mass in kg. y = offcut mass in kg.
    A uses (1, 5) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '54.762'
  explanation: Material balance. R = 100 × x/(x+y). A gives 100 × 1/(1+5) = 16.667. B gives 100 × 5/(5+2) = 71.429. Subtract using unrounded values to obtain 54.762.
  concept: Change across cases
  variant: true
  type: identification
order: 10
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

## Separate reusable material from scrap

A cutting record starts with 120 kg of material. Finished pieces weigh 84 kg, reusable offcuts weigh 21 kg and unrecoverable scrap weighs 15 kg. The three categories sum to 120 kg. Product yield is 84/120 = 70 percent. Scrap accounts for 15/120 = 12.5 percent.

Counting reusable stock together with finished pieces gives 105/120 = 87.5 percent retained, but those offcuts have not become finished goods. Follow them into the next record as opening inventory. Otherwise a later job might appear to create material from nowhere. If storage costs exceed the likely value of reuse, investigate smaller incoming stock sizes.

For consecutive operations with no added material, multiply their retained mass fractions. A second-stage loss applies only to the mass that survives the first stage.

## Material balance · offcut

{{Offcut|Material left outside the finished shape after cutting}}. Find the percentage of input retained in the product if no other losses occur. x = finished mass in kg. y = offcut mass in kg.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

Recovered scrap may have value but still sits outside the product yield. Avoid counting recycled material twice.

Two consecutive operations retain 80% and 90% by mass respectively. Starting with 250 kg, find final mass in kg.

After the first operation 250 × 0.8 = 200 kg remains. The second loss applies to the smaller mass. Compute 200 × 0.9. Adding the two percentage losses gives an incorrect combined yield.
