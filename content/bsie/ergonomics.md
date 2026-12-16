---
id: ergonomics
title: Ergonomics · Time-weighted task exposure
subject: Industrial Engineering
pillar: academics
summary: Exposure analysis begins by defining a repeatable action and its observation window. Count separate tasks separately if their rates or physical demands differ.
objectives:
- Compute a time-weighted repetition rate and state what it cannot establish.
- Calculate the repetitions during a steady task period.
formulas:
- name: Activity count
  expr: R = x × y
  when: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Task cycle
  definition: Sequence returning a process to its defined starting point.
- term: Duty cycle
  definition: Active task time divided by total observed time.
- term: Recovery interval
  definition: Time away from the demand being studied.
- term: Observation window
  definition: Beginning and ending times used to define recorded exposure.
- term: Time-weighted mean
  definition: Sum of each rate times its duration divided by total duration.
- term: Peak rate
  definition: Highest observed rate under a stated time resolution.
worked_problems:
- id: case-1
  problem: Find the repetitions during a steady task period. Repetitions per minute = 6. Observed minutes = 3.
  given: x = 6, y = 3
  required: repetitions during a steady task period
  steps:
  - Exposure analysis begins by defining a repeatable action and its observation window. Count separate tasks separately if their rates or physical demands differ.
  - x = repetitions per minute. y = observed minutes.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: A repetition count alone cannot establish safety. Force, posture, recovery and worker variability matter.
- id: case-2
  problem: Find the repetitions during a steady task period. Repetitions per minute = 4. Observed minutes = 5.
  given: x = 4, y = 5
  required: repetitions during a steady task period
  steps:
  - Exposure analysis begins by defining a repeatable action and its observation window. Count separate tasks separately if their rates or physical demands differ.
  - x = repetitions per minute. y = observed minutes.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: A repetition count alone cannot establish safety. Force, posture, recovery and worker variability matter.
- id: case-9
  problem: A job includes 20 minutes at 6 repetitions/min and 10 at 12 repetitions/min. Find the average rate over 30 minutes.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The two segments contribute 120 repetitions each.
  - The combined count is 240.
  - Divide 240 by the 30-minute observation window.
  answer: '8'
  common_mistakes: The unweighted mean of the rates would be 9.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A job includes 20 minutes at 6 repetitions/min and 10 at 12 repetitions/min. Find the average rate over 30 minutes. Give a number only.
  answer: '8'
  explanation: The two segments contribute 120 repetitions each. The combined count is 240. Divide 240 by the 30-minute observation window. The unweighted mean of the rates
    would be 9.
  variant: true
  concept: Ergonomics
- id: model-1
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 8 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. 8 × 9 = 72
  concept: Activity count
  variant: true
  choices:
  - A. 73
  - B. 72
  - C. 17
  - D. 90
- id: model-2
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 9 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. 9 × 8 = 72
  concept: Activity count
  variant: true
  choices:
  - A. 72
  - B. 73
  - C. 88
  - D. 71
- id: model-3
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 5 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. 5 × 2 = 10
  concept: Activity count
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 9
  - D. 14
- id: model-4
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 8 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Activity count. R = x × y. 8 × 6 = 48
  concept: Activity count
  variant: true
  choices:
  - A. 60
  - B. 51
  - C. 48
  - D. 52
- id: model-5
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 1 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. 1 × 5 = 5
  concept: Activity count
  variant: true
  choices:
  - A. 9
  - B. 5
  - C. 6
  - D. 8
- id: model-6
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 9 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. 9 × 6 = 54
  concept: Activity count
  variant: true
  choices:
  - A. 54
  - B. 58
  - C. 66
  - D. 53
- id: model-7
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 1 and y = 6. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. 1 × 6 = 6
  concept: Activity count
  variant: true
  choices:
  - A. 6
  - B. 10
  - C. 18
  - D. 5
- id: model-8
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 8 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. 8 × 7 = 56
  concept: Activity count
  variant: true
  choices:
  - A. 57
  - B. 56
  - C. 55
  - D. 60
- id: model-9
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 2 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Activity count. R = x × y. 2 × 7 = 14
  concept: Activity count
  variant: true
  choices:
  - A. 16
  - B. 13
  - C. 14
  - D. 9
- id: model-10
  difficulty: easy
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. Use x = 6 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Activity count. R = x × y. 6 × 8 = 48
  concept: Activity count
  variant: true
  choices:
  - A. 64
  - B. 14
  - C. 49
  - D. 48
- id: model-11
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 4. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Activity count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 4 = 8.
  concept: Activity count
  variant: true
  choices:
  - A. 12
  - B. 9
  - C. 8
  - D. 6
- id: model-12
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 5. The original x of 6 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 5 = 20.
  concept: Activity count
  variant: true
  choices:
  - A. 20
  - B. 9
  - C. 24
  - D. 19
- id: model-13
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 7. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Activity count. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Activity count
  variant: true
  choices:
  - A. 41
  - B. 45
  - C. 42
  - D. 44
- id: model-14
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 9. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 9 = 18.
  concept: Activity count
  variant: true
  choices:
  - A. 21
  - B. 18
  - C. 36
  - D. 11
- id: model-15
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 9. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Activity count. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 9 = 45.
  concept: Activity count
  variant: true
  choices:
  - A. 44
  - B. 63
  - C. 14
  - D. 45
- id: model-16
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 2. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 2 = 6.
  concept: Activity count
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 10
  - D. 8
- id: model-17
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 4. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 4 = 32.
  concept: Activity count
  variant: true
  choices:
  - A. 40
  - B. 32
  - C. 36
  - D. 31
- id: model-18
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 1. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Activity count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 1 = 3.
  concept: Activity count
  variant: true
  choices:
  - A. 5
  - B. 6
  - C. 2
  - D. 3
- id: model-19
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 6. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Activity count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 6 = 18.
  concept: Activity count
  variant: true
  choices:
  - A. 20
  - B. 17
  - C. 18
  - D. 22
- id: model-20
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 6. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 6 = 42.
  concept: Activity count
  variant: true
  choices:
  - A. 43
  - B. 42
  - C. 13
  - D. 46
- id: model-21
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 7. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Activity count. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 7 = 63.
  concept: Activity count
  variant: true
  choices:
  - A. 64
  - B. 77
  - C. 16
  - D. 63
- id: model-22
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 9. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Activity count. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 9 = 9.
  concept: Activity count
  variant: true
  choices:
  - A. 10
  - B. 27
  - C. 9
  - D. 8
- id: model-23
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 3. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 3 = 6.
  concept: Activity count
  variant: true
  choices:
  - A. 6
  - B. 9
  - C. 12
  - D. 5
- id: model-24
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 8. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Activity count. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 8 = 56.
  concept: Activity count
  variant: true
  choices:
  - A. 57
  - B. 56
  - C. 15
  - D. 58
- id: model-25
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 3. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 3 = 3.
  concept: Activity count
  variant: true
  choices:
  - A. 3
  - B. 9
  - C. 6
  - D. 7
- id: model-26
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 3. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Activity count. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 3 = 21.
  concept: Activity count
  variant: true
  choices:
  - A. 20
  - B. 27
  - C. 21
  - D. 23
- id: model-27
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 6. The original x of 4 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 6 = 12.
  concept: Activity count
  variant: true
  choices:
  - A. 12
  - B. 16
  - C. 8
  - D. 13
- id: model-28
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 2. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Activity count. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 2 = 18.
  concept: Activity count
  variant: true
  choices:
  - A. 20
  - B. 21
  - C. 17
  - D. 18
- id: model-29
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 7. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 7 = 35.
  concept: Activity count
  variant: true
  choices:
  - A. 35
  - B. 37
  - C. 12
  - D. 34
- id: model-30
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 2. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Activity count. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 2 = 12.
  concept: Activity count
  variant: true
  choices:
  - A. 12
  - B. 13
  - C. 14
  - D. 11
- id: model-31
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 3. The original x of 7 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Activity count. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 3 = 15.
  concept: Activity count
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 9. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '54'
  explanation: Activity count. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 9 = 54.
  concept: Activity count
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 5. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Activity count. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 5 = 40.
  concept: Activity count
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 3. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Activity count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 3 = 9.
  concept: Activity count
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes. The recorded y is 9. The original x of 5 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Activity count. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 9 = 27.
  concept: Activity count
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (7, 1) and B uses
    (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Activity count. R = x × y. A gives 7 × 1 = 7. B gives 4 × 2 = 8. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (4, 1) and B uses
    (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26'
  explanation: Activity count. R = x × y. A gives 4 × 1 = 4. B gives 5 × 6 = 30. Subtract using unrounded values to obtain 26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (5, 8) and B uses
    (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-34'
  explanation: Activity count. R = x × y. A gives 5 × 8 = 40. B gives 6 × 1 = 6. Subtract using unrounded values to obtain -34.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (4, 4) and B uses
    (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '33'
  explanation: Activity count. R = x × y. A gives 4 × 4 = 16. B gives 7 × 7 = 49. Subtract using unrounded values to obtain 33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (6, 6) and B uses
    (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-31'
  explanation: Activity count. R = x × y. A gives 6 × 6 = 36. B gives 5 × 1 = 5. Subtract using unrounded values to obtain -31.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (7, 4) and B uses
    (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Activity count. R = x × y. A gives 7 × 4 = 28. B gives 7 × 5 = 35. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (4, 9) and B uses
    (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Activity count. R = x × y. A gives 4 × 9 = 36. B gives 4 × 8 = 32. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (3, 5) and B uses
    (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Activity count. R = x × y. A gives 3 × 5 = 15. B gives 9 × 1 = 9. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (2, 8) and B uses
    (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '48'
  explanation: Activity count. R = x × y. A gives 2 × 8 = 16. B gives 8 × 8 = 64. Subtract using unrounded values to obtain 48.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (4, 6) and B uses
    (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Activity count. R = x × y. A gives 4 × 6 = 24. B gives 4 × 7 = 28. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (6, 3) and B uses
    (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Activity count. R = x × y. A gives 6 × 3 = 18. B gives 1 × 8 = 8. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (3, 7) and B uses
    (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '42'
  explanation: Activity count. R = x × y. A gives 3 × 7 = 21. B gives 7 × 9 = 63. Subtract using unrounded values to obtain 42.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (1, 2) and B uses
    (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Activity count. R = x × y. A gives 1 × 2 = 2. B gives 8 × 2 = 16. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (4, 2) and B uses
    (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Activity count. R = x × y. A gives 4 × 2 = 8. B gives 5 × 5 = 25. Subtract using unrounded values to obtain 17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (5, 6) and B uses
    (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Activity count. R = x × y. A gives 5 × 6 = 30. B gives 2 × 5 = 10. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (6, 1) and B uses
    (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Activity count. R = x × y. A gives 6 × 1 = 6. B gives 2 × 2 = 4. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (7, 7) and B uses
    (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-25'
  explanation: Activity count. R = x × y. A gives 7 × 7 = 49. B gives 6 × 4 = 24. Subtract using unrounded values to obtain -25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (5, 1) and B uses
    (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Activity count. R = x × y. A gives 5 × 1 = 5. B gives 5 × 4 = 20. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (7, 5) and B uses
    (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Activity count. R = x × y. A gives 7 × 5 = 35. B gives 9 × 5 = 45. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (4, 8) and B uses
    (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Activity count. R = x × y. A gives 4 × 8 = 32. B gives 4 × 3 = 12. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (9, 1) and B uses
    (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Activity count. R = x × y. A gives 9 × 1 = 9. B gives 9 × 4 = 36. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (8, 8) and B uses
    (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17'
  explanation: Activity count. R = x × y. A gives 8 × 8 = 64. B gives 9 × 9 = 81. Subtract using unrounded values to obtain 17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (4, 7) and B uses
    (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Activity count. R = x × y. A gives 4 × 7 = 28. B gives 3 × 8 = 24. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (1, 8) and B uses
    (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '64'
  explanation: Activity count. R = x × y. A gives 1 × 8 = 8. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 64.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (7, 9) and B uses
    (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-61'
  explanation: Activity count. R = x × y. A gives 7 × 9 = 63. B gives 2 × 1 = 2. Subtract using unrounded values to obtain -61.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (8, 2) and B uses
    (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Activity count. R = x × y. A gives 8 × 2 = 16. B gives 8 × 3 = 24. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (5, 5) and B uses
    (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21'
  explanation: Activity count. R = x × y. A gives 5 × 5 = 25. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (2, 5) and B uses
    (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Activity count. R = x × y. A gives 2 × 5 = 10. B gives 6 × 5 = 30. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (2, 2) and B uses
    (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Activity count. R = x × y. A gives 2 × 2 = 4. B gives 7 × 2 = 14. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the repetitions during a steady task period, find the signed change from A to B. x = repetitions per minute. y = observed minutes. A uses (6, 4) and B uses
    (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17'
  explanation: Activity count. R = x × y. A gives 6 × 4 = 24. B gives 1 × 7 = 7. Subtract using unrounded values to obtain -17.
  concept: Change across cases
  variant: true
  type: identification
order: 12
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
- math-functions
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

## A short task repeated throughout a shift

An observer records six minutes at fifteen repetitions per minute, four minutes at five and ten minutes performing another activity with no repetitions of the selected motion. Total repetitions are 6 × 15 + 4 × 5 = 110. Across twenty minutes the average is 5.5 repetitions per minute.

During the ten active minutes the rate is eleven. Neither value captures peak force, posture, rest quality or individual variation. If the same 110 motions occur in one uninterrupted period, the whole-window mean stays the same. Preserve the sequence and the task description alongside the total. A calculated average alone cannot establish acceptable exposure.

Create a task timeline and separate active periods from pauses. An average rate across the shift and a rate during active work answer different questions even if both come from the same observation.

## Activity count · task cycle

{{Task cycle|Sequence returning a process to its defined starting point}}. Find the repetitions during a steady task period. x = repetitions per minute. y = observed minutes.

With x = 6 and y = 3, the calculation gives `6 × 3 = 18`. Hold y at 3 and raise x to 7. The result becomes `7 × 3 = 21`. The change attributable to this one input under the stated model is **3**.

A repetition count alone cannot establish safety. Force, posture, recovery and worker variability matter.

A job includes 20 minutes at 6 repetitions/min and 10 at 12 repetitions/min. Find the average rate over 30 minutes.

The two segments contribute 120 repetitions each. The combined count is 240. Divide 240 by the 30-minute observation window. The unweighted mean of the rates would be 9.
