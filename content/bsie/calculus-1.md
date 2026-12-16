---
id: calculus-1
title: Calculus 1 · Marginal production cost
subject: Industrial Engineering
pillar: academics
summary: The derivative gives the local slope of a continuous cost model. The constant setup fee disappears because a small change in output leaves it unchanged.
objectives:
- Compare a cost derivative with the exact price of the next whole unit.
- Calculate the marginal cost at q=x for C(q)=q²+yq+50 in pesos.
formulas:
- name: Cost derivative
  expr: R = 2 × x+y
  when: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Marginal cost
  definition: Derivative of total cost with respect to output.
- term: Critical point
  definition: Interior point where the derivative vanishes or does not exist.
- term: Concavity
  definition: Direction in which the tangent slope changes.
- term: Incremental cost
  definition: Difference between total costs at two specified outputs.
- term: Average cost
  definition: Total cost divided by positive output.
- term: Convex cost curve
  definition: Curve lying below its secant segments, with increasing or constant marginal slope when differentiable.
worked_problems:
- id: case-1
  problem: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. Output level = 6. Linear coefficient = 3.
  given: x = 6, y = 3
  required: marginal cost at q=x for C(q)=q²+yq+50 in pesos
  steps:
  - The derivative gives the local slope of a continuous cost model. The constant setup fee disappears because a small change in output leaves it unchanged.
  - x = output level. y = linear coefficient.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 6+3 = 15.
  answer: '15'
  common_mistakes: For an integer order, C(q+1)−C(q) exceeds this derivative by one peso. Use the exact difference for a binding quote.
- id: case-2
  problem: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. Output level = 4. Linear coefficient = 5.
  given: x = 4, y = 5
  required: marginal cost at q=x for C(q)=q²+yq+50 in pesos
  steps:
  - The derivative gives the local slope of a continuous cost model. The constant setup fee disappears because a small change in output leaves it unchanged.
  - x = output level. y = linear coefficient.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 4+5 = 13.
  - Check against the first case. The signed change is 13 − (15) = -2.
  answer: '13'
  common_mistakes: For an integer order, C(q+1)−C(q) exceeds this derivative by one peso. Use the exact difference for a binding quote.
- id: case-9
  problem: A rectangle has perimeter 40 m. What is its maximum area in square metres?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Let the sides be x and 20−x. The area is 20x−x² for 0 < x < 20.
  - Set A′=20−2x equal to zero, giving x=10.
  - The second derivative is −2. The endpoint areas approach zero. The interior maximum is 10 × 10.
  answer: '100'
  common_mistakes: A stationary point requires a maximum check.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A rectangle has perimeter 40 m. What is its maximum area in square metres? Give a number only.
  answer: '100'
  explanation: Let the sides be x and 20−x. The area is 20x−x² for 0 < x < 20. Set A′=20−2x equal to zero, giving x=10. The second derivative is −2. The endpoint areas approach
    zero. The interior maximum is 10 × 10. A stationary point requires a maximum check.
  variant: true
  concept: Calculus 1
- id: model-1
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 2 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. 2 × 2+6 = 10
  concept: Cost derivative
  variant: true
  choices:
  - A. 9
  - B. 14
  - C. 13
  - D. 10
- id: model-2
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 5 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Cost derivative. R = 2 × x+y. 2 × 5+7 = 17
  concept: Cost derivative
  variant: true
  choices:
  - A. 35
  - B. 18
  - C. 17
  - D. 19
- id: model-3
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 8 and y = 3. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Cost derivative. R = 2 × x+y. 2 × 8+3 = 19
  concept: Cost derivative
  variant: true
  choices:
  - A. 19
  - B. 24
  - C. 22
  - D. 18
- id: model-4
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 8 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. 2 × 8+2 = 18
  concept: Cost derivative
  variant: true
  choices:
  - A. 21
  - B. 10
  - C. 16
  - D. 18
- id: model-5
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 7 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. 2 × 7+9 = 23
  concept: Cost derivative
  variant: true
  choices:
  - A. 63
  - B. 23
  - C. 16
  - D. 27
- id: model-6
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 7 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Cost derivative. R = 2 × x+y. 2 × 7+8 = 22
  concept: Cost derivative
  variant: true
  choices:
  - A. 22
  - B. 56
  - C. 26
  - D. 25
- id: model-7
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 4 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. 2 × 4+2 = 10
  concept: Cost derivative
  variant: true
  choices:
  - A. 11
  - B. 14
  - C. 8
  - D. 10
- id: model-8
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 7 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. 2 × 7+6 = 20
  concept: Cost derivative
  variant: true
  choices:
  - A. 22
  - B. 20
  - C. 19
  - D. 42
- id: model-9
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 2 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. 2 × 2+9 = 13
  concept: Cost derivative
  variant: true
  choices:
  - A. 16
  - B. 20
  - C. 14
  - D. 13
- id: model-10
  difficulty: easy
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. Use x = 8 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Cost derivative. R = 2 × x+y. 2 × 8+6 = 22
  concept: Cost derivative
  variant: true
  choices:
  - A. 21
  - B. 20
  - C. 22
  - D. 24
- id: model-11
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 9. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+9 = 11.
  concept: Cost derivative
  variant: true
  choices:
  - A. 13
  - B. 11
  - C. 19
  - D. 9
- id: model-12
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 6. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+6 = 12.
  concept: Cost derivative
  variant: true
  choices:
  - A. 9
  - B. 12
  - C. 13
  - D. 14
- id: model-13
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 9. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost derivative. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+9 = 21.
  concept: Cost derivative
  variant: true
  choices:
  - A. 22
  - B. 54
  - C. 21
  - D. 15
- id: model-14
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 4. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+4 = 18.
  concept: Cost derivative
  variant: true
  choices:
  - A. 21
  - B. 20
  - C. 22
  - D. 18
- id: model-15
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 9. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost derivative. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+9 = 25.
  concept: Cost derivative
  variant: true
  choices:
  - A. 25
  - B. 29
  - C. 26
  - D. 28
- id: model-16
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 8. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+8 = 18.
  concept: Cost derivative
  variant: true
  choices:
  - A. 19
  - B. 18
  - C. 21
  - D. 22
- id: model-17
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 3. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+3 = 15.
  concept: Cost derivative
  variant: true
  choices:
  - A. 14
  - B. 18
  - C. 16
  - D. 15
- id: model-18
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 9. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+9 = 17.
  concept: Cost derivative
  variant: true
  choices:
  - A. 13
  - B. 17
  - C. 16
  - D. 19
- id: model-19
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 5. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost derivative. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+5 = 21.
  concept: Cost derivative
  variant: true
  choices:
  - A. 21
  - B. 20
  - C. 13
  - D. 22
- id: model-20
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 8. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+8 = 24.
  concept: Cost derivative
  variant: true
  choices:
  - A. 23
  - B. 24
  - C. 25
  - D. 64
- id: model-21
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 3. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost derivative. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+3 = 7.
  concept: Cost derivative
  variant: true
  choices:
  - A. 5
  - B. 8
  - C. 7
  - D. 11
- id: model-22
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 4. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost derivative. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+4 = 12.
  concept: Cost derivative
  variant: true
  choices:
  - A. 12
  - B. 13
  - C. 8
  - D. 15
- id: model-23
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 1. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+1 = 15.
  concept: Cost derivative
  variant: true
  choices:
  - A. 9
  - B. 15
  - C. 8
  - D. 18
- id: model-24
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 1. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Cost derivative. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+1 = 3.
  concept: Cost derivative
  variant: true
  choices:
  - A. 7
  - B. 3
  - C. 5
  - D. 1
- id: model-25
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 1. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+1 = 11.
  concept: Cost derivative
  variant: true
  choices:
  - A. 10
  - B. 13
  - C. 5
  - D. 11
- id: model-26
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 2. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost derivative. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+2 = 6.
  concept: Cost derivative
  variant: true
  choices:
  - A. 7
  - B. 9
  - C. 6
  - D. 8
- id: model-27
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 7. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Cost derivative. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+7 = 15.
  concept: Cost derivative
  variant: true
  choices:
  - A. 19
  - B. 17
  - C. 16
  - D. 15
- id: model-28
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 3. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost derivative. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+3 = 9.
  concept: Cost derivative
  variant: true
  choices:
  - A. 11
  - B. 13
  - C. 9
  - D. 12
- id: model-29
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 3. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Cost derivative. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+3 = 13.
  concept: Cost derivative
  variant: true
  choices:
  - A. 8
  - B. 15
  - C. 13
  - D. 16
- id: model-30
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 4. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Cost derivative. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+4 = 8.
  concept: Cost derivative
  variant: true
  choices:
  - A. 8
  - B. 10
  - C. 11
  - D. 12
- id: model-31
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 5. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '23'
  explanation: Cost derivative. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+5 = 23.
  concept: Cost derivative
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 8. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Cost derivative. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+8 = 12.
  concept: Cost derivative
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 5. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Cost derivative. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+5 = 15.
  concept: Cost derivative
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 1. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Cost derivative. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+1 = 17.
  concept: Cost derivative
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient. The recorded y is 2. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Cost derivative. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+2 = 16.
  concept: Cost derivative
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (4, 5) and B uses
    (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 4+5 = 13. B gives 2 × 3+1 = 7. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (9, 1) and B uses
    (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 9+1 = 19. B gives 2 × 6+2 = 14. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (7, 7) and B uses
    (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 7+7 = 21. B gives 2 × 6+5 = 17. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (6, 8) and B uses
    (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 6+8 = 20. B gives 2 × 1+3 = 5. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (2, 7) and B uses
    (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 2+7 = 11. B gives 2 × 7+5 = 19. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (5, 4) and B uses
    (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 5+4 = 14. B gives 2 × 1+7 = 9. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (7, 3) and B uses
    (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 7+3 = 17. B gives 2 × 3+9 = 15. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (1, 8) and B uses
    (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 1+8 = 10. B gives 2 × 9+7 = 25. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (3, 7) and B uses
    (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 3+7 = 13. B gives 2 × 2+1 = 5. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (5, 2) and B uses
    (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 5+2 = 12. B gives 2 × 8+4 = 20. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (6, 7) and B uses
    (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 6+7 = 19. B gives 2 × 1+4 = 6. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (8, 7) and B uses
    (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 8+7 = 23. B gives 2 × 9+9 = 27. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (4, 6) and B uses
    (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 4+6 = 14. B gives 2 × 5+9 = 19. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (3, 1) and B uses
    (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 3+1 = 7. B gives 2 × 5+6 = 16. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (6, 2) and B uses
    (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 6+2 = 14. B gives 2 × 4+8 = 16. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (6, 5) and B uses
    (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 6+5 = 17. B gives 2 × 4+3 = 11. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (1, 3) and B uses
    (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 1+3 = 5. B gives 2 × 6+1 = 13. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (7, 5) and B uses
    (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 7+5 = 19. B gives 2 × 3+4 = 10. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (1, 7) and B uses
    (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 1+7 = 9. B gives 2 × 3+8 = 14. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (3, 9) and B uses
    (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 3+9 = 15. B gives 2 × 3+2 = 8. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (9, 7) and B uses
    (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 9+7 = 25. B gives 2 × 1+6 = 8. Subtract using unrounded values to obtain -17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (2, 1) and B uses
    (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 2+1 = 5. B gives 2 × 3+5 = 11. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (8, 4) and B uses
    (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 8+4 = 20. B gives 2 × 6+4 = 16. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (1, 4) and B uses
    (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 1+4 = 6. B gives 2 × 4+1 = 9. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (9, 9) and B uses
    (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 9+9 = 27. B gives 2 × 9+2 = 20. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (5, 9) and B uses
    (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 5+9 = 19. B gives 2 × 2+5 = 9. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (5, 6) and B uses
    (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 5+6 = 16. B gives 2 × 9+8 = 26. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (4, 8) and B uses
    (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 4+8 = 16. B gives 2 × 9+4 = 22. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (4, 3) and B uses
    (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 4+3 = 11. B gives 2 × 9+3 = 21. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the marginal cost at q=x for C(q)=q²+yq+50 in pesos, find the signed change from A to B. x = output level. y = linear coefficient. A uses (6, 1) and B uses
    (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Cost derivative. R = 2 × x+y. A gives 2 × 6+1 = 13. B gives 2 × 6+6 = 18. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
order: 1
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
- math-limits-derivatives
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

## Quote one more unit without confusing rates and totals

Let total cost in pesos be C(q) = q² + 8q + 50 for q units in a small production range. From the difference quotient, C(q + h) − C(q) equals 2qh + h² + 8h. Dividing by h and letting h approach zero gives 2q + 8. At ten units the marginal rate is ₱28 per unit.

Compute the discrete increment too. C(11) = 121 + 88 + 50 = 259 and C(10) = 100 + 80 + 50 = 230. The actual increment is ₱29. Convexity explains the extra peso. A fixed charge disappears in the difference, yet remains part of the average cost of ₱23 per unit at ten units.

To find an absolute extremum on a closed interval, list interior critical points and both endpoints. Compare function values at all candidates. A derivative equal to zero alone does not prove a maximum.

## Cost derivative · marginal cost

{{Marginal cost|Derivative of total cost with respect to output}}. Find the marginal cost at q=x for C(q)=q²+yq+50 in pesos. x = output level. y = linear coefficient.

With x = 6 and y = 3, the calculation gives `2 × 6+3 = 15`. Hold y at 3 and raise x to 7. The result becomes `2 × 7+3 = 17`. The change attributable to this one input under the stated model is **2**.

For an integer order, C(q+1)−C(q) exceeds this derivative by one peso. Use the exact difference for a binding quote.

A rectangle has perimeter 40 m. What is its maximum area in square metres?

Let the sides be x and 20−x. The area is 20x−x² for 0 < x < 20. Set A′=20−2x equal to zero, giving x=10. The second derivative is −2. The endpoint areas approach zero. The interior maximum is 10 × 10. A stationary point requires a maximum check.
