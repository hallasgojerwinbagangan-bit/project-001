---
id: math-quadratics
subject: Mathematics
title: Quadratic Equations and Inequalities
summary: Solve quadratic equations by factoring, completing the square, and the quadratic formula, and analyze the discriminant and quadratic inequalities. The square measures
  displacement from the axis. Reversing the sign of the displacement leaves the height unchanged. Use this model to find the height on the parabola f(t)=t²+y at t=x.
objectives:
- Solve quadratic equations using factoring, square roots, and the quadratic formula.
- Use the discriminant to determine the number and type of real roots.
- Recover a feasible interval of whole dimensions from an area requirement and check its boundaries.
prerequisites:
- math-functions
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Quadratic formula
  expr: x = (-b +/- sqrt(b^2 - 4ac)) / (2a)
  when: Use when solving any quadratic equation ax^2 + bx + c = 0 with a != 0.
- name: Discriminant
  expr: D = b^2 - 4ac
  when: Use to determine how many real roots a quadratic has before solving.
- name: Vertex x-coordinate
  expr: x = -b / (2a)
  when: Use to find the line of symmetry or minimum/maximum point of a parabola.
- name: Vertex form
  expr: R = x^2+y
  when: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Quadratic equation
  definition: An equation of the form ax^2 + bx + c = 0 where a is not zero.
- term: Discriminant
  definition: The value b^2 - 4ac, which tells whether a quadratic has two real roots, one repeated root, or no real roots.
- term: Parabola
  definition: The U-shaped graph of a quadratic function, opening upward when a > 0 and downward when a < 0.
- term: Interval notation
  definition: A compact way of writing solution ranges using brackets and parentheses, such as [2, 5).
- term: Axis of symmetry
  definition: Line across which the two halves reflect.
- term: Vertex
  definition: The turning point of a nonconstant quadratic graph. Its horizontal coordinate locates the axis and its vertical coordinate gives an extreme output.
- term: Root multiplicity
  definition: The number of times a root occurs as a factor. An even multiplicity can leave a graph on the same side of the horizontal axis at a zero.
- term: Feasible interval
  definition: The portion of a mathematical solution that also respects the physical restrictions in the question.
quiz:
- id: q1
  difficulty: easy
  question: What are the roots of x^2 - 5x + 6 = 0?
  choices:
  - A. x = 2 and x = 3
  - B. x = -2 and x = -3
  - C. x = 1 and x = 6
  - D. x = -1 and x = -6
  answer: A
  explanation: 'A is correct because x^2 - 5x + 6 factors as (x - 2)(x - 3) = 0, giving x = 2 and x = 3. B reverses the signs to get a middle term of +5x. C gives a middle
    term of -7x. D gives a middle term of +7x.

    '
- id: q2
  difficulty: easy
  question: For 2x^2 - 4x + 5 = 0, what is the value of the discriminant?
  choices:
  - A. -24
  - B. 24
  - C. 56
  - D. -56
  answer: A
  explanation: 'A is correct because D = b^2 - 4ac = (-4)^2 - 4(2)(5) = 16 - 40 = -24. B drops the negative sign on the final value. C incorrectly adds 16 + 40. D forgets that
    b^2 is positive when b is negative.

    '
- id: q3
  difficulty: medium
  question: If the discriminant of a quadratic is zero, how many distinct real roots does it have?
  choices:
  - A. Zero real roots
  - B. One repeated real root
  - C. Two distinct real roots
  - D. Infinitely many real roots
  answer: B
  explanation: 'B is correct because D = 0 makes the square-root term zero, leaving exactly one repeated root x = -b/(2a). A corresponds to D < 0. C corresponds to D > 0. D
    is only possible if every coefficient is zero, which is not a quadratic.

    '
- id: q4
  difficulty: medium
  question: What is the solution set of x^2 - 4 < 0?
  choices:
  - A. (-2, 2)
  - B. [-2, 2]
  - C. (-infinity, -2) union (2, infinity)
  - D. (-infinity, 2)
  answer: A
  explanation: 'A is correct because x^2 - 4 < 0 means (x - 2)(x + 2) < 0, which holds strictly between the roots -2 and 2, using open intervals. B includes the endpoints where
    the expression equals 0, violating the strict inequality. C is the region where x^2 - 4 > 0. D includes values like -3, where (-3)^2 - 4 = 5 > 0.

    '
- id: q5
  difficulty: medium
  question: What is the vertex of the parabola y = x^2 - 6x + 5?
  choices:
  - A. (3, -4)
  - B. (-3, -4)
  - C. (3, 4)
  - D. (6, 5)
  answer: A
  explanation: 'A is correct because x = -b/(2a) = 6/2 = 3, and substituting gives y = 9 - 18 + 5 = -4. B uses the wrong sign for the x-coordinate. C adds instead of subtracting
    when evaluating y. D uses -b/a instead of -b/(2a).

    '
- id: q6
  difficulty: hard
  question: Solve 2x^2 + x - 6 = 0.
  choices:
  - A. x = 3/2 and x = -2
  - B. x = -3/2 and x = 2
  - C. x = 3 and x = -1
  - D. x = 2/3 and x = -2
  answer: A
  explanation: 'A is correct because factoring gives (2x - 3)(x + 2) = 0, so x = 3/2 or x = -2. B swaps signs in both factors. C satisfies neither product check. D puts 2 in
    the numerator instead of the denominator of the 3/2 root.

    '
- id: model-1
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 2 and y = 6. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Vertex form. R = x^2+y. 2^2+6 = 10
  concept: Vertex form
  variant: true
  choices:
  - A. 11
  - B. 38
  - C. 10
  - D. 22
- id: model-2
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 4 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. 4^2+4 = 20
  concept: Vertex form
  variant: true
  choices:
  - A. 20
  - B. 19
  - C. 23
  - D. 22
- id: model-3
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 1 and y = 6. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. 1^2+6 = 7
  concept: Vertex form
  variant: true
  choices:
  - A. 7
  - B. 9
  - C. 10
  - D. 8
- id: model-4
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 2 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. 2^2+4 = 8
  concept: Vertex form
  variant: true
  choices:
  - A. 8
  - B. 9
  - C. 11
  - D. 18
- id: model-5
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 6 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Vertex form. R = x^2+y. 6^2+4 = 40
  concept: Vertex form
  variant: true
  choices:
  - A. 43
  - B. 40
  - C. 68
  - D. 41
- id: model-6
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 4 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. 4^2+5 = 21
  concept: Vertex form
  variant: true
  choices:
  - A. 21
  - B. 20
  - C. 24
  - D. 9
- id: model-7
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 2 and y = 7. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. 2^2+7 = 11
  concept: Vertex form
  variant: true
  choices:
  - A. 9
  - B. 51
  - C. 10
  - D. 11
- id: model-8
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 2 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Vertex form. R = x^2+y. 2^2+2 = 6
  concept: Vertex form
  variant: true
  choices:
  - A. 18
  - B. 6
  - C. 7
  - D. 10
- id: model-9
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 5 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. 5^2+3 = 28
  concept: Vertex form
  variant: true
  choices:
  - A. 28
  - B. 30
  - C. 15
  - D. 14
- id: model-10
  difficulty: easy
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. Use x = 2 and y = 9. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. 2^2+9 = 13
  concept: Vertex form
  variant: true
  choices:
  - A. 13
  - B. 17
  - C. 16
  - D. 18
- id: model-11
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 8. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Vertex form. R = x^2+y. Correct x to 5 − 2 = 3. Then 3^2+8 = 17.
  concept: Vertex form
  variant: true
  choices:
  - A. 21
  - B. 17
  - C. 33
  - D. 18
- id: model-12
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 2. The original x of 8 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Vertex form. R = x^2+y. Correct x to 8 − 2 = 6. Then 6^2+2 = 38.
  concept: Vertex form
  variant: true
  choices:
  - A. 40
  - B. 41
  - C. 38
  - D. 66
- id: model-13
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 4. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. Correct x to 3 − 2 = 1. Then 1^2+4 = 5.
  concept: Vertex form
  variant: true
  choices:
  - A. 5
  - B. 8
  - C. 17
  - D. 4
- id: model-14
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 8. The original x of 4 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. Correct x to 4 − 2 = 2. Then 2^2+8 = 12.
  concept: Vertex form
  variant: true
  choices:
  - A. 12
  - B. 15
  - C. 14
  - D. 16
- id: model-15
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 6. The original x of 7 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. Correct x to 7 − 2 = 5. Then 5^2+6 = 31.
  concept: Vertex form
  variant: true
  choices:
  - A. 30
  - B. 55
  - C. 34
  - D. 31
- id: model-16
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 2. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Vertex form. R = x^2+y. Correct x to 9 − 2 = 7. Then 7^2+2 = 51.
  concept: Vertex form
  variant: true
  choices:
  - A. 52
  - B. 9
  - C. 51
  - D. 50
- id: model-17
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 1. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. Correct x to 9 − 2 = 7. Then 7^2+1 = 50.
  concept: Vertex form
  variant: true
  choices:
  - A. 50
  - B. 82
  - C. 54
  - D. 8
- id: model-18
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 9. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. Correct x to 3 − 2 = 1. Then 1^2+9 = 10.
  concept: Vertex form
  variant: true
  choices:
  - A. 82
  - B. 14
  - C. 12
  - D. 10
- id: model-19
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 3. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. Correct x to 11 − 2 = 9. Then 9^2+3 = 84.
  concept: Vertex form
  variant: true
  choices:
  - A. 85
  - B. 12
  - C. 18
  - D. 84
- id: model-20
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 5. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. Correct x to 11 − 2 = 9. Then 9^2+5 = 86.
  concept: Vertex form
  variant: true
  choices:
  - A. 89
  - B. 87
  - C. 34
  - D. 86
- id: model-21
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 1. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. Correct x to 11 − 2 = 9. Then 9^2+1 = 82.
  concept: Vertex form
  variant: true
  choices:
  - A. 84
  - B. 83
  - C. 86
  - D. 82
- id: model-22
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 4. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. Correct x to 5 − 2 = 3. Then 3^2+4 = 13.
  concept: Vertex form
  variant: true
  choices:
  - A. 13
  - B. 15
  - C. 17
  - D. 14
- id: model-23
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 3. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Vertex form. R = x^2+y. Correct x to 10 − 2 = 8. Then 8^2+3 = 67.
  concept: Vertex form
  variant: true
  choices:
  - A. 24
  - B. 11
  - C. 67
  - D. 66
- id: model-24
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 5. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Vertex form. R = x^2+y. Correct x to 10 − 2 = 8. Then 8^2+5 = 69.
  concept: Vertex form
  variant: true
  choices:
  - A. 33
  - B. 69
  - C. 72
  - D. 70
- id: model-25
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 5. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. Correct x to 5 − 2 = 3. Then 3^2+5 = 14.
  concept: Vertex form
  variant: true
  choices:
  - A. 17
  - B. 18
  - C. 15
  - D. 14
- id: model-26
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 1. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Vertex form. R = x^2+y. Correct x to 3 − 2 = 1. Then 1^2+1 = 2.
  concept: Vertex form
  variant: true
  choices:
  - A. 6
  - B. 5
  - C. 2
  - D. 3
- id: model-27
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 9. The original x of 8 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. Correct x to 8 − 2 = 6. Then 6^2+9 = 45.
  concept: Vertex form
  variant: true
  choices:
  - A. 45
  - B. 87
  - C. 47
  - D. 15
- id: model-28
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 8. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Vertex form. R = x^2+y. Correct x to 11 − 2 = 9. Then 9^2+8 = 89.
  concept: Vertex form
  variant: true
  choices:
  - A. 17
  - B. 91
  - C. 92
  - D. 89
- id: model-29
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 9. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Vertex form. R = x^2+y. Correct x to 6 − 2 = 4. Then 4^2+9 = 25.
  concept: Vertex form
  variant: true
  choices:
  - A. 45
  - B. 85
  - C. 25
  - D. 36
- id: model-30
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 7. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Vertex form. R = x^2+y. Correct x to 3 − 2 = 1. Then 1^2+7 = 8.
  concept: Vertex form
  variant: true
  choices:
  - A. 8
  - B. 10
  - C. 7
  - D. 9
- id: model-31
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 8. The original x of 7 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '33'
  explanation: Vertex form. R = x^2+y. Correct x to 7 − 2 = 5. Then 5^2+8 = 33.
  concept: Vertex form
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 2. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '66'
  explanation: Vertex form. R = x^2+y. Correct x to 10 − 2 = 8. Then 8^2+2 = 66.
  concept: Vertex form
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 2. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Vertex form. R = x^2+y. Correct x to 5 − 2 = 3. Then 3^2+2 = 11.
  concept: Vertex form
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 9. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '90'
  explanation: Vertex form. R = x^2+y. Correct x to 11 − 2 = 9. Then 9^2+9 = 90.
  concept: Vertex form
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the height on the parabola f(t)=t²+y at t=x. x = horizontal distance from the vertex. y = vertex height. The recorded y is 9. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Vertex form. R = x^2+y. Correct x to 5 − 2 = 3. Then 3^2+9 = 18.
  concept: Vertex form
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (5, 4) and
    B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Vertex form. R = x^2+y. A gives 5^2+4 = 29. B gives 4^2+3 = 19. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (3, 3) and
    B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '71'
  explanation: Vertex form. R = x^2+y. A gives 3^2+3 = 12. B gives 9^2+2 = 83. Subtract using unrounded values to obtain 71.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (5, 1) and
    B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Vertex form. R = x^2+y. A gives 5^2+1 = 26. B gives 7^2+6 = 55. Subtract using unrounded values to obtain 29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (8, 6) and
    B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Vertex form. R = x^2+y. A gives 8^2+6 = 70. B gives 9^2+6 = 87. Subtract using unrounded values to obtain 17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (6, 8) and
    B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Vertex form. R = x^2+y. A gives 6^2+8 = 44. B gives 4^2+8 = 24. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (7, 4) and
    B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Vertex form. R = x^2+y. A gives 7^2+4 = 53. B gives 8^2+4 = 68. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (1, 5) and
    B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '31'
  explanation: Vertex form. R = x^2+y. A gives 1^2+5 = 6. B gives 6^2+1 = 37. Subtract using unrounded values to obtain 31.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (4, 7) and
    B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Vertex form. R = x^2+y. A gives 4^2+7 = 23. B gives 5^2+5 = 30. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (8, 7) and
    B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Vertex form. R = x^2+y. A gives 8^2+7 = 71. B gives 8^2+8 = 72. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (1, 2) and
    B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Vertex form. R = x^2+y. A gives 1^2+2 = 3. B gives 5^2+7 = 32. Subtract using unrounded values to obtain 29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (5, 9) and
    B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Vertex form. R = x^2+y. A gives 5^2+9 = 34. B gives 6^2+3 = 39. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (7, 3) and
    B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Vertex form. R = x^2+y. A gives 7^2+3 = 52. B gives 6^2+5 = 41. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (7, 9) and
    B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-49'
  explanation: Vertex form. R = x^2+y. A gives 7^2+9 = 58. B gives 1^2+8 = 9. Subtract using unrounded values to obtain -49.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (4, 3) and
    B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14'
  explanation: Vertex form. R = x^2+y. A gives 4^2+3 = 19. B gives 2^2+1 = 5. Subtract using unrounded values to obtain -14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (9, 2) and
    B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-76'
  explanation: Vertex form. R = x^2+y. A gives 9^2+2 = 83. B gives 2^2+3 = 7. Subtract using unrounded values to obtain -76.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (7, 6) and
    B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Vertex form. R = x^2+y. A gives 7^2+6 = 55. B gives 8^2+1 = 65. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (9, 6) and
    B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-70'
  explanation: Vertex form. R = x^2+y. A gives 9^2+6 = 87. B gives 4^2+1 = 17. Subtract using unrounded values to obtain -70.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (4, 8) and
    B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Vertex form. R = x^2+y. A gives 4^2+8 = 24. B gives 6^2+6 = 42. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (8, 4) and
    B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-50'
  explanation: Vertex form. R = x^2+y. A gives 8^2+4 = 68. B gives 4^2+2 = 18. Subtract using unrounded values to obtain -50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (6, 1) and
    B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-33'
  explanation: Vertex form. R = x^2+y. A gives 6^2+1 = 37. B gives 1^2+3 = 4. Subtract using unrounded values to obtain -33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (5, 5) and
    B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26'
  explanation: Vertex form. R = x^2+y. A gives 5^2+5 = 30. B gives 7^2+7 = 56. Subtract using unrounded values to obtain 26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (8, 8) and
    B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-29'
  explanation: Vertex form. R = x^2+y. A gives 8^2+8 = 72. B gives 6^2+7 = 43. Subtract using unrounded values to obtain -29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (5, 7) and
    B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '41'
  explanation: Vertex form. R = x^2+y. A gives 5^2+7 = 32. B gives 8^2+9 = 73. Subtract using unrounded values to obtain 41.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (6, 3) and
    B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-23'
  explanation: Vertex form. R = x^2+y. A gives 6^2+3 = 39. B gives 3^2+7 = 16. Subtract using unrounded values to obtain -23.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (6, 5) and
    B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-32'
  explanation: Vertex form. R = x^2+y. A gives 6^2+5 = 41. B gives 2^2+5 = 9. Subtract using unrounded values to obtain -32.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (1, 8) and
    B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Vertex form. R = x^2+y. A gives 1^2+8 = 9. B gives 3^2+1 = 10. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (2, 1) and
    B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '49'
  explanation: Vertex form. R = x^2+y. A gives 2^2+1 = 5. B gives 7^2+5 = 54. Subtract using unrounded values to obtain 49.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (2, 3) and
    B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Vertex form. R = x^2+y. A gives 2^2+3 = 7. B gives 5^2+2 = 27. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (8, 1) and
    B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Vertex form. R = x^2+y. A gives 8^2+1 = 65. B gives 7^2+8 = 57. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the height on the parabola f(t)=t²+y at t=x, find the signed change from A to B. x = horizontal distance from the vertex. y = vertex height. A uses (4, 1) and
    B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Vertex form. R = x^2+y. A gives 4^2+1 = 17. B gives 3^2+6 = 15. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: Solve 2x^2 - 3x - 5 = 0 using the quadratic formula.
  given: a = 2, b = -3, c = -5
  required: The real roots of the equation
  steps:
  - 'Write the quadratic formula: x = (-b +/- sqrt(b^2 - 4ac)) / (2a).'
  - 'Substitute coefficients: x = (3 +/- sqrt((-3)^2 - 4(2)(-5))) / (2*2).'
  - 'Simplify the discriminant: 9 + 40 = 49, so sqrt(49) = 7.'
  - 'Compute both roots: x = (3 + 7)/4 = 10/4 = 5/2, and x = (3 - 7)/4 = -4/4 = -1.'
  answer: x = 5/2 and x = -1
  common_mistakes: 'Dropping the negative sign in -b or mishandling double negatives inside the discriminant, especially with c < 0.

    '
- id: w2
  problem: Solve x^2 - x - 6 >= 0 and write the answer in interval notation.
  given: x^2 - x - 6 >= 0
  required: Solution set in interval notation
  steps:
  - 'Factor the quadratic: (x - 3)(x + 2) >= 0.'
  - 'Identify critical points: x = 3 and x = -2.'
  - 'Test intervals: for x < -2, product is positive; between -2 and 3, product is negative; for x > 3, product is positive.'
  - Include the endpoints because the inequality is greater than or equal to zero.
  answer: (-infinity, -2] union [3, infinity)
  common_mistakes: 'Using open intervals when the inequality is non-strict (>= or <=), or reversing the sign rule without testing intervals.

    '
- id: case-1
  problem: Find the height on the parabola f(t)=t²+y at t=x. Horizontal distance from the vertex = 6. Vertex height = 3.
  given: x = 6, y = 3
  required: height on the parabola f(t)=t²+y at t=x
  steps:
  - The square measures displacement from the axis. Reversing the sign of the displacement leaves the height unchanged.
  - x = horizontal distance from the vertex. y = vertex height.
  - Substitute into R = x^2+y.
  - Calculate R = 6^2+3 = 39.
  answer: '39'
  common_mistakes: A negative displacement still gives a positive square. Square the distance before adding the height.
- id: case-2
  problem: Find the height on the parabola f(t)=t²+y at t=x. Horizontal distance from the vertex = 4. Vertex height = 5.
  given: x = 4, y = 5
  required: height on the parabola f(t)=t²+y at t=x
  steps:
  - The square measures displacement from the axis. Reversing the sign of the displacement leaves the height unchanged.
  - x = horizontal distance from the vertex. y = vertex height.
  - Substitute into R = x^2+y.
  - Calculate R = 4^2+5 = 21.
  - Check against the first case. The signed change is 21 − (39) = -18.
  answer: '21'
  common_mistakes: A negative displacement still gives a positive square. Square the distance before adding the height.
pillar: academics
order: 2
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

Quadratic equations appear throughout engineering economy, optimization, kinematics, and entrance-exam algebra. Recognizing the discriminant saves time by revealing root behavior before full calculation, while factoring and the quadratic formula cover nearly every algebraic case. Quadratic inequalities connect the same algebra to interval reasoning and parabolic sign analysis.

## Key ideas

A {{Quadratic equation|an equation of the form ax^2 + bx + c = 0 where a is not zero}} has degree two and at most two real roots. Factoring works fastest when integer factors are easy to spot. Completing the square rewrites the expression into vertex form and reveals the maximum or minimum directly.

The {{Discriminant|the value b^2 - 4ac, which tells whether a quadratic has two real roots, one repeated root, or no real roots}} determines the root type immediately:
- `D > 0`: two distinct real roots
- `D = 0`: one repeated real root
- `D < 0`: no real roots (two complex conjugate roots)

The graph of a quadratic is a {{Parabola|the U-shaped graph of a quadratic function, opening upward when a > 0 and downward when a < 0}}. Its vertex sits at `x = -b / (2a)`. When `a > 0`, the vertex is the minimum; when `a < 0`, the vertex is the maximum.

For quadratic inequalities, factor to get critical points, split the number line into intervals, test one value per interval, and write the result in {{Interval notation|a compact way of writing solution ranges using brackets and parentheses, such as [2, 5)}}. Use square brackets when the inequality is non-strict (`>=` or `<=`) and parentheses when it is strict (`>` or `<`).

## Formulas

- **Quadratic formula:** `x = (-b +/- sqrt(b^2 - 4ac)) / (2a)` — use for any quadratic equation.
- **Discriminant:** `D = b^2 - 4ac` — use to classify roots without fully solving.
- **Vertex x-coordinate:** `x = -b / (2a)` — use to locate the axis of symmetry and extreme value of a parabola.

## A rectangular booth with limited fencing

A school organization has 28 meters of temporary fencing and wants to enclose a rectangular activity area on all four sides. It must provide at least 40 square meters. A common first step is to find the dimensions that give exactly 40. That identifies the boundaries. The interesting decision is which dimensions between or outside those boundaries also work.

Let x be the width in meters and y the length. The perimeter equation is 2x + 2y = 28. Divide by two and solve for y to get y = 14 − x. Both dimensions must be positive, so 0 < x < 14. The area function becomes A(x) = x(14 − x) = 14x − x² in square meters. A width of 15 would imply a negative length even if a later algebraic manipulation happened to admit it.

Translate the requirement into 14x − x² ≥ 40. Moving everything to one side gives −x² + 14x − 40 ≥ 0. Multiply by −1 and reverse the inequality to obtain x² − 14x + 40 ≤ 0. The numbers 4 and 10 add to 14 and multiply to 40. Factoring produces (x − 4)(x − 10) ≤ 0.

## Find the useful side of each crossing

Choose one width below four, one between four and ten, and one above ten. At x = 2 the factors are −2 and −8. Their product is 16, which fails the condition. At x = 7 the product is 3 × (−3) = −9, which works. At x = 12 it becomes 8 × 2 = 16 and fails again.

Both endpoints produce zero in the factored expression. Return to the original area for confirmation. At width 4 the length is 10, giving 40 square meters. At width 10 the length is 4, giving the same area. Every real width in [4, 10] works, and every one satisfies the physical domain. Whole-meter widths give seven choices. If the rule instead requires more than 40 square meters, remove both endpoints, leaving five whole-meter choices.

## Use the vertex to challenge the brief

Complete the square without losing the leading negative sign. Start from A = −(x² − 14x). Half of fourteen is seven, and its square is forty-nine. Inside the parentheses write x² − 14x = (x − 7)² − 49. Multiplying by the outside negative gives A = 49 − (x − 7)².

The square of a real number cannot be negative. The largest possible area is therefore 49 square meters, reached only when the width equals seven. A revised requirement of 50 is impossible using this fencing. The quadratic formula would reach the same conclusion because the corresponding equation x² − 14x + 50 = 0 has discriminant 196 − 200 = −4.

An exact target of 49 behaves differently. The equation becomes (x − 7)² = 0. The root occurs twice, yet it names just one width. A graph of A(x) − 49 touches zero there and stays negative on both sides. A sign chart that automatically flips signs at every written root will give a false interval.

## Leave room for a walkway

Suppose an aisle restricts the width to at most six meters. Intersect the earlier interval with x ≤ 6. The result is [4, 6], and the largest available area occurs at x = 6, where 6 × 8 = 48. Choosing the unconstrained vertex would violate the new rule. Sketch the feasible interval directly on the horizontal axis before deciding which maximum to report.
