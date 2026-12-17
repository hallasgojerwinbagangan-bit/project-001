---
id: math-functions
subject: Mathematics
title: Functions and Their Graphs
summary: Define functions, identify domain and range, compose functions, and interpret common graph shapes. A fixed slope of two means that one more unit of input always adds two to
  the output. The vertical intercept tells you where counting starts. Use this model to find the value at x of f(t)=2t+y.
objectives:
- Determine the domain and range of algebraic functions.
- Evaluate and compose functions using inside-out substitution.
- Explain how intercept enters the model.
- Calculate the value at x of f(t)=2t+y.
- Separate an input change from a change in the assumptions.
prerequisites: []
last_verified: '2026-12-16'
verified_by: KitePorch
license: CC BY-NC-SA 4.0
sources:
- KitePorch original examples and exercises
formulas:
- name: Function composition
  expr: (f o g)(x) = f(g(x))
  when: Use when the output of one function becomes the input of another.
- name: Difference quotient
  expr: (f(x + h) - f(x)) / h
  when: Use to find the average rate of change or as the first step in computing a derivative.
- name: Function value
  expr: R = 2 × x+y
  when: Find the value at x of f(t)=2t+y. x = input. y = fixed offset.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Function
  definition: A relation that assigns exactly one output value to each valid input value.
- term: Domain
  definition: The set of all valid input values for which a function is defined.
- term: Range
  definition: The set of all resulting output values of a function.
- term: Vertical line test
  definition: A graphical check stating that a curve represents a function if no vertical line intersects it more than once.
- term: Intercept
  definition: Output when the input is zero.
quiz:
- id: q1
  difficulty: easy
  question: What is the domain of f(x) = 1 / (x - 3)?
  choices:
  - A. All real numbers
  - B. All real numbers except 3
  - C. All real numbers greater than 3
  - D. All real numbers except 0
  answer: B
  explanation: 'B is correct because division by zero is undefined, so x - 3 cannot equal 0, meaning x != 3. A ignores the denominator restriction. C confuses domain with an inequality
    condition. D excludes 0 instead of 3.

    '
- id: q2
  difficulty: easy
  question: If f(x) = 2x + 1 and g(x) = x^2, what is (f o g)(3)?
  choices:
  - A. 19
  - B. 49
  - C. 7
  - D. 10
  answer: A
  explanation: 'A is correct because g(3) = 3^2 = 9, then f(9) = 2(9) + 1 = 19. B squares the whole sum instead of applying g first. C computes f(3) = 7 and stops. D computes 3^2 + 1
    = 10 by dropping the factor of 2.

    '
- id: q3
  difficulty: medium
  question: Which statement about the vertical line test is correct?
  choices:
  - A. A graph is a function if any vertical line crosses it at least once.
  - B. A graph is a function if no vertical line crosses it more than once.
  - C. A graph is a function if no horizontal line crosses it more than once.
  - D. The vertical line test only applies to linear equations.
  answer: B
  explanation: 'B is correct because a single input x must correspond to at most one output y. A reverses the condition and would allow multiple outputs for one input. C describes the
    horizontal line test for one-to-one functions, not functions in general. D is false because the test applies to all functions.

    '
- id: q4
  difficulty: medium
  question: What are the domain and range of f(x) = sqrt(x - 4)?
  choices:
  - 'A. Domain: x >= 4; Range: y >= 0'
  - 'B. Domain: x >= 0; Range: y >= 4'
  - 'C. Domain: x > 4; Range: y > 0'
  - 'D. Domain: all real numbers; Range: y >= 0'
  answer: A
  explanation: 'A is correct because the radicand x - 4 must be nonnegative, so x >= 4, and a principal square root is always nonnegative, so y >= 0. B swaps domain and range concepts.
    C wrongly excludes the boundary x = 4 and y = 0. D ignores the restriction inside the square root.

    '
- id: q5
  difficulty: medium
  question: If f(x) = 3x - 2, what is f(a + 1)?
  choices:
  - A. 3a - 2
  - B. 3a + 1
  - C. 3a + 3
  - D. 3a - 1
  answer: B
  explanation: 'B is correct because f(a + 1) = 3(a + 1) - 2 = 3a + 3 - 2 = 3a + 1. A ignores the +1 argument. C forgets to subtract 2. D distributes 3 only to a and mishandles the constants.

    '
- id: q6
  difficulty: hard
  question: The graph of y = f(x) is shifted 2 units left and 3 units up. Which equation represents the new graph?
  choices:
  - A. y = f(x - 2) + 3
  - B. y = f(x + 2) + 3
  - C. y = f(x + 2) - 3
  - D. y = f(x - 2) - 3
  answer: B
  explanation: 'B is correct because shifting left by 2 replaces x with (x + 2), and shifting up by 3 adds 3 outside the function. A shifts right instead of left. C shifts left but down
    instead of up. D shifts right and down.

    '
- id: model-1
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 1 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. 2 × 1+6 = 8
  concept: Function value
  variant: true
  choices:
  - A. 12
  - B. 8
  - C. 13
  - D. 6
- id: model-2
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 6 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Function value. R = 2 × x+y. 2 × 6+6 = 18
  concept: Function value
  variant: true
  choices:
  - A. 19
  - B. 20
  - C. 36
  - D. 18
- id: model-3
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 5 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. 2 × 5+8 = 18
  concept: Function value
  variant: true
  choices:
  - A. 21
  - B. 18
  - C. 19
  - D. 20
- id: model-4
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 4 and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Function value. R = 2 × x+y. 2 × 4+3 = 11
  concept: Function value
  variant: true
  choices:
  - A. 11
  - B. 15
  - C. 10
  - D. 13
- id: model-5
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 4 and y = 5. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Function value. R = 2 × x+y. 2 × 4+5 = 13
  concept: Function value
  variant: true
  choices:
  - A. 15
  - B. 20
  - C. 12
  - D. 13
- id: model-6
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 8 and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Function value. R = 2 × x+y. 2 × 8+4 = 20
  concept: Function value
  variant: true
  choices:
  - A. 20
  - B. 19
  - C. 16
  - D. 24
- id: model-7
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 6 and y = 7. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. 2 × 6+7 = 19
  concept: Function value
  variant: true
  choices:
  - A. 22
  - B. 19
  - C. 23
  - D. 18
- id: model-8
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 2 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. 2 × 2+8 = 12
  concept: Function value
  variant: true
  choices:
  - A. 14
  - B. 12
  - C. 16
  - D. 10
- id: model-9
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 7 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Function value. R = 2 × x+y. 2 × 7+8 = 22
  concept: Function value
  variant: true
  choices:
  - A. 22
  - B. 26
  - C. 25
  - D. 15
- id: model-10
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 6 and y = 5. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Function value. R = 2 × x+y. 2 × 6+5 = 17
  concept: Function value
  variant: true
  choices:
  - A. 19
  - B. 20
  - C. 11
  - D. 17
- id: model-11
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 9 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: D
  explanation: Function value. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+9 = 23.
  concept: Function value
  variant: true
  choices:
  - A. 22
  - B. 24
  - C. 25
  - D. 23
- id: model-12
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 5 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+7 = 13.
  concept: Function value
  variant: true
  choices:
  - A. 12
  - B. 13
  - C. 17
  - D. 15
- id: model-13
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 8. The original x of 10 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+8 = 24.
  concept: Function value
  variant: true
  choices:
  - A. 28
  - B. 24
  - C. 27
  - D. 25
- id: model-14
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 4 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+1 = 5.
  concept: Function value
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 5
  - D. 2
- id: model-15
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 6. The original x of 4 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: D
  explanation: Function value. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+6 = 10.
  concept: Function value
  variant: true
  choices:
  - A. 14
  - B. 13
  - C. 8
  - D. 10
- id: model-16
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 10 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+9 = 25.
  concept: Function value
  variant: true
  choices:
  - A. 26
  - B. 25
  - C. 29
  - D. 72
- id: model-17
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 6. The original x of 9 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+6 = 20.
  concept: Function value
  variant: true
  choices:
  - A. 24
  - B. 42
  - C. 20
  - D. 19
- id: model-18
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 7 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+9 = 19.
  concept: Function value
  variant: true
  choices:
  - A. 23
  - B. 20
  - C. 19
  - D. 22
- id: model-19
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 6 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+7 = 15.
  concept: Function value
  variant: true
  choices:
  - A. 18
  - B. 15
  - C. 14
  - D. 28
- id: model-20
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 2. The original x of 6 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+2 = 10.
  concept: Function value
  variant: true
  choices:
  - A. 6
  - B. 11
  - C. 10
  - D. 8
- id: model-21
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 5. The original x of 9 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+5 = 19.
  concept: Function value
  variant: true
  choices:
  - A. 18
  - B. 19
  - C. 12
  - D. 21
- id: model-22
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 2. The original x of 10 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+2 = 18.
  concept: Function value
  variant: true
  choices:
  - A. 16
  - B. 22
  - C. 18
  - D. 17
- id: model-23
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 11 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+9 = 27.
  concept: Function value
  variant: true
  choices:
  - A. 26
  - B. 30
  - C. 27
  - D. 28
- id: model-24
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 6 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+1 = 9.
  concept: Function value
  variant: true
  choices:
  - A. 10
  - B. 9
  - C. 11
  - D. 4
- id: model-25
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 3. The original x of 10 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: D
  explanation: Function value. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+3 = 19.
  concept: Function value
  variant: true
  choices:
  - A. 24
  - B. 22
  - C. 18
  - D. 19
- id: model-26
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 6. The original x of 7 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+6 = 16.
  concept: Function value
  variant: true
  choices:
  - A. 19
  - B. 20
  - C. 16
  - D. 17
- id: model-27
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 3. The original x of 3 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: A
  explanation: Function value. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+3 = 5.
  concept: Function value
  variant: true
  choices:
  - A. 5
  - B. 8
  - C. 3
  - D. 6
- id: model-28
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 3 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: D
  explanation: Function value. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+1 = 3.
  concept: Function value
  variant: true
  choices:
  - A. 4
  - B. 7
  - C. 1
  - D. 3
- id: model-29
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 9 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Function value. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+7 = 21.
  concept: Function value
  variant: true
  choices:
  - A. 24
  - B. 21
  - C. 49
  - D. 20
- id: model-30
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 4. The original x of 9 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Function value. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+4 = 18.
  concept: Function value
  variant: true
  choices:
  - A. 28
  - B. 17
  - C. 18
  - D. 19
- id: model-31
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 11 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: '19'
  explanation: Function value. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+1 = 19.
  concept: Function value
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 3. The original x of 4 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: '7'
  explanation: Function value. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+3 = 7.
  concept: Function value
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 3 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: '11'
  explanation: Function value. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+9 = 11.
  concept: Function value
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 8. The original x of 3 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: '10'
  explanation: Function value. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+8 = 10.
  concept: Function value
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 7 was two units too high. Use the corrected x. Give the number only,
    rounded to three decimal places if needed.
  answer: '17'
  explanation: Function value. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+7 = 17.
  concept: Function value
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 5) and B uses (1, 4) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+5 = 15. B gives 2 × 1+4 = 6. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 2) and B uses (3, 5) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+2 = 12. B gives 2 × 3+5 = 11. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 5) and B uses (9, 3) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+5 = 9. B gives 2 × 9+3 = 21. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (8, 1) and B uses (9, 7) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 8+1 = 17. B gives 2 × 9+7 = 25. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 5) and B uses (3, 9) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+5 = 23. B gives 2 × 3+9 = 15. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 4) and B uses (3, 4) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+4 = 8. B gives 2 × 3+4 = 10. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (8, 7) and B uses (6, 2) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Function value. R = 2 × x+y. A gives 2 × 8+7 = 23. B gives 2 × 6+2 = 14. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 7) and B uses (9, 8) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+7 = 11. B gives 2 × 9+8 = 26. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (4, 8) and B uses (1, 6) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 4+8 = 16. B gives 2 × 1+6 = 8. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (7, 3) and B uses (1, 2) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Function value. R = 2 × x+y. A gives 2 × 7+3 = 17. B gives 2 × 1+2 = 4. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (6, 4) and B uses (1, 5) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Function value. R = 2 × x+y. A gives 2 × 6+4 = 16. B gives 2 × 1+5 = 7. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 3) and B uses (2, 2) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+3 = 13. B gives 2 × 2+2 = 6. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 4) and B uses (4, 4) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+4 = 14. B gives 2 × 4+4 = 12. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (1, 4) and B uses (6, 9) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Function value. R = 2 × x+y. A gives 2 × 1+4 = 6. B gives 2 × 6+9 = 21. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 5) and B uses (3, 1) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+5 = 11. B gives 2 × 3+1 = 7. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 3) and B uses (2, 9) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+3 = 21. B gives 2 × 2+9 = 13. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 7) and B uses (7, 1) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+7 = 25. B gives 2 × 7+1 = 15. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 9) and B uses (8, 6) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+9 = 15. B gives 2 × 8+6 = 22. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 4) and B uses (3, 2) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+4 = 10. B gives 2 × 3+2 = 8. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (6, 2) and B uses (1, 6) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Function value. R = 2 × x+y. A gives 2 × 6+2 = 14. B gives 2 × 1+6 = 8. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 8) and B uses (9, 6) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+8 = 26. B gives 2 × 9+6 = 24. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (7, 2) and B uses (3, 3) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 7+2 = 16. B gives 2 × 3+3 = 9. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (1, 2) and B uses (6, 8) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Function value. R = 2 × x+y. A gives 2 × 1+2 = 4. B gives 2 × 6+8 = 20. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (1, 5) and B uses (5, 1) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Function value. R = 2 × x+y. A gives 2 × 1+5 = 7. B gives 2 × 5+1 = 11. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 2) and B uses (4, 9) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+2 = 6. B gives 2 × 4+9 = 17. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (4, 4) and B uses (4, 6) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 4+4 = 12. B gives 2 × 4+6 = 14. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (6, 9) and B uses (9, 2) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Function value. R = 2 × x+y. A gives 2 × 6+9 = 21. B gives 2 × 9+2 = 20. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 1) and B uses (1, 7) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+1 = 7. B gives 2 × 1+7 = 9. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 9) and B uses (8, 5) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+9 = 13. B gives 2 × 8+5 = 21. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (7, 1) and B uses (9, 4) in (x, y) order. Subtract A from B. Give
    the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 7+1 = 15. B gives 2 × 9+4 = 22. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: If f(x) = 2x + 1 and g(x) = x^2, find (f o g)(3) step by step.
  given: f(x) = 2x + 1, g(x) = x^2
  required: (f o g)(3)
  steps:
  - 'Write the composition definition: (f o g)(3) = f(g(3)).'
  - 'Evaluate the inner function first: g(3) = 3^2 = 9.'
  - 'Substitute 9 into f: f(9) = 2(9) + 1.'
  - 'Simplify: 18 + 1 = 19.'
  answer: '19'
  common_mistakes: 'Computing f(3) first and then applying g reverses the order. Composition always works inside-out.

    '
- id: w2
  problem: Find the domain of f(x) = (x + 2) / (x^2 - 9).
  given: f(x) = (x + 2) / (x^2 - 9)
  required: The set of all real x for which f(x) is defined
  steps:
  - A rational function is undefined where its denominator equals zero.
  - 'Set the denominator to zero: x^2 - 9 = 0.'
  - 'Factor: (x - 3)(x + 3) = 0.'
  - 'Solve: x = 3 or x = -3.'
  - Exclude these values from the real numbers.
  answer: All real numbers except x = 3 and x = -3
  common_mistakes: 'Setting only the numerator to zero or excluding x = 9 instead of taking the square roots of 9.

    '
- id: case-1
  problem: Find the value at x of f(t)=2t+y. Input = 6. Fixed offset = 3.
  given: x = 6, y = 3
  required: value at x of f(t)=2t+y
  steps:
  - A fixed slope of two means that one more unit of input always adds two to the output. The vertical intercept tells you where counting starts.
  - x = input. y = fixed offset.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 6+3 = 15.
  answer: '15'
  common_mistakes: An offset is added once. Doubling the whole sum changes the intercept.
- id: case-2
  problem: Find the value at x of f(t)=2t+y. Input = 4. Fixed offset = 5.
  given: x = 4, y = 5
  required: value at x of f(t)=2t+y
  steps:
  - A fixed slope of two means that one more unit of input always adds two to the output. The vertical intercept tells you where counting starts.
  - x = input. y = fixed offset.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 4+5 = 13.
  - Check against the first case. The signed change is 13 − (15) = -2.
  answer: '13'
  common_mistakes: An offset is added once. Doubling the whole sum changes the intercept.
pillar: academics
order: 1
track: Core
contexts:
- college_broad
- review_college
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r3
curriculum_code: KitePorch independent review
semester: Flexible review
minutes: 25
verification_scope: Editorial build and structural checks only
changelog: Expanded review and checks
---

## Overview

Functions are the central language of college algebra, calculus, engineering economy, and operations research. Every model you build later—cost as a function of units produced, demand as a function of price, or probability as a function of time—depends on understanding what a function is, where it is valid, and how it behaves when plotted. Both Industrial Engineering coursework and college entrance exams rely heavily on function notation, domain restrictions, and graph transformations.

## Key ideas

A {{Function|a relation that assigns exactly one output value to each valid input value}} is like a machine: you feed in an input from the domain, and it produces exactly one output in the range. The notation `f(x)` does not mean `f` multiplied by `x`; it means "the rule named `f` applied to the input `x`."

The {{Domain|the set of all valid input values for which a function is defined}} comes from physical and algebraic restrictions. Two common restrictions appear constantly in exams:
- **Division by zero:** the denominator of any fraction cannot equal zero.
- **Even roots of negative numbers:** inside a square root, the expression must be zero or positive.

The {{Range|the set of all resulting output values of a function}} is found by asking what outputs the rule can actually produce. For `f(x) = x^2` on all real numbers, the output can never be negative, so the range is `y >= 0`.

Graphically, the {{Vertical line test|a graphical check stating that a curve represents a function if no vertical line intersects it more than once}} verifies whether a relation is a function. If a vertical line hits a graph twice, one input produces two outputs—so the relation is not a function.

Function composition applies one rule inside another. In `(f o g)(x) = f(g(x))`, always evaluate `g` first, then feed its output into `f`. This inside-out order is one of the most frequently tested traps on entrance exams and appears directly in engineering calculations such as compound interest and unit conversions.

Graph transformations follow simple rules. Adding or subtracting inside the argument shifts horizontally in the **opposite** direction of the sign; adding or subtracting outside shifts vertically in the **same** direction. Multiplying outside stretches or compresses vertically and reflects across the x-axis when negative.

## Formulas

- **Function composition:** `(f o g)(x) = f(g(x))` — use when the output of one function becomes the input of another.
- **Difference quotient:** `(f(x + h) - f(x)) / h` — use to find the average rate of change or as the first step in computing a derivative.

## Applied extension · Linear functions

## How the model works

A fixed slope of two means that one more unit of input always adds two to the output. The vertical intercept tells you where counting starts.

Use **Function value** when the requested quantity is the value at x of f(t)=2t+y. x = input. y = fixed offset. Recall the meaning of {{Intercept|Output when the input is zero}} before using the model.

## Compare two decisions

With x = 6 and y = 3, the calculation gives `2 × 6+3 = 15`. Hold y at 3 and raise x to 7. The result becomes `2 × 7+3 = 17`. The change attributable to this one input under the stated model is **2**. If both inputs vary at once, this comparison no longer isolates x.

## Trap to avoid

An offset is added once. Doubling the whole sum changes the intercept.

## Independent check

Use x = 8 and y = 4, then exchange the two values. Predict whether the result changes before calculating.

- First case gives `2 × 8+4 = 20`.
- Exchanged values give `2 × 4+8 = 16`.
- The result changes. Keep each value attached to the correct label.

Round once at the end of a calculation. Report the requested unit in written work. For the numerical drills enter the number alone.
