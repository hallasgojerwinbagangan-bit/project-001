---
id: practical-research-2
title: Practical Research 2 · Response and selection
subject: Technical-Vocational
pillar: academics
summary: The invitation list defines the denominator when every invitee is eligible. Compare responding and missing groups on available aggregate characteristics before generalizing.
objectives:
- Bound overall support when some invited students do not respond.
- Calculate the response percentage among distinct eligible invitations.
formulas:
- name: Response rate
  expr: R = 100 × x/(x+y)
  when: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Nonresponse
  definition: Missing responses from eligible sampled units.
- term: Sampling bias
  definition: Systematic distortion caused by the selection process.
- term: Stratum
  definition: Population subgroup sampled or analyzed separately.
- term: Target population
  definition: People the research question concerns.
- term: Response rate
  definition: Share of eligible invitations yielding a response under stated rules.
- term: Nonresponse bound
  definition: Extreme outcome consistent with missing replies and recorded responses.
worked_problems:
- id: case-1
  problem: Find the response percentage among distinct eligible invitations. Completed forms = 6. Unanswered invitations = 3.
  given: x = 6, y = 3
  required: response percentage among distinct eligible invitations
  steps:
  - The invitation list defines the denominator when every invitee is eligible. Compare responding and missing groups on available aggregate characteristics before generalizing.
  - x = completed forms. y = unanswered invitations.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: A high response rate cannot correct an unrepresentative sampling frame.
- id: case-2
  problem: Find the response percentage among distinct eligible invitations. Completed forms = 4. Unanswered invitations = 5.
  given: x = 4, y = 5
  required: response percentage among distinct eligible invitations
  steps:
  - The invitation list defines the denominator when every invitee is eligible. Compare responding and missing groups on available aggregate characteristics before generalizing.
  - x = completed forms. y = unanswered invitations.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: A high response rate cannot correct an unrepresentative sampling frame.
- id: case-9
  problem: A population has two equal groups. Among 80 responses from A, 60 agree. Among 20 from B, 5 agree. Estimate agreement in percent using population weights.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Within A the rate is 60/80 = 75%. Within B it is 5/20 = 25%.
  - Each group gets weight 0.5.
  - Compute 0.5 × 75 + 0.5 × 25.
  answer: '50'
  common_mistakes: Pooling gives 65% and overweights group A. Weighting cannot eliminate within-group bias.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A population has two equal groups. Among 80 responses from A, 60 agree. Among 20 from B, 5 agree. Estimate agreement in percent using population weights. Give a
    number only.
  answer: '50'
  explanation: Within A the rate is 60/80 = 75%. Within B it is 5/20 = 25%. Each group gets weight 0.5. Compute 0.5 × 75 + 0.5 × 25. Pooling gives 65% and overweights group
    A. Weighting cannot eliminate within-group bias.
  variant: true
  concept: Practical Research 2
- id: model-1
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 4 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Response rate. R = 100 × x/(x+y). 100 × 4/(4+3) = 57.143
  concept: Response rate
  variant: true
  choices:
  - A. 66.667
  - B. 57.143
  - C. 58.143
  - D. 42.857
- id: model-2
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 1 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). 100 × 1/(1+3) = 25
  concept: Response rate
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 25
  - D. 24
- id: model-3
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 3 and y = 1. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). 100 × 3/(3+1) = 75
  concept: Response rate
  variant: true
  choices:
  - A. 74
  - B. 25
  - C. 83.333
  - D. 75
- id: model-4
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 7 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Response rate. R = 100 × x/(x+y). 100 × 7/(7+5) = 58.333
  concept: Response rate
  variant: true
  choices:
  - A. 58.333
  - B. 57.333
  - C. 12
  - D. 60.333
- id: model-5
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 5 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). 100 × 5/(5+3) = 62.5
  concept: Response rate
  variant: true
  choices:
  - A. 66.5
  - B. 65.5
  - C. 62.5
  - D. 63.5
- id: model-6
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 8 and y = 1. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). 100 × 8/(8+1) = 88.889
  concept: Response rate
  variant: true
  choices:
  - A. 89.889
  - B. 92.889
  - C. 88.889
  - D. 90.889
- id: model-7
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 8 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Response rate. R = 100 × x/(x+y). 100 × 8/(8+2) = 80
  concept: Response rate
  variant: true
  choices:
  - A. 83
  - B. 80
  - C. 20
  - D. 10
- id: model-8
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 4 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Response rate. R = 100 × x/(x+y). 100 × 4/(4+8) = 33.333
  concept: Response rate
  variant: true
  choices:
  - A. 34.333
  - B. 33.333
  - C. 32
  - D. 36.333
- id: model-9
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 3 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). 100 × 3/(3+4) = 42.857
  concept: Response rate
  variant: true
  choices:
  - A. 43.857
  - B. 57.143
  - C. 42.857
  - D. 12
- id: model-10
  difficulty: easy
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. Use x = 7 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). 100 × 7/(7+2) = 77.778
  concept: Response rate
  variant: true
  choices:
  - A. 80.778
  - B. 14
  - C. 81.778
  - D. 77.778
- id: model-11
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 5. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+5) = 61.538.
  concept: Response rate
  variant: true
  choices:
  - A. 63.538
  - B. 66.667
  - C. 61.538
  - D. 13
- id: model-12
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 9. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+9) = 47.059.
  concept: Response rate
  variant: true
  choices:
  - A. 51.059
  - B. 46.059
  - C. 47.059
  - D. 49.059
- id: model-13
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 2. The original x of 5 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+2) = 60.
  concept: Response rate
  variant: true
  choices:
  - A. 60
  - B. 64
  - C. 6
  - D. 40
- id: model-14
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 1. The original x of 7 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+1) = 83.333.
  concept: Response rate
  variant: true
  choices:
  - A. 83.333
  - B. 6
  - C. 84.333
  - D. 87.333
- id: model-15
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 8. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+8) = 50.
  concept: Response rate
  variant: true
  choices:
  - A. 16
  - B. 55.556
  - C. 49
  - D. 50
- id: model-16
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 5. The original x of 5 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+5) = 37.5.
  concept: Response rate
  variant: true
  choices:
  - A. 41.5
  - B. 8
  - C. 37.5
  - D. 50
- id: model-17
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 8. The original x of 3 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+8) = 11.111.
  concept: Response rate
  variant: true
  choices:
  - A. 9
  - B. 27.273
  - C. 8
  - D. 11.111
- id: model-18
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 5. The original x of 11 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+5) = 64.286.
  concept: Response rate
  variant: true
  choices:
  - A. 64.286
  - B. 68.75
  - C. 45
  - D. 68.286
- id: model-19
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 5. The original x of 3 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+5) = 16.667.
  concept: Response rate
  variant: true
  choices:
  - A. 37.5
  - B. 16.667
  - C. 5
  - D. 83.333
- id: model-20
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 3. The original x of 9 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+3) = 70.
  concept: Response rate
  variant: true
  choices:
  - A. 73
  - B. 70
  - C. 72
  - D. 71
- id: model-21
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 2. The original x of 6 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+2) = 66.667.
  concept: Response rate
  variant: true
  choices:
  - A. 69.667
  - B. 66.667
  - C. 68.667
  - D. 70.667
- id: model-22
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 5. The original x of 4 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+5) = 28.571.
  concept: Response rate
  variant: true
  choices:
  - A. 10
  - B. 29.571
  - C. 28.571
  - D. 7
- id: model-23
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 7. The original x of 4 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+7) = 22.222.
  concept: Response rate
  variant: true
  choices:
  - A. 36.364
  - B. 26.222
  - C. 23.222
  - D. 22.222
- id: model-24
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 1. The original x of 11 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+1) = 90.
  concept: Response rate
  variant: true
  choices:
  - A. 90
  - B. 91
  - C. 92
  - D. 10
- id: model-25
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 9. The original x of 5 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+9) = 25.
  concept: Response rate
  variant: true
  choices:
  - A. 26
  - B. 12
  - C. 29
  - D. 25
- id: model-26
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 8. The original x of 5 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+8) = 27.273.
  concept: Response rate
  variant: true
  choices:
  - A. 24
  - B. 11
  - C. 29.273
  - D. 27.273
- id: model-27
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 7. The original x of 6 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+7) = 36.364.
  concept: Response rate
  variant: true
  choices:
  - A. 46.154
  - B. 35.364
  - C. 36.364
  - D. 38.364
- id: model-28
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 4. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+4) = 66.667.
  concept: Response rate
  variant: true
  choices:
  - A. 32
  - B. 67.667
  - C. 66.667
  - D. 12
- id: model-29
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 6. The original x of 6 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+6) = 40.
  concept: Response rate
  variant: true
  choices:
  - A. 43
  - B. 40
  - C. 42
  - D. 39
- id: model-30
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 1. The original x of 3 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+1) = 50.
  concept: Response rate
  variant: true
  choices:
  - A. 75
  - B. 2
  - C. 49
  - D. 50
- id: model-31
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 4. The original x of 7 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '55.556'
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+4) = 55.556.
  concept: Response rate
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 1. The original x of 8 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '85.714'
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+1) = 85.714.
  concept: Response rate
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 8. The original x of 8 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '42.857'
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+8) = 42.857.
  concept: Response rate
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 7. The original x of 5 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+7) = 30.
  concept: Response rate
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations. The recorded y is 4. The original x of 8 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Response rate. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+4) = 60.
  concept: Response rate
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (8,
    3) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.061'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 8/(8+3) = 72.727. B gives 100 × 6/(6+3) = 66.667. Subtract using unrounded values to obtain -6.061.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (1,
    7) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '75'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 1/(1+7) = 12.5. B gives 100 × 7/(7+1) = 87.5. Subtract using unrounded values to obtain 75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (1,
    6) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '35.714'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 1/(1+6) = 14.286. B gives 100 × 9/(9+9) = 50. Subtract using unrounded values to obtain 35.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (7,
    8) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.179'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 7/(7+8) = 46.667. B gives 100 × 7/(7+6) = 53.846. Subtract using unrounded values to obtain 7.179.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (6,
    2) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-25'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 6/(6+2) = 75. B gives 100 × 4/(4+4) = 50. Subtract using unrounded values to obtain -25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (4,
    5) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.709'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 4/(4+5) = 44.444. B gives 100 × 6/(6+7) = 46.154. Subtract using unrounded values to obtain 1.709.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (2,
    3) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 2/(2+3) = 40. B gives 100 × 6/(6+6) = 50. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (2,
    2) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.25'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 2/(2+2) = 50. B gives 100 × 7/(7+9) = 43.75. Subtract using unrounded values to obtain -6.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (8,
    7) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-33.333'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 8/(8+7) = 53.333. B gives 100 × 2/(2+8) = 20. Subtract using unrounded values to obtain -33.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (9,
    2) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-46.104'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 9/(9+2) = 81.818. B gives 100 × 5/(5+9) = 35.714. Subtract using unrounded values to obtain -46.104.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (5,
    2) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.198'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 5/(5+2) = 71.429. B gives 100 × 9/(9+4) = 69.231. Subtract using unrounded values to obtain -2.198.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (3,
    6) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16.667'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 3/(3+6) = 33.333. B gives 100 × 3/(3+3) = 50. Subtract using unrounded values to obtain 16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (7,
    7) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 7/(7+7) = 50. B gives 100 × 1/(1+9) = 10. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (6,
    3) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26.667'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 6/(6+3) = 66.667. B gives 100 × 6/(6+9) = 40. Subtract using unrounded values to obtain -26.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (7,
    1) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-49.038'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 7/(7+1) = 87.5. B gives 100 × 5/(5+8) = 38.462. Subtract using unrounded values to obtain -49.038.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (9,
    9) and B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 9/(9+9) = 50. B gives 100 × 4/(4+1) = 80. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (7,
    6) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-23.077'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 7/(7+6) = 53.846. B gives 100 × 4/(4+9) = 30.769. Subtract using unrounded values to obtain -23.077.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (4,
    4) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.143'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 4/(4+4) = 50. B gives 100 × 4/(4+3) = 57.143. Subtract using unrounded values to obtain 7.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (6,
    7) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28.846'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 6/(6+7) = 46.154. B gives 100 × 9/(9+3) = 75. Subtract using unrounded values to obtain 28.846.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (6,
    6) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 6/(6+6) = 50. B gives 100 × 9/(9+6) = 60. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (7,
    9) and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-25.568'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 7/(7+9) = 43.75. B gives 100 × 2/(2+9) = 18.182. Subtract using unrounded values to obtain -25.568.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (2,
    8) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '37.143'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 2/(2+8) = 20. B gives 100 × 8/(8+6) = 57.143. Subtract using unrounded values to obtain 37.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (5,
    9) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15.714'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 5/(5+9) = 35.714. B gives 100 × 1/(1+4) = 20. Subtract using unrounded values to obtain -15.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (9,
    4) and B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16.29'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 9/(9+4) = 69.231. B gives 100 × 9/(9+8) = 52.941. Subtract using unrounded values to obtain -16.29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (3,
    3) and B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '13.636'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 3/(3+3) = 50. B gives 100 × 7/(7+4) = 63.636. Subtract using unrounded values to obtain 13.636.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (1,
    9) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44.545'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 1/(1+9) = 10. B gives 100 × 6/(6+5) = 54.545. Subtract using unrounded values to obtain 44.545.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (6,
    9) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26.667'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 6/(6+9) = 40. B gives 100 × 2/(2+1) = 66.667. Subtract using unrounded values to obtain 26.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (5,
    8) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.205'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 5/(5+8) = 38.462. B gives 100 × 5/(5+7) = 41.667. Subtract using unrounded values to obtain 3.205.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (4,
    1) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-46.667'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 4/(4+1) = 80. B gives 100 × 1/(1+2) = 33.333. Subtract using unrounded values to obtain -46.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the response percentage among distinct eligible invitations, find the signed change from A to B. x = completed forms. y = unanswered invitations. A uses (4,
    9) and B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '25.481'
  explanation: Response rate. R = 100 × x/(x+y). A gives 100 × 4/(4+9) = 30.769. B gives 100 × 9/(9+7) = 56.25. Subtract using unrounded values to obtain 25.481.
  concept: Change across cases
  variant: true
  type: identification
order: 1
track: TVL
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 12
prerequisites:
- practical-research-1
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- https://www.tesda.gov.ph/About/TESDA/85
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## The missing forty questionnaires

Out of one hundred invited students, sixty respond and forty-five support a proposal. The response rate is 60/100 = 60 percent. Support among respondents is 45/60 = 75 percent. If none of the forty missing respondents supports it, overall support among those invited is only 45 percent.

At the opposite extreme, adding all forty gives 85 percent. A majority among the invited group is plausible but cannot be established from responses alone. Report both limits and compare response patterns by section before proposing a follow-up. Even a complete census of one section cannot settle the opinion of a different campus.

To combine stratum estimates, multiply each subgroup proportion by its population share and add the products. The weights must sum to one. Compare weighted and unweighted estimates before reporting.

## Response rate · nonresponse

{{Nonresponse|Missing responses from eligible sampled units}}. Find the response percentage among distinct eligible invitations. x = completed forms. y = unanswered invitations.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

A high response rate cannot correct an unrepresentative sampling frame.

A population has two equal groups. Among 80 responses from A, 60 agree. Among 20 from B, 5 agree. Estimate agreement in percent using population weights.

Within A the rate is 60/80 = 75%. Within B it is 5/20 = 25%. Each group gets weight 0.5. Compute 0.5 × 75 + 0.5 × 25. Pooling gives 65% and overweights group A. Weighting cannot eliminate within-group bias.
