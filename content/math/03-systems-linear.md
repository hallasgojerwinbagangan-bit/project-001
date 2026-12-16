---
id: math-systems-linear
subject: Mathematics
title: Systems of Linear Equations
summary: Solve systems of two and three linear equations using substitution, elimination, and matrix methods, and interpret consistency and dependence. Double the first equality
  and add the second. The b terms cancel while two copies of a and one more copy remain. Use this model to find the value of 3a.
objectives:
- Solve 2x2 systems using substitution and elimination.
- Classify a system as consistent, inconsistent, or dependent using determinant and row behavior.
- Classify a changing pair of production constraints and recover an integer solution from a feasible segment.
prerequisites:
- math-functions
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Determinant of a 2x2 system
  expr: D = a1*b2 - a2*b1
  when: Use to classify a 2x2 system quickly; D = 0 means the lines are parallel or coincident.
- name: Cramer's rule for x
  expr: x = (c1*b2 - c2*b1) / D
  when: Use to solve a 2x2 system when the determinant D is nonzero.
- name: Cramer's rule for y
  expr: y = (a1*c2 - a2*c1) / D
  when: Use to solve a 2x2 system after confirming D is nonzero.
- name: Elimination
  expr: R = 2 × x+y
  when: Find the value of 3a. x = total in a+b=. y = value in a−2b=.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: System of linear equations
  definition: A set of two or more linear equations involving the same variables.
- term: Consistent system
  definition: A system that has at least one solution.
- term: Inconsistent system
  definition: A system with no solution, usually represented by parallel lines.
- term: Dependent system
  definition: A consistent system with infinitely many solutions, where equations represent the same line.
- term: Linear combination
  definition: Sum of multiples of the original equations.
- term: Coefficient matrix
  definition: The rectangular array of variable multipliers with the constants kept separately. A fixed variable order keeps columns meaningful.
- term: Pivot
  definition: A leading nonzero entry used to eliminate a variable from other rows. An absent pivot can leave a variable free when the system remains consistent.
- term: Free variable
  definition: A variable whose value may be chosen within applicable restrictions after elimination. Other variables can depend on that choice.
quiz:
- id: q1
  difficulty: easy
  question: Solve the system x + y = 7 and x - y = 1.
  choices:
  - A. x = 4, y = 3
  - B. x = 3, y = 4
  - C. x = 5, y = 2
  - D. x = 6, y = 1
  answer: A
  explanation: 'A is correct because adding the equations gives 2x = 8, so x = 4, and substituting gives y = 3. B swaps x and y and fails the second equation. C gives x - y
    = 3 instead of 1. D gives x - y = 5 instead of 1.

    '
- id: q2
  difficulty: easy
  question: What does it mean if the determinant D of a 2x2 linear system equals zero?
  choices:
  - A. The system has exactly one unique solution.
  - B. The system has no solution or infinitely many solutions.
  - C. The system always has infinitely many solutions.
  - D. The system cannot be written in matrix form.
  answer: B
  explanation: 'B is correct because D = 0 means the coefficient rows are proportional, so the lines are either parallel (inconsistent) or identical (dependent). A requires
    D != 0. C is wrong because D = 0 can also mean parallel distinct lines with no solution. D is false because matrix form still exists.

    '
- id: q3
  difficulty: medium
  question: Solve 2x + 3y = 12 and x - y = 1.
  choices:
  - A. x = 3, y = 2
  - B. x = 2, y = 3
  - C. x = 4, y = 4/3
  - D. x = 3, y = 3
  answer: A
  explanation: 'A is correct because from the second equation x = y + 1; substituting gives 2(y + 1) + 3y = 12, so 5y = 10, y = 2, x = 3. B fails the second equation. C fails
    the first equation. D gives 2(3) + 3(3) = 15, not 12.

    '
- id: q4
  difficulty: medium
  question: Classify the system y = 2x + 1 and y = 2x - 3.
  choices:
  - A. Consistent and independent
  - B. Consistent and dependent
  - C. Inconsistent
  - D. Quadratic
  answer: C
  explanation: 'C is correct because both lines have the same slope (2) but different y-intercepts, so they are parallel and never intersect. A requires a unique intersection.
    B requires identical lines. D misclassifies the system.

    '
- id: q5
  difficulty: medium
  question: A system has infinitely many solutions. Which statement must be true?
  choices:
  - A. The equations represent distinct parallel lines.
  - B. The equations represent the same line (or planes that coincide).
  - C. The determinant must be nonzero.
  - D. The system has exactly one point of intersection.
  answer: B
  explanation: 'B is correct because infinitely many solutions occur when the equations are dependent and describe the same geometric set. A describes an inconsistent system.
    C contradicts dependence. D describes an independent consistent system.

    '
- id: q6
  difficulty: hard
  question: Tickets cost 50 pesos for students and 80 pesos for adults. A group of 10 people pays 620 pesos. How many students and adults are there?
  choices:
  - A. 6 students, 4 adults
  - B. 4 students, 6 adults
  - C. 5 students, 5 adults
  - D. 7 students, 3 adults
  answer: A
  explanation: 'A is correct because s + a = 10 and 50s + 80a = 620; substituting s = 10 - a gives 500 - 50a + 80a = 620, so 30a = 120, a = 4, s = 6. B gives 4(50) + 6(80)
    = 680. C gives 650. D gives 590.

    '
- id: model-1
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 2 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. 2 × 2+2 = 6
  concept: Elimination
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 4
  - D. 10
- id: model-2
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 3 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Elimination. R = 2 × x+y. 2 × 3+1 = 7
  concept: Elimination
  variant: true
  choices:
  - A. 7
  - B. 11
  - C. 6
  - D. 9
- id: model-3
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 4 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. 2 × 4+6 = 14
  concept: Elimination
  variant: true
  choices:
  - A. 18
  - B. 14
  - C. 17
  - D. 24
- id: model-4
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 7 and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. 2 × 7+4 = 18
  concept: Elimination
  variant: true
  choices:
  - A. 17
  - B. 18
  - C. 22
  - D. 15
- id: model-5
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 8 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. 2 × 8+2 = 18
  concept: Elimination
  variant: true
  choices:
  - A. 22
  - B. 18
  - C. 16
  - D. 12
- id: model-6
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 2 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. 2 × 2+8 = 12
  concept: Elimination
  variant: true
  choices:
  - A. 14
  - B. 15
  - C. 13
  - D. 12
- id: model-7
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 9 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. 2 × 9+9 = 27
  concept: Elimination
  variant: true
  choices:
  - A. 30
  - B. 27
  - C. 18
  - D. 81
- id: model-8
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 2 and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. 2 × 2+4 = 8
  concept: Elimination
  variant: true
  choices:
  - A. 10
  - B. 8
  - C. 11
  - D. 6
- id: model-9
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 9 and y = 7. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. 2 × 9+7 = 25
  concept: Elimination
  variant: true
  choices:
  - A. 23
  - B. 25
  - C. 28
  - D. 29
- id: model-10
  difficulty: easy
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. Use x = 3 and y = 7. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. 2 × 3+7 = 13
  concept: Elimination
  variant: true
  choices:
  - A. 14
  - B. 15
  - C. 16
  - D. 13
- id: model-11
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 4. The original x of 6 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+4 = 12.
  concept: Elimination
  variant: true
  choices:
  - A. 14
  - B. 11
  - C. 8
  - D. 12
- id: model-12
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 6. The original x of 7 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+6 = 16.
  concept: Elimination
  variant: true
  choices:
  - A. 18
  - B. 17
  - C. 20
  - D. 16
- id: model-13
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 7. The original x of 9 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+7 = 21.
  concept: Elimination
  variant: true
  choices:
  - A. 22
  - B. 14
  - C. 25
  - D. 21
- id: model-14
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 4. The original x of 5 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Elimination. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+4 = 10.
  concept: Elimination
  variant: true
  choices:
  - A. 10
  - B. 14
  - C. 7
  - D. 11
- id: model-15
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 1. The original x of 9 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Elimination. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+1 = 15.
  concept: Elimination
  variant: true
  choices:
  - A. 14
  - B. 18
  - C. 15
  - D. 19
- id: model-16
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 6. The original x of 8 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+6 = 18.
  concept: Elimination
  variant: true
  choices:
  - A. 36
  - B. 18
  - C. 22
  - D. 12
- id: model-17
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 9. The original x of 5 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+9 = 15.
  concept: Elimination
  variant: true
  choices:
  - A. 21
  - B. 12
  - C. 17
  - D. 15
- id: model-18
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 9. The original x of 7 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+9 = 19.
  concept: Elimination
  variant: true
  choices:
  - A. 20
  - B. 19
  - C. 18
  - D. 45
- id: model-19
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 5. The original x of 4 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Elimination. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+5 = 9.
  concept: Elimination
  variant: true
  choices:
  - A. 7
  - B. 8
  - C. 9
  - D. 10
- id: model-20
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 6. The original x of 3 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+6 = 8.
  concept: Elimination
  variant: true
  choices:
  - A. 9
  - B. 8
  - C. 12
  - D. 13
- id: model-21
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 4. The original x of 10 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+4 = 20.
  concept: Elimination
  variant: true
  choices:
  - A. 12
  - B. 16
  - C. 19
  - D. 20
- id: model-22
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 3. The original x of 10 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Elimination. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+3 = 19.
  concept: Elimination
  variant: true
  choices:
  - A. 19
  - B. 21
  - C. 20
  - D. 11
- id: model-23
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 7. The original x of 7 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+7 = 17.
  concept: Elimination
  variant: true
  choices:
  - A. 16
  - B. 21
  - C. 12
  - D. 17
- id: model-24
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 1. The original x of 3 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Elimination. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+1 = 3.
  concept: Elimination
  variant: true
  choices:
  - A. 5
  - B. 1
  - C. 3
  - D. 4
- id: model-25
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 5. The original x of 11 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+5 = 23.
  concept: Elimination
  variant: true
  choices:
  - A. 14
  - B. 25
  - C. 27
  - D. 23
- id: model-26
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 2. The original x of 3 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Elimination. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+2 = 4.
  concept: Elimination
  variant: true
  choices:
  - A. 4
  - B. 6
  - C. 2
  - D. 8
- id: model-27
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 8. The original x of 3 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+8 = 10.
  concept: Elimination
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 9
  - D. 10
- id: model-28
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 4. The original x of 7 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Elimination. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+4 = 14.
  concept: Elimination
  variant: true
  choices:
  - A. 9
  - B. 16
  - C. 14
  - D. 13
- id: model-29
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 5. The original x of 7 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Elimination. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+5 = 15.
  concept: Elimination
  variant: true
  choices:
  - A. 10
  - B. 15
  - C. 16
  - D. 25
- id: model-30
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 5. The original x of 10 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Elimination. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+5 = 21.
  concept: Elimination
  variant: true
  choices:
  - A. 18
  - B. 20
  - C. 25
  - D. 21
- id: model-31
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 6. The original x of 5 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Elimination. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+6 = 12.
  concept: Elimination
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 6. The original x of 11 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Elimination. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+6 = 24.
  concept: Elimination
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 5. The original x of 9 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Elimination. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+5 = 19.
  concept: Elimination
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 5. The original x of 5 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Elimination. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+5 = 11.
  concept: Elimination
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the value of 3a. x = total in a+b=. y = value in a−2b=. The recorded y is 7. The original x of 10 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '23'
  explanation: Elimination. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+7 = 23.
  concept: Elimination
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (2, 9) and B uses (8, 1) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 2+9 = 13. B gives 2 × 8+1 = 17. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (6, 7) and B uses (4, 5) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 6+7 = 19. B gives 2 × 4+5 = 13. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (9, 1) and B uses (3, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 9+1 = 19. B gives 2 × 3+2 = 8. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (7, 6) and B uses (7, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 7+6 = 20. B gives 2 × 7+3 = 17. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (7, 8) and B uses (9, 8) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 7+8 = 22. B gives 2 × 9+8 = 26. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (6, 8) and B uses (4, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 6+8 = 20. B gives 2 × 4+9 = 17. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (7, 2) and B uses (5, 1) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 7+2 = 16. B gives 2 × 5+1 = 11. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (9, 4) and B uses (8, 8) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 9+4 = 22. B gives 2 × 8+8 = 24. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (3, 8) and B uses (1, 7) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 3+8 = 14. B gives 2 × 1+7 = 9. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (4, 3) and B uses (5, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 4+3 = 11. B gives 2 × 5+2 = 12. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (2, 3) and B uses (2, 7) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 2+3 = 7. B gives 2 × 2+7 = 11. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (9, 2) and B uses (8, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 9+2 = 20. B gives 2 × 8+9 = 25. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (6, 5) and B uses (3, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 6+5 = 17. B gives 2 × 3+3 = 9. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (8, 1) and B uses (8, 6) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 8+1 = 17. B gives 2 × 8+6 = 22. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (4, 5) and B uses (4, 1) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 4+5 = 13. B gives 2 × 4+1 = 9. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (3, 2) and B uses (4, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 3+2 = 8. B gives 2 × 4+2 = 10. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (7, 3) and B uses (4, 7) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 7+3 = 17. B gives 2 × 4+7 = 15. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (9, 8) and B uses (6, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 9+8 = 26. B gives 2 × 6+2 = 14. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (4, 9) and B uses (6, 1) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 4+9 = 17. B gives 2 × 6+1 = 13. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (5, 1) and B uses (4, 8) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 5+1 = 11. B gives 2 × 4+8 = 16. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (8, 8) and B uses (5, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 8+8 = 24. B gives 2 × 5+3 = 13. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (1, 7) and B uses (9, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 1+7 = 9. B gives 2 × 9+3 = 21. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (5, 2) and B uses (2, 6) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 5+2 = 12. B gives 2 × 2+6 = 10. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (2, 7) and B uses (6, 4) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 2+7 = 11. B gives 2 × 6+4 = 16. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (8, 9) and B uses (5, 8) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 8+9 = 25. B gives 2 × 5+8 = 18. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (3, 3) and B uses (1, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 3+3 = 9. B gives 2 × 1+3 = 5. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (8, 6) and B uses (1, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 8+6 = 22. B gives 2 × 1+9 = 11. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (4, 1) and B uses (6, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 4+1 = 9. B gives 2 × 6+9 = 21. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (4, 2) and B uses (6, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 4+2 = 10. B gives 2 × 6+3 = 15. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the value of 3a, find the signed change from A to B. x = total in a+b=. y = value in a−2b=. A uses (4, 7) and B uses (7, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Elimination. R = 2 × x+y. A gives 2 × 4+7 = 15. B gives 2 × 7+9 = 23. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: Solve the system 3x + 2y = 16 and 2x - y = 6 by elimination.
  given: 3x + 2y = 16; 2x - y = 6
  required: Values of x and y
  steps:
  - 'Multiply the second equation by 2 so the y-coefficients are opposites: 4x - 2y = 12.'
  - 'Add to the first equation: (3x + 4x) + (2y - 2y) = 16 + 12, giving 7x = 28.'
  - 'Solve for x: x = 4.'
  - 'Substitute into 2x - y = 6: 8 - y = 6, so y = 2.'
  answer: x = 4, y = 2
  common_mistakes: 'Forgetting to multiply the right-hand side as well, or subtracting instead of adding when aligning opposite coefficients.

    '
- id: w2
  problem: Determine whether x + 2y = 4 and 3x + 6y = 12 has one, zero, or infinitely many solutions.
  given: x + 2y = 4; 3x + 6y = 12
  required: Classification and solution behavior
  steps:
  - 'Notice the second equation is 3 times the first: 3(x + 2y) = 3(4) gives 3x + 6y = 12.'
  - 'Compute the determinant: D = (1)(6) - (3)(2) = 6 - 6 = 0.'
  - Because the equations are proportional, they represent the same line.
  - A single line contains infinitely many points.
  answer: Infinitely many solutions (dependent system)
  common_mistakes: 'Stopping at D = 0 and immediately declaring ''no solution'' without checking whether the equations are proportional or parallel distinct lines.

    '
- id: case-1
  problem: Find the value of 3a. Total in a+b= = 6. Value in a−2b= = 3.
  given: x = 6, y = 3
  required: value of 3a
  steps:
  - Double the first equality and add the second. The b terms cancel while two copies of a and one more copy remain.
  - x = total in a+b=. y = value in a−2b=.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 6+3 = 15.
  answer: '15'
  common_mistakes: The result is three times a. Divide only if asked for a itself.
- id: case-2
  problem: Find the value of 3a. Total in a+b= = 4. Value in a−2b= = 5.
  given: x = 4, y = 5
  required: value of 3a
  steps:
  - Double the first equality and add the second. The b terms cancel while two copies of a and one more copy remain.
  - x = total in a+b=. y = value in a−2b=.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 4+5 = 13.
  - Check against the first case. The signed change is 13 − (15) = -2.
  answer: '13'
  common_mistakes: The result is three times a. Divide only if asked for a itself.
pillar: academics
order: 3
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
minutes: 17
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
changelog: Extended applications, reasoning and glossary
---

## Overview

Systems of linear equations are the foundation of operations research, engineering economy break-even analysis, circuit equations, and mixture problems. In Industrial Engineering, most linear programming models begin as systems of linear constraints, and solving them accurately is a prerequisite for optimization. Entrance exams test both direct solving and word-problem translation.

## Key ideas

A {{System of linear equations|a set of two or more linear equations involving the same variables}} can be solved by substitution, elimination, or matrix methods. Substitution works well when one variable is already isolated or easy to isolate. Elimination works well when coefficients can be aligned quickly.

A {{Consistent system|a system that has at least one solution}} has either exactly one solution (independent lines intersecting at a single point) or infinitely many solutions (dependent lines that coincide). An {{Inconsistent system|a system with no solution, usually represented by parallel lines}} has parallel distinct lines.

The discriminant equivalent for a 2x2 system is the determinant `D = a1*b2 - a2*b1`. If `D != 0`, the system has exactly one solution. If `D = 0`, the lines are proportional in slope and you must check whether the full equations are proportional:
- If both coefficients and constants are proportional, the system is dependent (infinitely many solutions).
- If slopes match but constants do not, the system is inconsistent (no solution).

Cramer's rule provides a systematic formula once `D != 0`, and generalizes cleanly to larger systems in operations research. Always verify the final pair in **both** original equations to catch sign errors early.

## Formulas

- **Determinant:** `D = a1*b2 - a2*b1` — use to classify a 2x2 system before solving.
- **Cramer's rule for x:** `x = (c1*b2 - c2*b1) / D` — use when `D != 0`.
- **Cramer's rule for y:** `y = (a1*c2 - a2*c1) / D` — use when `D != 0`.

## Two records for the same order

A student group orders twelve sets of learning materials. A plain set costs ₱35 and a bound set costs ₱50. The receipt totals ₱510 with no fees. Let p and b represent counts of plain and bound sets. Write one equation in sets and another in pesos. The records imply p + b = 12 and 35p + 50b = 510.

Multiply the first equation by 35. Its new form, 35p + 35b = 420, is the cost if every set were plain. Subtract this equation from the receipt. The plain terms disappear and the remaining equation is 15b = 90. Dividing gives b = 6. Substitution gives p = 12 − 6 = 6. Check the original receipt using 6 × 35 + 6 × 50 = 210 + 300 = 510.

There is a useful interpretation of elimination here. Each upgrade replaces one ₱35 set with a ₱50 set, so each raises the bill by ₱15. The actual receipt exceeds the all-plain bill by ₱90. The algebra counts the upgrades. This interpretation also reveals a divisibility condition a calculator could miss.

## Why an apparently reasonable receipt can be impossible

If the receipt instead shows ₱515, the same subtraction gives 15b = 95. The solution is 19/3 bound sets and 17/3 plain sets. Both numbers are positive and sum to twelve. Neither is a permitted item count. The two straight lines intersect, but the order cannot be filled under the stated rules.

Rounding to six bound sets returns the earlier total of ₱510. Seven bound sets and five plain sets cost ₱525. No intermediate combination exists. Ask whether the receipt included a separate charge before blaming a calculation error. If a fixed ₱5 delivery fee is confirmed, subtract it before forming the price equation.

## Identify a repeated observation disguised as new information

Suppose the second record counts covers. Each set has two covers and the packing sheet lists 24 covers. The equations now read p + b = 12 and 2p + 2b = 24. Subtract twice the first row from the second to obtain 0 = 0. The packing record confirms the first count without distinguishing types.

Let b = t. Then p = 12 − t. Over the real numbers there are infinitely many pairs on the line. The order rules impose 0 ≤ t ≤ 12 with integer t, leaving thirteen possible orders. The word infinitely refers to the mathematical system before those restrictions. A statement about the number of possible orders must include the restrictions.

A packing sheet listing 25 covers would produce 0 = 1 instead. No choice of p and b can satisfy both equations. A zero row in the coefficients alone is inconclusive. Inspect the constant in that row before announcing dependence or inconsistency.

## A third option and a third independent count

Add a premium set costing ₱65 and let r be its count. Retain twelve sets and the original ₱510 bill. Subtracting the all-plain cost again gives 15b + 30r = 90, or b + 2r = 6. Each premium set uses the same extra budget as two bound sets. The bill and quantity cannot uniquely determine three counts here.

An independent packing note says five sets received binding, including every premium set. It gives b + r = 5. Subtract this from b + 2r = 6 to find r = 1. Then b = 4 and p = 12 − 4 − 1 = 7. Recalculate the charge as ₱245 + ₱200 + ₱65 = ₱510. The useful extra record is the one that separates previously indistinguishable choices.
