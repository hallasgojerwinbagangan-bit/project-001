---
id: capstone
title: Research and Capstone · Measuring an improvement
subject: STEM
pillar: academics
summary: Reconstruct the baseline by adding the saved and remaining durations. Comparing matched tasks limits the influence of a change in product mix.
objectives:
- Choose comparable records for evaluating a new intake process.
- Calculate the percentage reduction in cycle time from the original duration.
formulas:
- name: Baseline comparison
  expr: R = 100 × x/(x+y)
  when: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Baseline
  definition: Reference measurement recorded before the proposed change.
- term: Confounder
  definition: Factor associated with both a proposed cause and its outcome.
- term: Comparison group
  definition: Reference group observed without the same intervention.
- term: Case mix
  definition: Composition of incoming work by characteristics that affect performance.
- term: Operational definition
  definition: Rule specifying exactly how a variable is observed.
- term: Replication
  definition: Repeating an investigation to see whether the pattern recurs.
worked_problems:
- id: case-1
  problem: Find the percentage reduction in cycle time from the original duration. Minutes saved = 6. Remaining minutes = 3.
  given: x = 6, y = 3
  required: percentage reduction in cycle time from the original duration
  steps:
  - Reconstruct the baseline by adding the saved and remaining durations. Comparing matched tasks limits the influence of a change in product mix.
  - x = minutes saved. y = remaining minutes.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: A before-and-after result alone cannot separate an intervention effect from practice or changing demand.
- id: case-2
  problem: Find the percentage reduction in cycle time from the original duration. Minutes saved = 4. Remaining minutes = 5.
  given: x = 4, y = 5
  required: percentage reduction in cycle time from the original duration
  steps:
  - Reconstruct the baseline by adding the saved and remaining durations. Comparing matched tasks limits the influence of a change in product mix.
  - x = minutes saved. y = remaining minutes.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: A before-and-after result alone cannot separate an intervention effect from practice or changing demand.
- id: case-9
  problem: An intervention group drops from 30 to 20 minutes. A comparison group drops from 25 to 21. Find the extra improvement in minutes.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The intervention group saves 10 minutes.
  - The comparison group saves 4 minutes.
  - Subtract the comparison improvement from 10.
  answer: '6'
  common_mistakes: A causal reading additionally requires credible comparison assumptions.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: An intervention group drops from 30 to 20 minutes. A comparison group drops from 25 to 21. Find the extra improvement in minutes. Give a number only.
  answer: '6'
  explanation: The intervention group saves 10 minutes. The comparison group saves 4 minutes. Subtract the comparison improvement from 10. A causal reading additionally requires
    credible comparison assumptions.
  variant: true
  concept: Research and Capstone
- id: model-1
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 5 and y = 9. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 5/(5+9) = 35.714
  concept: Baseline comparison
  variant: true
  choices:
  - A. 38.714
  - B. 35.714
  - C. 34.714
  - D. 14
- id: model-2
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 9 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 9/(9+3) = 75
  concept: Baseline comparison
  variant: true
  choices:
  - A. 78.571
  - B. 75
  - C. 12
  - D. 27
- id: model-3
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 6 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 6/(6+5) = 54.545
  concept: Baseline comparison
  variant: true
  choices:
  - A. 54.545
  - B. 53.545
  - C. 30
  - D. 55.545
- id: model-4
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 3 and y = 9. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 3/(3+9) = 25
  concept: Baseline comparison
  variant: true
  choices:
  - A. 29
  - B. 12
  - C. 25
  - D. 27
- id: model-5
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 2 and y = 9. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 2/(2+9) = 18.182
  concept: Baseline comparison
  variant: true
  choices:
  - A. 18
  - B. 81.818
  - C. 17.182
  - D. 18.182
- id: model-6
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 6 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 6/(6+2) = 75
  concept: Baseline comparison
  variant: true
  choices:
  - A. 75
  - B. 79
  - C. 12
  - D. 25
- id: model-7
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 8 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 8/(8+2) = 80
  concept: Baseline comparison
  variant: true
  choices:
  - A. 16
  - B. 83.333
  - C. 80
  - D. 81
- id: model-8
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 8 and y = 1. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 8/(8+1) = 88.889
  concept: Baseline comparison
  variant: true
  choices:
  - A. 88.889
  - B. 8
  - C. 11.111
  - D. 92.889
- id: model-9
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 9 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 9/(9+5) = 64.286
  concept: Baseline comparison
  variant: true
  choices:
  - A. 14
  - B. 45
  - C. 68.286
  - D. 64.286
- id: model-10
  difficulty: easy
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. Use x = 5 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). 100 × 5/(5+8) = 38.462
  concept: Baseline comparison
  variant: true
  choices:
  - A. 38.462
  - B. 13
  - C. 37.462
  - D. 61.538
- id: model-11
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 2. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+2) = 33.333.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 33.333
  - B. 32.333
  - C. 34.333
  - D. 37.333
- id: model-12
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 6. The original x of 4 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+6) = 25.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 40
  - B. 26
  - C. 27
  - D. 25
- id: model-13
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 3. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+3) = 50.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 50
  - B. 53
  - C. 9
  - D. 62.5
- id: model-14
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 3. The original x of 8 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+3) = 66.667.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 66.667
  - B. 67.667
  - C. 70.667
  - D. 72.727
- id: model-15
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 7. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+7) = 50.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 49
  - B. 52
  - C. 50
  - D. 53
- id: model-16
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 9. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+9) = 47.059.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 47.059
  - B. 49.059
  - C. 17
  - D. 50.059
- id: model-17
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 8. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+8) = 11.111.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 11.111
  - B. 15.111
  - C. 14.111
  - D. 8
- id: model-18
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 2. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+2) = 60.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 59
  - B. 6
  - C. 60
  - D. 64
- id: model-19
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 7. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+7) = 53.333.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 15
  - B. 54.333
  - C. 53.333
  - D. 46.667
- id: model-20
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 4. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+4) = 63.636.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 67.636
  - B. 62.636
  - C. 63.636
  - D. 64.636
- id: model-21
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 5. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+5) = 37.5.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 36.5
  - B. 37.5
  - C. 39.5
  - D. 15
- id: model-22
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 1. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+1) = 87.5.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 90.5
  - B. 87.5
  - C. 8
  - D. 12.5
- id: model-23
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 2. The original x of 6 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+2) = 66.667.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 68.667
  - B. 66.667
  - C. 67.667
  - D. 75
- id: model-24
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 9. The original x of 11 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+9) = 50.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 81
  - B. 50
  - C. 55
  - D. 49
- id: model-25
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 6. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+6) = 33.333.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 34.333
  - B. 32.333
  - C. 9
  - D. 33.333
- id: model-26
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 1. The original x of 4 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+1) = 66.667.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 2
  - B. 65.667
  - C. 33.333
  - D. 66.667
- id: model-27
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 7. The original x of 4 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+7) = 22.222.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 77.778
  - B. 36.364
  - C. 22.222
  - D. 14
- id: model-28
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 7. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+7) = 30.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 29
  - B. 32
  - C. 30
  - D. 70
- id: model-29
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 1. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+1) = 50.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 49
  - B. 1
  - C. 50
  - D. 53
- id: model-30
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 3. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+3) = 25.
  concept: Baseline comparison
  variant: true
  choices:
  - A. 4
  - B. 29
  - C. 25
  - D. 26
- id: model-31
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 2. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '77.778'
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+2) = 77.778.
  concept: Baseline comparison
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 2. The original x of 11 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '81.818'
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+2) = 81.818.
  concept: Baseline comparison
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 4. The original x of 8 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+4) = 60.
  concept: Baseline comparison
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 4. The original x of 6 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+4) = 50.
  concept: Baseline comparison
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes. The recorded y is 1. The original x of 7 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '83.333'
  explanation: Baseline comparison. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+1) = 83.333.
  concept: Baseline comparison
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (4,
    9) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '38.462'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 4/(4+9) = 30.769. B gives 100 × 9/(9+4) = 69.231. Subtract using unrounded values to obtain 38.462.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (6,
    6) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 6/(6+6) = 50. B gives 100 × 9/(9+1) = 90. Subtract using unrounded values to obtain 40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (5,
    3) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8.929'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 5/(5+3) = 62.5. B gives 100 × 5/(5+2) = 71.429. Subtract using unrounded values to obtain 8.929.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (4,
    1) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 4/(4+1) = 80. B gives 100 × 8/(8+8) = 50. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (6,
    1) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-65.714'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 6/(6+1) = 85.714. B gives 100 × 1/(1+4) = 20. Subtract using unrounded values to obtain -65.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (6,
    7) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.154'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 6/(6+7) = 46.154. B gives 100 × 2/(2+3) = 40. Subtract using unrounded values to obtain -6.154.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (2,
    2) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22.727'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 2/(2+2) = 50. B gives 100 × 3/(3+8) = 27.273. Subtract using unrounded values to obtain -22.727.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (7,
    8) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26.061'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 7/(7+8) = 46.667. B gives 100 × 8/(8+3) = 72.727. Subtract using unrounded values to obtain 26.061.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (4,
    8) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.381'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 4/(4+8) = 33.333. B gives 100 × 5/(5+9) = 35.714. Subtract using unrounded values to obtain 2.381.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (4,
    7) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.494'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 4/(4+7) = 36.364. B gives 100 × 6/(6+8) = 42.857. Subtract using unrounded values to obtain 6.494.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (7,
    5) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13.889'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 7/(7+5) = 58.333. B gives 100 × 4/(4+5) = 44.444. Subtract using unrounded values to obtain -13.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (4,
    3) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17.143'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 4/(4+3) = 57.143. B gives 100 × 6/(6+9) = 40. Subtract using unrounded values to obtain -17.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (5,
    7) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-31.667'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 5/(5+7) = 41.667. B gives 100 × 1/(1+9) = 10. Subtract using unrounded values to obtain -31.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (9,
    4) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-54.945'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 9/(9+4) = 69.231. B gives 100 × 1/(1+6) = 14.286. Subtract using unrounded values to obtain -54.945.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (9,
    1) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-50'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 9/(9+1) = 90. B gives 100 × 4/(4+6) = 40. Subtract using unrounded values to obtain -50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (5,
    2) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14.286'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 5/(5+2) = 71.429. B gives 100 × 8/(8+6) = 57.143. Subtract using unrounded values to obtain -14.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (8,
    8) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21.429'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 8/(8+8) = 50. B gives 100 × 2/(2+5) = 28.571. Subtract using unrounded values to obtain -21.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (1,
    4) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 1/(1+4) = 20. B gives 100 × 5/(5+5) = 50. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (2,
    3) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 2/(2+3) = 40. B gives 100 × 7/(7+3) = 70. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (3,
    8) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26.573'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 3/(3+8) = 27.273. B gives 100 × 7/(7+6) = 53.846. Subtract using unrounded values to obtain 26.573.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (8,
    3) and B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16.477'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 8/(8+3) = 72.727. B gives 100 × 9/(9+7) = 56.25. Subtract using unrounded values to obtain -16.477.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (2,
    4) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '41.667'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 2/(2+4) = 33.333. B gives 100 × 3/(3+1) = 75. Subtract using unrounded values to obtain 41.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (6,
    8) and B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10.084'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 6/(6+8) = 42.857. B gives 100 × 9/(9+8) = 52.941. Subtract using unrounded values to obtain 10.084.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (4,
    5) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15.556'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 4/(4+5) = 44.444. B gives 100 × 9/(9+6) = 60. Subtract using unrounded values to obtain 15.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (6,
    9) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.75'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 6/(6+9) = 40. B gives 100 × 7/(7+9) = 43.75. Subtract using unrounded values to obtain 3.75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (1,
    9) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '51.538'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 1/(1+9) = 10. B gives 100 × 8/(8+5) = 61.538. Subtract using unrounded values to obtain 51.538.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (1,
    6) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '31.169'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 1/(1+6) = 14.286. B gives 100 × 5/(5+6) = 45.455. Subtract using unrounded values to obtain 31.169.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (4,
    6) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-23.333'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 4/(4+6) = 40. B gives 100 × 1/(1+5) = 16.667. Subtract using unrounded values to obtain -23.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (8,
    6) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.587'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 8/(8+6) = 57.143. B gives 100 × 5/(5+4) = 55.556. Subtract using unrounded values to obtain -1.587.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the percentage reduction in cycle time from the original duration, find the signed change from A to B. x = minutes saved. y = remaining minutes. A uses (2,
    5) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.571'
  explanation: Baseline comparison. R = 100 × x/(x+y). A gives 100 × 2/(2+5) = 28.571. B gives 100 × 2/(2+8) = 20. Subtract using unrounded values to obtain -8.571.
  concept: Change across cases
  variant: true
  type: identification
order: 14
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
- practical-research-2
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## A faster average with a different workload

In week one, eight simple requests take five minutes each and two complex requests take twenty each. The mean is (40 + 40)/10 = eight minutes. In week two, all ten are simple and again take five minutes apiece. The pooled mean drops by three minutes while the shared task type shows no improvement.

For the capstone defense include a breakdown by task complexity. Ask for more weeks containing both types and decide in advance how to record repeat requests. A second reviewer should be able to reconstruct the classification from the same records without knowing which week is expected to look better.

Define the outcome, observation unit and time window before the pilot. Compare matching days and product types. A difference in changes is more informative when the two groups had similar trends before the intervention.

## Baseline comparison · baseline

{{Baseline|Reference measurement recorded before the proposed change}}. Find the percentage reduction in cycle time from the original duration. x = minutes saved. y = remaining minutes.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

A before-and-after result alone cannot separate an intervention effect from practice or changing demand.

An intervention group drops from 30 to 20 minutes. A comparison group drops from 25 to 21. Find the extra improvement in minutes.

The intervention group saves 10 minutes. The comparison group saves 4 minutes. Subtract the comparison improvement from 10. A causal reading additionally requires credible comparison assumptions.
