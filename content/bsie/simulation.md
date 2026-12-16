---
id: simulation
title: Systems Simulation · Time averages
subject: Industrial Engineering
pillar: academics
summary: A step plot of queue size records how long each state lasts. Its area in customer-minutes divided by clock time gives the mean seen over time.
objectives:
- Compute time-average queue length from a timestamped event history.
- Calculate the time-average queue length over ten minutes with an empty queue otherwise.
formulas:
- name: Time-weighted mean
  expr: R = x × y/10
  when: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: State variable
  definition: Quantity describing the system at a particular instant.
- term: Event
  definition: Occurrence changing the state of the modeled process.
- term: Warm-up
  definition: Initial part of a run potentially influenced by the starting state.
- term: Event calendar
  definition: Ordered collection of scheduled changes in a simulation.
- term: Time integral
  definition: Area accumulated by weighting each state by its duration.
- term: Replication
  definition: Independent run used to investigate stochastic variation.
worked_problems:
- id: case-1
  problem: Find the time-average queue length over ten minutes with an empty queue otherwise. Queue size for the occupied interval = 6. Duration in minutes = 3.
  given: x = 6, y = 3
  required: time-average queue length over ten minutes with an empty queue otherwise
  steps:
  - A step plot of queue size records how long each state lasts. Its area in customer-minutes divided by clock time gives the mean seen over time.
  - x = queue size for the occupied interval. y = duration in minutes.
  - Substitute into R = x × y/10.
  - Calculate R = 6 × 3/10 = 1.8.
  answer: '1.8'
  common_mistakes: A mean taken only at event times overweights periods with frequent changes.
- id: case-2
  problem: Find the time-average queue length over ten minutes with an empty queue otherwise. Queue size for the occupied interval = 4. Duration in minutes = 5.
  given: x = 4, y = 5
  required: time-average queue length over ten minutes with an empty queue otherwise
  steps:
  - A step plot of queue size records how long each state lasts. Its area in customer-minutes divided by clock time gives the mean seen over time.
  - x = queue size for the occupied interval. y = duration in minutes.
  - Substitute into R = x × y/10.
  - Calculate R = 4 × 5/10 = 2.
  - Check against the first case. The signed change is 2 − (1.8) = 0.2.
  answer: '2'
  common_mistakes: A mean taken only at event times overweights periods with frequent changes.
- id: case-9
  problem: A queue has 0 customers for two minutes, 3 for four minutes and 1 for four minutes. Find the time-average queue length.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Compute 0 × 2 + 3 × 4 + 1 × 4.
  - The total area is 16 customer-minutes.
  - Divide by 10 minutes.
  answer: '1.6'
  common_mistakes: A simple average of the three states ignores holding times.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A queue has 0 customers for two minutes, 3 for four minutes and 1 for four minutes. Find the time-average queue length. Give a number only.
  answer: '1.6'
  explanation: Compute 0 × 2 + 3 × 4 + 1 × 4. The total area is 16 customer-minutes. Divide by 10 minutes. A simple average of the three states ignores holding times.
  variant: true
  concept: Systems Simulation
- id: model-1
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 2
    and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. 2 × 6/10 = 1.2
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 2.4
  - B. 2.2
  - C. 1.2
  - D. 5.2
- id: model-2
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 9
    and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Time-weighted mean. R = x × y/10. 9 × 4/10 = 3.6
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 3.6
  - B. 4.4
  - C. 6.6
  - D. 13
- id: model-3
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 9
    and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. 9 × 6/10 = 5.4
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 8.4
  - B. 9.4
  - C. 7.4
  - D. 5.4
- id: model-4
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 7
    and y = 5. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. 7 × 5/10 = 3.5
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 2.5
  - B. 5.5
  - C. 3.5
  - D. 35
- id: model-5
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 6
    and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Time-weighted mean. R = x × y/10. 6 × 8/10 = 4.8
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 4.8
  - B. 7.8
  - C. 48
  - D. 14
- id: model-6
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 7
    and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. 7 × 1/10 = 0.7
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 4.7
  - B. -0.3
  - C. 0.9
  - D. 0.7
- id: model-7
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 5
    and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. 5 × 3/10 = 1.5
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 3.5
  - B. 2.5
  - C. 2.1
  - D. 1.5
- id: model-8
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 2
    and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Time-weighted mean. R = x × y/10. 2 × 8/10 = 1.6
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 5.6
  - B. 1.6
  - C. 4.6
  - D. 0.6
- id: model-9
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 1
    and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. 1 × 2/10 = 0.2
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 3.2
  - B. 2.2
  - C. 0.2
  - D. 4.2
- id: model-10
  difficulty: easy
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. Use x = 9
    and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. 9 × 2/10 = 1.8
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 0.8
  - B. 5.8
  - C. 1.8
  - D. 2.2
- id: model-11
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 4. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Time-weighted mean. R = x × y/10. Correct x to 5 − 2 = 3. Then 3 × 4/10 = 1.2.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 2.2
  - B. 1.2
  - C. 7
  - D. 3.2
- id: model-12
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 6. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Time-weighted mean. R = x × y/10. Correct x to 6 − 2 = 4. Then 4 × 6/10 = 2.4.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 3.4
  - B. 2.4
  - C. 5.4
  - D. 10
- id: model-13
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 4. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. Correct x to 7 − 2 = 5. Then 5 × 4/10 = 2.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 20
  - B. 3
  - C. 2
  - D. 4
- id: model-14
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 1. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. Correct x to 3 − 2 = 1. Then 1 × 1/10 = 0.1.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 1
  - B. 4.1
  - C. 0.3
  - D. 0.1
- id: model-15
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 2. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. Correct x to 4 − 2 = 2. Then 2 × 2/10 = 0.4.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. -0.6
  - B. 1.4
  - C. 3.4
  - D. 0.4
- id: model-16
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 2. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. Correct x to 9 − 2 = 7. Then 7 × 2/10 = 1.4.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 3.4
  - B. 2.4
  - C. 14
  - D. 1.4
- id: model-17
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 2. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Time-weighted mean. R = x × y/10. Correct x to 8 − 2 = 6. Then 6 × 2/10 = 1.2.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 1.6
  - B. 1.2
  - C. 3.2
  - D. 4.2
- id: model-18
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 8. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Time-weighted mean. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 8/10 = 6.4.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 8
  - B. 6.4
  - C. 7.4
  - D. 16
- id: model-19
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 8. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. Correct x to 11 − 2 = 9. Then 9 × 8/10 = 7.2.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 72
  - B. 10.2
  - C. 8.8
  - D. 7.2
- id: model-20
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 6. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. Correct x to 8 − 2 = 6. Then 6 × 6/10 = 3.6.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 5.6
  - B. 36
  - C. 3.6
  - D. 7.6
- id: model-21
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 5. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Time-weighted mean. R = x × y/10. Correct x to 5 − 2 = 3. Then 3 × 5/10 = 1.5.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 1.5
  - B. 3.5
  - C. 15
  - D. 8
- id: model-22
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 9. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. Correct x to 3 − 2 = 1. Then 1 × 9/10 = 0.9.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 4.9
  - B. 1.9
  - C. -0.1
  - D. 0.9
- id: model-23
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 9. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. Correct x to 9 − 2 = 7. Then 7 × 9/10 = 6.3.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 63
  - B. 16
  - C. 6.3
  - D. 5.3
- id: model-24
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 7. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 7/10 = 5.6.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 6.6
  - B. 8.6
  - C. 5.6
  - D. 56
- id: model-25
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 1. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Time-weighted mean. R = x × y/10. Correct x to 7 − 2 = 5. Then 5 × 1/10 = 0.5.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 0.5
  - B. 5
  - C. 0.7
  - D. 3.5
- id: model-26
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 4. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Time-weighted mean. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 4/10 = 3.2.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 4.2
  - B. 12
  - C. 7.2
  - D. 3.2
- id: model-27
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 7. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. Correct x to 7 − 2 = 5. Then 5 × 7/10 = 3.5.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 6.5
  - B. 5.5
  - C. 3.5
  - D. 7.5
- id: model-28
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 6. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Time-weighted mean. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 6/10 = 4.8.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 4.8
  - B. 3.8
  - C. 6.8
  - D. 6
- id: model-29
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 8. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Time-weighted mean. R = x × y/10. Correct x to 9 − 2 = 7. Then 7 × 8/10 = 5.6.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 9.6
  - B. 15
  - C. 5.6
  - D. 6.6
- id: model-30
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 9. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Time-weighted mean. R = x × y/10. Correct x to 8 − 2 = 6. Then 6 × 9/10 = 5.4.
  concept: Time-weighted mean
  variant: true
  choices:
  - A. 5.4
  - B. 9.4
  - C. 7.2
  - D. 8.4
- id: model-31
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 6. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Time-weighted mean. R = x × y/10. Correct x to 7 − 2 = 5. Then 5 × 6/10 = 3.
  concept: Time-weighted mean
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 7. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6.3'
  explanation: Time-weighted mean. R = x × y/10. Correct x to 11 − 2 = 9. Then 9 × 7/10 = 6.3.
  concept: Time-weighted mean
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 3. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.9'
  explanation: Time-weighted mean. R = x × y/10. Correct x to 5 − 2 = 3. Then 3 × 3/10 = 0.9.
  concept: Time-weighted mean
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 2. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.6'
  explanation: Time-weighted mean. R = x × y/10. Correct x to 5 − 2 = 3. Then 3 × 2/10 = 0.6.
  concept: Time-weighted mean
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes. The recorded
    y is 3. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2.4'
  explanation: Time-weighted mean. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 3/10 = 2.4.
  concept: Time-weighted mean
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (4, 4) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.6'
  explanation: Time-weighted mean. R = x × y/10. A gives 4 × 4/10 = 1.6. B gives 5 × 2/10 = 1. Subtract using unrounded values to obtain -0.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (3, 1) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.1'
  explanation: Time-weighted mean. R = x × y/10. A gives 3 × 1/10 = 0.3. B gives 2 × 1/10 = 0.2. Subtract using unrounded values to obtain -0.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (5, 9) and B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.1'
  explanation: Time-weighted mean. R = x × y/10. A gives 5 × 9/10 = 4.5. B gives 6 × 4/10 = 2.4. Subtract using unrounded values to obtain -2.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (9, 5) and B uses (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.9'
  explanation: Time-weighted mean. R = x × y/10. A gives 9 × 5/10 = 4.5. B gives 8 × 2/10 = 1.6. Subtract using unrounded values to obtain -2.9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (5, 8) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.9'
  explanation: Time-weighted mean. R = x × y/10. A gives 5 × 8/10 = 4. B gives 7 × 3/10 = 2.1. Subtract using unrounded values to obtain -1.9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (1, 8) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.2'
  explanation: Time-weighted mean. R = x × y/10. A gives 1 × 8/10 = 0.8. B gives 6 × 5/10 = 3. Subtract using unrounded values to obtain 2.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (7, 6) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Time-weighted mean. R = x × y/10. A gives 7 × 6/10 = 4.2. B gives 8 × 9/10 = 7.2. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (9, 1) and B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.9'
  explanation: Time-weighted mean. R = x × y/10. A gives 9 × 1/10 = 0.9. B gives 7 × 4/10 = 2.8. Subtract using unrounded values to obtain 1.9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (7, 7) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.3'
  explanation: Time-weighted mean. R = x × y/10. A gives 7 × 7/10 = 4.9. B gives 1 × 6/10 = 0.6. Subtract using unrounded values to obtain -4.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (4, 1) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.7'
  explanation: Time-weighted mean. R = x × y/10. A gives 4 × 1/10 = 0.4. B gives 9 × 9/10 = 8.1. Subtract using unrounded values to obtain 7.7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (1, 3) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.7'
  explanation: Time-weighted mean. R = x × y/10. A gives 1 × 3/10 = 0.3. B gives 8 × 5/10 = 4. Subtract using unrounded values to obtain 3.7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (3, 8) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.8'
  explanation: Time-weighted mean. R = x × y/10. A gives 3 × 8/10 = 2.4. B gives 6 × 1/10 = 0.6. Subtract using unrounded values to obtain -1.8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (2, 7) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.4'
  explanation: Time-weighted mean. R = x × y/10. A gives 2 × 7/10 = 1.4. B gives 4 × 7/10 = 2.8. Subtract using unrounded values to obtain 1.4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (5, 2) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.3'
  explanation: Time-weighted mean. R = x × y/10. A gives 5 × 2/10 = 1. B gives 1 × 7/10 = 0.7. Subtract using unrounded values to obtain -0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (2, 1) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.6'
  explanation: Time-weighted mean. R = x × y/10. A gives 2 × 1/10 = 0.2. B gives 4 × 2/10 = 0.8. Subtract using unrounded values to obtain 0.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (6, 4) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.2'
  explanation: Time-weighted mean. R = x × y/10. A gives 6 × 4/10 = 2.4. B gives 4 × 3/10 = 1.2. Subtract using unrounded values to obtain -1.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (8, 2) and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.2'
  explanation: Time-weighted mean. R = x × y/10. A gives 8 × 2/10 = 1.6. B gives 2 × 9/10 = 1.8. Subtract using unrounded values to obtain 0.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (7, 3) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.3'
  explanation: Time-weighted mean. R = x × y/10. A gives 7 × 3/10 = 2.1. B gives 8 × 1/10 = 0.8. Subtract using unrounded values to obtain -1.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (6, 5) and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.3'
  explanation: Time-weighted mean. R = x × y/10. A gives 6 × 5/10 = 3. B gives 3 × 9/10 = 2.7. Subtract using unrounded values to obtain -0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (8, 9) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5.1'
  explanation: Time-weighted mean. R = x × y/10. A gives 8 × 9/10 = 7.2. B gives 3 × 7/10 = 2.1. Subtract using unrounded values to obtain -5.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (7, 4) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.4'
  explanation: Time-weighted mean. R = x × y/10. A gives 7 × 4/10 = 2.8. B gives 4 × 8/10 = 3.2. Subtract using unrounded values to obtain 0.4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (1, 6) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.2'
  explanation: Time-weighted mean. R = x × y/10. A gives 1 × 6/10 = 0.6. B gives 1 × 4/10 = 0.4. Subtract using unrounded values to obtain -0.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (9, 9) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.3'
  explanation: Time-weighted mean. R = x × y/10. A gives 9 × 9/10 = 8.1. B gives 3 × 6/10 = 1.8. Subtract using unrounded values to obtain -6.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (8, 5) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Time-weighted mean. R = x × y/10. A gives 8 × 5/10 = 4. B gives 4 × 5/10 = 2. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (6, 1) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.4'
  explanation: Time-weighted mean. R = x × y/10. A gives 6 × 1/10 = 0.6. B gives 2 × 5/10 = 1. Subtract using unrounded values to obtain 0.4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (4, 7) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.3'
  explanation: Time-weighted mean. R = x × y/10. A gives 4 × 7/10 = 2.8. B gives 5 × 5/10 = 2.5. Subtract using unrounded values to obtain -0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (1, 7) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.9'
  explanation: Time-weighted mean. R = x × y/10. A gives 1 × 7/10 = 0.7. B gives 4 × 9/10 = 3.6. Subtract using unrounded values to obtain 2.9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (4, 2) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.3'
  explanation: Time-weighted mean. R = x × y/10. A gives 4 × 2/10 = 0.8. B gives 1 × 5/10 = 0.5. Subtract using unrounded values to obtain -0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (4, 3) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.6'
  explanation: Time-weighted mean. R = x × y/10. A gives 4 × 3/10 = 1.2. B gives 6 × 3/10 = 1.8. Subtract using unrounded values to obtain 0.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the time-average queue length over ten minutes with an empty queue otherwise, find the signed change from A to B. x = queue size for the occupied interval.
    y = duration in minutes. A uses (2, 9) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Time-weighted mean. R = x × y/10. A gives 2 × 9/10 = 1.8. B gives 2 × 4/10 = 0.8. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
order: 22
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
- stats-discrete-distributions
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

## A long quiet interval can dominate a simulation

A queue is empty from minute zero to minute two, holds three customers from minute two to minute five and one from minute five to minute ten. The area under the step graph is 0 × 2 + 3 × 3 + 1 × 5 = fourteen customer-minutes. Divide by ten minutes to obtain 1.4 customers.

The unweighted average of the three queue levels is 4/3, a different figure because the durations differ. If the initial two minutes are excluded as warm-up, the numerator stays fourteen while the denominator becomes eight. Report 1.75 only for that revised observation window and justify the exclusion independently of the preferred result.

For a time average, weight every state by the time until the next event. Include the last interval ending at the observation horizon. Compare independent replications to understand random variability.

## Time-weighted mean · state variable

{{State variable|Quantity describing the system at a particular instant}}. Find the time-average queue length over ten minutes with an empty queue otherwise. x = queue size for the occupied interval. y = duration in minutes.

With x = 6 and y = 3, the calculation gives `6 × 3/10 = 1.8`. Hold y at 3 and raise x to 7. The result becomes `7 × 3/10 = 2.1`. The change attributable to this one input under the stated model is **0.3**.

A mean taken only at event times overweights periods with frequent changes.

A queue has 0 customers for two minutes, 3 for four minutes and 1 for four minutes. Find the time-average queue length.

Compute 0 × 2 + 3 × 4 + 1 × 4. The total area is 16 customer-minutes. Divide by 10 minutes. A simple average of the three states ignores holding times.
