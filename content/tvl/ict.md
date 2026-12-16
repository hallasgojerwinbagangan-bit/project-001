---
id: ict
title: ICT · Spreadsheet formulas and service estimates
subject: Technical-Vocational
pillar: academics
summary: In a worksheet, a row represents one job type. With quantities in A2 and minutes in B2, =A2*B2 gives workload. Sum workloads across rows to account for different job types.
  Use this model to find the total processing minutes for identical records.
objectives:
- Explain how relative reference enters the model.
- Calculate the total processing minutes for identical records.
- Separate an input change from a change in the assumptions.
formulas:
- name: Spreadsheet product
  expr: R = x × y
  when: Find the total processing minutes for identical records. x = number of service records. y = minutes per record.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Relative reference
  definition: Cell address that adjusts with copy position.
- term: Absolute reference
  definition: Address fixed during copying by anchoring its column and row.
- term: Range
  definition: Group of cells addressed together.
worked_problems:
- id: case-1
  problem: Find the total processing minutes for identical records. Number of service records = 6. Minutes per record = 3.
  given: x = 6, y = 3
  required: total processing minutes for identical records
  steps:
  - In a worksheet, a row represents one job type. With quantities in A2 and minutes in B2, =A2*B2 gives workload. Sum workloads across rows to account for different job types.
  - x = number of service records. y = minutes per record.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: A relative reference moves when copied. Lock a shared rate with an absolute reference such as $B$1.
- id: case-2
  problem: Find the total processing minutes for identical records. Number of service records = 4. Minutes per record = 5.
  given: x = 4, y = 5
  required: total processing minutes for identical records
  steps:
  - In a worksheet, a row represents one job type. With quantities in A2 and minutes in B2, =A2*B2 gives workload. Sum workloads across rows to account for different job types.
  - x = number of service records. y = minutes per record.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: A relative reference moves when copied. Lock a shared rate with an absolute reference such as $B$1.
- id: case-9
  problem: A service log lists 4 jobs at 15 minutes each and 3 jobs at 40 minutes each. Find the total person-minutes.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The first group needs 4 × 15 = 60 minutes.
  - The second needs 3 × 40 = 120 minutes.
  - Add the two workloads. In a two-row worksheet use =SUMPRODUCT(A2:A3,B2:B3).
  answer: '180'
  common_mistakes: A workload total need not equal elapsed time if jobs run in parallel.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A service log lists 4 jobs at 15 minutes each and 3 jobs at 40 minutes each. Find the total person-minutes. Give a number only.
  answer: '180'
  explanation: The first group needs 4 × 15 = 60 minutes. The second needs 3 × 40 = 120 minutes. Add the two workloads. In a two-row worksheet use =SUMPRODUCT(A2:A3,B2:B3). A workload
    total need not equal elapsed time if jobs run in parallel.
  variant: true
  concept: ICT
- id: model-1
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 7 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Spreadsheet product. R = x × y. 7 × 9 = 63
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 67
  - B. 16
  - C. 65
  - D. 63
- id: model-2
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 3 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. 3 × 6 = 18
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 22
  - B. 17
  - C. 18
  - D. 30
- id: model-3
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 6 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. 6 × 6 = 36
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 39
  - B. 40
  - C. 36
  - D. 12
- id: model-4
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 8 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. 8 × 7 = 56
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 56
  - B. 70
  - C. 15
  - D. 55
- id: model-5
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 8 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. 8 × 5 = 40
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 39
  - B. 44
  - C. 40
  - D. 13
- id: model-6
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 2 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. 2 × 8 = 16
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 16
  - B. 32
  - C. 17
  - D. 10
- id: model-7
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 7 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. 7 × 2 = 14
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 15
  - B. 9
  - C. 14
  - D. 18
- id: model-8
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 9 and y = 1. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. 9 × 1 = 9
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 10
  - B. 13
  - C. 9
  - D. 8
- id: model-9
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 2 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Spreadsheet product. R = x × y. 2 × 5 = 10
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 9
  - B. 10
  - C. 11
  - D. 13
- id: model-10
  difficulty: easy
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. Use x = 2 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. 2 × 6 = 12
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 13
  - B. 11
  - C. 12
  - D. 14
- id: model-11
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 3. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Spreadsheet product. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 3 = 18.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 9
  - B. 24
  - C. 22
  - D. 18
- id: model-12
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 4. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 4 = 20.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 24
  - B. 28
  - C. 20
  - D. 22
- id: model-13
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 9. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Spreadsheet product. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 9 = 9.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 11
  - B. 10
  - C. 8
  - D. 9
- id: model-14
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 6. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Spreadsheet product. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 6 = 30.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 34
  - B. 30
  - C. 32
  - D. 42
- id: model-15
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 6. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 6 = 42.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 42
  - B. 41
  - C. 45
  - D. 54
- id: model-16
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 8. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Spreadsheet product. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 8 = 40.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 44
  - B. 40
  - C. 56
  - D. 43
- id: model-17
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 2. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 2 = 12.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 15
  - B. 11
  - C. 12
  - D. 16
- id: model-18
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 1. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 1 = 3.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 6
  - B. 7
  - C. 3
  - D. 5
- id: model-19
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 1. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 1 = 6.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 7
  - D. 5
- id: model-20
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 2. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 2 = 8.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 7
  - D. 6
- id: model-21
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 6. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 6 = 48.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 49
  - B. 47
  - C. 48
  - D. 60
- id: model-22
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 3. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 3 = 3.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 3
  - B. 2
  - C. 6
  - D. 4
- id: model-23
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 1. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 2
  - B. 6
  - C. 1
  - D. 4
- id: model-24
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 8. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 8 = 8.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 10
  - B. 11
  - C. 8
  - D. 9
- id: model-25
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 8. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Spreadsheet product. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 8 = 32.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 48
  - B. 32
  - C. 33
  - D. 31
- id: model-26
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 4. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Spreadsheet product. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 4 = 12.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 13
  - B. 16
  - C. 12
  - D. 20
- id: model-27
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 4. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Spreadsheet product. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 4 = 28.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 28
  - B. 36
  - C. 32
  - D. 31
- id: model-28
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 7. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Spreadsheet product. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 7 = 49.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 53
  - B. 49
  - C. 50
  - D. 63
- id: model-29
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 4. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Spreadsheet product. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 4 = 16.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 17
  - B. 16
  - C. 18
  - D. 20
- id: model-30
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 2. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Spreadsheet product. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Spreadsheet product
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 14
  - D. 11
- id: model-31
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 1. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Spreadsheet product. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 1 = 7.
  concept: Spreadsheet product
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 4. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '36'
  explanation: Spreadsheet product. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 4 = 36.
  concept: Spreadsheet product
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 4. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '32'
  explanation: Spreadsheet product. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 4 = 32.
  concept: Spreadsheet product
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 3. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Spreadsheet product. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 3 = 24.
  concept: Spreadsheet product
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the total processing minutes for identical records. x = number of service records. y = minutes per record. The recorded y is 5. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '45'
  explanation: Spreadsheet product. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 5 = 45.
  concept: Spreadsheet product
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (9, 7) and B uses
    (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-33'
  explanation: Spreadsheet product. R = x × y. A gives 9 × 7 = 63. B gives 6 × 5 = 30. Subtract using unrounded values to obtain -33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (9, 8) and B uses
    (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-57'
  explanation: Spreadsheet product. R = x × y. A gives 9 × 8 = 72. B gives 5 × 3 = 15. Subtract using unrounded values to obtain -57.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (3, 3) and B uses
    (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Spreadsheet product. R = x × y. A gives 3 × 3 = 9. B gives 1 × 5 = 5. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (5, 9) and B uses
    (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Spreadsheet product. R = x × y. A gives 5 × 9 = 45. B gives 5 × 5 = 25. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (3, 2) and B uses
    (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '21'
  explanation: Spreadsheet product. R = x × y. A gives 3 × 2 = 6. B gives 9 × 3 = 27. Subtract using unrounded values to obtain 21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (3, 9) and B uses
    (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Spreadsheet product. R = x × y. A gives 3 × 9 = 27. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (3, 7) and B uses
    (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Spreadsheet product. R = x × y. A gives 3 × 7 = 21. B gives 1 × 6 = 6. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (6, 8) and B uses
    (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Spreadsheet product. R = x × y. A gives 6 × 8 = 48. B gives 2 × 9 = 18. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (9, 6) and B uses
    (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Spreadsheet product. R = x × y. A gives 9 × 6 = 54. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (2, 3) and B uses
    (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '58'
  explanation: Spreadsheet product. R = x × y. A gives 2 × 3 = 6. B gives 8 × 8 = 64. Subtract using unrounded values to obtain 58.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (2, 4) and B uses
    (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Spreadsheet product. R = x × y. A gives 2 × 4 = 8. B gives 3 × 8 = 24. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (8, 1) and B uses
    (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Spreadsheet product. R = x × y. A gives 8 × 1 = 8. B gives 2 × 2 = 4. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (7, 5) and B uses
    (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14'
  explanation: Spreadsheet product. R = x × y. A gives 7 × 5 = 35. B gives 7 × 3 = 21. Subtract using unrounded values to obtain -14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (6, 5) and B uses
    (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-25'
  explanation: Spreadsheet product. R = x × y. A gives 6 × 5 = 30. B gives 5 × 1 = 5. Subtract using unrounded values to obtain -25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (5, 3) and B uses
    (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Spreadsheet product. R = x × y. A gives 5 × 3 = 15. B gives 1 × 7 = 7. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (1, 5) and B uses
    (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Spreadsheet product. R = x × y. A gives 1 × 5 = 5. B gives 1 × 2 = 2. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (5, 5) and B uses
    (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Spreadsheet product. R = x × y. A gives 5 × 5 = 25. B gives 6 × 7 = 42. Subtract using unrounded values to obtain 17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (9, 3) and B uses
    (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-23'
  explanation: Spreadsheet product. R = x × y. A gives 9 × 3 = 27. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -23.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (6, 9) and B uses
    (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Spreadsheet product. R = x × y. A gives 6 × 9 = 54. B gives 6 × 4 = 24. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (1, 6) and B uses
    (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22'
  explanation: Spreadsheet product. R = x × y. A gives 1 × 6 = 6. B gives 4 × 7 = 28. Subtract using unrounded values to obtain 22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (2, 9) and B uses
    (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Spreadsheet product. R = x × y. A gives 2 × 9 = 18. B gives 4 × 5 = 20. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (8, 9) and B uses
    (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Spreadsheet product. R = x × y. A gives 8 × 9 = 72. B gives 9 × 9 = 81. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (8, 8) and B uses
    (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-49'
  explanation: Spreadsheet product. R = x × y. A gives 8 × 8 = 64. B gives 3 × 5 = 15. Subtract using unrounded values to obtain -49.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (3, 8) and B uses
    (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Spreadsheet product. R = x × y. A gives 3 × 8 = 24. B gives 9 × 2 = 18. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (2, 2) and B uses
    (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Spreadsheet product. R = x × y. A gives 2 × 2 = 4. B gives 8 × 2 = 16. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (7, 3) and B uses
    (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Spreadsheet product. R = x × y. A gives 7 × 3 = 21. B gives 5 × 7 = 35. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (5, 1) and B uses
    (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Spreadsheet product. R = x × y. A gives 5 × 1 = 5. B gives 2 × 7 = 14. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (1, 7) and B uses
    (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Spreadsheet product. R = x × y. A gives 1 × 7 = 7. B gives 4 × 1 = 4. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (1, 2) and B uses
    (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22'
  explanation: Spreadsheet product. R = x × y. A gives 1 × 2 = 2. B gives 4 × 6 = 24. Subtract using unrounded values to obtain 22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the total processing minutes for identical records, find the signed change from A to B. x = number of service records. y = minutes per record. A uses (6, 7) and B uses
    (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Spreadsheet product. R = x × y. A gives 6 × 7 = 42. B gives 4 × 9 = 36. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
order: 3
track: TVL
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r3
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 25
prerequisites: []
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: Editorial build and structural checks only
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- https://www.tesda.gov.ph/About/TESDA/85
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Expanded review and checks
---

## How the model works

In a worksheet, a row represents one job type. With quantities in A2 and minutes in B2, =A2*B2 gives workload. Sum workloads across rows to account for different job types.

Use **Spreadsheet product** when the requested quantity is the total processing minutes for identical records. x = number of service records. y = minutes per record. Recall the meaning of {{Relative reference|Cell address that adjusts with copy position}} before using the model.

## Reasoning beyond the formula

A copied formula =A2*$B$1 becomes =A3*$B$1 when moved down one row by filling. Verify a known record by hand before relying on totals for an entire sheet.

## Compare two decisions

With x = 6 and y = 3, the calculation gives `6 × 3 = 18`. Hold y at 3 and raise x to 7. The result becomes `7 × 3 = 21`. The change attributable to this one input under the stated model is **3**. If both inputs vary at once, this comparison no longer isolates x.

## Trap to avoid

A relative reference moves when copied. Lock a shared rate with an absolute reference such as $B$1.

## Independent check

Use x = 8 and y = 4, then exchange the two values. Predict whether the result changes before calculating.

- First case gives `8 × 4 = 32`.
- Exchanged values give `4 × 8 = 32`.
- The two numerical results agree here. The input labels still specify different roles.

Round once at the end of a calculation. Report the requested unit in written work. For the numerical drills enter the number alone.

## Test the assumption

A service log lists 4 jobs at 15 minutes each and 3 jobs at 40 minutes each. Find the total person-minutes.

Before looking at the worked solution, explain why the following distinction matters. A workload total need not equal elapsed time if jobs run in parallel.
