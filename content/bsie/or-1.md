---
id: or-1
title: Operations Research 1 · Feasible production mixes
subject: Industrial Engineering
pillar: academics
summary: A linear program separates what is optimized from what is available. The left side adds resource consumption across decision variables. Compare it with capacity before
  ranking profit.
objectives:
- Compare feasible vertices and identify the resource limiting a proposed production mix.
- Calculate the labor hours consumed if A takes three hours and B takes two.
formulas:
- name: Labour hours used in the example
  expr: R = 3 × x+2 × y
  when: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B.
key_terms:
- term: Slack
  definition: Unused quantity under a less-than-or-equal resource constraint.
- term: Decision variable
  definition: Unknown quantity chosen by the planner.
- term: Objective function
  definition: Expression whose value the model seeks to maximize or minimize.
- term: Feasible region
  definition: All decisions satisfying every restriction.
- term: Binding constraint
  definition: Restriction met with equality at a chosen point.
- term: Vertex
  definition: Corner of the feasible polygon where active boundaries meet.
worked_problems:
- id: case-1
  problem: Find the labor hours consumed if A takes three hours and B takes two. Units of product A = 6. Units of product B = 3.
  given: x = 6, y = 3
  required: labor hours consumed if A takes three hours and B takes two
  steps:
  - A linear program separates what is optimized from what is available. The left side adds resource consumption across decision variables. Compare it with capacity before
    ranking profit.
  - x = units of product A. y = units of product B.
  - Substitute into R = 3 × x+2 × y.
  - Calculate R = 3 × 6+2 × 3 = 24.
  answer: '24'
  common_mistakes: A feasible point need not maximize profit. For integer quantities, rounding a continuous solution can violate capacity.
- id: case-2
  problem: Find the labor hours consumed if A takes three hours and B takes two. Units of product A = 4. Units of product B = 5.
  given: x = 4, y = 5
  required: labor hours consumed if A takes three hours and B takes two
  steps:
  - A linear program separates what is optimized from what is available. The left side adds resource consumption across decision variables. Compare it with capacity before
    ranking profit.
  - x = units of product A. y = units of product B.
  - Substitute into R = 3 × x+2 × y.
  - Calculate R = 3 × 4+2 × 5 = 22.
  - Check against the first case. The signed change is 22 − (24) = -2.
  answer: '22'
  common_mistakes: A feasible point need not maximize profit. For integer quantities, rounding a continuous solution can violate capacity.
- id: case-9
  problem: Maximize 3x+2y with x+y ≤ 8, x ≤ 5, y ≤ 6 and x,y nonnegative. Find the maximum objective value.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The feasible vertices are (0,0), (5,0), (5,3), (2,6) and (0,6).
  - Evaluate the objective to get 0, 15, 21, 18 and 12.
  - The largest value occurs at (5,3). Its constraints are satisfied.
  answer: '21'
  common_mistakes: The separate maximum bounds on both variables cannot be used simultaneously.
legacy_item_ids:
  derived-quiz-medium-1hz08bq: derived-quiz-medium-8ojg4m
  derived-quiz-medium-1iqd8jy: derived-quiz-medium-1v2o6dq
  derived-quiz-hard-130hewl: derived-quiz-hard-ef3s1h
  derived-practice-easy-8p8cao: derived-practice-easy-10byydc
  derived-practice-medium-8p8cao: derived-practice-medium-10byydc
  derived-practice-hard-8p8cao: derived-practice-hard-10byydc
  derived-spot-easy-meupzt: derived-spot-easy-10j1krd
  derived-spot-medium-151ud7i: derived-spot-medium-1gyy0m6
  derived-spot-hard-1gj4s1n: derived-spot-hard-1ct48qj
  derived-quiz-medium-12dncgc: derived-quiz-medium-1k6f5ak
  derived-quiz-medium-1pjred2: derived-quiz-medium-1jnwnau
  derived-quiz-hard-1ckloez: derived-quiz-hard-145mezf
  derived-practice-easy-10ngx48: derived-practice-easy-1vrzgo8
  derived-practice-medium-10ngx48: derived-practice-medium-1vrzgo8
  derived-practice-hard-10ngx48: derived-practice-hard-1vrzgo8
  derived-spot-easy-1vjs07l: derived-spot-easy-pxsb5
  derived-spot-medium-91m3hy: derived-spot-medium-a8th2u
  derived-spot-hard-aoljvn: derived-spot-hard-1kadi77
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Maximize 3x+2y with x+y ≤ 8, x ≤ 5, y ≤ 6 and x,y nonnegative. Find the maximum objective value. Give a number only.
  answer: '21'
  explanation: The feasible vertices are (0,0), (5,0), (5,3), (2,6) and (0,6). Evaluate the objective to get 0, 15, 21, 18 and 12. The largest value occurs at (5,3). Its constraints
    are satisfied. The separate maximum bounds on both variables cannot be used simultaneously.
  variant: true
  concept: Operations Research 1
- id: model-1
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 6 and y = 8. Choose the best answer.
    Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 6+2 × 8 = 34
  concept: Resource constraint
  variant: true
  choices:
  - A. 36
  - B. 37
  - C. 14
  - D. 34
- id: model-2
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 4 and y = 4. Choose the best answer.
    Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 4+2 × 4 = 20
  concept: Resource constraint
  variant: true
  choices:
  - A. 16
  - B. 20
  - C. 21
  - D. 8
- id: model-3
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 7 and y = 6. Choose the best answer.
    Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 7+2 × 6 = 33
  concept: Resource constraint
  variant: true
  choices:
  - A. 13
  - B. 37
  - C. 35
  - D. 33
- id: model-4
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 5 and y = 8. Choose the best answer.
    Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 5+2 × 8 = 31
  concept: Resource constraint
  variant: true
  choices:
  - A. 30
  - B. 32
  - C. 13
  - D. 31
- id: model-5
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 9 and y = 5. Choose the best answer.
    Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 9+2 × 5 = 37
  concept: Resource constraint
  variant: true
  choices:
  - A. 43
  - B. 37
  - C. 33
  - D. 45
- id: model-6
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 5 and y = 5. Choose the best answer.
    Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 5+2 × 5 = 25
  concept: Resource constraint
  variant: true
  choices:
  - A. 28
  - B. 26
  - C. 27
  - D. 25
- id: model-7
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 4 and y = 7. Choose the best answer.
    Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 4+2 × 7 = 26
  concept: Resource constraint
  variant: true
  choices:
  - A. 29
  - B. 30
  - C. 32
  - D. 26
- id: model-8
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 1 and y = 4. Choose the best answer.
    Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 1+2 × 4 = 11
  concept: Resource constraint
  variant: true
  choices:
  - A. 5
  - B. 10
  - C. 11
  - D. 14
- id: model-9
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 9 and y = 2. Choose the best answer.
    Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 9+2 × 2 = 31
  concept: Resource constraint
  variant: true
  choices:
  - A. 11
  - B. 31
  - C. 35
  - D. 34
- id: model-10
  difficulty: easy
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. Use x = 7 and y = 1. Choose the best answer.
    Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. 3 × 7+2 × 1 = 23
  concept: Resource constraint
  variant: true
  choices:
  - A. 27
  - B. 26
  - C. 23
  - D. 8
- id: model-11
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 1. The original x of 4 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 4 − 2 = 2. Then 3 × 2+2 × 1 = 8.
  concept: Resource constraint
  variant: true
  choices:
  - A. 8
  - B. 7
  - C. 12
  - D. 3
- id: model-12
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 2. The original x of 3 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 3 − 2 = 1. Then 3 × 1+2 × 2 = 7.
  concept: Resource constraint
  variant: true
  choices:
  - A. 11
  - B. 7
  - C. 8
  - D. 6
- id: model-13
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 7. The original x of 10
    was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 10 − 2 = 8. Then 3 × 8+2 × 7 = 38.
  concept: Resource constraint
  variant: true
  choices:
  - A. 44
  - B. 38
  - C. 42
  - D. 39
- id: model-14
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 1. The original x of 10
    was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 10 − 2 = 8. Then 3 × 8+2 × 1 = 26.
  concept: Resource constraint
  variant: true
  choices:
  - A. 19
  - B. 26
  - C. 25
  - D. 27
- id: model-15
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 4. The original x of 9 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 9 − 2 = 7. Then 3 × 7+2 × 4 = 29.
  concept: Resource constraint
  variant: true
  choices:
  - A. 26
  - B. 11
  - C. 33
  - D. 29
- id: model-16
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 8. The original x of 4 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 4 − 2 = 2. Then 3 × 2+2 × 8 = 22.
  concept: Resource constraint
  variant: true
  choices:
  - A. 23
  - B. 25
  - C. 22
  - D. 26
- id: model-17
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 6. The original x of 6 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 6 − 2 = 4. Then 3 × 4+2 × 6 = 24.
  concept: Resource constraint
  variant: true
  choices:
  - A. 27
  - B. 30
  - C. 26
  - D. 24
- id: model-18
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 3. The original x of 4 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 4 − 2 = 2. Then 3 × 2+2 × 3 = 12.
  concept: Resource constraint
  variant: true
  choices:
  - A. 18
  - B. 16
  - C. 12
  - D. 13
- id: model-19
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 5. The original x of 10
    was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 10 − 2 = 8. Then 3 × 8+2 × 5 = 34.
  concept: Resource constraint
  variant: true
  choices:
  - A. 31
  - B. 13
  - C. 34
  - D. 37
- id: model-20
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 7. The original x of 9 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 9 − 2 = 7. Then 3 × 7+2 × 7 = 35.
  concept: Resource constraint
  variant: true
  choices:
  - A. 41
  - B. 49
  - C. 35
  - D. 37
- id: model-21
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 2. The original x of 6 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 6 − 2 = 4. Then 3 × 4+2 × 2 = 16.
  concept: Resource constraint
  variant: true
  choices:
  - A. 17
  - B. 22
  - C. 16
  - D. 6
- id: model-22
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 9. The original x of 6 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 6 − 2 = 4. Then 3 × 4+2 × 9 = 30.
  concept: Resource constraint
  variant: true
  choices:
  - A. 30
  - B. 33
  - C. 34
  - D. 13
- id: model-23
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 4. The original x of 10
    was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 10 − 2 = 8. Then 3 × 8+2 × 4 = 32.
  concept: Resource constraint
  variant: true
  choices:
  - A. 32
  - B. 31
  - C. 36
  - D. 28
- id: model-24
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 8. The original x of 5 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 5 − 2 = 3. Then 3 × 3+2 × 8 = 25.
  concept: Resource constraint
  variant: true
  choices:
  - A. 26
  - B. 29
  - C. 25
  - D. 27
- id: model-25
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 9. The original x of 10
    was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 10 − 2 = 8. Then 3 × 8+2 × 9 = 42.
  concept: Resource constraint
  variant: true
  choices:
  - A. 43
  - B. 42
  - C. 46
  - D. 48
- id: model-26
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 6. The original x of 5 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 5 − 2 = 3. Then 3 × 3+2 × 6 = 21.
  concept: Resource constraint
  variant: true
  choices:
  - A. 24
  - B. 21
  - C. 25
  - D. 27
- id: model-27
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 6. The original x of 10
    was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 10 − 2 = 8. Then 3 × 8+2 × 6 = 36.
  concept: Resource constraint
  variant: true
  choices:
  - A. 36
  - B. 42
  - C. 34
  - D. 35
- id: model-28
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 9. The original x of 4 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 4 − 2 = 2. Then 3 × 2+2 × 9 = 24.
  concept: Resource constraint
  variant: true
  choices:
  - A. 27
  - B. 25
  - C. 28
  - D. 24
- id: model-29
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 9. The original x of 9 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 9 − 2 = 7. Then 3 × 7+2 × 9 = 39.
  concept: Resource constraint
  variant: true
  choices:
  - A. 45
  - B. 16
  - C. 38
  - D. 39
- id: model-30
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 6. The original x of 7 was
    two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 7 − 2 = 5. Then 3 × 5+2 × 6 = 27.
  concept: Resource constraint
  variant: true
  choices:
  - A. 28
  - B. 26
  - C. 27
  - D. 30
- id: model-31
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 2. The original x of 7 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 7 − 2 = 5. Then 3 × 5+2 × 2 = 19.
  concept: Resource constraint
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 7. The original x of 11
    was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '41'
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 11 − 2 = 9. Then 3 × 9+2 × 7 = 41.
  concept: Resource constraint
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 5. The original x of 8 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '28'
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 8 − 2 = 6. Then 3 × 6+2 × 5 = 28.
  concept: Resource constraint
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 6. The original x of 4 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 4 − 2 = 2. Then 3 × 2+2 × 6 = 18.
  concept: Resource constraint
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B. The recorded y is 7. The original x of 7 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Resource constraint. R = 3 × x+2 × y. Correct x to 7 − 2 = 5. Then 3 × 5+2 × 7 = 29.
  concept: Resource constraint
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (5, 9) and B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-19'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 5+2 × 9 = 33. B gives 3 × 4+2 × 1 = 14. Subtract using unrounded values to obtain -19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (2, 4) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 2+2 × 4 = 14. B gives 3 × 5+2 × 1 = 17. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (3, 9) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 3+2 × 9 = 27. B gives 3 × 6+2 × 6 = 30. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (4, 5) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 4+2 × 5 = 22. B gives 3 × 1+2 × 7 = 17. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (3, 2) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 3+2 × 2 = 13. B gives 3 × 2+2 × 5 = 16. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (6, 4) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 6+2 × 4 = 26. B gives 3 × 8+2 × 3 = 30. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (6, 2) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 6+2 × 2 = 22. B gives 3 × 1+2 × 3 = 9. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (9, 9) and B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-24'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 9+2 × 9 = 45. B gives 3 × 5+2 × 3 = 21. Subtract using unrounded values to obtain -24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (7, 8) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 7+2 × 8 = 37. B gives 3 × 9+2 × 3 = 33. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (9, 8) and B uses (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 9+2 × 8 = 43. B gives 3 × 8+2 × 2 = 28. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (2, 2) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 2+2 × 2 = 10. B gives 3 × 1+2 × 8 = 19. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (3, 5) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 3+2 × 5 = 19. B gives 3 × 6+2 × 3 = 24. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (3, 1) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 3+2 × 1 = 11. B gives 3 × 4+2 × 3 = 18. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (4, 1) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 4+2 × 1 = 14. B gives 3 × 1+2 × 1 = 5. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (5, 1) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 5+2 × 1 = 17. B gives 3 × 6+2 × 1 = 20. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (6, 6) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 6+2 × 6 = 30. B gives 3 × 9+2 × 6 = 39. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (1, 7) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 1+2 × 7 = 17. B gives 3 × 1+2 × 5 = 13. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (2, 5) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 2+2 × 5 = 16. B gives 3 × 8+2 × 8 = 40. Subtract using unrounded values to obtain 24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (8, 3) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 8+2 × 3 = 30. B gives 3 × 1+2 × 9 = 21. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (1, 3) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 1+2 × 3 = 9. B gives 3 × 6+2 × 9 = 36. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (5, 3) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 5+2 × 3 = 21. B gives 3 × 4+2 × 8 = 28. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (9, 3) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 9+2 × 3 = 33. B gives 3 × 7+2 × 5 = 31. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (8, 2) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 8+2 × 2 = 28. B gives 3 × 1+2 × 6 = 15. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (1, 8) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 1+2 × 8 = 19. B gives 3 × 9+2 × 1 = 29. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (6, 3) and B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 6+2 × 3 = 24. B gives 3 × 2+2 × 7 = 20. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (4, 3) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 4+2 × 3 = 18. B gives 3 × 5+2 × 4 = 23. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (1, 1) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 1+2 × 1 = 5. B gives 3 × 9+2 × 4 = 35. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (6, 1) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 6+2 × 1 = 20. B gives 3 × 7+2 × 2 = 25. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (9, 6) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 9+2 × 6 = 39. B gives 3 × 3+2 × 7 = 23. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the labor hours consumed if A takes three hours and B takes two, find the signed change from A to B. x = units of product A. y = units of product B. A uses
    (1, 5) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Resource constraint. R = 3 × x+2 × y. A gives 3 × 1+2 × 5 = 13. B gives 3 × 3+2 × 3 = 15. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
order: 8
track: BSIE
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: CHED CMO 96 s. 2017
semester: Flexible review
minutes: 13
prerequisites:
- math-systems-linear
verified_by: KitePorch
last_verified: '2026-12-17'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
sources:
- https://ched.gov.ph/wp-content/uploads/2018/04/CMO-96-s.-2017-BS-Industrial-Engineering.pdf
- https://qcu.edu.ph/academics/colleges-and-courses-offered/college-of-engineering/
- KitePorch original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Corrected case-sensitive notation in two worked examples
---

## Test every corner of a production region

Maximize 3x + 2y subject to x + y ≤ 8, 2x + y ≤ 12 and nonnegative quantities. At the intersection of the binding lines, subtract the first equation from the second to obtain x = 4. Substitute to obtain y = 4. This mix earns twenty objective units.

The axis corners are (6, 0) and (0, 8), worth eighteen and sixteen. The origin earns zero. Because the objective and constraints are linear and this feasible polygon is bounded, a maximum occurs at a vertex. The tempting mix (6, 2) earns twenty-two on paper but uses fourteen units of the second resource. Reject it before ranking values.

For a bounded nonempty linear feasible polygon a linear objective attains an optimum at a vertex. Parallel objective and boundary lines can yield more than one optimal solution.

## Resource constraint · slack

{{Slack|Unused quantity under a less-than-or-equal resource constraint}}. Find the labor hours consumed if A takes three hours and B takes two. x = units of product A. y = units of product B.

A feasible point need not maximize profit. For integer quantities, rounding a continuous solution can violate capacity.

Maximize 3x+2y with x+y ≤ 8, x ≤ 5, y ≤ 6 and x,y nonnegative. Find the maximum objective value.

The feasible vertices are (0,0), (5,0), (5,3), (2,6) and (0,6). Evaluate the objective to get 0, 15, 21, 18 and 12. The largest value occurs at (5,3). Its constraints are satisfied. The separate maximum bounds on both variables cannot be used simultaneously.
