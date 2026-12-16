---
id: ie-lab
title: IE Laboratory · Line balancing
subject: Industrial Engineering
pillar: academics
summary: Available station time per cycle equals station count times cycle length. Divide the sum of task times by this allowance to assess idle capacity.
objectives:
- Construct a feasible assignment rather than relying on total work alone.
- Calculate the line efficiency in percent for a feasible assignment.
formulas:
- name: Line efficiency
  expr: R = 10 × x/y
  when: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Work content
  definition: Sum of all elemental task times for one finished unit.
- term: Precedence
  definition: Requirement that one task occur before another.
- term: Station load
  definition: Sum of task durations assigned to one workstation.
- term: Indivisible task
  definition: Operation that must stay within one station in the model.
- term: Theoretical minimum
  definition: Rounded-up ratio of work content to target cycle time.
- term: Idle time
  definition: Available station time left unused in a specified cycle.
worked_problems:
- id: case-1
  problem: Find the line efficiency in percent for a feasible assignment. Total work content in tenths of a minute = 6. Stations with a one-minute cycle = 3.
  given: x = 6, y = 3
  required: line efficiency in percent for a feasible assignment
  steps:
  - Available station time per cycle equals station count times cycle length. Divide the sum of task times by this allowance to assess idle capacity.
  - x = total work content in tenths of a minute. y = stations with a one-minute cycle.
  - Substitute into R = 10 × x/y.
  - Calculate R = 10 × 6/3 = 20.
  answer: '20'
  common_mistakes: High efficiency cannot validate an assignment that violates precedence. Check each station against the cycle limit.
- id: case-2
  problem: Find the line efficiency in percent for a feasible assignment. Total work content in tenths of a minute = 4. Stations with a one-minute cycle = 5.
  given: x = 4, y = 5
  required: line efficiency in percent for a feasible assignment
  steps:
  - Available station time per cycle equals station count times cycle length. Divide the sum of task times by this allowance to assess idle capacity.
  - x = total work content in tenths of a minute. y = stations with a one-minute cycle.
  - Substitute into R = 10 × x/y.
  - Calculate R = 10 × 4/5 = 8.
  - Check against the first case. The signed change is 8 − (20) = -12.
  answer: '8'
  common_mistakes: High efficiency cannot validate an assignment that violates precedence. Check each station against the cycle limit.
- id: case-9
  problem: Tasks of 2, 3, 2 and 1 min must follow that order. With a 4-minute cycle find the minimum number of stations.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The workload bound is 8/4 = 2 stations.
  - The first two tasks cannot share a station. The second and third cannot share either.
  - Use stations (2), (3), (2+1). Three are necessary and sufficient.
  answer: '3'
  common_mistakes: The theoretical workload bound need not be attainable.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Tasks of 2, 3, 2 and 1 min must follow that order. With a 4-minute cycle find the minimum number of stations. Give a number only.
  answer: '3'
  explanation: The workload bound is 8/4 = 2 stations. The first two tasks cannot share a station. The second and third cannot share either. Use stations (2), (3), (2+1). Three
    are necessary and sufficient. The theoretical workload bound need not be attainable.
  variant: true
  concept: IE Laboratory
- id: model-1
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 6 and
    y = 8. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Line efficiency. R = 10 × x/y. 10 × 6/8 = 7.5
  concept: Line efficiency
  variant: true
  choices:
  - A. 10.5
  - B. 14
  - C. 7.5
  - D. 10
- id: model-2
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 3 and
    y = 1. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. 10 × 3/1 = 30
  concept: Line efficiency
  variant: true
  choices:
  - A. 3.333
  - B. 30
  - C. 29
  - D. 31
- id: model-3
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 2 and
    y = 3. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. 10 × 2/3 = 6.667
  concept: Line efficiency
  variant: true
  choices:
  - A. 8.667
  - B. 5.667
  - C. 13.333
  - D. 6.667
- id: model-4
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 1 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. 10 × 1/7 = 1.429
  concept: Line efficiency
  variant: true
  choices:
  - A. 1.429
  - B. 0.429
  - C. 3.429
  - D. 4.286
- id: model-5
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 5 and
    y = 9. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. 10 × 5/9 = 5.556
  concept: Line efficiency
  variant: true
  choices:
  - A. 9.556
  - B. 5.556
  - C. 18
  - D. 8.556
- id: model-6
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 6 and
    y = 4. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. 10 × 6/4 = 15
  concept: Line efficiency
  variant: true
  choices:
  - A. 20
  - B. 15
  - C. 14
  - D. 6.667
- id: model-7
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 7 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. 10 × 7/6 = 11.667
  concept: Line efficiency
  variant: true
  choices:
  - A. 11.667
  - B. 10.667
  - C. 13
  - D. 13.667
- id: model-8
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 3 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. 10 × 3/6 = 5
  concept: Line efficiency
  variant: true
  choices:
  - A. 5
  - B. 7
  - C. 9
  - D. 8.333
- id: model-9
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 7 and
    y = 8. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. 10 × 7/8 = 8.75
  concept: Line efficiency
  variant: true
  choices:
  - A. 12.75
  - B. 11.429
  - C. 11.25
  - D. 8.75
- id: model-10
  difficulty: easy
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. Use x = 7 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. 10 × 7/7 = 10
  concept: Line efficiency
  variant: true
  choices:
  - A. 12.857
  - B. 10
  - C. 49
  - D. 14
- id: model-11
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 3. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. Correct x to 10 − 2 = 8. Then 10 × 8/3 = 26.667.
  concept: Line efficiency
  variant: true
  choices:
  - A. 24
  - B. 26.667
  - C. 33.333
  - D. 11
- id: model-12
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 3. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. Correct x to 6 − 2 = 4. Then 10 × 4/3 = 13.333.
  concept: Line efficiency
  variant: true
  choices:
  - A. 14.333
  - B. 7
  - C. 12
  - D. 13.333
- id: model-13
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 5. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. Correct x to 4 − 2 = 2. Then 10 × 2/5 = 4.
  concept: Line efficiency
  variant: true
  choices:
  - A. 7
  - B. 3
  - C. 10
  - D. 4
- id: model-14
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 2. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. Correct x to 10 − 2 = 8. Then 10 × 8/2 = 40.
  concept: Line efficiency
  variant: true
  choices:
  - A. 50
  - B. 44
  - C. 43
  - D. 40
- id: model-15
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 4. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Line efficiency. R = 10 × x/y. Correct x to 4 − 2 = 2. Then 10 × 2/4 = 5.
  concept: Line efficiency
  variant: true
  choices:
  - A. 4
  - B. 6
  - C. 5
  - D. 9
- id: model-16
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 2. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. Correct x to 3 − 2 = 1. Then 10 × 1/2 = 5.
  concept: Line efficiency
  variant: true
  choices:
  - A. 5
  - B. 9
  - C. 20
  - D. 7
- id: model-17
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 1. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. Correct x to 4 − 2 = 2. Then 10 × 2/1 = 20.
  concept: Line efficiency
  variant: true
  choices:
  - A. 20
  - B. 5
  - C. 19
  - D. 24
- id: model-18
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 6. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. Correct x to 4 − 2 = 2. Then 10 × 2/6 = 3.333.
  concept: Line efficiency
  variant: true
  choices:
  - A. 2.333
  - B. 3.333
  - C. 4.333
  - D. 6.333
- id: model-19
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 3. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Line efficiency. R = 10 × x/y. Correct x to 8 − 2 = 6. Then 10 × 6/3 = 20.
  concept: Line efficiency
  variant: true
  choices:
  - A. 22
  - B. 19
  - C. 20
  - D. 18
- id: model-20
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 8. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. Correct x to 5 − 2 = 3. Then 10 × 3/8 = 3.75.
  concept: Line efficiency
  variant: true
  choices:
  - A. 5.75
  - B. 26.667
  - C. 6.75
  - D. 3.75
- id: model-21
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 7. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. Correct x to 5 − 2 = 3. Then 10 × 3/7 = 4.286.
  concept: Line efficiency
  variant: true
  choices:
  - A. 6.286
  - B. 4.286
  - C. 21
  - D. 7.286
- id: model-22
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 5. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. Correct x to 8 − 2 = 6. Then 10 × 6/5 = 12.
  concept: Line efficiency
  variant: true
  choices:
  - A. 30
  - B. 13
  - C. 14
  - D. 12
- id: model-23
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 6. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Line efficiency. R = 10 × x/y. Correct x to 11 − 2 = 9. Then 10 × 9/6 = 15.
  concept: Line efficiency
  variant: true
  choices:
  - A. 18.333
  - B. 6.667
  - C. 15
  - D. 17
- id: model-24
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 1. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Line efficiency. R = 10 × x/y. Correct x to 10 − 2 = 8. Then 10 × 8/1 = 80.
  concept: Line efficiency
  variant: true
  choices:
  - A. 100
  - B. 1.25
  - C. 9
  - D. 80
- id: model-25
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 8. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. Correct x to 4 − 2 = 2. Then 10 × 2/8 = 2.5.
  concept: Line efficiency
  variant: true
  choices:
  - A. 2.5
  - B. 10
  - C. 3.5
  - D. 4.5
- id: model-26
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 1. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Line efficiency. R = 10 × x/y. Correct x to 8 − 2 = 6. Then 10 × 6/1 = 60.
  concept: Line efficiency
  variant: true
  choices:
  - A. 6
  - B. 60
  - C. 61
  - D. 59
- id: model-27
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 5. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. Correct x to 3 − 2 = 1. Then 10 × 1/5 = 2.
  concept: Line efficiency
  variant: true
  choices:
  - A. 2
  - B. 50
  - C. 4
  - D. 3
- id: model-28
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 2. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Line efficiency. R = 10 × x/y. Correct x to 4 − 2 = 2. Then 10 × 2/2 = 10.
  concept: Line efficiency
  variant: true
  choices:
  - A. 20
  - B. 4
  - C. 10
  - D. 12
- id: model-29
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 6. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. Correct x to 10 − 2 = 8. Then 10 × 8/6 = 13.333.
  concept: Line efficiency
  variant: true
  choices:
  - A. 13.333
  - B. 12.333
  - C. 7.5
  - D. 48
- id: model-30
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 3. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Line efficiency. R = 10 × x/y. Correct x to 11 − 2 = 9. Then 10 × 9/3 = 30.
  concept: Line efficiency
  variant: true
  choices:
  - A. 30
  - B. 36.667
  - C. 29
  - D. 33
- id: model-31
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 8. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6.25'
  explanation: Line efficiency. R = 10 × x/y. Correct x to 7 − 2 = 5. Then 10 × 5/8 = 6.25.
  concept: Line efficiency
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 6. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Line efficiency. R = 10 × x/y. Correct x to 8 − 2 = 6. Then 10 × 6/6 = 10.
  concept: Line efficiency
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 6. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6.667'
  explanation: Line efficiency. R = 10 × x/y. Correct x to 6 − 2 = 4. Then 10 × 4/6 = 6.667.
  concept: Line efficiency
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 8. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Line efficiency. R = 10 × x/y. Correct x to 6 − 2 = 4. Then 10 × 4/8 = 5.
  concept: Line efficiency
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle. The recorded
    y is 4. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2.5'
  explanation: Line efficiency. R = 10 × x/y. Correct x to 3 − 2 = 1. Then 10 × 1/4 = 2.5.
  concept: Line efficiency
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (4, 5) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.333'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 4/5 = 8. B gives 10 × 1/6 = 1.667. Subtract using unrounded values to obtain -6.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (4, 1) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 4/1 = 40. B gives 10 × 9/5 = 18. Subtract using unrounded values to obtain -22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (7, 2) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26.667'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 7/2 = 35. B gives 10 × 5/6 = 8.333. Subtract using unrounded values to obtain -26.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (6, 9) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '13.333'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 6/9 = 6.667. B gives 10 × 4/2 = 20. Subtract using unrounded values to obtain 13.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (3, 5) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '64'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 3/5 = 6. B gives 10 × 7/1 = 70. Subtract using unrounded values to obtain 64.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (7, 5) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 7/5 = 14. B gives 10 × 9/9 = 10. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (5, 3) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.667'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 5/3 = 16.667. B gives 10 × 1/1 = 10. Subtract using unrounded values to obtain -6.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (9, 8) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.25'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 9/8 = 11.25. B gives 10 × 8/8 = 10. Subtract using unrounded values to obtain -1.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (7, 4) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11.786'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 7/4 = 17.5. B gives 10 × 4/7 = 5.714. Subtract using unrounded values to obtain -11.786.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (4, 4) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12.5'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 4/4 = 10. B gives 10 × 9/4 = 22.5. Subtract using unrounded values to obtain 12.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (8, 4) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18.889'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 8/4 = 20. B gives 10 × 1/9 = 1.111. Subtract using unrounded values to obtain -18.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (5, 1) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-38.571'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 5/1 = 50. B gives 10 × 8/7 = 11.429. Subtract using unrounded values to obtain -38.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (1, 8) and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28.75'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 1/8 = 1.25. B gives 10 × 6/2 = 30. Subtract using unrounded values to obtain 28.75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (1, 6) and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.667'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 1/6 = 1.667. B gives 10 × 3/9 = 3.333. Subtract using unrounded values to obtain 1.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (9, 5) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 9/5 = 18. B gives 10 × 3/3 = 10. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (5, 6) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.19'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 5/6 = 8.333. B gives 10 × 5/7 = 7.143. Subtract using unrounded values to obtain -1.19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (4, 2) and B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17.143'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 4/2 = 20. B gives 10 × 2/7 = 2.857. Subtract using unrounded values to obtain -17.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (7, 1) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-65.556'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 7/1 = 70. B gives 10 × 4/9 = 4.444. Subtract using unrounded values to obtain -65.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (9, 9) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 9/9 = 10. B gives 10 × 3/2 = 15. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (1, 1) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.5'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 1/1 = 10. B gives 10 × 5/4 = 12.5. Subtract using unrounded values to obtain 2.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (8, 8) and B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.857'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 8/8 = 10. B gives 10 × 9/7 = 12.857. Subtract using unrounded values to obtain 2.857.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (4, 7) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17.619'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 4/7 = 5.714. B gives 10 × 7/3 = 23.333. Subtract using unrounded values to obtain 17.619.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (9, 4) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.5'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 9/4 = 22.5. B gives 10 × 5/2 = 25. Subtract using unrounded values to obtain 2.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (1, 9) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.667'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 1/9 = 1.111. B gives 10 × 7/9 = 7.778. Subtract using unrounded values to obtain 6.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (8, 7) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.857'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 8/7 = 11.429. B gives 10 × 6/7 = 8.571. Subtract using unrounded values to obtain -2.857.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (6, 2) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 6/2 = 30. B gives 10 × 9/1 = 90. Subtract using unrounded values to obtain 60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (3, 9) and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.111'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 3/9 = 3.333. B gives 10 × 2/9 = 2.222. Subtract using unrounded values to obtain -1.111.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (3, 3) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.5'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 3/3 = 10. B gives 10 × 6/8 = 7.5. Subtract using unrounded values to obtain -2.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (5, 7) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8.857'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 5/7 = 7.143. B gives 10 × 8/5 = 16. Subtract using unrounded values to obtain 8.857.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the line efficiency in percent for a feasible assignment, find the signed change from A to B. x = total work content in tenths of a minute. y = stations with
    a one-minute cycle. A uses (2, 7) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.032'
  explanation: Line efficiency. R = 10 × x/y. A gives 10 × 2/7 = 2.857. B gives 10 × 8/9 = 8.889. Subtract using unrounded values to obtain 6.032.
  concept: Change across cases
  variant: true
  type: identification
order: 21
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
- methods-engineering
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

## A lower bound can underestimate the number of stations

Three indivisible tasks require 35, 35 and 30 seconds in sequence. The required cycle is sixty seconds. Total content is one hundred seconds. Rounding 100/60 upward suggests a lower bound of two stations. But even the two shortest tasks total 65 seconds. No pair can share a station under the stated rules.

Three stations are necessary. At the specified sixty-second pace, efficiency is 100/(3 × 60) ≈ 55.6 percent. Each cycle leaves eighty station-seconds unassigned. Changing the method to allow splitting would alter the problem. Record transfer work and precedence before asserting that a split improves output.

The ceiling of total work divided by cycle time is a lower bound on station count. Build an actual assignment in precedence order to prove feasibility. No indivisible task may exceed the cycle time.

## Line efficiency · work content

{{Work content|Sum of all elemental task times for one finished unit}}. Find the line efficiency in percent for a feasible assignment. x = total work content in tenths of a minute. y = stations with a one-minute cycle.

With x = 6 and y = 3, the calculation gives `10 × 6/3 = 20`. Hold y at 3 and raise x to 7. The result becomes `10 × 7/3 = 23.333`. The change attributable to this one input under the stated model is **3.333**.

High efficiency cannot validate an assignment that violates precedence. Check each station against the cycle limit.

Tasks of 2, 3, 2 and 1 min must follow that order. With a 4-minute cycle find the minimum number of stations.

The workload bound is 8/4 = 2 stations. The first two tasks cannot share a station. The second and third cannot share either. Use stations (2), (3), (2+1). Three are necessary and sufficient. The theoretical workload bound need not be attainable.
