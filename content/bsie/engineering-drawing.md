---
id: engineering-drawing
title: Engineering Drawing · Limits and tolerances
subject: Industrial Engineering
pillar: academics
summary: Convert the nominal value to the deviation unit before combining them. A part is accepted only if it satisfies both specified limits under the agreed measurement rule.
objectives:
- Compute extreme clearances from dimensional limits on a drawing.
- Calculate the upper acceptable dimension in hundredths of a mm.
formulas:
- name: Upper limit
  expr: R = 100 × x+y
  when: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Upper deviation
  definition: Algebraic difference between maximum permissible and nominal size.
- term: Tolerance
  definition: Difference between the upper and lower permissible sizes.
- term: Clearance
  definition: Difference between the internal dimension and mating external dimension.
- term: Nominal size
  definition: Reference dimension from which deviations are stated.
- term: Lower deviation
  definition: Minimum permissible dimension minus the reference size.
- term: Interference
  definition: Condition where the mating part exceeds the available opening.
worked_problems:
- id: case-1
  problem: Find the upper acceptable dimension in hundredths of a mm. Nominal dimension in mm = 6. Upper deviation in hundredths of a mm = 3.
  given: x = 6, y = 3
  required: upper acceptable dimension in hundredths of a mm
  steps:
  - Convert the nominal value to the deviation unit before combining them. A part is accepted only if it satisfies both specified limits under the agreed measurement rule.
  - x = nominal dimension in mm. y = upper deviation in hundredths of a mm.
  - Substitute into R = 100 × x+y.
  - Calculate R = 100 × 6+3 = 603.
  answer: '603'
  common_mistakes: A unilateral upper deviation does not specify the lower limit. Never infer symmetry without the drawing convention.
- id: case-2
  problem: Find the upper acceptable dimension in hundredths of a mm. Nominal dimension in mm = 4. Upper deviation in hundredths of a mm = 5.
  given: x = 4, y = 5
  required: upper acceptable dimension in hundredths of a mm
  steps:
  - Convert the nominal value to the deviation unit before combining them. A part is accepted only if it satisfies both specified limits under the agreed measurement rule.
  - x = nominal dimension in mm. y = upper deviation in hundredths of a mm.
  - Substitute into R = 100 × x+y.
  - Calculate R = 100 × 4+5 = 405.
  - Check against the first case. The signed change is 405 − (603) = -198.
  answer: '405'
  common_mistakes: A unilateral upper deviation does not specify the lower limit. Never infer symmetry without the drawing convention.
- id: case-9
  problem: A bore spans 20.02 to 20.06 mm. A shaft spans 19.98 to 20.01 mm. Find minimum diametral clearance in mm.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Clearance equals bore diameter minus shaft diameter.
  - Choose the smallest bore and the largest shaft.
  - Compute 20.02 − 20.01.
  answer: '0.01'
  common_mistakes: The opposite extremes give maximum clearance.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A bore spans 20.02 to 20.06 mm. A shaft spans 19.98 to 20.01 mm. Find minimum diametral clearance in mm. Give a number only.
  answer: '0.01'
  explanation: Clearance equals bore diameter minus shaft diameter. Choose the smallest bore and the largest shaft. Compute 20.02 − 20.01. The opposite extremes give maximum
    clearance.
  variant: true
  concept: Engineering Drawing
- id: model-1
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 1 and y = 4. Give the
    number only, rounded to three decimal places if needed.
  answer: D
  explanation: Upper limit. R = 100 × x+y. 100 × 1+4 = 104
  concept: Upper limit
  variant: true
  choices:
  - A. 106
  - B. 4
  - C. 107
  - D. 104
- id: model-2
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 9 and y = 1. Give the
    number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. 100 × 9+1 = 901
  concept: Upper limit
  variant: true
  choices:
  - A. 902
  - B. 901
  - C. 904
  - D. 9
- id: model-3
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 8 and y = 3. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. 100 × 8+3 = 803
  concept: Upper limit
  variant: true
  choices:
  - A. 1003
  - B. 308
  - C. 803
  - D. 11
- id: model-4
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 2 and y = 3. Give the
    number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. 100 × 2+3 = 203
  concept: Upper limit
  variant: true
  choices:
  - A. 202
  - B. 203
  - C. 6
  - D. 206
- id: model-5
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 4 and y = 1. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. 100 × 4+1 = 401
  concept: Upper limit
  variant: true
  choices:
  - A. 104
  - B. 400
  - C. 401
  - D. 4
- id: model-6
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 5 and y = 3. Give the
    number only, rounded to three decimal places if needed.
  answer: A
  explanation: Upper limit. R = 100 × x+y. 100 × 5+3 = 503
  concept: Upper limit
  variant: true
  choices:
  - A. 503
  - B. 502
  - C. 8
  - D. 504
- id: model-7
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 6 and y = 3. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. 100 × 6+3 = 603
  concept: Upper limit
  variant: true
  choices:
  - A. 18
  - B. 803
  - C. 603
  - D. 606
- id: model-8
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 7 and y = 3. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. 100 × 7+3 = 703
  concept: Upper limit
  variant: true
  choices:
  - A. 706
  - B. 707
  - C. 703
  - D. 903
- id: model-9
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 3 and y = 3. Give the
    number only, rounded to three decimal places if needed.
  answer: D
  explanation: Upper limit. R = 100 × x+y. 100 × 3+3 = 303
  concept: Upper limit
  variant: true
  choices:
  - A. 306
  - B. 307
  - C. 6
  - D. 303
- id: model-10
  difficulty: easy
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. Use x = 5 and y = 9. Give the
    number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. 100 × 5+9 = 509
  concept: Upper limit
  variant: true
  choices:
  - A. 508
  - B. 509
  - C. 45
  - D. 905
- id: model-11
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 8. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. Correct x to 11 − 2 = 9. Then 100 × 9+8 = 908.
  concept: Upper limit
  variant: true
  choices:
  - A. 17
  - B. 908
  - C. 809
  - D. 911
- id: model-12
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 2. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Upper limit. R = 100 × x+y. Correct x to 8 − 2 = 6. Then 100 × 6+2 = 602.
  concept: Upper limit
  variant: true
  choices:
  - A. 602
  - B. 802
  - C. 604
  - D. 605
- id: model-13
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 5. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Upper limit. R = 100 × x+y. Correct x to 5 − 2 = 3. Then 100 × 3+5 = 305.
  concept: Upper limit
  variant: true
  choices:
  - A. 305
  - B. 8
  - C. 505
  - D. 503
- id: model-14
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 7. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Upper limit. R = 100 × x+y. Correct x to 7 − 2 = 5. Then 100 × 5+7 = 507.
  concept: Upper limit
  variant: true
  choices:
  - A. 510
  - B. 511
  - C. 509
  - D. 507
- id: model-15
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 4. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. Correct x to 4 − 2 = 2. Then 100 × 2+4 = 204.
  concept: Upper limit
  variant: true
  choices:
  - A. 404
  - B. 208
  - C. 204
  - D. 8
- id: model-16
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 2. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. Correct x to 6 − 2 = 4. Then 100 × 4+2 = 402.
  concept: Upper limit
  variant: true
  choices:
  - A. 204
  - B. 403
  - C. 402
  - D. 6
- id: model-17
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 9. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. Correct x to 5 − 2 = 3. Then 100 × 3+9 = 309.
  concept: Upper limit
  variant: true
  choices:
  - A. 27
  - B. 308
  - C. 309
  - D. 312
- id: model-18
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 6. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. Correct x to 4 − 2 = 2. Then 100 × 2+6 = 206.
  concept: Upper limit
  variant: true
  choices:
  - A. 209
  - B. 12
  - C. 206
  - D. 8
- id: model-19
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 4. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. Correct x to 10 − 2 = 8. Then 100 × 8+4 = 804.
  concept: Upper limit
  variant: true
  choices:
  - A. 1004
  - B. 804
  - C. 803
  - D. 805
- id: model-20
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 2. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Upper limit. R = 100 × x+y. Correct x to 3 − 2 = 1. Then 100 × 1+2 = 102.
  concept: Upper limit
  variant: true
  choices:
  - A. 102
  - B. 302
  - C. 201
  - D. 104
- id: model-21
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 2. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. Correct x to 11 − 2 = 9. Then 100 × 9+2 = 902.
  concept: Upper limit
  variant: true
  choices:
  - A. 18
  - B. 902
  - C. 906
  - D. 1102
- id: model-22
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 1. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. Correct x to 7 − 2 = 5. Then 100 × 5+1 = 501.
  concept: Upper limit
  variant: true
  choices:
  - A. 502
  - B. 501
  - C. 505
  - D. 105
- id: model-23
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 9. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Upper limit. R = 100 × x+y. Correct x to 9 − 2 = 7. Then 100 × 7+9 = 709.
  concept: Upper limit
  variant: true
  choices:
  - A. 909
  - B. 711
  - C. 709
  - D. 708
- id: model-24
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 7. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Upper limit. R = 100 × x+y. Correct x to 10 − 2 = 8. Then 100 × 8+7 = 807.
  concept: Upper limit
  variant: true
  choices:
  - A. 807
  - B. 808
  - C. 810
  - D. 15
- id: model-25
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 5. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Upper limit. R = 100 × x+y. Correct x to 3 − 2 = 1. Then 100 × 1+5 = 105.
  concept: Upper limit
  variant: true
  choices:
  - A. 104
  - B. 109
  - C. 107
  - D. 105
- id: model-26
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 8. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Upper limit. R = 100 × x+y. Correct x to 4 − 2 = 2. Then 100 × 2+8 = 208.
  concept: Upper limit
  variant: true
  choices:
  - A. 10
  - B. 212
  - C. 408
  - D. 208
- id: model-27
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 9. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Upper limit. R = 100 × x+y. Correct x to 3 − 2 = 1. Then 100 × 1+9 = 109.
  concept: Upper limit
  variant: true
  choices:
  - A. 309
  - B. 111
  - C. 112
  - D. 109
- id: model-28
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 3. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Upper limit. R = 100 × x+y. Correct x to 3 − 2 = 1. Then 100 × 1+3 = 103.
  concept: Upper limit
  variant: true
  choices:
  - A. 103
  - B. 105
  - C. 301
  - D. 104
- id: model-29
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 5. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Upper limit. R = 100 × x+y. Correct x to 11 − 2 = 9. Then 100 × 9+5 = 905.
  concept: Upper limit
  variant: true
  choices:
  - A. 905
  - B. 904
  - C. 45
  - D. 907
- id: model-30
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 1. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Upper limit. R = 100 × x+y. Correct x to 4 − 2 = 2. Then 100 × 2+1 = 201.
  concept: Upper limit
  variant: true
  choices:
  - A. 401
  - B. 201
  - C. 205
  - D. 202
- id: model-31
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 2. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '802'
  explanation: Upper limit. R = 100 × x+y. Correct x to 10 − 2 = 8. Then 100 × 8+2 = 802.
  concept: Upper limit
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 5. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '605'
  explanation: Upper limit. R = 100 × x+y. Correct x to 8 − 2 = 6. Then 100 × 6+5 = 605.
  concept: Upper limit
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 8. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '808'
  explanation: Upper limit. R = 100 × x+y. Correct x to 10 − 2 = 8. Then 100 × 8+8 = 808.
  concept: Upper limit
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 4. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '604'
  explanation: Upper limit. R = 100 × x+y. Correct x to 8 − 2 = 6. Then 100 × 6+4 = 604.
  concept: Upper limit
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm. The recorded y is 6. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '906'
  explanation: Upper limit. R = 100 × x+y. Correct x to 11 − 2 = 9. Then 100 × 9+6 = 906.
  concept: Upper limit
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (5, 2) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-98'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 5+2 = 502. B gives 100 × 4+4 = 404. Subtract using unrounded values to obtain -98.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (3, 1) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-194'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 3+1 = 301. B gives 100 × 1+7 = 107. Subtract using unrounded values to obtain -194.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (4, 7) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '294'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 4+7 = 407. B gives 100 × 7+1 = 701. Subtract using unrounded values to obtain 294.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (8, 9) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-104'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 8+9 = 809. B gives 100 × 7+5 = 705. Subtract using unrounded values to obtain -104.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (7, 4) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-402'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 7+4 = 704. B gives 100 × 3+2 = 302. Subtract using unrounded values to obtain -402.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (1, 1) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '704'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 1+1 = 101. B gives 100 × 8+5 = 805. Subtract using unrounded values to obtain 704.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (2, 9) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '295'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 2+9 = 209. B gives 100 × 5+4 = 504. Subtract using unrounded values to obtain 295.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (8, 6) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '103'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 8+6 = 806. B gives 100 × 9+9 = 909. Subtract using unrounded values to obtain 103.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (6, 7) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-199'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 6+7 = 607. B gives 100 × 4+8 = 408. Subtract using unrounded values to obtain -199.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (6, 6) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '96'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 6+6 = 606. B gives 100 × 7+2 = 702. Subtract using unrounded values to obtain 96.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (9, 3) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-397'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 9+3 = 903. B gives 100 × 5+6 = 506. Subtract using unrounded values to obtain -397.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (7, 6) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '95'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 7+6 = 706. B gives 100 × 8+1 = 801. Subtract using unrounded values to obtain 95.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (6, 9) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 6+9 = 609. B gives 100 × 6+1 = 601. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (4, 4) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 4+4 = 404. B gives 100 × 4+9 = 409. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (1, 7) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '98'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 1+7 = 107. B gives 100 × 2+5 = 205. Subtract using unrounded values to obtain 98.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (7, 1) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '203'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 7+1 = 701. B gives 100 × 9+4 = 904. Subtract using unrounded values to obtain 203.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (7, 5) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-200'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 7+5 = 705. B gives 100 × 5+5 = 505. Subtract using unrounded values to obtain -200.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (3, 2) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 3+2 = 302. B gives 100 × 3+7 = 307. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (8, 5) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-699'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 8+5 = 805. B gives 100 × 1+6 = 106. Subtract using unrounded values to obtain -699.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (5, 4) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '204'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 5+4 = 504. B gives 100 × 7+8 = 708. Subtract using unrounded values to obtain 204.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (9, 9) and B uses (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-707'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 9+9 = 909. B gives 100 × 2+2 = 202. Subtract using unrounded values to obtain -707.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (4, 8) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 4+8 = 408. B gives 100 × 4+6 = 406. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (7, 2) and B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-495'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 7+2 = 702. B gives 100 × 2+7 = 207. Subtract using unrounded values to obtain -495.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (5, 6) and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '201'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 5+6 = 506. B gives 100 × 7+7 = 707. Subtract using unrounded values to obtain 201.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (8, 1) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-398'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 8+1 = 801. B gives 100 × 4+3 = 403. Subtract using unrounded values to obtain -398.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (6, 1) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-295'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 6+1 = 601. B gives 100 × 3+6 = 306. Subtract using unrounded values to obtain -295.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (4, 9) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 4+9 = 409. B gives 100 × 4+5 = 405. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (2, 5) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '303'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 2+5 = 205. B gives 100 × 5+8 = 508. Subtract using unrounded values to obtain 303.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (9, 4) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-296'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 9+4 = 904. B gives 100 × 6+8 = 608. Subtract using unrounded values to obtain -296.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the upper acceptable dimension in hundredths of a mm, find the signed change from A to B. x = nominal dimension in mm. y = upper deviation in hundredths of
    a mm. A uses (5, 5) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-201'
  explanation: Upper limit. R = 100 × x+y. A gives 100 × 5+5 = 505. B gives 100 × 3+4 = 304. Subtract using unrounded values to obtain -201.
  concept: Change across cases
  variant: true
  type: identification
order: 5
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

## Two acceptable parts can still fail to fit

A fictional design specifies an opening from 20.02 to 20.08 mm and a mating part from 19.98 to 20.04 mm. The smallest clearance pairs the smallest opening with the largest part. Subtract 20.04 from 20.02 to obtain −0.02 mm. The largest clearance is 20.08 − 19.98 = 0.10 mm.

A negative minimum means some acceptable combinations interfere. A fit based on the midpoint dimensions alone would miss that possibility. If the requirement is at least 0.03 mm clearance with the same largest mating part, the smallest opening must be at least 20.04 + 0.03 = 20.07 mm. Other requirements still need separate review.

For guaranteed positive clearance, compare the smallest permitted opening with the largest permitted shaft. A negative result for that extreme means interference is possible.

## Upper limit · upper deviation

{{Upper deviation|Algebraic difference between maximum permissible and nominal size}}. Find the upper acceptable dimension in hundredths of a mm. x = nominal dimension in mm. y = upper deviation in hundredths of a mm.

With x = 6 and y = 3, the calculation gives `100 × 6+3 = 603`. Hold y at 3 and raise x to 7. The result becomes `100 × 7+3 = 703`. The change attributable to this one input under the stated model is **100**.

A unilateral upper deviation does not specify the lower limit. Never infer symmetry without the drawing convention.

A bore spans 20.02 to 20.06 mm. A shaft spans 19.98 to 20.01 mm. Find minimum diametral clearance in mm.

Clearance equals bore diameter minus shaft diameter. Choose the smallest bore and the largest shaft. Compute 20.02 − 20.01. The opposite extremes give maximum clearance.
