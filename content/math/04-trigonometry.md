---
id: math-trigonometry
subject: Mathematics
title: Trigonometry - Right Triangles and Identities
summary: Apply right-triangle trigonometric ratios, special triangle values, and core Pythagorean and co-function identities to solve geometric and physical problems. The square
  built on the longest side has the same area as the squares built on the perpendicular legs together. Use this model to find the squared hypotenuse in cm².
objectives:
- Use SOH-CAH-TOA ratios to find missing sides and angles in right triangles.
- Recall exact trigonometric values for 30, 45, and 60 degrees.
- Recover a height from two angles of elevation and test whether the geometry supports the result.
prerequisites:
- math-functions
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Tangent ratio
  expr: tan(theta) = opposite / adjacent = sin(theta) / cos(theta)
  when: Use to relate opposite and adjacent legs or to compute slope angles.
- name: Pythagorean identity
  expr: sin^2(theta) + cos^2(theta) = 1
  when: Use to find cosine from sine (or vice versa) and to simplify trigonometric expressions.
- name: Complementary angle identity
  expr: sin(90 - theta) = cos(theta)
  when: Use in right triangles or whenever angles are complementary.
- name: Pythagorean identity
  expr: R = x^2+y^2
  when: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Hypotenuse
  definition: The longest side of a right triangle, located opposite the 90-degree angle.
- term: SOH-CAH-TOA
  definition: 'The mnemonic for right-triangle ratios: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent.'
- term: Pythagorean identity
  definition: The fundamental equation sin^2(theta) + cos^2(theta) = 1 that holds for every angle theta.
- term: Angle of elevation
  definition: The angle measured upward from the horizontal line of sight to an object above.
- term: Squared length
  definition: Product of a length with itself.
- term: Reference angle
  definition: The acute angle made by a non-axis terminal ray with the horizontal axis. It determines magnitudes while the quadrant determines signs.
- term: Angle of depression
  definition: Angle measured downward from a horizontal line through the observer to the line of sight. Parallel horizontal lines explain its relationship to elevation.
- term: Identity domain
  definition: The angles at which every expression being compared is defined. Cancellation cannot supply a missing value in an original quotient.
quiz:
- id: q1
  difficulty: easy
  question: In a right triangle, the side opposite angle theta is 3 and the adjacent side is 4. What is sin(theta) if the hypotenuse is 5?
  choices:
  - A. 3/5
  - B. 4/5
  - C. 3/4
  - D. 5/3
  answer: A
  explanation: 'A is correct because sin(theta) = opposite / hypotenuse = 3/5. B is cos(theta) = adjacent / hypotenuse. C is tan(theta) = opposite / adjacent. D is the reciprocal
    of sin(theta), which is cosecant, not sine.

    '
- id: q2
  difficulty: easy
  question: What is the exact value of sin(30 degrees)?
  choices:
  - A. 1/2
  - B. sqrt(2)/2
  - C. sqrt(3)/2
  - D. 1
  answer: A
  explanation: 'A is correct because sin(30) = 1/2 in a 30-60-90 triangle. B is sin(45). C is sin(60). D is sin(90).

    '
- id: q3
  difficulty: medium
  question: If sin(theta) = 3/5 and theta is acute, what is cos(theta)?
  choices:
  - A. 4/5
  - B. 3/4
  - C. 2/5
  - D. 5/4
  answer: A
  explanation: 'A is correct because sin^2(theta) + cos^2(theta) = 1 gives (9/25) + cos^2(theta) = 1, so cos^2(theta) = 16/25 and cos(theta) = 4/5 since theta is acute. B computes
    tan(theta) = (3/5)/(4/5) = 3/4. C subtracts 3/5 from 1 linearly instead of using squares. D exceeds 1, which is impossible for cosine.

    '
- id: q4
  difficulty: medium
  question: Simplify (1 - cos^2(theta)) / sin(theta) for sin(theta) != 0.
  choices:
  - A. sin(theta)
  - B. cos(theta)
  - C. tan(theta)
  - D. 1
  answer: A
  explanation: 'A is correct because 1 - cos^2(theta) = sin^2(theta) by the Pythagorean identity, and sin^2(theta)/sin(theta) = sin(theta). B confuses the rearrangement of
    the identity. C forgets to divide by sin(theta). D assumes the numerator and denominator are identical.

    '
- id: q5
  difficulty: medium
  question: A 30-60-90 right triangle has a hypotenuse of 10. What is the length of the side opposite the 30-degree angle?
  choices:
  - A. 5
  - B. 5*sqrt(3)
  - C. 10*sqrt(3)
  - D. 10
  answer: A
  explanation: 'A is correct because in a 30-60-90 triangle, the side opposite 30 degrees is half the hypotenuse: 10/2 = 5. B is the side opposite 60 degrees (5*sqrt(3)). C
    wrongly multiplies by sqrt(3). D is the hypotenuse itself.

    '
- id: q6
  difficulty: hard
  question: From a point 20 meters from the base of a vertical pole, the angle of elevation to the top of the pole is 45 degrees. How tall is the pole?
  choices:
  - A. 20 meters
  - B. 10 meters
  - C. 20*sqrt(2) meters
  - D. 20*sqrt(3) meters
  answer: A
  explanation: 'A is correct because tan(45) = opposite / adjacent = height / 20, and tan(45) = 1, so height = 20 meters. B wrongly halves the distance. C multiplies by sqrt(2)
    as if it were a 45-45-90 hypotenuse relation. D confuses tan(45) with tan(60).

    '
- id: model-1
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 8 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Pythagorean identity. R = x^2+y^2. 8^2+8^2 = 128
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 131
  - B. 128
  - C. 127
  - D. 64
- id: model-2
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 3 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. 3^2+9^2 = 90
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 93
  - B. 27
  - C. 90
  - D. 106
- id: model-3
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 6 and y = 7. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Pythagorean identity. R = x^2+y^2. 6^2+7^2 = 85
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 85
  - B. 113
  - C. 87
  - D. 13
- id: model-4
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 4 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Pythagorean identity. R = x^2+y^2. 4^2+8^2 = 80
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 84
  - B. 80
  - C. 82
  - D. 83
- id: model-5
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 9 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. 9^2+1^2 = 82
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 9
  - B. 86
  - C. 82
  - D. 83
- id: model-6
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 5 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. 5^2+8^2 = 89
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 13
  - B. 88
  - C. 89
  - D. 92
- id: model-7
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 6 and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Pythagorean identity. R = x^2+y^2. 6^2+3^2 = 45
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 45
  - B. 44
  - C. 73
  - D. 48
- id: model-8
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 7 and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. 7^2+4^2 = 65
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 28
  - B. 11
  - C. 65
  - D. 97
- id: model-9
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 2 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. 2^2+8^2 = 68
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 70
  - B. 67
  - C. 68
  - D. 72
- id: model-10
  difficulty: easy
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. Use x = 5 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Pythagorean identity. R = x^2+y^2. 5^2+1^2 = 26
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 28
  - B. 30
  - C. 25
  - D. 26
- id: model-11
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 8. The original x of 8 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: A
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 8 − 2 = 6. Then 6^2+8^2 = 100.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 100
  - B. 101
  - C. 48
  - D. 103
- id: model-12
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 9. The original x of 6 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: D
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+9^2 = 97.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 100
  - B. 99
  - C. 101
  - D. 97
- id: model-13
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 5. The original x of 7 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 7 − 2 = 5. Then 5^2+5^2 = 50.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 54
  - B. 74
  - C. 50
  - D. 25
- id: model-14
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 6. The original x of 9 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 9 − 2 = 7. Then 7^2+6^2 = 85.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 89
  - B. 42
  - C. 85
  - D. 13
- id: model-15
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 5. The original x of 9 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 9 − 2 = 7. Then 7^2+5^2 = 74.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 35
  - B. 75
  - C. 74
  - D. 77
- id: model-16
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 7. The original x of 6 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: D
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+7^2 = 65.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 67
  - B. 85
  - C. 28
  - D. 65
- id: model-17
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 5. The original x of 5 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+5^2 = 34.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 36
  - B. 33
  - C. 34
  - D. 50
- id: model-18
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 4. The original x of 11 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 11 − 2 = 9. Then 9^2+4^2 = 97.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 99
  - B. 100
  - C. 97
  - D. 96
- id: model-19
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 7. The original x of 9 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: B
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 9 − 2 = 7. Then 7^2+7^2 = 98.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 14
  - B. 98
  - C. 49
  - D. 97
- id: model-20
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 8. The original x of 9 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: D
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 9 − 2 = 7. Then 7^2+8^2 = 113.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 116
  - B. 15
  - C. 56
  - D. 113
- id: model-21
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 5. The original x of 10 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 10 − 2 = 8. Then 8^2+5^2 = 89.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 88
  - B. 13
  - C. 89
  - D. 40
- id: model-22
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 2. The original x of 6 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: B
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+2^2 = 20.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 24
  - B. 20
  - C. 21
  - D. 23
- id: model-23
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 3. The original x of 5 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: D
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+3^2 = 18.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 21
  - B. 20
  - C. 6
  - D. 18
- id: model-24
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 4. The original x of 4 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 4 − 2 = 2. Then 2^2+4^2 = 20.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 22
  - B. 23
  - C. 20
  - D. 6
- id: model-25
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 6. The original x of 5 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+6^2 = 45.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 47
  - B. 49
  - C. 45
  - D. 18
- id: model-26
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 6. The original x of 10 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: C
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 10 − 2 = 8. Then 8^2+6^2 = 100.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 14
  - B. 99
  - C. 100
  - D. 103
- id: model-27
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 5. The original x of 8 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: D
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 8 − 2 = 6. Then 6^2+5^2 = 61.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 65
  - B. 63
  - C. 60
  - D. 61
- id: model-28
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 1. The original x of 4 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: B
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 4 − 2 = 2. Then 2^2+1^2 = 5.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 4
  - B. 5
  - C. 8
  - D. 7
- id: model-29
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 1. The original x of 5 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: A
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 5 − 2 = 3. Then 3^2+1^2 = 10.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 10
  - B. 4
  - C. 3
  - D. 9
- id: model-30
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 1. The original x of 10 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: A
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 10 − 2 = 8. Then 8^2+1^2 = 65.
  concept: Pythagorean identity
  variant: true
  choices:
  - A. 65
  - B. 101
  - C. 8
  - D. 67
- id: model-31
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 9. The original x of 7 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: '106'
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 7 − 2 = 5. Then 5^2+9^2 = 106.
  concept: Pythagorean identity
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 6. The original x of 6 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: '52'
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+6^2 = 52.
  concept: Pythagorean identity
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 6. The original x of 3 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: '37'
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 3 − 2 = 1. Then 1^2+6^2 = 37.
  concept: Pythagorean identity
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 2. The original x of 3 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 3 − 2 = 1. Then 1^2+2^2 = 5.
  concept: Pythagorean identity
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the squared hypotenuse in cm². x = leg in cm. y = leg in cm. The recorded y is 4. The original x of 6 was two units too high. Use the corrected x. Give the
    number only, rounded to three decimal places if needed.
  answer: '32'
  explanation: Pythagorean identity. R = x^2+y^2. Correct x to 6 − 2 = 4. Then 4^2+4^2 = 32.
  concept: Pythagorean identity
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (2, 3) and B uses (9, 2) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '72'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 2^2+3^2 = 13. B gives 9^2+2^2 = 85. Subtract using unrounded values to obtain 72.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (8, 2) and B uses (2, 2) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-60'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 8^2+2^2 = 68. B gives 2^2+2^2 = 8. Subtract using unrounded values to obtain -60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (1, 8) and B uses (3, 2) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-52'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 1^2+8^2 = 65. B gives 3^2+2^2 = 13. Subtract using unrounded values to obtain -52.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (5, 2) and B uses (9, 6) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '88'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 5^2+2^2 = 29. B gives 9^2+6^2 = 117. Subtract using unrounded values to obtain 88.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (8, 3) and B uses (2, 9) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 8^2+3^2 = 73. B gives 2^2+9^2 = 85. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (6, 4) and B uses (1, 5) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 6^2+4^2 = 52. B gives 1^2+5^2 = 26. Subtract using unrounded values to obtain -26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (5, 4) and B uses (9, 5) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '65'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 5^2+4^2 = 41. B gives 9^2+5^2 = 106. Subtract using unrounded values to obtain 65.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (7, 9) and B uses (6, 1) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-93'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 7^2+9^2 = 130. B gives 6^2+1^2 = 37. Subtract using unrounded values to obtain -93.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (9, 3) and B uses (1, 9) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 9^2+3^2 = 90. B gives 1^2+9^2 = 82. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (9, 7) and B uses (8, 4) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-50'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 9^2+7^2 = 130. B gives 8^2+4^2 = 80. Subtract using unrounded values to obtain -50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (6, 2) and B uses (5, 6) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '21'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 6^2+2^2 = 40. B gives 5^2+6^2 = 61. Subtract using unrounded values to obtain 21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (9, 9) and B uses (1, 4) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-145'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 9^2+9^2 = 162. B gives 1^2+4^2 = 17. Subtract using unrounded values to obtain -145.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (4, 1) and B uses (3, 4) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 4^2+1^2 = 17. B gives 3^2+4^2 = 25. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (9, 2) and B uses (8, 9) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 9^2+2^2 = 85. B gives 8^2+9^2 = 145. Subtract using unrounded values to obtain 60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (2, 2) and B uses (8, 7) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '105'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 2^2+2^2 = 8. B gives 8^2+7^2 = 113. Subtract using unrounded values to obtain 105.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (3, 2) and B uses (7, 3) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '45'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 3^2+2^2 = 13. B gives 7^2+3^2 = 58. Subtract using unrounded values to obtain 45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (9, 6) and B uses (2, 7) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-64'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 9^2+6^2 = 117. B gives 2^2+7^2 = 53. Subtract using unrounded values to obtain -64.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (2, 9) and B uses (4, 5) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-44'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 2^2+9^2 = 85. B gives 4^2+5^2 = 41. Subtract using unrounded values to obtain -44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (1, 5) and B uses (1, 1) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-24'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 1^2+5^2 = 26. B gives 1^2+1^2 = 2. Subtract using unrounded values to obtain -24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (9, 5) and B uses (7, 1) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-56'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 9^2+5^2 = 106. B gives 7^2+1^2 = 50. Subtract using unrounded values to obtain -56.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (6, 1) and B uses (1, 7) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '13'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 6^2+1^2 = 37. B gives 1^2+7^2 = 50. Subtract using unrounded values to obtain 13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (1, 9) and B uses (9, 8) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '63'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 1^2+9^2 = 82. B gives 9^2+8^2 = 145. Subtract using unrounded values to obtain 63.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (8, 4) and B uses (3, 8) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 8^2+4^2 = 80. B gives 3^2+8^2 = 73. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (5, 6) and B uses (7, 2) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 5^2+6^2 = 61. B gives 7^2+2^2 = 53. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (1, 4) and B uses (2, 6) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '23'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 1^2+4^2 = 17. B gives 2^2+6^2 = 40. Subtract using unrounded values to obtain 23.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (3, 4) and B uses (6, 9) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '92'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 3^2+4^2 = 25. B gives 6^2+9^2 = 117. Subtract using unrounded values to obtain 92.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (8, 9) and B uses (6, 6) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-73'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 8^2+9^2 = 145. B gives 6^2+6^2 = 72. Subtract using unrounded values to obtain -73.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (8, 7) and B uses (5, 7) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-39'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 8^2+7^2 = 113. B gives 5^2+7^2 = 74. Subtract using unrounded values to obtain -39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (7, 3) and B uses (4, 3) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-33'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 7^2+3^2 = 58. B gives 4^2+3^2 = 25. Subtract using unrounded values to obtain -33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the squared hypotenuse in cm², find the signed change from A to B. x = leg in cm. y = leg in cm. A uses (2, 7) and B uses (1, 3) in (x, y) order. Subtract A
    from B. Give the number only, rounded to three decimal places if needed.
  answer: '-43'
  explanation: Pythagorean identity. R = x^2+y^2. A gives 2^2+7^2 = 53. B gives 1^2+3^2 = 10. Subtract using unrounded values to obtain -43.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: Given sin(theta) = 5/13 and theta is in Quadrant I, find cos(theta) and tan(theta).
  given: sin(theta) = 5/13, theta in Quadrant I
  required: cos(theta) and tan(theta)
  steps:
  - 'Apply the Pythagorean identity: sin^2(theta) + cos^2(theta) = 1.'
  - 'Substitute sin(theta): (5/13)^2 + cos^2(theta) = 1, so 25/169 + cos^2(theta) = 1.'
  - 'Subtract: cos^2(theta) = 144/169.'
  - 'Take the positive square root because theta is in Quadrant I: cos(theta) = 12/13.'
  - Compute tan(theta) = sin(theta) / cos(theta) = (5/13) / (12/13) = 5/12.
  answer: cos(theta) = 12/13, tan(theta) = 5/12
  common_mistakes: 'Forgetting the sign restriction from the quadrant, or taking the square root of the denominator incorrectly (e.g., writing 12/13 as 144/169).

    '
- id: w2
  problem: A 12-meter ladder leans against a vertical wall, making a 60-degree angle with the ground. How high up the wall does the ladder reach?
  given: Ladder length = 12 m, angle with ground = 60 degrees
  required: Height reached on the wall
  steps:
  - The ladder is the hypotenuse and the wall height is opposite the 60-degree angle.
  - 'Use sine: sin(60) = opposite / hypotenuse = h / 12.'
  - 'Substitute the exact value sin(60) = sqrt(3)/2: sqrt(3)/2 = h / 12.'
  - 'Multiply both sides by 12: h = 12*sqrt(3)/2 = 6*sqrt(3) meters.'
  answer: 6*sqrt(3) meters (approximately 10.39 m)
  common_mistakes: 'Using cosine instead of sine, which gives the distance from the wall rather than the height, or using sin(60) = 1/2 (which is sin(30)).

    '
- id: case-1
  problem: Find the squared hypotenuse in cm². Leg in cm = 6. Leg in cm = 3.
  given: x = 6, y = 3
  required: squared hypotenuse in cm²
  steps:
  - The square built on the longest side has the same area as the squares built on the perpendicular legs together.
  - x = leg in cm. y = leg in cm.
  - Substitute into R = x^2+y^2.
  - Calculate R = 6^2+3^2 = 45.
  answer: '45'
  common_mistakes: The output is an area. Take the positive square root only for a length.
- id: case-2
  problem: Find the squared hypotenuse in cm². Leg in cm = 4. Leg in cm = 5.
  given: x = 4, y = 5
  required: squared hypotenuse in cm²
  steps:
  - The square built on the longest side has the same area as the squares built on the perpendicular legs together.
  - x = leg in cm. y = leg in cm.
  - Substitute into R = x^2+y^2.
  - Calculate R = 4^2+5^2 = 41.
  - Check against the first case. The signed change is 41 − (45) = -4.
  answer: '41'
  common_mistakes: The output is an area. Take the positive square root only for a length.
pillar: academics
order: 4
track: Core
contexts:
- college_broad
- review_college
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 18
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
changelog: Extended applications, reasoning and glossary
---

## Overview

Trigonometry connects angles to side lengths and is heavily used in statics, kinematics, surveying, and college entrance exams. Right-triangle ratios solve most practical elevation and force-component problems, while exact values for 30, 45, and 60 degrees allow fast calculation without a calculator. The Pythagorean identity is the main algebraic bridge between sine, cosine, and tangent.

## Key ideas

Every right triangle has one {{Hypotenuse|the longest side of a right triangle, located opposite the 90-degree angle}}. Relative to a chosen acute angle `theta`, the other two sides are the **opposite** side and the **adjacent** side. The ratios are summarized by {{SOH-CAH-TOA|the mnemonic for right-triangle ratios: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent}}:
- `sin(theta) = opposite / hypotenuse`
- `cos(theta) = adjacent / hypotenuse`
- `tan(theta) = opposite / adjacent`

When a problem mentions an {{Angle of elevation|the angle measured upward from the horizontal line of sight to an object above}}, sketch the right triangle with the horizontal distance as the adjacent side and the vertical height as the opposite side.

The {{Pythagorean identity|the fundamental equation sin^2(theta) + cos^2(theta) = 1 that holds for every angle theta}} comes directly from the Pythagorean theorem on a unit circle. It allows you to find `cos(theta)` from `sin(theta)` or simplify expressions like `1 - cos^2(theta) = sin^2(theta)`. Remember to check the quadrant when taking a square root, since trigonometric values can be positive or negative outside Quadrant I.

Exact values you should memorize:
- `sin(30) = cos(60) = 1/2`
- `sin(45) = cos(45) = sqrt(2)/2`
- `sin(60) = cos(30) = sqrt(3)/2`
- `tan(45) = 1`

Complementary angles in a right triangle satisfy `sin(90 - theta) = cos(theta)`. This is why the side opposite 30 degrees equals the side adjacent to 60 degrees in the same triangle.

## Formulas

- **Tangent ratio:** `tan(theta) = opposite / adjacent = sin(theta) / cos(theta)` — use to relate opposite and adjacent legs or to compute slope angles.
- **Pythagorean identity:** `sin^2(theta) + cos^2(theta) = 1` — use to find cosine from sine (or vice versa) and to simplify trigonometric expressions.
- **Complementary angle identity:** `sin(90 - theta) = cos(theta)` — use in right triangles or whenever angles are complementary.

## Measuring a building when its base is hidden

A student sees the top of a building from two points along level ground. At the farther point the angle of elevation is 30 degrees. Walking twenty meters directly toward the building increases the angle to 60 degrees. Both observations are made from an eye height of 1.5 meters. The distance to the building is unknown because a fence hides the base.

Draw a vertical line from the roof to the horizontal line through the observer’s eyes. Call this vertical distance h. Let x be the horizontal distance from the nearer observation point to the building. The farther distance is x + 20. The triangles share the same height. Tangent is useful because the given and requested lengths lie opposite and adjacent to the angle.

The near observation gives h/x = tan 60° = √3. The far observation gives h/(x + 20) = tan 30° = 1/√3. Solve each for h. Equating the two expressions gives x√3 = (x + 20)/√3. Multiply both sides by √3 to obtain 3x = x + 20. Subtract x and divide by two to obtain x = 10 meters.

Substitution gives h = 10√3 meters, approximately 17.32 meters above eye level. The full height is 10√3 + 1.5, about 18.82 meters. A student who reports 17.32 has solved the drawn triangle correctly but missed the reference level. The farther observation checks the same height because 30/√3 equals 10√3.

## Where the exact ratios come from

Start with an equilateral triangle of side two. Draw an altitude from the top vertex to the midpoint of the base. The altitude divides the triangle into congruent right triangles. Each has hypotenuse two and short leg one. The remaining leg has length √(2² − 1²) = √3.

At the smaller acute angle, the short leg is opposite and the long leg is adjacent. Their ratio gives tan 30° = 1/√3. At the other acute angle the roles reverse, giving tan 60° = √3. Drawing the triangle lets you recover the pair when a table is unavailable. A tangent less than one for the steeper observation would contradict the sketch.

## Division can remove a valid angle from view

On the unit circle the horizontal and vertical coordinates are cos θ and sin θ. Their squared distances add to one. Dividing this equality by cos² θ produces 1 + tan² θ = sec² θ wherever the divisor is nonzero. At 90 degrees the original coordinate equation still holds, while the divided equation has undefined terms.

Consider solving sin θ cos θ = sin θ for angles from 0 degrees inclusive to 360 degrees exclusive. Dividing by sin θ immediately gives cos θ = 1 and hides a possible solution. Bring the terms together first. The product sin θ(cos θ − 1) vanishes when sin θ = 0 or cos θ = 1. The first condition gives 0 and 180 degrees. The second repeats 0 degrees. Substitution confirms both distinct answers.

Before using a real measurement, check that the angle display matches the problem’s units and that both observations refer to the same roof point. A change in ground elevation would give different eye-level references. The shared-height equation would need a correction even if every trigonometric calculation were exact.
