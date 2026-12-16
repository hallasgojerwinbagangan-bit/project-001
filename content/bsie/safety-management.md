---
id: safety-management
title: Safety Management · Tracking corrective actions
subject: Industrial Engineering
pillar: academics
summary: Use a fixed cohort of actions and require evidence of closure. Pair completion counts with an effectiveness review to distinguish paperwork from risk reduction.
objectives:
- Distinguish administrative closure from evidence that a corrective action worked.
- Calculate the percentage of listed actions verified closed.
formulas:
- name: Closure indicator
  expr: R = 100 × x/(x+y)
  when: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Leading indicator
  definition: Process measure used to monitor preventive activity.
- term: Corrective action
  definition: Change intended to address the cause of an observed problem.
- term: Effectiveness review
  definition: Follow-up checking whether the intended outcome persists.
- term: Due cohort
  definition: Actions whose original due dates fall inside the period.
- term: Verification evidence
  definition: Record showing whether a specified change achieved its intended result.
- term: Recurrence
  definition: Return of a previously addressed problem.
worked_problems:
- id: case-1
  problem: Find the percentage of listed actions verified closed. Verified closed actions = 6. Open actions = 3.
  given: x = 6, y = 3
  required: percentage of listed actions verified closed
  steps:
  - Use a fixed cohort of actions and require evidence of closure. Pair completion counts with an effectiveness review to distinguish paperwork from risk reduction.
  - x = verified closed actions. y = open actions.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: A high percentage can hide an unresolved high-consequence issue. Never use this indicator as authorization to resume work.
- id: case-2
  problem: Find the percentage of listed actions verified closed. Verified closed actions = 4. Open actions = 5.
  given: x = 4, y = 5
  required: percentage of listed actions verified closed
  steps:
  - Use a fixed cohort of actions and require evidence of closure. Pair completion counts with an effectiveness review to distinguish paperwork from risk reduction.
  - x = verified closed actions. y = open actions.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: A high percentage can hide an unresolved high-consequence issue. Never use this indicator as authorization to resume work.
- id: case-9
  problem: A fixed register has 20 actions. Eighteen are marked complete but three of those lack required evidence. Find verified completion in percent.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Exclude the three unsupported closures.
  - Fifteen actions have evidence.
  - Compute 100 × 15/20.
  answer: '75'
  common_mistakes: A completed form does not establish that a control remains effective.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A fixed register has 20 actions. Eighteen are marked complete but three of those lack required evidence. Find verified completion in percent. Give a number only.
  answer: '75'
  explanation: Exclude the three unsupported closures. Fifteen actions have evidence. Compute 100 × 15/20. A completed form does not establish that a control remains effective.
  variant: true
  concept: Safety Management
- id: model-1
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 2 and y = 1. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 2/(2+1) = 66.667
  concept: Closure indicator
  variant: true
  choices:
  - A. 66.667
  - B. 2
  - C. 70.667
  - D. 69.667
- id: model-2
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 6 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 6/(6+7) = 46.154
  concept: Closure indicator
  variant: true
  choices:
  - A. 46.154
  - B. 49.154
  - C. 45.154
  - D. 13
- id: model-3
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 3 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 3/(3+8) = 27.273
  concept: Closure indicator
  variant: true
  choices:
  - A. 27.273
  - B. 72.727
  - C. 38.462
  - D. 29.273
- id: model-4
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 6 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 6/(6+6) = 50
  concept: Closure indicator
  variant: true
  choices:
  - A. 57.143
  - B. 51
  - C. 50
  - D. 36
- id: model-5
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 3 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 3/(3+6) = 33.333
  concept: Closure indicator
  variant: true
  choices:
  - A. 45.455
  - B. 18
  - C. 66.667
  - D. 33.333
- id: model-6
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 6 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 6/(6+9) = 40
  concept: Closure indicator
  variant: true
  choices:
  - A. 43
  - B. 40
  - C. 44
  - D. 47.059
- id: model-7
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 5 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 5/(5+5) = 50
  concept: Closure indicator
  variant: true
  choices:
  - A. 53
  - B. 51
  - C. 49
  - D. 50
- id: model-8
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 7 and y = 1. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 7/(7+1) = 87.5
  concept: Closure indicator
  variant: true
  choices:
  - A. 90
  - B. 8
  - C. 87.5
  - D. 88.5
- id: model-9
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 9 and y = 4. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 9/(9+4) = 69.231
  concept: Closure indicator
  variant: true
  choices:
  - A. 68.231
  - B. 13
  - C. 69.231
  - D. 70.231
- id: model-10
  difficulty: easy
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. Use x = 5 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). 100 × 5/(5+7) = 41.667
  concept: Closure indicator
  variant: true
  choices:
  - A. 41.667
  - B. 43.667
  - C. 50
  - D. 42.667
- id: model-11
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 3. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+3) = 25.
  concept: Closure indicator
  variant: true
  choices:
  - A. 4
  - B. 25
  - C. 3
  - D. 29
- id: model-12
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 2. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+2) = 33.333.
  concept: Closure indicator
  variant: true
  choices:
  - A. 36.333
  - B. 33.333
  - C. 66.667
  - D. 60
- id: model-13
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 5. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+5) = 61.538.
  concept: Closure indicator
  variant: true
  choices:
  - A. 61.538
  - B. 60.538
  - C. 66.667
  - D. 63.538
- id: model-14
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 7. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+7) = 56.25.
  concept: Closure indicator
  variant: true
  choices:
  - A. 56.25
  - B. 58.25
  - C. 60.25
  - D. 43.75
- id: model-15
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 6. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+6) = 14.286.
  concept: Closure indicator
  variant: true
  choices:
  - A. 6
  - B. 17.286
  - C. 18.286
  - D. 14.286
- id: model-16
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 5. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+5) = 54.545.
  concept: Closure indicator
  variant: true
  choices:
  - A. 58.545
  - B. 54.545
  - C. 61.538
  - D. 30
- id: model-17
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 9. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+9) = 35.714.
  concept: Closure indicator
  variant: true
  choices:
  - A. 39.714
  - B. 38.714
  - C. 37.714
  - D. 35.714
- id: model-18
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 3. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+3) = 50.
  concept: Closure indicator
  variant: true
  choices:
  - A. 50
  - B. 53
  - C. 6
  - D. 49
- id: model-19
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 5. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+5) = 64.286.
  concept: Closure indicator
  variant: true
  choices:
  - A. 65.286
  - B. 64.286
  - C. 35.714
  - D. 14
- id: model-20
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 2. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+2) = 50.
  concept: Closure indicator
  variant: true
  choices:
  - A. 50
  - B. 4
  - C. 49
  - D. 53
- id: model-21
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 9. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+9) = 43.75.
  concept: Closure indicator
  variant: true
  choices:
  - A. 56.25
  - B. 43.75
  - C. 16
  - D. 50
- id: model-22
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 6. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+6) = 45.455.
  concept: Closure indicator
  variant: true
  choices:
  - A. 11
  - B. 45.455
  - C. 53.846
  - D. 30
- id: model-23
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 8. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+8) = 33.333.
  concept: Closure indicator
  variant: true
  choices:
  - A. 32.333
  - B. 33.333
  - C. 36.333
  - D. 42.857
- id: model-24
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 3. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+3) = 66.667.
  concept: Closure indicator
  variant: true
  choices:
  - A. 67.667
  - B. 68.667
  - C. 66.667
  - D. 18
- id: model-25
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 6. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+6) = 53.846.
  concept: Closure indicator
  variant: true
  choices:
  - A. 53.846
  - B. 56.846
  - C. 46.154
  - D. 60
- id: model-26
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 5. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+5) = 58.333.
  concept: Closure indicator
  variant: true
  choices:
  - A. 41.667
  - B. 58.333
  - C. 64.286
  - D. 61.333
- id: model-27
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 4. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+4) = 60.
  concept: Closure indicator
  variant: true
  choices:
  - A. 24
  - B. 60
  - C. 64
  - D. 61
- id: model-28
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 8. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+8) = 46.667.
  concept: Closure indicator
  variant: true
  choices:
  - A. 15
  - B. 49.667
  - C. 52.941
  - D. 46.667
- id: model-29
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 8. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+8) = 52.941.
  concept: Closure indicator
  variant: true
  choices:
  - A. 72
  - B. 52.941
  - C. 54.941
  - D. 51.941
- id: model-30
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 2. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+2) = 66.667.
  concept: Closure indicator
  variant: true
  choices:
  - A. 66.667
  - B. 65.667
  - C. 8
  - D. 75
- id: model-31
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 5. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '16.667'
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+5) = 16.667.
  concept: Closure indicator
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 5. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '44.444'
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+5) = 44.444.
  concept: Closure indicator
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 5. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '37.5'
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+5) = 37.5.
  concept: Closure indicator
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 7. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '53.333'
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+7) = 53.333.
  concept: Closure indicator
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions. The recorded y is 1. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '75'
  explanation: Closure indicator. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+1) = 75.
  concept: Closure indicator
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (4, 7) and B uses
    (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5.594'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 4/(4+7) = 36.364. B gives 100 × 4/(4+9) = 30.769. Subtract using unrounded values to obtain -5.594.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (3, 2) and B uses
    (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 3/(3+2) = 60. B gives 100 × 7/(7+3) = 70. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (9, 6) and B uses
    (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 9/(9+6) = 60. B gives 100 × 8/(8+8) = 50. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (6, 8) and B uses
    (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.857'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 6/(6+8) = 42.857. B gives 100 × 2/(2+3) = 40. Subtract using unrounded values to obtain -2.857.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (9, 9) and B uses
    (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '31.818'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 9/(9+9) = 50. B gives 100 × 9/(9+2) = 81.818. Subtract using unrounded values to obtain 31.818.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (2, 9) and B uses
    (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.818'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 2/(2+9) = 18.182. B gives 100 × 2/(2+6) = 25. Subtract using unrounded values to obtain 6.818.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (6, 1) and B uses
    (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-35.714'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 6/(6+1) = 85.714. B gives 100 × 7/(7+7) = 50. Subtract using unrounded values to obtain -35.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (2, 7) and B uses
    (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '67.778'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 2/(2+7) = 22.222. B gives 100 × 9/(9+1) = 90. Subtract using unrounded values to obtain 67.778.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (3, 4) and B uses
    (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20.779'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 3/(3+4) = 42.857. B gives 100 × 7/(7+4) = 63.636. Subtract using unrounded values to obtain 20.779.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (1, 1) and B uses
    (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '21.429'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 1/(1+1) = 50. B gives 100 × 5/(5+2) = 71.429. Subtract using unrounded values to obtain 21.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (9, 3) and B uses
    (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-65'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 9/(9+3) = 75. B gives 100 × 1/(1+9) = 10. Subtract using unrounded values to obtain -65.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (4, 6) and B uses
    (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26.667'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 4/(4+6) = 40. B gives 100 × 8/(8+4) = 66.667. Subtract using unrounded values to obtain 26.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (1, 4) and B uses
    (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '37.143'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 1/(1+4) = 20. B gives 100 × 8/(8+6) = 57.143. Subtract using unrounded values to obtain 37.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (4, 9) and B uses
    (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '49.231'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 4/(4+9) = 30.769. B gives 100 × 8/(8+2) = 80. Subtract using unrounded values to obtain 49.231.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (7, 3) and B uses
    (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-45'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 7/(7+3) = 70. B gives 100 × 3/(3+9) = 25. Subtract using unrounded values to obtain -45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (8, 8) and B uses
    (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 8/(8+8) = 50. B gives 100 × 4/(4+1) = 80. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (2, 3) and B uses
    (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '32.727'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 2/(2+3) = 40. B gives 100 × 8/(8+3) = 72.727. Subtract using unrounded values to obtain 32.727.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (9, 2) and B uses
    (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-34.759'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 9/(9+2) = 81.818. B gives 100 × 8/(8+9) = 47.059. Subtract using unrounded values to obtain -34.759.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (2, 6) and B uses
    (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12.5'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 2/(2+6) = 25. B gives 100 × 1/(1+7) = 12.5. Subtract using unrounded values to obtain -12.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (7, 7) and B uses
    (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16.667'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 7/(7+7) = 50. B gives 100 × 2/(2+1) = 66.667. Subtract using unrounded values to obtain 16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (9, 1) and B uses
    (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12.222'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 9/(9+1) = 90. B gives 100 × 7/(7+2) = 77.778. Subtract using unrounded values to obtain -12.222.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (7, 4) and B uses
    (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.136'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 7/(7+4) = 63.636. B gives 100 × 5/(5+3) = 62.5. Subtract using unrounded values to obtain -1.136.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (5, 2) and B uses
    (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-60.317'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 5/(5+2) = 71.429. B gives 100 × 1/(1+8) = 11.111. Subtract using unrounded values to obtain -60.317.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (1, 9) and B uses
    (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18.571'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 1/(1+9) = 10. B gives 100 × 2/(2+5) = 28.571. Subtract using unrounded values to obtain 18.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (8, 4) and B uses
    (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8.333'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 8/(8+4) = 66.667. B gives 100 × 6/(6+2) = 75. Subtract using unrounded values to obtain 8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (8, 6) and B uses
    (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9.524'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 8/(8+6) = 57.143. B gives 100 × 2/(2+1) = 66.667. Subtract using unrounded values to obtain 9.524.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (8, 2) and B uses
    (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.333'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 8/(8+2) = 80. B gives 100 × 5/(5+1) = 83.333. Subtract using unrounded values to obtain 3.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (3, 9) and B uses
    (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '63.889'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 3/(3+9) = 25. B gives 100 × 8/(8+1) = 88.889. Subtract using unrounded values to obtain 63.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (4, 1) and B uses
    (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-46.667'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 4/(4+1) = 80. B gives 100 × 2/(2+4) = 33.333. Subtract using unrounded values to obtain -46.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the percentage of listed actions verified closed, find the signed change from A to B. x = verified closed actions. y = open actions. A uses (8, 3) and B uses
    (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-42.727'
  explanation: Closure indicator. R = 100 × x/(x+y). A gives 100 × 8/(8+3) = 72.727. B gives 100 × 3/(3+7) = 30. Subtract using unrounded values to obtain -42.727.
  concept: Change across cases
  variant: true
  type: identification
order: 16
track: BSIE
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: CHED CMO 96 s. 2017
semester: Flexible review
minutes: 12
prerequisites:
- quality-control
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

## Closure records can hide recurring problems

A team logs twenty actions due this month. Sixteen are marked complete. The administrative closure rate is 16/20 = 80 percent. Of those sixteen, only twelve have reached their planned follow-up date. Nine have documented evidence that the intended process change persists.

Effectiveness among actions already reviewed is 9/12 = 75 percent if all twelve were reviewed. The verified share of everything due is 9/20 = 45 percent. Keep the four awaiting follow-up separate from failures. A count of closed tasks alone cannot establish workplace safety. Document responsibility and escalate unresolved concerns through qualified personnel.

Distinguish assigned, completed and verified actions. A count of completed tasks is a process indicator. Check whether the underlying exposure changed and escalate remaining concerns through qualified supervision.

## Closure indicator · leading indicator

{{Leading indicator|Process measure used to monitor preventive activity}}. Find the percentage of listed actions verified closed. x = verified closed actions. y = open actions.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

A high percentage can hide an unresolved high-consequence issue. Never use this indicator as authorization to resume work.

A fixed register has 20 actions. Eighteen are marked complete but three of those lack required evidence. Find verified completion in percent.

Exclude the three unsupported closures. Fifteen actions have evidence. Compute 100 × 15/20. A completed form does not establish that a control remains effective.
