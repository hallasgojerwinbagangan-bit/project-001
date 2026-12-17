---
id: math-functions
subject: Mathematics
title: Functions and Their Graphs
summary: Identify the domain and range of a function, read a graph, and compose or invert rules. Use a printing price with a setup fee to explain why doubling the number of
  pages does not double the cost.
objectives:
- Determine the domain and range of algebraic functions.
- Evaluate and compose functions using inside-out substitution.
- Derive the inverse of a service charge and determine which invoices could actually occur.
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
- name: Value of the example linear function
  expr: R = 2 × x+y
  when: Find the value at x of f(t)=2t+y. x = input. y = fixed offset.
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
  definition: A point where the graph meets a coordinate axis. The vertical intercept gives the output at zero when zero belongs to the domain.
- term: Inverse function
  definition: A rule that recovers the original input from each attainable output. It requires a one-to-one relationship on the chosen domain.
- term: Image
  definition: The particular output assigned to a specified input. The image of a set consists of all outputs reached from inputs in that set.
- term: Piecewise function
  definition: One function specified by different rules on different parts of its domain. Exactly one output must be determined wherever the function is defined.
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
  explanation: 'B is correct because division by zero is undefined, so x - 3 cannot equal 0, meaning x != 3. A ignores the denominator restriction. C confuses domain with an
    inequality condition. D excludes 0 instead of 3.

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
  explanation: 'A is correct because g(3) = 3^2 = 9, then f(9) = 2(9) + 1 = 19. B squares the whole sum instead of applying g first. C computes f(3) = 7 and stops. D computes
    3^2 + 1 = 10 by dropping the factor of 2.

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
  explanation: 'B is correct because a single input x must correspond to at most one output y. A reverses the condition and would allow multiple outputs for one input. C describes
    the horizontal line test for one-to-one functions, not functions in general. D is false because the test applies to all functions.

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
  explanation: 'A is correct because the radicand x - 4 must be nonnegative, so x >= 4, and a principal square root is always nonnegative, so y >= 0. B swaps domain and range
    concepts. C wrongly excludes the boundary x = 4 and y = 0. D ignores the restriction inside the square root.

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
  explanation: 'B is correct because f(a + 1) = 3(a + 1) - 2 = 3a + 3 - 2 = 3a + 1. A ignores the +1 argument. C forgets to subtract 2. D distributes 3 only to a and mishandles
    the constants.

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
  explanation: 'B is correct because shifting left by 2 replaces x with (x + 2), and shifting up by 3 adds 3 outside the function. A shifts right instead of left. C shifts
    left but down instead of up. D shifts right and down.

    '
- id: model-1
  difficulty: easy
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 1 and y = 6. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 6 and y = 6. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 5 and y = 8. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 4 and y = 3. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 4 and y = 5. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 8 and y = 4. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 6 and y = 7. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 2 and y = 8. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 7 and y = 8. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. Use x = 6 and y = 5. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 9 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 5 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 8. The original x of 10 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 4 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 6. The original x of 4 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 10 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 6. The original x of 9 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 7 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 6 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 2. The original x of 6 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 5. The original x of 9 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 2. The original x of 10 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 11 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 6 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 3. The original x of 10 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 6. The original x of 7 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 3. The original x of 3 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 3 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 9 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 4. The original x of 9 was two units too high. Use the corrected x. Choose the
    best answer. Round to three decimal places if needed.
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
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 1. The original x of 11 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Function value. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+1 = 19.
  concept: Function value
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 3. The original x of 4 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Function value. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+3 = 7.
  concept: Function value
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 9. The original x of 3 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Function value. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+9 = 11.
  concept: Function value
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 8. The original x of 3 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Function value. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+8 = 10.
  concept: Function value
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the value at x of f(t)=2t+y. x = input. y = fixed offset. The recorded y is 7. The original x of 7 was two units too high. Use the corrected x. Give the number
    only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Function value. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+7 = 17.
  concept: Function value
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 5) and B uses (1, 4) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+5 = 15. B gives 2 × 1+4 = 6. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 2) and B uses (3, 5) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+2 = 12. B gives 2 × 3+5 = 11. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 5) and B uses (9, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+5 = 9. B gives 2 × 9+3 = 21. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (8, 1) and B uses (9, 7) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 8+1 = 17. B gives 2 × 9+7 = 25. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 5) and B uses (3, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+5 = 23. B gives 2 × 3+9 = 15. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 4) and B uses (3, 4) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+4 = 8. B gives 2 × 3+4 = 10. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (8, 7) and B uses (6, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Function value. R = 2 × x+y. A gives 2 × 8+7 = 23. B gives 2 × 6+2 = 14. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 7) and B uses (9, 8) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+7 = 11. B gives 2 × 9+8 = 26. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (4, 8) and B uses (1, 6) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 4+8 = 16. B gives 2 × 1+6 = 8. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (7, 3) and B uses (1, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Function value. R = 2 × x+y. A gives 2 × 7+3 = 17. B gives 2 × 1+2 = 4. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (6, 4) and B uses (1, 5) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Function value. R = 2 × x+y. A gives 2 × 6+4 = 16. B gives 2 × 1+5 = 7. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 3) and B uses (2, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+3 = 13. B gives 2 × 2+2 = 6. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (5, 4) and B uses (4, 4) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 5+4 = 14. B gives 2 × 4+4 = 12. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (1, 4) and B uses (6, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Function value. R = 2 × x+y. A gives 2 × 1+4 = 6. B gives 2 × 6+9 = 21. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 5) and B uses (3, 1) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+5 = 11. B gives 2 × 3+1 = 7. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 3) and B uses (2, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+3 = 21. B gives 2 × 2+9 = 13. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 7) and B uses (7, 1) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+7 = 25. B gives 2 × 7+1 = 15. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 9) and B uses (8, 6) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+9 = 15. B gives 2 × 8+6 = 22. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 4) and B uses (3, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+4 = 10. B gives 2 × 3+2 = 8. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (6, 2) and B uses (1, 6) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Function value. R = 2 × x+y. A gives 2 × 6+2 = 14. B gives 2 × 1+6 = 8. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (9, 8) and B uses (9, 6) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 9+8 = 26. B gives 2 × 9+6 = 24. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (7, 2) and B uses (3, 3) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 7+2 = 16. B gives 2 × 3+3 = 9. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (1, 2) and B uses (6, 8) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Function value. R = 2 × x+y. A gives 2 × 1+2 = 4. B gives 2 × 6+8 = 20. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (1, 5) and B uses (5, 1) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Function value. R = 2 × x+y. A gives 2 × 1+5 = 7. B gives 2 × 5+1 = 11. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 2) and B uses (4, 9) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+2 = 6. B gives 2 × 4+9 = 17. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (4, 4) and B uses (4, 6) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 4+4 = 12. B gives 2 × 4+6 = 14. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (6, 9) and B uses (9, 2) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Function value. R = 2 × x+y. A gives 2 × 6+9 = 21. B gives 2 × 9+2 = 20. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (3, 1) and B uses (1, 7) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Function value. R = 2 × x+y. A gives 2 × 3+1 = 7. B gives 2 × 1+7 = 9. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (2, 9) and B uses (8, 5) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Function value. R = 2 × x+y. A gives 2 × 2+9 = 13. B gives 2 × 8+5 = 21. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the value at x of f(t)=2t+y, find the signed change from A to B. x = input. y = fixed offset. A uses (7, 1) and B uses (9, 4) in (x, y) order. Subtract A from
    B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Function value. R = 2 × x+y. A gives 2 × 7+1 = 15. B gives 2 × 9+4 = 22. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: starter-01
  difficulty: easy
  starter: concept
  concept: Function rule
  question: Which table defines y as a function of x?
  choices:
  - A. (1, 3), (1, 5), (2, 4)
  - B. (1, 5), (2, 5), (3, 7)
  - C. (2, 3), (3, 4), (2, 6)
  - D. (3, 1), (3, 2), (3, 3)
  answer: B
  explanation: Each input must have just one output. Two different inputs may both map to 5.
- id: starter-02
  difficulty: easy
  starter: application
  concept: Practical domain
  question: A printer accepts jobs of 1 to 80 whole pages. Which domain describes the page count n?
  choices:
  - A. Every real number from 1 to 80
  - B. All nonnegative integers
  - C. Integers from 1 through 80
  - D. All integers below 80
  answer: C
  explanation: A count cannot include a fraction of a page, zero, or a job over 80 pages.
- id: starter-03
  difficulty: easy
  starter: calculation
  concept: Function composition
  question: An order of 8 pages costs p(n) = 3n pesos before delivery. Delivery changes a bill b to d(b) = b + 20. Find
    d(p(8)).
  choices:
  - A. ₱44
  - B. ₱84
  - C. ₱24
  - D. ₱31
  answer: A
  explanation: Printing costs 3 × 8 = 24 pesos. Add 20 once to the bill. Applying delivery to the page count would give
    84.
- id: starter-04
  difficulty: easy
  starter: error
  concept: Graph test
  question: A student rejects y = x² as a function because a horizontal line crosses it twice. What is the mistake?
  choices:
  - A. Squaring must give a negative output
  - B. A graph must pass through the origin
  - C. Only straight lines are functions
  - D. One must check for multiple outputs at a fixed x
  answer: D
  explanation: A vertical line fixes x. Horizontal crossings test whether two inputs share an output, which is allowed.
- id: starter-05
  difficulty: easy
  starter: concept
  concept: Range
  question: A sensor reports y = 10 − x for inputs x in {1, 4, 9}. What is its range?
  choices:
  - A. {1, 4, 9}
  - B. {1, 6, 9}
  - C. Every real number from 1 to 9
  - D. {11, 14, 19}
  answer: B
  explanation: The three outputs are 9, 6 and 1. Values between them need not be attainable.
- id: starter-06
  difficulty: easy
  starter: application
  concept: Intercept
  question: In C(n) = 25 + 2n, a print shop charges a setup fee and a price per page. What does the vertical intercept
    represent?
  choices:
  - A. The ₱25 setup fee
  - B. The ₱2 price per page
  - C. The maximum page count
  - D. The page count for a ₱25 discount
  answer: A
  explanation: The constant 25 remains when the variable charge is zero. It is the fixed part of the model.
- id: starter-07
  difficulty: easy
  starter: error
  concept: Inverse operations
  question: A cashier solves b = 4n + 12 by writing n = b/4 − 12. Which correction is valid?
  choices:
  - A. n = (b + 12)/4
  - B. n = 4(b − 12)
  - C. n = (b − 12)/4
  - D. n = b − 12/4
  answer: C
  explanation: Undo the addition on the whole bill first. Dividing just b leaves the setup fee incorrectly scaled.
- id: starter-08
  difficulty: easy
  starter: calculation
  concept: Piecewise pricing
  question: The first 10 pages cost ₱3 each and each extra page costs ₱2. How much do 14 pages cost?
  choices:
  - A. ₱28
  - B. ₱42
  - C. ₱32
  - D. ₱38
  answer: D
  explanation: The two blocks cost 10 × 3 and 4 × 2 pesos. Only the last four pages receive the lower rate.
- id: starter-09
  difficulty: easy
  starter: application
  concept: Attainable outputs
  question: A shop bills ₱10 plus ₱4 per whole copy. Which invoice is impossible under this rule?
  choices:
  - A. ₱14
  - B. ₱18
  - C. ₱24
  - D. ₱30
  answer: C
  explanation: Subtracting the fixed fee from 24 leaves 14. That would require 3.5 copies. The other totals buy 1, 2
    and 5 copies.
- id: starter-10
  difficulty: easy
  starter: concept
  concept: Inverse uniqueness
  question: On all real inputs, which fact prevents f(x) = x² from having a single-valued inverse?
  choices:
  - A. Both −2 and 2 give 4
  - B. Its graph passes through zero
  - C. It has infinitely many inputs
  - D. It has no negative outputs
  answer: A
  explanation: An inverse must recover exactly one input for each attainable output. The output 4 has two possible inputs.
- id: graph-mc-1
  difficulty: medium
  transfer: true
  concept: Domain after cancellation
  question: A student cancels (x − 4) in (x² − 16)/(x − 4). What must stay on the graph of the original rule?
  choices:
  - A. A filled point at (4, 8)
  - B. A hole at (4, 8)
  - C. A hole at (−4, 0)
  - D. A vertical line at x = 4
  answer: B
  explanation: Factoring gives (x − 4)(x + 4). The line y = x + 4 describes every allowed input, but the original denominator still excludes 4.
- id: graph-mc-2
  difficulty: medium
  transfer: true
  concept: Discrete range
  question: A shop charges ₱3 plus ₱2 per whole page, from 1 through 50 pages. With a ₱58 budget, which exact bill can you pay for an allowed order?
  choices:
  - A. ₱3
  - B. ₱58
  - C. ₱59
  - D. ₱57
  answer: D
  explanation: Exactly ₱58 would require 27.5 pages. You can afford 27 whole pages for ₱57. A ₱3 bill would require zero pages and ₱59 exceeds the budget.
- id: graph-mc-3
  difficulty: medium
  transfer: true
  concept: Reading a translated graph
  question: The only peak of f is at (2, 7). Where is the peak of g(x) = f(x − 3) + 1?
  choices:
  - A. (5, 8)
  - B. (−1, 8)
  - C. (5, 6)
  - D. (2, 11)
  answer: A
  explanation: The argument must still equal 2, so x − 3 = 2. The outside addition raises 7 to 8.
- id: graph-mc-4
  difficulty: medium
  transfer: true
  concept: Order of operations
  question: A voucher removes ₱5 and a discount multiplies a price by 0.8. Which expression gives the price if the voucher is applied first to a ₱50 order?
  choices:
  - A. 0.8 × 50 − 5
  - B. 50 − 0.8 × 5
  - C. 0.8 × (50 − 5)
  - D. 0.8 × (50 + 5)
  answer: C
  explanation: The discount acts on the remaining ₱45. Discounting the original price first would give ₱35 instead of ₱36.
- id: graph-mc-5
  difficulty: medium
  transfer: true
  concept: Inverse on a branch
  question: The rule f(x) = x² is restricted to x ≤ 0. Which rule recovers the input from any allowed output y?
  choices:
  - A. y/2
  - B. √y
  - C. −√y
  - D. −y²
  answer: C
  explanation: The square has two possible signs before restriction. Only the nonpositive root belongs to the chosen domain.
- id: graph-mc-6
  difficulty: medium
  transfer: true
  concept: Closed endpoint
  question: For real x, h(x) = x + 3 when x < 2 and h(x) = 9 when x ≥ 2. What is drawn at x = 2?
  choices:
  - A. Open at 5, filled at 9
  - B. Filled at 5, open at 9
  - C. Filled at both 5 and 9
  - D. Open at both 5 and 9
  answer: A
  explanation: The first branch stops short of 2. Equality belongs to the constant branch, so the point at height 9 is included.
- id: graph-mc-7
  difficulty: medium
  transfer: true
  concept: Rate from two readings
  question: A tank contains 46 L at minute 2 and 22 L at minute 8. Which value is the signed average rate of change of the amount inside?
  choices:
  - A. −24 L/min
  - B. 4 L/min
  - C. −3 L/min
  - D. −4 L/min
  answer: D
  explanation: The change is 22 − 46 = −24 L over 8 − 2 = 6 minutes. The negative sign records the decrease.
- id: graph-mc-8
  difficulty: medium
  transfer: true
  concept: Vertical line test
  question: Which set of ordered pairs fails to give a function of the first coordinate?
  choices:
  - A. (1, 5), (2, 5)
  - B. (1, 5), (1, 6)
  - C. (−1, 1), (1, 1)
  - D. (2, 1), (1, 2)
  answer: B
  explanation: The input 1 would need two outputs, 5 and 6. Different inputs may share the same output.
- id: graph-mc-9
  difficulty: medium
  transfer: true
  concept: Composition domain
  question: For f(u) = √u and g(x) = 5 − x, which real inputs allow f(g(x))?
  choices:
  - A. x ≥ 5
  - B. x ≤ 5
  - C. x < 5
  - D. All real x
  answer: B
  explanation: The square root needs 5 − x ≥ 0. Zero under the root is allowed, so 5 belongs.
- id: graph-mc-10
  difficulty: medium
  transfer: true
  concept: Equal changes
  question: For C(n) = 3 + 2n pesos, why does doubling a positive page count add less than the original bill?
  choices:
  - A. The setup charge is paid once.
  - B. The rate drops to ₱1 per page.
  - C. Doubling removes the setup charge.
  - D. The second group of pages is free.
  answer: A
  explanation: The difference C(2n) − C(n) is 2n pesos. A second separate order would also have a ₱3 charge.
- id: graph-mc-11
  difficulty: medium
  transfer: true
  concept: Image of a set
  question: Apply f(x) = x² − 1 to the inputs −2, 0 and 2. Which set lists exactly the distinct outputs?
  choices:
  - A. {−2, 0, 2}
  - B. {0, 4}
  - C. {−1, 1, 3}
  - D. {−1, 3}
  answer: D
  explanation: Both signs of 2 give 3, and zero gives −1. A set records 3 once.
- id: graph-mc-12
  difficulty: medium
  transfer: true
  concept: Intercept versus prediction
  question: Only orders of 1 to 50 pages are accepted. On the extended line y = 2x + 3, what does (0, 3) tell the cashier?
  choices:
  - A. A zero-page order is allowed.
  - B. The minimum bill is ₱3.
  - C. The fixed part of the price is ₱3.
  - D. The rate is ₱3 per page.
  answer: C
  explanation: The line separates a fixed charge of 3 from a slope of 2. The first actual order is one page for ₱5.
- id: graph-mc-13
  difficulty: medium
  transfer: true
  concept: Input or output reflection
  question: A graph contains (−2, 5). Which point must be on y = −f(x) if the original graph is y = f(x)?
  choices:
  - A. (−2, −5)
  - B. (2, 5)
  - C. (2, −5)
  - D. (5, −2)
  answer: A
  explanation: The minus sign acts on the output. Keep the input −2 and change 5 to −5.
- id: graph-mc-14
  difficulty: medium
  transfer: true
  concept: Reading a lookup table
  question: A table gives f(1) = 4, f(2) = 1 and f(4) = 7. What is f(f(2))?
  choices:
  - A. 7
  - B. 1
  - C. 4
  - D. 2
  answer: C
  explanation: Start at 2, read the output 1, then use 1 as the new input to get 4.
- id: graph-mc-15
  difficulty: medium
  transfer: true
  concept: Missing input
  question: A machine accepts only the codes 2, 4 and 6. A rule sends them to 1, 2 and 3 respectively. Why is a second application impossible for code 6?
  choices:
  - A. Two inputs share the output 3.
  - B. The first result is outside the input set.
  - C. Code 6 has no first result.
  - D. All functions must be applied once only.
  answer: B
  explanation: Code 6 produces 3. There is no instruction for code 3. Code 4, in contrast, produces 2 and can be used again.
- id: graph-mc-16
  difficulty: medium
  transfer: true
  concept: Minimum output
  question: Which is the exact range of f(x) = (x + 1)² − 4 for real x?
  choices:
  - A. y ≤ −4
  - B. y > −4
  - C. y ≥ −1
  - D. y ≥ −4
  answer: D
  explanation: A square is nonnegative and reaches zero at x = −1. Every output from −4 upward can be reached.
- id: graph-mc-17
  difficulty: medium
  transfer: true
  concept: Input recovery
  question: A scale displays d = 3m + 6 for a mass m. Which procedure recovers the mass?
  choices:
  - A. Divide d by 3, then subtract 6.
  - B. Subtract 3, then divide by 6.
  - C. Multiply d by 3, then add 6.
  - D. Subtract 6, then divide by 3.
  answer: D
  explanation: Reverse the last operation first. Removing 6 leaves three times the mass.
- id: graph-mc-18
  difficulty: medium
  transfer: true
  concept: Comparing two graphs
  question: The lines for two pricing rules meet at (12, 45), with pages on the horizontal axis and pesos on the vertical. What follows?
  choices:
  - A. The firms have identical rates.
  - B. Both charge ₱45 for 12 pages.
  - C. Both charge ₱12 for 45 pages.
  - D. Both charge ₱45 for every order.
  answer: B
  explanation: An intersection gives one shared input and its matching output. It says nothing about equal slopes.
- id: graph-mc-19
  difficulty: medium
  transfer: true
  concept: Difference quotient restriction
  question: For f(x) = 3x + 2, a classmate simplifies (f(x + h) − f(x))/h to 3. Which condition belongs with the original quotient?
  choices:
  - A. x must be positive.
  - B. h must be positive.
  - C. h must be nonzero.
  - D. x must be nonzero.
  answer: C
  explanation: The numerator is 3h. Cancellation works for either sign of h, but division by zero was never defined.
- id: graph-mc-20
  difficulty: medium
  transfer: true
  concept: Capped prices
  question: A shop charges the smaller of 3 + 2n and 43 pesos for whole page counts 1 to 50. Which change makes the page count recoverable from every receipt in
    the revised range?
  choices:
  - A. Allow only 1 to 20 pages.
  - B. Allow only 20 to 50 pages.
  - C. Allow only even page counts from 2 to 50.
  - D. Allow all orders of at least 10 pages up to 50.
  answer: A
  explanation: Through 20 pages each bill increases by ₱2. Every other proposed domain contains at least two orders priced at ₱43.
- id: graph-id-1
  type: identification
  difficulty: medium
  transfer: true
  concept: Read the inner table
  question: A table gives f(−2) = 5 and f(5) = 9. If g(x) = 3 − x, what is g(f(−2))? Enter the number only.
  answer: '-2'
  explanation: The inner lookup gives 5. Subtract that result from 3 to obtain −2.
- id: graph-id-2
  type: identification
  difficulty: medium
  transfer: true
  concept: Recover a fixed fee
  question: A linear bill rises by ₱4 per item. The total at 7 items is ₱39. What is the fixed fee in pesos? Enter the number only.
  answer: '11'
  explanation: Seven items account for 28 pesos. The balance is 39 − 28 = 11 pesos.
- id: graph-id-3
  type: identification
  difficulty: medium
  transfer: true
  concept: Choose the correct branch
  question: For orders up to 8 pages the fee is ₱15. Each additional page costs ₱3. How many pesos does an 11-page order cost? Enter the number only.
  answer: '24'
  explanation: The first 8 pages cost 15 pesos together. Only 3 more pages incur a charge, giving 15 + 9 = 24.
- id: graph-id-4
  type: identification
  difficulty: medium
  transfer: true
  concept: Missing point
  question: The graph y = (x² − 25)/(x − 5) has a hole. What is the vertical coordinate of that hole? Enter the number only.
  answer: '10'
  explanation: Cancel x − 5 away from 5. The line x + 5 would have height 10 at the excluded input.
- id: graph-id-5
  type: identification
  difficulty: medium
  transfer: true
  concept: Boundary input
  question: What is the smallest real x allowed by f(x) = √(2x − 14)? Enter the number only.
  answer: '7'
  explanation: Set 2x − 14 ≥ 0. The endpoint 7 gives a square root of zero.
- id: graph-id-6
  type: identification
  difficulty: hard
  transfer: true
  concept: Multiplicity at a cap
  question: A print shop takes 1 through 50 whole pages and charges the smaller of 3 + 2n and 43 pesos. How many distinct orders by page count cost exactly ₱43?
    Enter the number only.
  answer: '31'
  explanation: The first match is n = 20. Include both ends of 20 through 50 to get 50 − 20 + 1 = 31.
- id: graph-id-7
  type: identification
  difficulty: hard
  transfer: true
  concept: Moving a peak
  question: A sensor trace f has its unique maximum at input 7. At what x does g(x) = 4f(2x + 5) − 3 reach its maximum? Enter the number only.
  answer: '1'
  explanation: The positive outer multiplier preserves the peak. Its argument must be 7, so 2x + 5 = 7 gives x = 1.
- id: graph-id-8
  type: identification
  difficulty: hard
  transfer: true
  concept: Nested root restriction
  question: Let f(u) = √(6 − u) and g(x) = 2x − 10. What is the largest real input to f(g(x))? Enter the number only.
  answer: '8'
  explanation: The outer rule requires 2x − 10 ≤ 6. At x = 8 the root is zero, and larger inputs make it nonreal.
- id: graph-id-9
  type: identification
  difficulty: hard
  transfer: true
  concept: Reverse two adjustments
  question: An invoice is reduced by a ₱6 voucher and then by 20 percent of the remaining amount. The final price is ₱36. What was the invoice in pesos before both
    changes? Enter the number only.
  answer: '51'
  explanation: Undo the percentage by dividing 36 by 0.8 to get 45. Restore the voucher to obtain 51.
- id: graph-id-10
  type: identification
  difficulty: hard
  transfer: true
  concept: Rate across a turn
  question: A height is h(t) = 16 − (t − 4)² meters for 0 ≤ t ≤ 8 seconds. What is the signed average change in meters per second from t = 2 to t = 7? Enter the
    number only.
  answer: '-1'
  explanation: The heights are 12 and 7 meters. The net change of −5 over 5 seconds gives −1, even though the height rises at first.
- id: graph-id-11
  type: identification
  difficulty: hard
  transfer: true
  concept: Two forbidden inputs
  question: For f(x) = (x − 3)/((x − 3)(x + 8)), what is the sum of all distinct real inputs excluded from its original domain? Enter the number only.
  answer: '-5'
  explanation: The original denominator vanishes at 3 and −8. Simplifying cannot restore 3. Their sum is −5.
- id: graph-id-12
  type: identification
  difficulty: hard
  transfer: true
  concept: Budget with batches
  question: A shop charges ₱9 per order plus ₱2 per page. Pages must come in bundles of 4. What is the greatest page count affordable with ₱55? Enter the number
    only.
  answer: '20'
  explanation: After the fee, 46 pesos could pay for 23 individual pages. Only five complete bundles fit. The next would cost 57 pesos in total.
- id: graph-id-13
  type: identification
  difficulty: hard
  transfer: true
  concept: Count distinct outputs
  question: For whole numbers n from 0 through 8, how many distinct values does (n − 4)² take? Enter the number only.
  answer: '5'
  explanation: The distances from 4 are 0 through 4. Squaring gives the five values 0, 1, 4, 9 and 16.
- id: graph-id-14
  type: identification
  difficulty: hard
  transfer: true
  concept: Match two branches
  question: For x < 3 use 2x + k. For x ≥ 3 use 5x − 4. Choose k so the two straight pieces meet without a jump at 3. Enter the number only.
  answer: '5'
  explanation: The right branch starts at 11. The other line must approach the same height, so 6 + k = 11.
- id: graph-id-15
  type: identification
  difficulty: hard
  transfer: true
  concept: Trace an inverse
  question: The rule f(x) = (x − 1)² is restricted to x ≤ 1. Which input gives the output 36? Enter the number only.
  answer: '-5'
  explanation: The distance to 1 is 6. Of the candidates −5 and 7, only −5 is in the domain.
- id: graph-id-16
  type: identification
  difficulty: hard
  transfer: true
  concept: Output after reflection
  question: The only information about f is f(−3) = 8. If g(x) = 5 − 2f(x − 4), what is g(1)? Enter the number only.
  answer: '-11'
  explanation: At x = 1 the argument is −3. The outside operations give 5 − 2 × 8 = −11.
- id: graph-id-17
  type: identification
  difficulty: hard
  transfer: true
  concept: Infer a linear rule
  question: A linear function has f(−2) = 11 and f(4) = −1. Where does its graph meet the vertical axis? Give the vertical coordinate. Enter the number only.
  answer: '7'
  explanation: The slope is −12/6 = −2. From x = −2 to x = 0 the output drops by 4, from 11 to 7.
- id: graph-id-18
  type: identification
  difficulty: hard
  transfer: true
  concept: Count attainable bills
  question: Receipts follow C(n) = 3 + 2n pesos for whole n from 1 to 50. How many different receipt totals lie strictly between ₱22 and ₱34? Enter the number only.
  answer: '6'
  explanation: The possible odd totals are 23, 25, 27, 29, 31 and 33. Each has a valid page count.
- id: graph-id-19
  type: identification
  difficulty: hard
  transfer: true
  concept: Equality of compositions
  question: Let f(x) = 2x + b and g(x) = 3x − 8. Find b if f(g(x)) and g(f(x)) agree for every real x. Enter the number only.
  answer: '-4'
  explanation: The constants after composition must match. Solve b − 16 = 3b − 8 to obtain b = −4. Both slopes are 6.
- id: graph-id-20
  type: identification
  difficulty: hard
  transfer: true
  concept: Crossing a threshold
  question: A machine bills ₱32 for up to 10 copies and ₱3 for each extra copy. What is the smallest whole copy count whose bill exceeds ₱50? Enter the number only.
  answer: '17'
  explanation: Six extras give exactly 50 pesos. Seven extras are required to exceed it, for 17 copies.
- id: graph-id-21
  type: identification
  difficulty: hard
  transfer: true
  concept: Quotient backward
  question: For f(x) = x², the average rate of change from x = 3 to x = b is 11, with b > 3. Find b. Enter the number only.
  answer: '8'
  explanation: The quotient (b² − 9)/(b − 3) simplifies to b + 3 because b differs from 3. Solve b + 3 = 11.
- id: graph-id-22
  type: identification
  difficulty: hard
  transfer: true
  concept: Restrict an inner table
  question: For integer x from −4 through 4, how many inputs make √(9 − x²) real and strictly positive? Enter the number only.
  answer: '5'
  explanation: Zero is excluded. The inequality x² < 9 allows just −2, −1, 0, 1 and 2.
- id: graph-id-23
  type: identification
  difficulty: hard
  transfer: true
  concept: Read a two-stage bill
  question: One printer charges P(n) = 4 + 3n pesos. A courier doubles that bill and adds ₱7. A student paid ₱75 in all. How many pages were printed? Enter the
    number only.
  answer: '10'
  explanation: Reverse the courier rule to get (75 − 7)/2 = 34 pesos. The printing rule then gives (34 − 4)/3 = 10.
- id: graph-id-24
  type: identification
  difficulty: hard
  transfer: true
  concept: Find the other input
  question: The graph y = (x + 3)² + 2 passes through (1, 18). What other x has that same height? Enter the number only.
  answer: '-7'
  explanation: The center is at x = −3. Move four units left from the center to match the point four units to its right.
- id: graph-id-25
  type: identification
  difficulty: hard
  transfer: true
  concept: Identify a missing reading
  question: The graph of y = f(x) passes through (2, 3). The graph of y = f(x) + ax passes through (2, −5). Find a. Enter the number only.
  answer: '-4'
  explanation: At input 2 the adjustment is −5 − 3 = −8. Thus 2a = −8.
- id: graph-id-26
  type: identification
  difficulty: hard
  transfer: true
  concept: Select a restricted maximum
  question: For −3 ≤ x ≤ 1, what is the maximum output of y = 9 − (x − 2)²? Enter the number only.
  answer: '8'
  explanation: The unrestricted peak at 2 is outside the interval. The nearest allowed input is 1, giving 9 − 1 = 8.
- id: graph-id-27
  type: identification
  difficulty: hard
  transfer: true
  concept: Page count after a discount
  question: An order of n whole pages costs 3 + 2n pesos before a 25 percent discount on the entire bill. What is the most pages ₱30 can buy? Enter the number only.
  answer: '18'
  explanation: The original charge can be at most 30/0.75 = 40 pesos. At 18 pages it is 39. At 19 it is 41 and exceeds the limit.
- id: graph-id-28
  type: identification
  difficulty: hard
  transfer: true
  concept: Rate from a composed graph
  question: A temperature changes at a constant −3 degrees per minute. A graph uses seconds as input. What is the signed temperature change over 140 seconds? Enter
    the number only.
  answer: '-7'
  explanation: Convert time first. Multiplying 140/60 minutes by −3 gives −7 degrees.
- id: graph-id-29
  type: identification
  difficulty: hard
  transfer: true
  concept: Intersection with a cap
  question: For whole n ≥ 1, A charges the smaller of 10 + 4n and 34 pesos. B charges 2n pesos. At what page count are the prices equal? Enter the number only.
  answer: '17'
  explanation: Before the cap, 10 + 4n is always above 2n. On the capped part set 2n = 34. At 17 pages the cap applies.
- id: graph-id-30
  type: identification
  difficulty: hard
  transfer: true
  concept: Recover an inner shift
  question: The graph of f has exactly one zero, at input −6. If g(x) = −3f(4 − 2x), at what x is g(x) zero? Enter the number only.
  answer: '5'
  explanation: The factor −3 cannot create a zero. Solve 4 − 2x = −6 for x = 5.
- id: graph-id-31
  type: identification
  difficulty: hard
  transfer: true
  concept: Evaluate a piecewise composition
  question: Let f(x) = x + 4 for x < 0 and f(x) = 3x for x ≥ 0. What is f(f(−2))? Enter the number only.
  answer: '6'
  explanation: The first branch sends −2 to 2. Now change branches because 2 is nonnegative, giving 3 × 2 = 6.
- id: graph-id-32
  type: identification
  difficulty: hard
  transfer: true
  concept: Domain of a quotient
  question: Let g(x) = (x − 2)². How many real inputs make 1/(g(x) − 9) undefined? Enter the number only.
  answer: '2'
  explanation: The denominator vanishes when (x − 2)² = 9. Both −1 and 5 are possible, giving two exclusions.
- id: graph-id-33
  type: identification
  difficulty: hard
  transfer: true
  concept: Plan around capacity
  question: Each print job holds 1 to 20 pages and costs ₱5 plus ₱2 per page. What is the minimum total in pesos for 43 pages split across jobs? Enter the number
    only.
  answer: '101'
  explanation: Two jobs hold at most 40 pages. Three suffice, for instance 20, 20 and 3. Pay three setup fees and 86 pesos for pages.
- id: graph-id-34
  type: identification
  difficulty: hard
  transfer: true
  concept: Difference between discount orders
  question: A fixed voucher is worth v pesos. On a ₱100 bill, applying the voucher before a 20 percent discount costs ₱3 more than using it afterward. Find v in
    pesos. Enter the number only.
  answer: '15'
  explanation: The totals are 80 − 0.8v and 80 − v. Their gap is 0.2v, so 0.2v = 3 and v = 15.
- id: graph-id-35
  type: identification
  difficulty: hard
  transfer: true
  concept: Check a round trip
  question: A rule doubles an input and adds 6. A proposed inverse halves its input and then subtracts 6. Starting from any x, what is the final result minus x
    after both rules in that order? Enter the number only.
  answer: '-3'
  explanation: The proposed inverse returns (2x + 6)/2 − 6 = x − 3. Subtracting x leaves −3. A true inverse would give zero.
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
version: 2026.12.17-r6
curriculum_code: KitePorch independent review
semester: Flexible review
minutes: 18
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
changelog: New first-round Functions questions on graphs, domains, prices and inverse rules. The printed lesson is unchanged.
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

## The gap between a line and a price list

A print shop charges ₱3 to open an order and ₱2 for each page. A student writes f(x) = 2x + 3 and sketches an unbroken line. The algebra is useful. The picture quietly assumes that every number on the horizontal axis represents an order the shop will accept.

Suppose the counter accepts between one and fifty whole pages per order. The domain now consists of the integers from 1 through 50. The first order costs 2(1) + 3 = ₱5. The largest costs 2(50) + 3 = ₱103. Each additional page adds exactly two pesos because f(x + 1) − f(x) = 2x + 2 + 3 − (2x + 3) = 2. The possible charges are odd amounts from ₱5 through ₱103. Plot separate points to represent actual invoices.

An invoice for ₱58 lies between the smallest and largest charges. Does it belong to the range? Reverse the rule. Subtract the opening charge to obtain ₱55. Divide by ₱2 per page to obtain 27.5 pages. That input violates the order rule. Merely checking the two endpoints would miss every such gap.

## Work backward before rounding

Let C denote the total charge in pesos. Solving C = 2x + 3 gives x = (C − 3)/2. With a budget of ₱58, the affordable page count satisfies 2x + 3 ≤ 58. The same division produces x ≤ 27.5. Here a whole-number answer exists because we are looking for a maximum under a ceiling. Twenty-seven pages cost ₱57 and twenty-eight cost ₱59. Rounding to the nearest integer would exceed the budget.

Changing the question from an exact invoice to a spending limit changes the decision about rounding. In the first question reject ₱58 as an impossible invoice. In the second take the largest allowable integer and verify its neighbor. Write the question as an equality or inequality before pressing any calculator key.

## A discount can change the order of operations

A club receives a ₱2 voucher and a ten percent discount. For an invoice C, the two adjustments are v(C) = C − 2 and d(C) = 0.9C. For ten pages, C = 2(10) + 3 = ₱23. Applying the voucher first yields d(v(23)) = 0.9(21) = ₱18.90. Discounting first gives v(d(23)) = 20.70 − 2 = ₱18.70.

The twenty-cent gap is the discount on the voucher itself. It occurs because the first calculation reduces the amount eligible for the percentage adjustment. A receipt showing ₱18.70 reveals which rule fits the data, assuming there are no other charges. In a new problem write the inner operation in ordinary words before substituting its output into the next rule.

## Can a customer recover the page count?

Imagine a promotional cap of ₱43. Use the ordinary rule up to twenty pages and charge ₱43 for all larger orders through fifty. At twenty pages the original rule already gives ₱43. The graph has a flat portion because many different orders have the same price. Every permitted order still receives exactly one price.

Now a customer shows a receipt for ₱43. It could represent any whole order from twenty to fifty pages. The output no longer identifies a unique input. Restricting the domain to the first twenty orders restores the inverse rule. Before using an inverse in a modeling problem, state both the restriction and what information the original rule may have discarded.
