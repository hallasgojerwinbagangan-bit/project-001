---
id: precalculus
title: Pre-Calculus · Circles and coordinate geometry
subject: STEM
pillar: academics
summary: A circle fixes distance from a center. Subtract the center coordinates before using perpendicular offsets to form a right triangle.
objectives:
- Complete two squares and decide whether a proposed line crosses the circle.
- Calculate the radius squared for a circle through this point.
formulas:
- name: Circle equation
  expr: R = x^2+y^2
  when: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Locus
  definition: Set of points satisfying a geometric condition.
- term: Center
  definition: Point at equal distance from every point on a circle.
- term: Radius
  definition: Distance from center to circumference.
- term: Chord
  definition: Segment joining two points on a circle.
- term: Secant
  definition: A line crossing the circle at two distinct points.
- term: Tangent
  definition: A line meeting a circle at one point and perpendicular to the radius there.
worked_problems:
- id: case-1
  problem: Find the radius squared for a circle through this point. Horizontal offset = 6. Vertical offset = 3.
  given: x = 6, y = 3
  required: radius squared for a circle through this point
  steps:
  - A circle fixes distance from a center. Subtract the center coordinates before using perpendicular offsets to form a right triangle.
  - x = horizontal offset. y = vertical offset.
  - Substitute into R = x^2+y^2.
  - Calculate R = 6^2+3^2 = 45.
  answer: '45'
  common_mistakes: In (u−h)²+(v−k)²=r² the center is (h,k). Read the signs inside the parentheses carefully.
- id: case-2
  problem: Find the radius squared for a circle through this point. Horizontal offset = 4. Vertical offset = 5.
  given: x = 4, y = 5
  required: radius squared for a circle through this point
  steps:
  - A circle fixes distance from a center. Subtract the center coordinates before using perpendicular offsets to form a right triangle.
  - x = horizontal offset. y = vertical offset.
  - Substitute into R = x^2+y^2.
  - Calculate R = 4^2+5^2 = 41.
  - Check against the first case. The signed change is 41 − (45) = -4.
  answer: '41'
  common_mistakes: In (u−h)²+(v−k)²=r² the center is (h,k). Read the signs inside the parentheses carefully.
- id: case-9
  problem: Find the radius of the circle u² + v² − 6u + 4v − 12 = 0.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Move the constant and group u and v terms.
  - Complete the squares by adding 9 and 4 on both sides.
  - The equation becomes (u−3)² + (v+2)² = 25. Take the positive root.
  answer: '5'
  common_mistakes: The constant after completion is the radius squared.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Find the radius of the circle u² + v² − 6u + 4v − 12 = 0. Give a number only.
  answer: '5'
  explanation: Move the constant and group u and v terms. Complete the squares by adding 9 and 4 on both sides. The equation becomes (u−3)² + (v+2)² = 25. Take the positive
    root. The constant after completion is the radius squared.
  variant: true
  concept: Pre-Calculus
- id: model-1
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 7 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. 7^2+5^2 = 74
  concept: Circle equation
  variant: true
  choices:
  - A. 77
  - B. 74
  - C. 78
  - D. 73
- id: model-2
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 6 and y = 1. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Circle equation. R = x^2+y^2. 6^2+1^2 = 37
  concept: Circle equation
  variant: true
  choices:
  - A. 37
  - B. 6
  - C. 39
  - D. 40
- id: model-3
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 9 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Circle equation. R = x^2+y^2. 9^2+6^2 = 117
  concept: Circle equation
  variant: true
  choices:
  - A. 15
  - B. 118
  - C. 117
  - D. 116
- id: model-4
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 8 and y = 4. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. 8^2+4^2 = 80
  concept: Circle equation
  variant: true
  choices:
  - A. 116
  - B. 80
  - C. 81
  - D. 82
- id: model-5
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 5 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. 5^2+8^2 = 89
  concept: Circle equation
  variant: true
  choices:
  - A. 13
  - B. 89
  - C. 93
  - D. 40
- id: model-6
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 4 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. 4^2+6^2 = 52
  concept: Circle equation
  variant: true
  choices:
  - A. 54
  - B. 52
  - C. 51
  - D. 55
- id: model-7
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 1 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Circle equation. R = x^2+y^2. 1^2+6^2 = 37
  concept: Circle equation
  variant: true
  choices:
  - A. 39
  - B. 40
  - C. 37
  - D. 38
- id: model-8
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 8 and y = 3. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. 8^2+3^2 = 73
  concept: Circle equation
  variant: true
  choices:
  - A. 109
  - B. 76
  - C. 77
  - D. 73
- id: model-9
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 5 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. 5^2+5^2 = 50
  concept: Circle equation
  variant: true
  choices:
  - A. 51
  - B. 25
  - C. 74
  - D. 50
- id: model-10
  difficulty: easy
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. Use x = 6 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. 6^2+6^2 = 72
  concept: Circle equation
  variant: true
  choices:
  - A. 12
  - B. 76
  - C. 73
  - D. 72
- id: model-11
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 9. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Circle equation. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+9^2 = 90.
  concept: Circle equation
  variant: true
  choices:
  - A. 94
  - B. 106
  - C. 90
  - D. 89
- id: model-12
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 9. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Circle equation. R = x^2+y^2. Correct x to 7 − 2 = 5. Then 5^2+9^2 = 106.
  concept: Circle equation
  variant: true
  choices:
  - A. 106
  - B. 108
  - C. 45
  - D. 110
- id: model-13
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 1. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Circle equation. R = x^2+y^2. Correct x to 11 − 2 = 9. Then 9^2+1^2 = 82.
  concept: Circle equation
  variant: true
  choices:
  - A. 85
  - B. 86
  - C. 82
  - D. 122
- id: model-14
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 9. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. Correct x to 10 − 2 = 8. Then 8^2+9^2 = 145.
  concept: Circle equation
  variant: true
  choices:
  - A. 148
  - B. 17
  - C. 144
  - D. 145
- id: model-15
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 1. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+1^2 = 10.
  concept: Circle equation
  variant: true
  choices:
  - A. 9
  - B. 26
  - C. 11
  - D. 10
- id: model-16
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 7. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. Correct x to 10 − 2 = 8. Then 8^2+7^2 = 113.
  concept: Circle equation
  variant: true
  choices:
  - A. 56
  - B. 117
  - C. 115
  - D. 113
- id: model-17
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 9. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+9^2 = 97.
  concept: Circle equation
  variant: true
  choices:
  - A. 99
  - B. 97
  - C. 36
  - D. 100
- id: model-18
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 8. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. Correct x to 11 − 2 = 9. Then 9^2+8^2 = 145.
  concept: Circle equation
  variant: true
  choices:
  - A. 148
  - B. 149
  - C. 17
  - D. 145
- id: model-19
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 1. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. Correct x to 3 − 2 = 1. Then 1^2+1^2 = 2.
  concept: Circle equation
  variant: true
  choices:
  - A. 6
  - B. 1
  - C. 4
  - D. 2
- id: model-20
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 7. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. Correct x to 8 − 2 = 6. Then 6^2+7^2 = 85.
  concept: Circle equation
  variant: true
  choices:
  - A. 13
  - B. 85
  - C. 84
  - D. 86
- id: model-21
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 3. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Circle equation. R = x^2+y^2. Correct x to 3 − 2 = 1. Then 1^2+3^2 = 10.
  concept: Circle equation
  variant: true
  choices:
  - A. 10
  - B. 11
  - C. 14
  - D. 3
- id: model-22
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 7. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. Correct x to 7 − 2 = 5. Then 5^2+7^2 = 74.
  concept: Circle equation
  variant: true
  choices:
  - A. 76
  - B. 74
  - C. 12
  - D. 75
- id: model-23
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 5. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Circle equation. R = x^2+y^2. Correct x to 10 − 2 = 8. Then 8^2+5^2 = 89.
  concept: Circle equation
  variant: true
  choices:
  - A. 13
  - B. 90
  - C. 89
  - D. 88
- id: model-24
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 5. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Circle equation. R = x^2+y^2. Correct x to 11 − 2 = 9. Then 9^2+5^2 = 106.
  concept: Circle equation
  variant: true
  choices:
  - A. 14
  - B. 110
  - C. 106
  - D. 107
- id: model-25
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 3. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. Correct x to 9 − 2 = 7. Then 7^2+3^2 = 58.
  concept: Circle equation
  variant: true
  choices:
  - A. 59
  - B. 60
  - C. 90
  - D. 58
- id: model-26
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 3. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Circle equation. R = x^2+y^2. Correct x to 7 − 2 = 5. Then 5^2+3^2 = 34.
  concept: Circle equation
  variant: true
  choices:
  - A. 34
  - B. 37
  - C. 36
  - D. 15
- id: model-27
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 6. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Circle equation. R = x^2+y^2. Correct x to 4 − 2 = 2. Then 2^2+6^2 = 40.
  concept: Circle equation
  variant: true
  choices:
  - A. 44
  - B. 41
  - C. 52
  - D. 40
- id: model-28
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 2. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Circle equation. R = x^2+y^2. Correct x to 10 − 2 = 8. Then 8^2+2^2 = 68.
  concept: Circle equation
  variant: true
  choices:
  - A. 72
  - B. 10
  - C. 68
  - D. 16
- id: model-29
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 4. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Circle equation. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+4^2 = 32.
  concept: Circle equation
  variant: true
  choices:
  - A. 32
  - B. 31
  - C. 36
  - D. 33
- id: model-30
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 7. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Circle equation. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+7^2 = 58.
  concept: Circle equation
  variant: true
  choices:
  - A. 57
  - B. 58
  - C. 59
  - D. 62
- id: model-31
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 4. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '65'
  explanation: Circle equation. R = x^2+y^2. Correct x to 9 − 2 = 7. Then 7^2+4^2 = 65.
  concept: Circle equation
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 8. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '80'
  explanation: Circle equation. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+8^2 = 80.
  concept: Circle equation
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 4. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '41'
  explanation: Circle equation. R = x^2+y^2. Correct x to 7 − 2 = 5. Then 5^2+4^2 = 41.
  concept: Circle equation
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 2. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '13'
  explanation: Circle equation. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+2^2 = 13.
  concept: Circle equation
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset. The recorded y is 9. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '117'
  explanation: Circle equation. R = x^2+y^2. Correct x to 8 − 2 = 6. Then 6^2+9^2 = 117.
  concept: Circle equation
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (2, 1) and B uses
    (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Circle equation. R = x^2+y^2. A gives 2^2+1^2 = 5. B gives 3^2+5^2 = 34. Subtract using unrounded values to obtain 29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (2, 8) and B uses
    (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Circle equation. R = x^2+y^2. A gives 2^2+8^2 = 68. B gives 3^2+8^2 = 73. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (1, 2) and B uses
    (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '47'
  explanation: Circle equation. R = x^2+y^2. A gives 1^2+2^2 = 5. B gives 6^2+4^2 = 52. Subtract using unrounded values to obtain 47.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (8, 1) and B uses
    (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Circle equation. R = x^2+y^2. A gives 8^2+1^2 = 65. B gives 6^2+5^2 = 61. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (4, 7) and B uses
    (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '63'
  explanation: Circle equation. R = x^2+y^2. A gives 4^2+7^2 = 65. B gives 8^2+8^2 = 128. Subtract using unrounded values to obtain 63.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (9, 3) and B uses
    (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-45'
  explanation: Circle equation. R = x^2+y^2. A gives 9^2+3^2 = 90. B gives 3^2+6^2 = 45. Subtract using unrounded values to obtain -45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (1, 8) and B uses
    (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Circle equation. R = x^2+y^2. A gives 1^2+8^2 = 65. B gives 9^2+2^2 = 85. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (7, 9) and B uses
    (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-113'
  explanation: Circle equation. R = x^2+y^2. A gives 7^2+9^2 = 130. B gives 1^2+4^2 = 17. Subtract using unrounded values to obtain -113.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (8, 6) and B uses
    (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-39'
  explanation: Circle equation. R = x^2+y^2. A gives 8^2+6^2 = 100. B gives 5^2+6^2 = 61. Subtract using unrounded values to obtain -39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (7, 1) and B uses
    (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '80'
  explanation: Circle equation. R = x^2+y^2. A gives 7^2+1^2 = 50. B gives 9^2+7^2 = 130. Subtract using unrounded values to obtain 80.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (7, 8) and B uses
    (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-93'
  explanation: Circle equation. R = x^2+y^2. A gives 7^2+8^2 = 113. B gives 4^2+2^2 = 20. Subtract using unrounded values to obtain -93.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (6, 2) and B uses
    (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-23'
  explanation: Circle equation. R = x^2+y^2. A gives 6^2+2^2 = 40. B gives 4^2+1^2 = 17. Subtract using unrounded values to obtain -23.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (6, 8) and B uses
    (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '62'
  explanation: Circle equation. R = x^2+y^2. A gives 6^2+8^2 = 100. B gives 9^2+9^2 = 162. Subtract using unrounded values to obtain 62.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (3, 5) and B uses
    (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21'
  explanation: Circle equation. R = x^2+y^2. A gives 3^2+5^2 = 34. B gives 2^2+3^2 = 13. Subtract using unrounded values to obtain -21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (3, 8) and B uses
    (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-48'
  explanation: Circle equation. R = x^2+y^2. A gives 3^2+8^2 = 73. B gives 4^2+3^2 = 25. Subtract using unrounded values to obtain -48.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (6, 4) and B uses
    (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26'
  explanation: Circle equation. R = x^2+y^2. A gives 6^2+4^2 = 52. B gives 5^2+1^2 = 26. Subtract using unrounded values to obtain -26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (6, 5) and B uses
    (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Circle equation. R = x^2+y^2. A gives 6^2+5^2 = 61. B gives 4^2+5^2 = 41. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (8, 8) and B uses
    (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-120'
  explanation: Circle equation. R = x^2+y^2. A gives 8^2+8^2 = 128. B gives 2^2+2^2 = 8. Subtract using unrounded values to obtain -120.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (3, 6) and B uses
    (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '53'
  explanation: Circle equation. R = x^2+y^2. A gives 3^2+6^2 = 45. B gives 7^2+7^2 = 98. Subtract using unrounded values to obtain 53.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (9, 2) and B uses
    (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-59'
  explanation: Circle equation. R = x^2+y^2. A gives 9^2+2^2 = 85. B gives 1^2+5^2 = 26. Subtract using unrounded values to obtain -59.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (1, 4) and B uses
    (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '68'
  explanation: Circle equation. R = x^2+y^2. A gives 1^2+4^2 = 17. B gives 2^2+9^2 = 85. Subtract using unrounded values to obtain 68.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (5, 6) and B uses
    (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Circle equation. R = x^2+y^2. A gives 5^2+6^2 = 61. B gives 6^2+3^2 = 45. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (9, 7) and B uses
    (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-112'
  explanation: Circle equation. R = x^2+y^2. A gives 9^2+7^2 = 130. B gives 3^2+3^2 = 18. Subtract using unrounded values to obtain -112.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (4, 2) and B uses
    (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Circle equation. R = x^2+y^2. A gives 4^2+2^2 = 20. B gives 1^2+7^2 = 50. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (4, 1) and B uses
    (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '36'
  explanation: Circle equation. R = x^2+y^2. A gives 4^2+1^2 = 17. B gives 7^2+2^2 = 53. Subtract using unrounded values to obtain 36.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (9, 9) and B uses
    (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-77'
  explanation: Circle equation. R = x^2+y^2. A gives 9^2+9^2 = 162. B gives 7^2+6^2 = 85. Subtract using unrounded values to obtain -77.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (2, 3) and B uses
    (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Circle equation. R = x^2+y^2. A gives 2^2+3^2 = 13. B gives 2^2+7^2 = 53. Subtract using unrounded values to obtain 40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (4, 3) and B uses
    (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Circle equation. R = x^2+y^2. A gives 4^2+3^2 = 25. B gives 5^2+2^2 = 29. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (5, 1) and B uses
    (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Circle equation. R = x^2+y^2. A gives 5^2+1^2 = 26. B gives 2^2+4^2 = 20. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the radius squared for a circle through this point, find the signed change from A to B. x = horizontal offset. y = vertical offset. A uses (4, 5) and B uses
    (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '56'
  explanation: Circle equation. R = x^2+y^2. A gives 4^2+5^2 = 41. B gives 9^2+4^2 = 97. Subtract using unrounded values to obtain 56.
  concept: Change across cases
  variant: true
  type: identification
order: 6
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
- math-trigonometry
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Recover the center from an expanded equation

Start with x² + y² − 6x + 4y − 12 = 0. Move 12 to the right. Add 9 to complete the x square and 4 to complete the y square on both sides. The result is (x − 3)² + (y + 2)² = 25. The center is (3, −2) and the radius is five.

The horizontal line y = 2 lies four units above the center. Substitution leaves (x − 3)² = 9, so the two intersections have x equal to zero and six. Raise the line to y = 3 and the remaining square equals zero. A further rise would require a negative square, giving no real intersection.

For center (h,k), subtract h from the horizontal coordinate and k from the vertical coordinate. Completing the square exposes both offsets even when the original equation is expanded.

## Circle equation · locus

{{Locus|Set of points satisfying a geometric condition}}. Find the radius squared for a circle through this point. x = horizontal offset. y = vertical offset.

With x = 6 and y = 3, the calculation gives `6^2+3^2 = 45`. Hold y at 3 and raise x to 7. The result becomes `7^2+3^2 = 58`. The change attributable to this one input under the stated model is **13**.

In (u−h)²+(v−k)²=r² the center is (h,k). Read the signs inside the parentheses carefully.

Find the radius of the circle u² + v² − 6u + 4v − 12 = 0.

Move the constant and group u and v terms. Complete the squares by adding 9 and 4 on both sides. The equation becomes (u−3)² + (v+2)² = 25. Take the positive root. The constant after completion is the radius squared.
