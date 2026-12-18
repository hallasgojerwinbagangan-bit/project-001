---
id: programming
title: Computer Programming · Loop counts and tracing
subject: Industrial Engineering
pillar: academics
summary: Trace a grid with one row per outer iteration and one column per inner iteration. Each visited cell represents one execution. A C loop from zero while i is less than
  x visits exactly x integers.
objectives:
- Predict the running total and identify an unreachable final element.
- Calculate the number of inner body executions with no early exits.
formulas:
- name: Nested loop count
  expr: R = x × y
  when: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration.
key_terms:
- term: Iteration
  definition: One execution of a loop body.
- term: Loop invariant
  definition: Property maintained at a chosen point of every iteration.
- term: Off-by-one error
  definition: Boundary mistake that adds or omits an iteration.
- term: Index
  definition: Position used to address a list element.
- term: Accumulator
  definition: Variable preserving a running result across iterations.
- term: Guard
  definition: Condition deciding whether the loop body executes.
worked_problems:
- id: case-1
  problem: Find the number of inner body executions with no early exits. Outer loop trips = 6. Inner loop trips per outer iteration = 3.
  given: x = 6, y = 3
  required: number of inner body executions with no early exits
  steps:
  - Trace a grid with one row per outer iteration and one column per inner iteration. Each visited cell represents one execution. A C loop from zero while i is less than x
    visits exactly x integers.
  - x = outer loop trips. y = inner loop trips per outer iteration.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: If the inner bound depends on the row, add each row length instead of multiplying by a constant.
- id: case-2
  problem: Find the number of inner body executions with no early exits. Outer loop trips = 4. Inner loop trips per outer iteration = 5.
  given: x = 4, y = 5
  required: number of inner body executions with no early exits
  steps:
  - Trace a grid with one row per outer iteration and one column per inner iteration. Each visited cell represents one execution. A C loop from zero while i is less than x
    visits exactly x integers.
  - x = outer loop trips. y = inner loop trips per outer iteration.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: If the inner bound depends on the row, add each row length instead of multiplying by a constant.
- id: case-9
  problem: For i from 1 through 5, an inner loop executes i times. How many inner operations occur?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - List the counts as 1, 2, 3, 4 and 5.
  - Pair 1 with 5 and 2 with 4. Both pairs total 6.
  - Add the remaining 3 to 12.
  answer: '15'
  common_mistakes: Multiplying 5 by 5 ignores the changing bound.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: For i from 1 through 5, an inner loop executes i times. How many inner operations occur? Give a number only.
  answer: '15'
  explanation: List the counts as 1, 2, 3, 4 and 5. Pair 1 with 5 and 2 with 4. Both pairs total 6. Add the remaining 3 to 12. Multiplying 5 by 5 ignores the changing bound.
  variant: true
  concept: Computer Programming
- id: model-1
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 6 and y = 8. Choose the best
    answer. Round to three decimal places if needed.
  answer: A
  explanation: Nested loop count. R = x × y. 6 × 8 = 48
  concept: Nested loop count
  variant: true
  choices:
  - A. 48
  - B. 14
  - C. 47
  - D. 49
- id: model-2
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 9 and y = 7. Choose the best
    answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. 9 × 7 = 63
  concept: Nested loop count
  variant: true
  choices:
  - A. 16
  - B. 64
  - C. 65
  - D. 63
- id: model-3
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 5 and y = 9. Choose the best
    answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. 5 × 9 = 45
  concept: Nested loop count
  variant: true
  choices:
  - A. 48
  - B. 14
  - C. 47
  - D. 45
- id: model-4
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 5 and y = 3. Choose the best
    answer. Round to three decimal places if needed.
  answer: A
  explanation: Nested loop count. R = x × y. 5 × 3 = 15
  concept: Nested loop count
  variant: true
  choices:
  - A. 15
  - B. 18
  - C. 19
  - D. 16
- id: model-5
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 8 and y = 3. Choose the best
    answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. 8 × 3 = 24
  concept: Nested loop count
  variant: true
  choices:
  - A. 27
  - B. 28
  - C. 30
  - D. 24
- id: model-6
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 3 and y = 4. Choose the best
    answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. 3 × 4 = 12
  concept: Nested loop count
  variant: true
  choices:
  - A. 11
  - B. 14
  - C. 15
  - D. 12
- id: model-7
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 3 and y = 8. Choose the best
    answer. Round to three decimal places if needed.
  answer: A
  explanation: Nested loop count. R = x × y. 3 × 8 = 24
  concept: Nested loop count
  variant: true
  choices:
  - A. 24
  - B. 40
  - C. 26
  - D. 25
- id: model-8
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 5 and y = 4. Choose the best
    answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. 5 × 4 = 20
  concept: Nested loop count
  variant: true
  choices:
  - A. 28
  - B. 9
  - C. 19
  - D. 20
- id: model-9
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 2 and y = 4. Choose the best
    answer. Round to three decimal places if needed.
  answer: B
  explanation: Nested loop count. R = x × y. 2 × 4 = 8
  concept: Nested loop count
  variant: true
  choices:
  - A. 16
  - B. 8
  - C. 12
  - D. 10
- id: model-10
  difficulty: easy
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. Use x = 8 and y = 1. Choose the best
    answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. 8 × 1 = 8
  concept: Nested loop count
  variant: true
  choices:
  - A. 11
  - B. 7
  - C. 12
  - D. 8
- id: model-11
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 2. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Nested loop count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 2 = 4.
  concept: Nested loop count
  variant: true
  choices:
  - A. 8
  - B. 6
  - C. 4
  - D. 3
- id: model-12
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 1. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Nested loop count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Nested loop count
  variant: true
  choices:
  - A. 3
  - B. 2
  - C. 5
  - D. 6
- id: model-13
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 9. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 9 = 72.
  concept: Nested loop count
  variant: true
  choices:
  - A. 17
  - B. 73
  - C. 75
  - D. 72
- id: model-14
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 8. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 8 = 64.
  concept: Nested loop count
  variant: true
  choices:
  - A. 65
  - B. 67
  - C. 68
  - D. 64
- id: model-15
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 8. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 8 = 32.
  concept: Nested loop count
  variant: true
  choices:
  - A. 34
  - B. 35
  - C. 33
  - D. 32
- id: model-16
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 2. The original
    x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 2 = 2.
  concept: Nested loop count
  variant: true
  choices:
  - A. 6
  - B. 5
  - C. 4
  - D. 2
- id: model-17
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 2. The original
    x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Nested loop count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 2 = 6.
  concept: Nested loop count
  variant: true
  choices:
  - A. 10
  - B. 7
  - C. 6
  - D. 8
- id: model-18
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 3. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Nested loop count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 3 = 6.
  concept: Nested loop count
  variant: true
  choices:
  - A. 5
  - B. 6
  - C. 12
  - D. 8
- id: model-19
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 7. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Nested loop count. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 7 = 28.
  concept: Nested loop count
  variant: true
  choices:
  - A. 27
  - B. 32
  - C. 28
  - D. 42
- id: model-20
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 6. The original
    x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Nested loop count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 6 = 18.
  concept: Nested loop count
  variant: true
  choices:
  - A. 19
  - B. 20
  - C. 18
  - D. 17
- id: model-21
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 4. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 4 = 16.
  concept: Nested loop count
  variant: true
  choices:
  - A. 18
  - B. 19
  - C. 24
  - D. 16
- id: model-22
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 1. The original
    x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Nested loop count. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 1 = 1.
  concept: Nested loop count
  variant: true
  choices:
  - A. 2
  - B. 0
  - C. 1
  - D. 3
- id: model-23
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 9. The original
    x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Nested loop count. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 9 = 9.
  concept: Nested loop count
  variant: true
  choices:
  - A. 11
  - B. 10
  - C. 9
  - D. 8
- id: model-24
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 6. The original
    x of 8 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Nested loop count. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 6 = 36.
  concept: Nested loop count
  variant: true
  choices:
  - A. 36
  - B. 40
  - C. 37
  - D. 38
- id: model-25
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 4. The original
    x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Nested loop count. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 4 = 36.
  concept: Nested loop count
  variant: true
  choices:
  - A. 39
  - B. 36
  - C. 44
  - D. 40
- id: model-26
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 7. The original
    x of 7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Nested loop count. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 7 = 35.
  concept: Nested loop count
  variant: true
  choices:
  - A. 35
  - B. 36
  - C. 12
  - D. 39
- id: model-27
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 7. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Nested loop count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 7 = 14.
  concept: Nested loop count
  variant: true
  choices:
  - A. 14
  - B. 9
  - C. 17
  - D. 28
- id: model-28
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 1. The original
    x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Nested loop count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 1 = 3.
  concept: Nested loop count
  variant: true
  choices:
  - A. 4
  - B. 5
  - C. 2
  - D. 3
- id: model-29
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 2. The original
    x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Nested loop count. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 2 = 18.
  concept: Nested loop count
  variant: true
  choices:
  - A. 18
  - B. 17
  - C. 19
  - D. 21
- id: model-30
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 5. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Nested loop count. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 5 = 40.
  concept: Nested loop count
  variant: true
  choices:
  - A. 43
  - B. 44
  - C. 40
  - D. 50
- id: model-31
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 6. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Nested loop count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 6 = 12.
  concept: Nested loop count
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 5. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Nested loop count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 5 = 15.
  concept: Nested loop count
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 9. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '81'
  explanation: Nested loop count. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 9 = 81.
  concept: Nested loop count
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 4. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Nested loop count. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 4 = 24.
  concept: Nested loop count
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the number of inner body executions with no early exits. x = outer loop trips. y = inner loop trips per outer iteration. The recorded y is 6. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '42'
  explanation: Nested loop count. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 6 = 42.
  concept: Nested loop count
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (4, 1) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44'
  explanation: Nested loop count. R = x × y. A gives 4 × 1 = 4. B gives 8 × 6 = 48. Subtract using unrounded values to obtain 44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (6, 1) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Nested loop count. R = x × y. A gives 6 × 1 = 6. B gives 4 × 9 = 36. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (2, 5) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Nested loop count. R = x × y. A gives 2 × 5 = 10. B gives 4 × 6 = 24. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (7, 3) and B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Nested loop count. R = x × y. A gives 7 × 3 = 21. B gives 7 × 4 = 28. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (3, 3) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Nested loop count. R = x × y. A gives 3 × 3 = 9. B gives 4 × 2 = 8. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (4, 5) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Nested loop count. R = x × y. A gives 4 × 5 = 20. B gives 7 × 1 = 7. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (1, 3) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Nested loop count. R = x × y. A gives 1 × 3 = 3. B gives 1 × 8 = 8. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (1, 5) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22'
  explanation: Nested loop count. R = x × y. A gives 1 × 5 = 5. B gives 9 × 3 = 27. Subtract using unrounded values to obtain 22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (1, 7) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '49'
  explanation: Nested loop count. R = x × y. A gives 1 × 7 = 7. B gives 7 × 8 = 56. Subtract using unrounded values to obtain 49.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (1, 4) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Nested loop count. R = x × y. A gives 1 × 4 = 4. B gives 9 × 6 = 54. Subtract using unrounded values to obtain 50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (8, 2) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '38'
  explanation: Nested loop count. R = x × y. A gives 8 × 2 = 16. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 38.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (3, 9) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Nested loop count. R = x × y. A gives 3 × 9 = 27. B gives 5 × 5 = 25. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (9, 5) and B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Nested loop count. R = x × y. A gives 9 × 5 = 45. B gives 9 × 8 = 72. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (8, 6) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-32'
  explanation: Nested loop count. R = x × y. A gives 8 × 6 = 48. B gives 2 × 8 = 16. Subtract using unrounded values to obtain -32.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (4, 9) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Nested loop count. R = x × y. A gives 4 × 9 = 36. B gives 7 × 5 = 35. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (4, 6) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Nested loop count. R = x × y. A gives 4 × 6 = 24. B gives 6 × 3 = 18. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (7, 4) and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Nested loop count. R = x × y. A gives 7 × 4 = 28. B gives 8 × 4 = 32. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (4, 2) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Nested loop count. R = x × y. A gives 4 × 2 = 8. B gives 9 × 1 = 9. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (7, 1) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '56'
  explanation: Nested loop count. R = x × y. A gives 7 × 1 = 7. B gives 7 × 9 = 63. Subtract using unrounded values to obtain 56.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (1, 8) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Nested loop count. R = x × y. A gives 1 × 8 = 8. B gives 1 × 6 = 6. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (9, 3) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Nested loop count. R = x × y. A gives 9 × 3 = 27. B gives 8 × 7 = 56. Subtract using unrounded values to obtain 29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (7, 8) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26'
  explanation: Nested loop count. R = x × y. A gives 7 × 8 = 56. B gives 6 × 5 = 30. Subtract using unrounded values to obtain -26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (9, 6) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14'
  explanation: Nested loop count. R = x × y. A gives 9 × 6 = 54. B gives 5 × 8 = 40. Subtract using unrounded values to obtain -14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (6, 9) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Nested loop count. R = x × y. A gives 6 × 9 = 54. B gives 7 × 2 = 14. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (5, 5) and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Nested loop count. R = x × y. A gives 5 × 5 = 25. B gives 2 × 9 = 18. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (9, 8) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-67'
  explanation: Nested loop count. R = x × y. A gives 9 × 8 = 72. B gives 5 × 1 = 5. Subtract using unrounded values to obtain -67.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (2, 8) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Nested loop count. R = x × y. A gives 2 × 8 = 16. B gives 3 × 7 = 21. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (7, 5) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Nested loop count. R = x × y. A gives 7 × 5 = 35. B gives 6 × 7 = 42. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (6, 3) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Nested loop count. R = x × y. A gives 6 × 3 = 18. B gives 4 × 3 = 12. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the number of inner body executions with no early exits, find the signed change from A to B. x = outer loop trips. y = inner loop trips per outer iteration.
    A uses (8, 4) and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Nested loop count. R = x × y. A gives 8 × 4 = 32. B gives 6 × 2 = 12. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
order: 6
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
verified_by: KitePorch
last_verified: '2026-12-16'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
sources:
- https://ched.gov.ph/wp-content/uploads/2018/04/CMO-96-s.-2017-BS-Industrial-Engineering.pdf
- https://qcu.edu.ph/academics/colleges-and-courses-offered/college-of-engineering/
- KitePorch original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Trace the last pass through a loop

The list contains `4`, `7` and `9`. Its positions start at zero. **Predict the last index the loop reads.** Will it be the same as the value of `i` when the loop stops?

In this C example, `i` is the next position to read. The accumulator `total` starts at zero.

```c
int a[] = {4, 7, 9};
int length = 3;
int i = 0, total = 0;

while (i < length) {
    total += a[i];
    i++;
}
```

### Check the index and total after each pass

| State | Next index | Total |
| --- | ---: | ---: |
| Start | 0 | 0 |
| Add 4 | 1 | 4 |
| Add 7 | 2 | 11 |
| Add 9 | 3 | 20 |

The last read is `a[2]`. After adding 9, the loop increments `i` to 3. The guard `3 < 3` is false, so the loop stops before reading `a[3]`.

**Loop invariant** — Each time the guard runs, `total` equals the sum of the first `i` values. Check the row where `i` is 2. The first two values add up to `4 + 7 = 11`.

### What happens at the boundary?

- **Empty list.** With `length = 0`, the first check fails. The total stays at 0.
- **One pass too many.** Using `i <= length` would try to read position 3, outside this array.
- **One pass too few.** Using `i < length - 1` would skip 9 and leave the total at 11.

Cover the table and trace the loop again. After processing `k` items, which values must the total include?

## Nested loop count · iteration

An {{Iteration|One execution of a loop body}} is one pass through the body. Before counting passes, ask whether every row has the same length. Assume both loops run without early exits.

### When every row has the same length

With `x` outer passes and `y` inner passes per row, the inner body runs **x × y times**. For six rows of three, that gives `6 × 3 = 18`.

### When the row length changes

For rows 1 through 5, the inner loop runs as many times as the row number. Predict the count before checking the sum.

1. Write the row lengths in order. They are 1, 2, 3, 4 and 5.
2. Pair the ends. Both `1 + 5` and `2 + 4` give 6.
3. Include the middle row. The total is `6 + 6 + 3 = 15` executions.

Multiplying `5 × 5` assumes every row has five passes. Only the last row does. Next time you review, explain which row lengths would make multiplication valid.
