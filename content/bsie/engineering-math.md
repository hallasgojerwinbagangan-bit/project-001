---
id: engineering-math
title: Engineering Mathematics · Exponential growth
subject: Industrial Engineering
pillar: academics
summary: The output of one period becomes the starting quantity of the next. Repeating a fixed multiplication leads to a power rather than a constant increment. Use this model to find
  the final quantity after repeated doubling.
objectives:
- Explain how growth factor enters the model.
- Calculate the final quantity after repeated doubling.
- Separate an input change from a change in the assumptions.
formulas:
- name: Geometric growth
  expr: R = x × 2^y
  when: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Growth factor
  definition: Ratio of successive quantities at equal time intervals.
- term: Initial condition
  definition: Starting quantity at the reference time.
- term: Recurrence
  definition: Rule linking one term to earlier terms.
worked_problems:
- id: case-1
  problem: Find the final quantity after repeated doubling. Initial quantity = 6. Complete doubling periods = 3.
  given: x = 6, y = 3
  required: final quantity after repeated doubling
  steps:
  - The output of one period becomes the starting quantity of the next. Repeating a fixed multiplication leads to a power rather than a constant increment.
  - x = initial quantity. y = complete doubling periods.
  - Substitute into R = x × 2^y.
  - Calculate R = 6 × 2^3 = 48.
  answer: '48'
  common_mistakes: The initial observation is period zero. Counting it as a doubling creates a factor-of-two error.
- id: case-2
  problem: Find the final quantity after repeated doubling. Initial quantity = 4. Complete doubling periods = 5.
  given: x = 4, y = 5
  required: final quantity after repeated doubling
  steps:
  - The output of one period becomes the starting quantity of the next. Repeating a fixed multiplication leads to a power rather than a constant increment.
  - x = initial quantity. y = complete doubling periods.
  - Substitute into R = x × 2^y.
  - Calculate R = 4 × 2^5 = 128.
  - Check against the first case. The signed change is 128 − (48) = 80.
  answer: '128'
  common_mistakes: The initial observation is period zero. Counting it as a doubling creates a factor-of-two error.
- id: case-9
  problem: An initial quantity of 12 triples every period. After how many full periods will it first exceed 300?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - After two periods 12 × 9 = 108.
  - After three periods 12 × 27 = 324.
  - The sequence increases and the threshold lies between these values.
  answer: '3'
  common_mistakes: Count complete periods beginning at zero.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: An initial quantity of 12 triples every period. After how many full periods will it first exceed 300? Give a number only.
  answer: '3'
  explanation: After two periods 12 × 9 = 108. After three periods 12 × 27 = 324. The sequence increases and the threshold lies between these values. Count complete periods beginning
    at zero.
  variant: true
  concept: Engineering Mathematics
- id: model-1
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 3 and y = 1. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. 3 × 2^1 = 6
  concept: Geometric growth
  variant: true
  choices:
  - A. 8
  - B. 9
  - C. 10
  - D. 6
- id: model-2
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 6 and y = 8. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Geometric growth. R = x × 2^y. 6 × 2^8 = 1536
  concept: Geometric growth
  variant: true
  choices:
  - A. 14
  - B. 1535
  - C. 1536
  - D. 1538
- id: model-3
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 6 and y = 6. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Geometric growth. R = x × 2^y. 6 × 2^6 = 384
  concept: Geometric growth
  variant: true
  choices:
  - A. 384
  - B. 512
  - C. 36
  - D. 386
- id: model-4
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 7 and y = 3. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Geometric growth. R = x × 2^y. 7 × 2^3 = 56
  concept: Geometric growth
  variant: true
  choices:
  - A. 60
  - B. 55
  - C. 56
  - D. 21
- id: model-5
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 7 and y = 6. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Geometric growth. R = x × 2^y. 7 × 2^6 = 448
  concept: Geometric growth
  variant: true
  choices:
  - A. 447
  - B. 448
  - C. 576
  - D. 768
- id: model-6
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 3 and y = 3. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Geometric growth. R = x × 2^y. 3 × 2^3 = 24
  concept: Geometric growth
  variant: true
  choices:
  - A. 40
  - B. 24
  - C. 6
  - D. 23
- id: model-7
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 9 and y = 6. Give the number only, rounded to three decimal
    places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. 9 × 2^6 = 576
  concept: Geometric growth
  variant: true
  choices:
  - A. 578
  - B. 577
  - C. 54
  - D. 576
- id: model-8
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 4 and y = 1. Give the number only, rounded to three decimal
    places if needed.
  answer: B
  explanation: Geometric growth. R = x × 2^y. 4 × 2^1 = 8
  concept: Geometric growth
  variant: true
  choices:
  - A. 12
  - B. 8
  - C. 10
  - D. 4
- id: model-9
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 5 and y = 2. Give the number only, rounded to three decimal
    places if needed.
  answer: C
  explanation: Geometric growth. R = x × 2^y. 5 × 2^2 = 20
  concept: Geometric growth
  variant: true
  choices:
  - A. 19
  - B. 23
  - C. 20
  - D. 7
- id: model-10
  difficulty: easy
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Use x = 4 and y = 3. Give the number only, rounded to three decimal
    places if needed.
  answer: A
  explanation: Geometric growth. R = x × 2^y. 4 × 2^3 = 32
  concept: Geometric growth
  variant: true
  choices:
  - A. 32
  - B. 48
  - C. 31
  - D. 34
- id: model-11
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 4. The original x of 6 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. Correct x to 6 − 2 = 4. Then 4 × 2^4 = 64.
  concept: Geometric growth
  variant: true
  choices:
  - A. 65
  - B. 67
  - C. 66
  - D. 64
- id: model-12
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 9. The original x of 7 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Geometric growth. R = x × 2^y. Correct x to 7 − 2 = 5. Then 5 × 2^9 = 2560.
  concept: Geometric growth
  variant: true
  choices:
  - A. 2560
  - B. 2559
  - C. 2563
  - D. 2562
- id: model-13
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 7. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Geometric growth. R = x × 2^y. Correct x to 11 − 2 = 9. Then 9 × 2^7 = 1152.
  concept: Geometric growth
  variant: true
  choices:
  - A. 1154
  - B. 1152
  - C. 1153
  - D. 63
- id: model-14
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 7. The original x of 3 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Geometric growth. R = x × 2^y. Correct x to 3 − 2 = 1. Then 1 × 2^7 = 128.
  concept: Geometric growth
  variant: true
  choices:
  - A. 130
  - B. 8
  - C. 128
  - D. 384
- id: model-15
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 3. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Geometric growth. R = x × 2^y. Correct x to 11 − 2 = 9. Then 9 × 2^3 = 72.
  concept: Geometric growth
  variant: true
  choices:
  - A. 74
  - B. 72
  - C. 12
  - D. 75
- id: model-16
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 6. The original x of 3 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Geometric growth. R = x × 2^y. Correct x to 3 − 2 = 1. Then 1 × 2^6 = 64.
  concept: Geometric growth
  variant: true
  choices:
  - A. 66
  - B. 7
  - C. 64
  - D. 67
- id: model-17
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 6. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Geometric growth. R = x × 2^y. Correct x to 10 − 2 = 8. Then 8 × 2^6 = 512.
  concept: Geometric growth
  variant: true
  choices:
  - A. 512
  - B. 14
  - C. 514
  - D. 511
- id: model-18
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 7. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Geometric growth. R = x × 2^y. Correct x to 10 − 2 = 8. Then 8 × 2^7 = 1024.
  concept: Geometric growth
  variant: true
  choices:
  - A. 1026
  - B. 1280
  - C. 1024
  - D. 1792
- id: model-19
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 8. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Geometric growth. R = x × 2^y. Correct x to 10 − 2 = 8. Then 8 × 2^8 = 2048.
  concept: Geometric growth
  variant: true
  choices:
  - A. 2048
  - B. 2051
  - C. 16
  - D. 2047
- id: model-20
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 2. The original x of 3 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. Correct x to 3 − 2 = 1. Then 1 × 2^2 = 4.
  concept: Geometric growth
  variant: true
  choices:
  - A. 12
  - B. 2
  - C. 3
  - D. 4
- id: model-21
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 4. The original x of 5 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. Correct x to 5 − 2 = 3. Then 3 × 2^4 = 48.
  concept: Geometric growth
  variant: true
  choices:
  - A. 47
  - B. 7
  - C. 52
  - D. 48
- id: model-22
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 5. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Geometric growth. R = x × 2^y. Correct x to 10 − 2 = 8. Then 8 × 2^5 = 256.
  concept: Geometric growth
  variant: true
  choices:
  - A. 256
  - B. 255
  - C. 259
  - D. 257
- id: model-23
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 9. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. Correct x to 11 − 2 = 9. Then 9 × 2^9 = 4608.
  concept: Geometric growth
  variant: true
  choices:
  - A. 4610
  - B. 81
  - C. 4611
  - D. 4608
- id: model-24
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 4. The original x of 11 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Geometric growth. R = x × 2^y. Correct x to 11 − 2 = 9. Then 9 × 2^4 = 144.
  concept: Geometric growth
  variant: true
  choices:
  - A. 144
  - B. 148
  - C. 2048
  - D. 13
- id: model-25
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 9. The original x of 4 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Geometric growth. R = x × 2^y. Correct x to 4 − 2 = 2. Then 2 × 2^9 = 1024.
  concept: Geometric growth
  variant: true
  choices:
  - A. 1026
  - B. 1024
  - C. 36
  - D. 18
- id: model-26
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 7. The original x of 5 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. Correct x to 5 − 2 = 3. Then 3 × 2^7 = 384.
  concept: Geometric growth
  variant: true
  choices:
  - A. 386
  - B. 21
  - C. 10
  - D. 384
- id: model-27
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 3. The original x of 10 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. Correct x to 10 − 2 = 8. Then 8 × 2^3 = 64.
  concept: Geometric growth
  variant: true
  choices:
  - A. 768
  - B. 63
  - C. 67
  - D. 64
- id: model-28
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 3. The original x of 8 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Geometric growth. R = x × 2^y. Correct x to 8 − 2 = 6. Then 6 × 2^3 = 48.
  concept: Geometric growth
  variant: true
  choices:
  - A. 49
  - B. 48
  - C. 18
  - D. 51
- id: model-29
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 7. The original x of 9 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Geometric growth. R = x × 2^y. Correct x to 9 − 2 = 7. Then 7 × 2^7 = 896.
  concept: Geometric growth
  variant: true
  choices:
  - A. 14
  - B. 1152
  - C. 895
  - D. 896
- id: model-30
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 9. The original x of 5 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Geometric growth. R = x × 2^y. Correct x to 5 − 2 = 3. Then 3 × 2^9 = 1536.
  concept: Geometric growth
  variant: true
  choices:
  - A. 12
  - B. 1540
  - C. 1536
  - D. 27
- id: model-31
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 8. The original x of 9 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1792'
  explanation: Geometric growth. R = x × 2^y. Correct x to 9 − 2 = 7. Then 7 × 2^8 = 1792.
  concept: Geometric growth
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 4. The original x of 4 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '32'
  explanation: Geometric growth. R = x × 2^y. Correct x to 4 − 2 = 2. Then 2 × 2^4 = 32.
  concept: Geometric growth
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 1. The original x of 8 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Geometric growth. R = x × 2^y. Correct x to 8 − 2 = 6. Then 6 × 2^1 = 12.
  concept: Geometric growth
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 8. The original x of 6 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1024'
  explanation: Geometric growth. R = x × 2^y. Correct x to 6 − 2 = 4. Then 4 × 2^8 = 1024.
  concept: Geometric growth
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. The recorded y is 2. The original x of 6 was two units too high. Use
    the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Geometric growth. R = x × 2^y. Correct x to 6 − 2 = 4. Then 4 × 2^2 = 16.
  concept: Geometric growth
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (9, 2) and B uses (7, 4) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '76'
  explanation: Geometric growth. R = x × 2^y. A gives 9 × 2^2 = 36. B gives 7 × 2^4 = 112. Subtract using unrounded values to obtain 76.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (2, 2) and B uses (1, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Geometric growth. R = x × 2^y. A gives 2 × 2^2 = 8. B gives 1 × 2^5 = 32. Subtract using unrounded values to obtain 24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (6, 5) and B uses (7, 2) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-164'
  explanation: Geometric growth. R = x × 2^y. A gives 6 × 2^5 = 192. B gives 7 × 2^2 = 28. Subtract using unrounded values to obtain -164.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (4, 5) and B uses (5, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1152'
  explanation: Geometric growth. R = x × 2^y. A gives 4 × 2^5 = 128. B gives 5 × 2^8 = 1280. Subtract using unrounded values to obtain 1152.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (5, 1) and B uses (4, 7) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '502'
  explanation: Geometric growth. R = x × 2^y. A gives 5 × 2^1 = 10. B gives 4 × 2^7 = 512. Subtract using unrounded values to obtain 502.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (8, 9) and B uses (6, 7) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3328'
  explanation: Geometric growth. R = x × 2^y. A gives 8 × 2^9 = 4096. B gives 6 × 2^7 = 768. Subtract using unrounded values to obtain -3328.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (7, 1) and B uses (5, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26'
  explanation: Geometric growth. R = x × 2^y. A gives 7 × 2^1 = 14. B gives 5 × 2^3 = 40. Subtract using unrounded values to obtain 26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (9, 8) and B uses (5, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2144'
  explanation: Geometric growth. R = x × 2^y. A gives 9 × 2^8 = 2304. B gives 5 × 2^5 = 160. Subtract using unrounded values to obtain -2144.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (3, 5) and B uses (7, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '128'
  explanation: Geometric growth. R = x × 2^y. A gives 3 × 2^5 = 96. B gives 7 × 2^5 = 224. Subtract using unrounded values to obtain 128.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (6, 2) and B uses (6, 9) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3048'
  explanation: Geometric growth. R = x × 2^y. A gives 6 × 2^2 = 24. B gives 6 × 2^9 = 3072. Subtract using unrounded values to obtain 3048.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (3, 6) and B uses (1, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '64'
  explanation: Geometric growth. R = x × 2^y. A gives 3 × 2^6 = 192. B gives 1 × 2^8 = 256. Subtract using unrounded values to obtain 64.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (2, 7) and B uses (1, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-248'
  explanation: Geometric growth. R = x × 2^y. A gives 2 × 2^7 = 256. B gives 1 × 2^3 = 8. Subtract using unrounded values to obtain -248.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (2, 6) and B uses (8, 2) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-96'
  explanation: Geometric growth. R = x × 2^y. A gives 2 × 2^6 = 128. B gives 8 × 2^2 = 32. Subtract using unrounded values to obtain -96.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (7, 4) and B uses (1, 4) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-96'
  explanation: Geometric growth. R = x × 2^y. A gives 7 × 2^4 = 112. B gives 1 × 2^4 = 16. Subtract using unrounded values to obtain -96.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (1, 5) and B uses (3, 2) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Geometric growth. R = x × 2^y. A gives 1 × 2^5 = 32. B gives 3 × 2^2 = 12. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (7, 2) and B uses (2, 3) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Geometric growth. R = x × 2^y. A gives 7 × 2^2 = 28. B gives 2 × 2^3 = 16. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (5, 8) and B uses (5, 4) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1200'
  explanation: Geometric growth. R = x × 2^y. A gives 5 × 2^8 = 1280. B gives 5 × 2^4 = 80. Subtract using unrounded values to obtain -1200.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (4, 7) and B uses (5, 6) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-192'
  explanation: Geometric growth. R = x × 2^y. A gives 4 × 2^7 = 512. B gives 5 × 2^6 = 320. Subtract using unrounded values to obtain -192.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (6, 7) and B uses (1, 9) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-256'
  explanation: Geometric growth. R = x × 2^y. A gives 6 × 2^7 = 768. B gives 1 × 2^9 = 512. Subtract using unrounded values to obtain -256.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (5, 3) and B uses (9, 5) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '248'
  explanation: Geometric growth. R = x × 2^y. A gives 5 × 2^3 = 40. B gives 9 × 2^5 = 288. Subtract using unrounded values to obtain 248.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (5, 5) and B uses (7, 9) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3424'
  explanation: Geometric growth. R = x × 2^y. A gives 5 × 2^5 = 160. B gives 7 × 2^9 = 3584. Subtract using unrounded values to obtain 3424.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (7, 5) and B uses (9, 1) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-206'
  explanation: Geometric growth. R = x × 2^y. A gives 7 × 2^5 = 224. B gives 9 × 2^1 = 18. Subtract using unrounded values to obtain -206.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (6, 9) and B uses (4, 6) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2816'
  explanation: Geometric growth. R = x × 2^y. A gives 6 × 2^9 = 3072. B gives 4 × 2^6 = 256. Subtract using unrounded values to obtain -2816.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (1, 8) and B uses (1, 1) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-254'
  explanation: Geometric growth. R = x × 2^y. A gives 1 × 2^8 = 256. B gives 1 × 2^1 = 2. Subtract using unrounded values to obtain -254.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (1, 3) and B uses (8, 4) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '120'
  explanation: Geometric growth. R = x × 2^y. A gives 1 × 2^3 = 8. B gives 8 × 2^4 = 128. Subtract using unrounded values to obtain 120.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (8, 2) and B uses (5, 7) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '608'
  explanation: Geometric growth. R = x × 2^y. A gives 8 × 2^2 = 32. B gives 5 × 2^7 = 640. Subtract using unrounded values to obtain 608.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (1, 4) and B uses (2, 1) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Geometric growth. R = x × 2^y. A gives 1 × 2^4 = 16. B gives 2 × 2^1 = 4. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (3, 2) and B uses (3, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '756'
  explanation: Geometric growth. R = x × 2^y. A gives 3 × 2^2 = 12. B gives 3 × 2^8 = 768. Subtract using unrounded values to obtain 756.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (2, 3) and B uses (2, 8) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '496'
  explanation: Geometric growth. R = x × 2^y. A gives 2 × 2^3 = 16. B gives 2 × 2^8 = 512. Subtract using unrounded values to obtain 496.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the final quantity after repeated doubling, find the signed change from A to B. x = initial quantity. y = complete doubling periods. A uses (5, 4) and B uses (4, 9) in
    (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1968'
  explanation: Geometric growth. R = x × 2^y. A gives 5 × 2^4 = 80. B gives 4 × 2^9 = 2048. Subtract using unrounded values to obtain 1968.
  concept: Change across cases
  variant: true
  type: identification
order: 18
track: BSIE
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.16-r3
curriculum_code: CHED CMO 96 s. 2017
semester: Flexible review
minutes: 25
prerequisites:
- general-math
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: Editorial build and structural checks only
sources:
- https://ched.gov.ph/wp-content/uploads/2018/04/CMO-96-s.-2017-BS-Industrial-Engineering.pdf
- https://qcu.edu.ph/academics/colleges-and-courses-offered/college-of-engineering/
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Expanded review and checks
---

## How the model works

The output of one period becomes the starting quantity of the next. Repeating a fixed multiplication leads to a power rather than a constant increment.

Use **Geometric growth** when the requested quantity is the final quantity after repeated doubling. x = initial quantity. y = complete doubling periods. Recall the meaning of {{Growth factor|Ratio of successive quantities at equal time intervals}} before using the model.

## Reasoning beyond the formula

For a fixed factor r applied n times to an initial quantity A, the final quantity is A times r to the power n. Compare successive ratios to distinguish geometric growth from constant additions.

## Compare two decisions

With x = 6 and y = 3, the calculation gives `6 × 2^3 = 48`. Hold y at 3 and raise x to 7. The result becomes `7 × 2^3 = 56`. The change attributable to this one input under the stated model is **8**. If both inputs vary at once, this comparison no longer isolates x.

## Trap to avoid

The initial observation is period zero. Counting it as a doubling creates a factor-of-two error.

## Independent check

Use x = 8 and y = 4, then exchange the two values. Predict whether the result changes before calculating.

- First case gives `8 × 2^4 = 128`.
- Exchanged values give `4 × 2^8 = 1024`.
- The result changes. Keep each value attached to the correct label.

Round once at the end of a calculation. Report the requested unit in written work. For the numerical drills enter the number alone.

## Test the assumption

An initial quantity of 12 triples every period. After how many full periods will it first exceed 300?

Before looking at the worked solution, explain why the following distinction matters. Count complete periods beginning at zero.
