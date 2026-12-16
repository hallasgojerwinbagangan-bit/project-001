---
id: probability
title: Statistics and Probability · Conditional counts
subject: STEM
pillar: academics
summary: A condition shrinks the reference population. List the passing and failing commuters in one row of a two-way table and divide the passing cell by that row total.
objectives:
- Reconstruct a conditional rate from a two-way attendance table.
- Calculate the probability of passing given commuter status.
formulas:
- name: Conditional proportion
  expr: R = x/(x+y)
  when: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Condition
  definition: Event restricting which outcomes count in the denominator.
- term: Joint event
  definition: Occurrence of two conditions at the same time.
- term: Sample space
  definition: Set of possible outcomes under the chosen experiment.
- term: Marginal total
  definition: Count across an entire row or column.
- term: Conditional frequency
  definition: Share measured within the known group.
- term: Base rate
  definition: Overall frequency before conditioning on another event.
worked_problems:
- id: case-1
  problem: Find the probability of passing given commuter status. Passed students among commuters = 6. Failed students among commuters = 3.
  given: x = 6, y = 3
  required: probability of passing given commuter status
  steps:
  - A condition shrinks the reference population. List the passing and failing commuters in one row of a two-way table and divide the passing cell by that row total.
  - x = passed students among commuters. y = failed students among commuters.
  - Substitute into R = x/(x+y).
  - Calculate R = 6/(6+3) = 0.667.
  answer: '0.667'
  common_mistakes: Dividing by all students answers a joint probability question. Reversing the condition changes the denominator.
- id: case-2
  problem: Find the probability of passing given commuter status. Passed students among commuters = 4. Failed students among commuters = 5.
  given: x = 4, y = 5
  required: probability of passing given commuter status
  steps:
  - A condition shrinks the reference population. List the passing and failing commuters in one row of a two-way table and divide the passing cell by that row total.
  - x = passed students among commuters. y = failed students among commuters.
  - Substitute into R = x/(x+y).
  - Calculate R = 4/(4+5) = 0.444.
  - Check against the first case. The signed change is 0.444 − (0.667) = -0.222.
  answer: '0.444'
  common_mistakes: Dividing by all students answers a joint probability question. Reversing the condition changes the denominator.
- id: case-9
  problem: Of 80 applicants, 50 took math review, 40 took science and 25 took both. How many took neither?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Adding the two group sizes gives 90 memberships.
  - Subtract the 25 repeated memberships once. The union contains 65 applicants.
  - Subtract from the population of 80.
  answer: '15'
  common_mistakes: Subtract the overlap once when counting the union.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Of 80 applicants, 50 took math review, 40 took science and 25 took both. How many took neither? Give a number only.
  answer: '15'
  explanation: Adding the two group sizes gives 90 memberships. Subtract the 25 repeated memberships once. The union contains 65 applicants. Subtract from the population of
    80. Subtract the overlap once when counting the union.
  variant: true
  concept: Statistics and Probability
- id: model-1
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 8 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Conditional proportion. R = x/(x+y). 8/(8+2) = 0.8
  concept: Conditional proportion
  variant: true
  choices:
  - A. 2.8
  - B. 3.8
  - C. 0.8
  - D. 16
- id: model-2
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 1 and y = 3. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Conditional proportion. R = x/(x+y). 1/(1+3) = 0.25
  concept: Conditional proportion
  variant: true
  choices:
  - A. 3
  - B. 3.25
  - C. 0.75
  - D. 0.25
- id: model-3
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 9 and y = 5. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Conditional proportion. R = x/(x+y). 9/(9+5) = 0.643
  concept: Conditional proportion
  variant: true
  choices:
  - A. 45
  - B. -0.357
  - C. 1.643
  - D. 0.643
- id: model-4
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 2 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). 2/(2+2) = 0.5
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.667
  - B. 0.5
  - C. -0.5
  - D. 2.5
- id: model-5
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 9 and y = 4. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Conditional proportion. R = x/(x+y). 9/(9+4) = 0.692
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.308
  - B. 36
  - C. 0.733
  - D. 0.692
- id: model-6
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 1 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Conditional proportion. R = x/(x+y). 1/(1+2) = 0.333
  concept: Conditional proportion
  variant: true
  choices:
  - A. 4.333
  - B. 3.333
  - C. 0.333
  - D. 0.6
- id: model-7
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 9 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). 9/(9+2) = 0.818
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.818
  - B. -0.182
  - C. 18
  - D. 11
- id: model-8
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 6 and y = 5. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). 6/(6+5) = 0.545
  concept: Conditional proportion
  variant: true
  choices:
  - A. -0.455
  - B. 0.545
  - C. 30
  - D. 0.455
- id: model-9
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 1 and y = 8. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). 1/(1+8) = 0.111
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.111
  - B. 3.111
  - C. -0.889
  - D. 4.111
- id: model-10
  difficulty: easy
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. Use x = 8 and y = 9. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). 8/(8+9) = 0.471
  concept: Conditional proportion
  variant: true
  choices:
  - A. 1.471
  - B. 0.471
  - C. 3.471
  - D. 72
- id: model-11
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 6. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Conditional proportion. R = x/(x+y). Correct x to 9 − 2 = 7. Then 7/(7+6) = 0.538.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.6
  - B. 1.538
  - C. 4.538
  - D. 0.538
- id: model-12
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 3. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Conditional proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+3) = 0.5.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 1.5
  - B. 6
  - C. 0.5
  - D. 0.625
- id: model-13
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 5. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+5) = 0.5.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 1.5
  - B. 0.5
  - C. -0.5
  - D. 10
- id: model-14
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 9. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Conditional proportion. R = x/(x+y). Correct x to 9 − 2 = 7. Then 7/(7+9) = 0.438.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.562
  - B. 63
  - C. -0.562
  - D. 0.438
- id: model-15
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 3. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). Correct x to 6 − 2 = 4. Then 4/(4+3) = 0.571.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 4.571
  - B. 0.571
  - C. 7
  - D. 0.667
- id: model-16
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 6. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). Correct x to 11 − 2 = 9. Then 9/(9+6) = 0.6.
  concept: Conditional proportion
  variant: true
  choices:
  - A. -0.4
  - B. 0.6
  - C. 15
  - D. 0.647
- id: model-17
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 9. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+9) = 0.357.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 3.357
  - B. 0.357
  - C. -0.643
  - D. 2.357
- id: model-18
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 9. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). Correct x to 3 − 2 = 1. Then 1/(1+9) = 0.1.
  concept: Conditional proportion
  variant: true
  choices:
  - A. -0.9
  - B. 0.1
  - C. 9
  - D. 2.1
- id: model-19
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 9. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+9) = 0.25.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.25
  - B. -0.75
  - C. 0.357
  - D. 3.25
- id: model-20
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 3. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). Correct x to 10 − 2 = 8. Then 8/(8+3) = 0.727.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 2.727
  - B. 0.727
  - C. -0.273
  - D. 4.727
- id: model-21
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 4. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Conditional proportion. R = x/(x+y). Correct x to 4 − 2 = 2. Then 2/(2+4) = 0.333.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 2.333
  - B. 6
  - C. 1.333
  - D. 0.333
- id: model-22
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 8. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+8) = 0.385.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.385
  - B. -0.615
  - C. 1.385
  - D. 40
- id: model-23
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 6. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Conditional proportion. R = x/(x+y). Correct x to 10 − 2 = 8. Then 8/(8+6) = 0.571.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.429
  - B. 48
  - C. 0.571
  - D. 2.571
- id: model-24
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 2. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+2) = 0.6.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.6
  - B. 0.714
  - C. -0.4
  - D. 3.6
- id: model-25
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 4. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Conditional proportion. R = x/(x+y). Correct x to 9 − 2 = 7. Then 7/(7+4) = 0.636.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.364
  - B. 11
  - C. 0.636
  - D. 4.636
- id: model-26
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 4. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). Correct x to 10 − 2 = 8. Then 8/(8+4) = 0.667.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.667
  - B. 32
  - C. 0.333
  - D. -0.333
- id: model-27
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 1. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). Correct x to 3 − 2 = 1. Then 1/(1+1) = 0.5.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.5
  - B. 2.5
  - C. 1.5
  - D. 1
- id: model-28
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 4. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Conditional proportion. R = x/(x+y). Correct x to 7 − 2 = 5. Then 5/(5+4) = 0.556.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 3.556
  - B. 0.556
  - C. 0.444
  - D. 1.556
- id: model-29
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 8. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Conditional proportion. R = x/(x+y). Correct x to 11 − 2 = 9. Then 9/(9+8) = 0.529.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 17
  - B. 0.579
  - C. 3.529
  - D. 0.529
- id: model-30
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 9. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Conditional proportion. R = x/(x+y). Correct x to 8 − 2 = 6. Then 6/(6+9) = 0.4.
  concept: Conditional proportion
  variant: true
  choices:
  - A. 0.4
  - B. -0.6
  - C. 54
  - D. 4.4
- id: model-31
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 6. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.333'
  explanation: Conditional proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+6) = 0.333.
  concept: Conditional proportion
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 4. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.429'
  explanation: Conditional proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+4) = 0.429.
  concept: Conditional proportion
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 7. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.3'
  explanation: Conditional proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+7) = 0.3.
  concept: Conditional proportion
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 5. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.375'
  explanation: Conditional proportion. R = x/(x+y). Correct x to 5 − 2 = 3. Then 3/(3+5) = 0.375.
  concept: Conditional proportion
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters. The recorded y is 5. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.286'
  explanation: Conditional proportion. R = x/(x+y). Correct x to 4 − 2 = 2. Then 2/(2+5) = 0.286.
  concept: Conditional proportion
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (2, 6) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.417'
  explanation: Conditional proportion. R = x/(x+y). A gives 2/(2+6) = 0.25. B gives 2/(2+1) = 0.667. Subtract using unrounded values to obtain 0.417.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (1, 5) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.69'
  explanation: Conditional proportion. R = x/(x+y). A gives 1/(1+5) = 0.167. B gives 6/(6+1) = 0.857. Subtract using unrounded values to obtain 0.69.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (4, 1) and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.3'
  explanation: Conditional proportion. R = x/(x+y). A gives 4/(4+1) = 0.8. B gives 7/(7+7) = 0.5. Subtract using unrounded values to obtain -0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (4, 6) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.127'
  explanation: Conditional proportion. R = x/(x+y). A gives 4/(4+6) = 0.4. B gives 3/(3+8) = 0.273. Subtract using unrounded values to obtain -0.127.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (5, 7) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.283'
  explanation: Conditional proportion. R = x/(x+y). A gives 5/(5+7) = 0.417. B gives 7/(7+3) = 0.7. Subtract using unrounded values to obtain 0.283.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (4, 5) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.139'
  explanation: Conditional proportion. R = x/(x+y). A gives 4/(4+5) = 0.444. B gives 7/(7+5) = 0.583. Subtract using unrounded values to obtain 0.139.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (1, 7) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.49'
  explanation: Conditional proportion. R = x/(x+y). A gives 1/(1+7) = 0.125. B gives 8/(8+5) = 0.615. Subtract using unrounded values to obtain 0.49.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (6, 4) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.457'
  explanation: Conditional proportion. R = x/(x+y). A gives 6/(6+4) = 0.6. B gives 1/(1+6) = 0.143. Subtract using unrounded values to obtain -0.457.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (9, 1) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.7'
  explanation: Conditional proportion. R = x/(x+y). A gives 9/(9+1) = 0.9. B gives 2/(2+8) = 0.2. Subtract using unrounded values to obtain -0.7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (2, 9) and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.568'
  explanation: Conditional proportion. R = x/(x+y). A gives 2/(2+9) = 0.182. B gives 6/(6+2) = 0.75. Subtract using unrounded values to obtain 0.568.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (5, 1) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.372'
  explanation: Conditional proportion. R = x/(x+y). A gives 5/(5+1) = 0.833. B gives 6/(6+7) = 0.462. Subtract using unrounded values to obtain -0.372.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (9, 7) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.104'
  explanation: Conditional proportion. R = x/(x+y). A gives 9/(9+7) = 0.562. B gives 4/(4+2) = 0.667. Subtract using unrounded values to obtain 0.104.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (5, 3) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.153'
  explanation: Conditional proportion. R = x/(x+y). A gives 5/(5+3) = 0.625. B gives 7/(7+2) = 0.778. Subtract using unrounded values to obtain 0.153.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (2, 1) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.083'
  explanation: Conditional proportion. R = x/(x+y). A gives 2/(2+1) = 0.667. B gives 9/(9+3) = 0.75. Subtract using unrounded values to obtain 0.083.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (6, 1) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.357'
  explanation: Conditional proportion. R = x/(x+y). A gives 6/(6+1) = 0.857. B gives 4/(4+4) = 0.5. Subtract using unrounded values to obtain -0.357.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (7, 7) and B uses (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.3'
  explanation: Conditional proportion. R = x/(x+y). A gives 7/(7+7) = 0.5. B gives 8/(8+2) = 0.8. Subtract using unrounded values to obtain 0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (3, 8) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.261'
  explanation: Conditional proportion. R = x/(x+y). A gives 3/(3+8) = 0.273. B gives 8/(8+7) = 0.533. Subtract using unrounded values to obtain 0.261.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (7, 3) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.189'
  explanation: Conditional proportion. R = x/(x+y). A gives 7/(7+3) = 0.7. B gives 8/(8+1) = 0.889. Subtract using unrounded values to obtain 0.189.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (7, 5) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.383'
  explanation: Conditional proportion. R = x/(x+y). A gives 7/(7+5) = 0.583. B gives 1/(1+4) = 0.2. Subtract using unrounded values to obtain -0.383.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (8, 5) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.099'
  explanation: Conditional proportion. R = x/(x+y). A gives 8/(8+5) = 0.615. B gives 5/(5+2) = 0.714. Subtract using unrounded values to obtain 0.099.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (1, 6) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.607'
  explanation: Conditional proportion. R = x/(x+y). A gives 1/(1+6) = 0.143. B gives 3/(3+1) = 0.75. Subtract using unrounded values to obtain 0.607.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (2, 8) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.467'
  explanation: Conditional proportion. R = x/(x+y). A gives 2/(2+8) = 0.2. B gives 6/(6+3) = 0.667. Subtract using unrounded values to obtain 0.467.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (6, 2) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.35'
  explanation: Conditional proportion. R = x/(x+y). A gives 6/(6+2) = 0.75. B gives 2/(2+3) = 0.4. Subtract using unrounded values to obtain -0.35.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (6, 7) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.154'
  explanation: Conditional proportion. R = x/(x+y). A gives 6/(6+7) = 0.462. B gives 4/(4+9) = 0.308. Subtract using unrounded values to obtain -0.154.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (4, 2) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.303'
  explanation: Conditional proportion. R = x/(x+y). A gives 4/(4+2) = 0.667. B gives 4/(4+7) = 0.364. Subtract using unrounded values to obtain -0.303.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (7, 2) and B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.556'
  explanation: Conditional proportion. R = x/(x+y). A gives 7/(7+2) = 0.778. B gives 2/(2+7) = 0.222. Subtract using unrounded values to obtain -0.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (9, 3) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.25'
  explanation: Conditional proportion. R = x/(x+y). A gives 9/(9+3) = 0.75. B gives 6/(6+6) = 0.5. Subtract using unrounded values to obtain -0.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (4, 4) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.071'
  explanation: Conditional proportion. R = x/(x+y). A gives 4/(4+4) = 0.5. B gives 6/(6+8) = 0.429. Subtract using unrounded values to obtain -0.071.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (8, 8) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.045'
  explanation: Conditional proportion. R = x/(x+y). A gives 8/(8+8) = 0.5. B gives 5/(5+6) = 0.455. Subtract using unrounded values to obtain -0.045.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the probability of passing given commuter status, find the signed change from A to B. x = passed students among commuters. y = failed students among commuters.
    A uses (8, 7) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.067'
  explanation: Conditional proportion. R = x/(x+y). A gives 8/(8+7) = 0.533. B gives 7/(7+8) = 0.467. Subtract using unrounded values to obtain -0.067.
  concept: Change across cases
  variant: true
  type: identification
order: 2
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
- stats-probability-counting
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## When a late arrival is already known

Of eighty commuters, fifty travel by bus and thirty by train. Fifteen bus users and three train users arrive late. Among bus users the late rate is 15/50 = 30 percent. Among late students the share using buses is 15/18, about 83.3 percent. Both fractions contain fifteen, but they describe different groups.

A commuter could prefer the train for reasons tied to distance or class time. Differences in the observed rates alone give no reliable estimate of what would happen if everyone switched. Repeat the comparison within the same departure window and account for students who never reached the attendance desk.

For events A and B with P(B) positive, P(A given B) = P(A and B)/P(B). If the condition has probability zero, this ratio is undefined.

## Conditional proportion · condition

{{Condition|Event restricting which outcomes count in the denominator}}. Find the probability of passing given commuter status. x = passed students among commuters. y = failed students among commuters.

With x = 6 and y = 3, the calculation gives `6/(6+3) = 0.667`. Hold y at 3 and raise x to 7. The result becomes `7/(7+3) = 0.7`. The change attributable to this one input under the stated model is **0.033**.

Dividing by all students answers a joint probability question. Reversing the condition changes the denominator.

Of 80 applicants, 50 took math review, 40 took science and 25 took both. How many took neither?

Adding the two group sizes gives 90 memberships. Subtract the 25 repeated memberships once. The union contains 65 applicants. Subtract from the population of 80. Subtract the overlap once when counting the union.
