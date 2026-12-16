---
id: or-2
title: Operations Research 2 · A single-server queue
subject: Industrial Engineering
pillar: academics
summary: With Poisson arrivals, independent exponential service and one server, mean total time is 1 divided by service rate minus arrival rate. Subtracting x from 2x+y leaves
  x+y.
objectives:
- Use flow balance to check an average queue length under steady conditions.
- Calculate the mean hours in a stable M/M/1 system with service rate 2x+y.
formulas:
- name: Mean time in system
  expr: R = 1/(x+y)
  when: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Utilization
  definition: Arrival rate divided by service rate in a stable single-server model.
- term: Service rate
  definition: Average number a continuously busy server could complete per time unit.
- term: Queue wait
  definition: Time before service begins.
- term: Arrival rate
  definition: Mean customers entering per unit time.
- term: Sojourn time
  definition: Elapsed time from entering through service completion.
- term: Steady state
  definition: Long-run regime with stable probability characteristics.
worked_problems:
- id: case-1
  problem: Find the mean hours in a stable M/M/1 system with service rate 2x+y. Arrival rate per hour = 6. Service increment per hour = 3.
  given: x = 6, y = 3
  required: mean hours in a stable M/M/1 system with service rate 2x+y
  steps:
  - With Poisson arrivals, independent exponential service and one server, mean total time is 1 divided by service rate minus arrival rate. Subtracting x from 2x+y leaves x+y.
  - x = arrival rate per hour. y = service increment per hour.
  - Substitute into R = 1/(x+y).
  - Calculate R = 1/(6+3) = 0.111.
  answer: '0.111'
  common_mistakes: Service must exceed arrivals for steady state. Waiting before service excludes the service time itself.
- id: case-2
  problem: Find the mean hours in a stable M/M/1 system with service rate 2x+y. Arrival rate per hour = 4. Service increment per hour = 5.
  given: x = 4, y = 5
  required: mean hours in a stable M/M/1 system with service rate 2x+y
  steps:
  - With Poisson arrivals, independent exponential service and one server, mean total time is 1 divided by service rate minus arrival rate. Subtracting x from 2x+y leaves x+y.
  - x = arrival rate per hour. y = service increment per hour.
  - Substitute into R = 1/(x+y).
  - Calculate R = 1/(4+5) = 0.111.
  - Check against the first case. The signed change is 0.111 − (0.111) = 0.
  answer: '0.111'
  common_mistakes: Service must exceed arrivals for steady state. Waiting before service excludes the service time itself.
- id: case-9
  problem: An M/M/1 queue has arrivals of 6 per hour and service capacity 10 per hour. Find average minutes spent waiting before service.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The total system time is 1/(10−6) = 0.25 hour.
  - Mean service time is 1/10 = 0.10 hour.
  - Subtract and convert 0.15 hour to minutes by multiplying by 60.
  answer: '9'
  common_mistakes: The 15-minute system time includes service.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: An M/M/1 queue has arrivals of 6 per hour and service capacity 10 per hour. Find average minutes spent waiting before service. Give a number only.
  answer: '9'
  explanation: The total system time is 1/(10−6) = 0.25 hour. Mean service time is 1/10 = 0.10 hour. Subtract and convert 0.15 hour to minutes by multiplying by 60. The 15-minute
    system time includes service.
  variant: true
  concept: Operations Research 2
- id: model-1
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 8 and y = 6. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). 1/(8+6) = 0.071
  concept: Mean time in system
  variant: true
  choices:
  - A. 4.071
  - B. 48
  - C. 0.062
  - D. 0.071
- id: model-2
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 7 and y = 8. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). 1/(7+8) = 0.067
  concept: Mean time in system
  variant: true
  choices:
  - A. 56
  - B. -0.933
  - C. 0.067
  - D. 0.059
- id: model-3
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 7 and y = 1. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). 1/(7+1) = 0.125
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.125
  - B. 4.125
  - C. 1.125
  - D. 7
- id: model-4
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 4 and y = 7. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). 1/(4+7) = 0.091
  concept: Mean time in system
  variant: true
  choices:
  - A. 28
  - B. 3.091
  - C. 2.091
  - D. 0.091
- id: model-5
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 5 and y = 5. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Mean time in system. R = 1/(x+y). 1/(5+5) = 0.1
  concept: Mean time in system
  variant: true
  choices:
  - A. 10
  - B. 0.1
  - C. 1.1
  - D. 3.1
- id: model-6
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 5 and y = 8. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). 1/(5+8) = 0.077
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.067
  - B. -0.923
  - C. 1.077
  - D. 0.077
- id: model-7
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 1 and y = 3. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). 1/(1+3) = 0.25
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.25
  - B. 3
  - C. 4
  - D. 0.167
- id: model-8
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 9 and y = 9. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). 1/(9+9) = 0.056
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.056
  - B. 0.05
  - C. 4.056
  - D. 2.056
- id: model-9
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 4 and y = 6. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). 1/(4+6) = 0.1
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.1
  - B. 0.083
  - C. 3.1
  - D. 10
- id: model-10
  difficulty: easy
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. Use x = 4 and y = 4. Give the number
    only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). 1/(4+4) = 0.125
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.125
  - B. 0.1
  - C. 3.125
  - D. -0.875
- id: model-11
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 9. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 9 − 2 = 7. Then 1/(7+9) = 0.062.
  concept: Mean time in system
  variant: true
  choices:
  - A. 63
  - B. 1.062
  - C. 0.062
  - D. 2.062
- id: model-12
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 3. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). Correct x to 8 − 2 = 6. Then 1/(6+3) = 0.111.
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.111
  - B. 4.111
  - C. 3.111
  - D. 0.091
- id: model-13
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 1. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mean time in system. R = 1/(x+y). Correct x to 4 − 2 = 2. Then 1/(2+1) = 0.333.
  concept: Mean time in system
  variant: true
  choices:
  - A. -0.667
  - B. 0.333
  - C. 3.333
  - D. 0.2
- id: model-14
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 8. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 5 − 2 = 3. Then 1/(3+8) = 0.091.
  concept: Mean time in system
  variant: true
  choices:
  - A. 2.091
  - B. 0.077
  - C. 0.091
  - D. -0.909
- id: model-15
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 7. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mean time in system. R = 1/(x+y). Correct x to 3 − 2 = 1. Then 1/(1+7) = 0.125.
  concept: Mean time in system
  variant: true
  choices:
  - A. 7
  - B. 0.125
  - C. -0.875
  - D. 0.1
- id: model-16
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 9. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). Correct x to 6 − 2 = 4. Then 1/(4+9) = 0.077.
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.077
  - B. 13
  - C. -0.923
  - D. 3.077
- id: model-17
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 5. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 5 − 2 = 3. Then 1/(3+5) = 0.125.
  concept: Mean time in system
  variant: true
  choices:
  - A. 8
  - B. 15
  - C. 0.125
  - D. -0.875
- id: model-18
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 1. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 10 − 2 = 8. Then 1/(8+1) = 0.111.
  concept: Mean time in system
  variant: true
  choices:
  - A. 1.111
  - B. 2.111
  - C. 0.111
  - D. 9
- id: model-19
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 2. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). Correct x to 10 − 2 = 8. Then 1/(8+2) = 0.1.
  concept: Mean time in system
  variant: true
  choices:
  - A. 10
  - B. 4.1
  - C. 1.1
  - D. 0.1
- id: model-20
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 7. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). Correct x to 11 − 2 = 9. Then 1/(9+7) = 0.062.
  concept: Mean time in system
  variant: true
  choices:
  - A. 1.062
  - B. 2.062
  - C. 16
  - D. 0.062
- id: model-21
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 4. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). Correct x to 10 − 2 = 8. Then 1/(8+4) = 0.083.
  concept: Mean time in system
  variant: true
  choices:
  - A. 12
  - B. 3.083
  - C. -0.917
  - D. 0.083
- id: model-22
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 8. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). Correct x to 4 − 2 = 2. Then 1/(2+8) = 0.1.
  concept: Mean time in system
  variant: true
  choices:
  - A. -0.9
  - B. 4.1
  - C. 1.1
  - D. 0.1
- id: model-23
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 4. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 8 − 2 = 6. Then 1/(6+4) = 0.1.
  concept: Mean time in system
  variant: true
  choices:
  - A. 24
  - B. 2.1
  - C. 0.1
  - D. 10
- id: model-24
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 5. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 9 − 2 = 7. Then 1/(7+5) = 0.083.
  concept: Mean time in system
  variant: true
  choices:
  - A. 4.083
  - B. 0.071
  - C. 0.083
  - D. -0.917
- id: model-25
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 4. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). Correct x to 3 − 2 = 1. Then 1/(1+4) = 0.2.
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.2
  - B. 3.2
  - C. 4
  - D. 1.2
- id: model-26
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 1. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 11 − 2 = 9. Then 1/(9+1) = 0.1.
  concept: Mean time in system
  variant: true
  choices:
  - A. -0.9
  - B. 10
  - C. 0.1
  - D. 9
- id: model-27
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 3. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mean time in system. R = 1/(x+y). Correct x to 10 − 2 = 8. Then 1/(8+3) = 0.091.
  concept: Mean time in system
  variant: true
  choices:
  - A. 2.091
  - B. 24
  - C. 0.091
  - D. 1.091
- id: model-28
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 3. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mean time in system. R = 1/(x+y). Correct x to 4 − 2 = 2. Then 1/(2+3) = 0.2.
  concept: Mean time in system
  variant: true
  choices:
  - A. -0.8
  - B. 5
  - C. 6
  - D. 0.2
- id: model-29
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 2. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mean time in system. R = 1/(x+y). Correct x to 6 − 2 = 4. Then 1/(4+2) = 0.167.
  concept: Mean time in system
  variant: true
  choices:
  - A. 0.167
  - B. 4.167
  - C. 0.125
  - D. 8
- id: model-30
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 7. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mean time in system. R = 1/(x+y). Correct x to 5 − 2 = 3. Then 1/(3+7) = 0.1.
  concept: Mean time in system
  variant: true
  choices:
  - A. -0.9
  - B. 0.1
  - C. 0.083
  - D. 21
- id: model-31
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 6. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.111'
  explanation: Mean time in system. R = 1/(x+y). Correct x to 5 − 2 = 3. Then 1/(3+6) = 0.111.
  concept: Mean time in system
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 4. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.167'
  explanation: Mean time in system. R = 1/(x+y). Correct x to 4 − 2 = 2. Then 1/(2+4) = 0.167.
  concept: Mean time in system
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 6. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.083'
  explanation: Mean time in system. R = 1/(x+y). Correct x to 8 − 2 = 6. Then 1/(6+6) = 0.083.
  concept: Mean time in system
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 2. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.125'
  explanation: Mean time in system. R = 1/(x+y). Correct x to 8 − 2 = 6. Then 1/(6+2) = 0.125.
  concept: Mean time in system
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour. The recorded y is 6. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.067'
  explanation: Mean time in system. R = 1/(x+y). Correct x to 11 − 2 = 9. Then 1/(9+6) = 0.067.
  concept: Mean time in system
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (2, 7) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.04'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(2+7) = 0.111. B gives 1/(5+9) = 0.071. Subtract using unrounded values to obtain -0.04.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (1, 2) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.267'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(1+2) = 0.333. B gives 1/(8+7) = 0.067. Subtract using unrounded values to obtain -0.267.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (8, 9) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.441'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(8+9) = 0.059. B gives 1/(1+1) = 0.5. Subtract using unrounded values to obtain 0.441.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (6, 5) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.009'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(6+5) = 0.091. B gives 1/(1+9) = 0.1. Subtract using unrounded values to obtain 0.009.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (5, 4) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.034'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(5+4) = 0.111. B gives 1/(7+6) = 0.077. Subtract using unrounded values to obtain -0.034.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (5, 7) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.06'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(5+7) = 0.083. B gives 1/(3+4) = 0.143. Subtract using unrounded values to obtain 0.06.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (4, 5) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.011'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(4+5) = 0.111. B gives 1/(7+3) = 0.1. Subtract using unrounded values to obtain -0.011.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (5, 2) and B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.084'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(5+2) = 0.143. B gives 1/(9+8) = 0.059. Subtract using unrounded values to obtain -0.084.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (1, 8) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.02'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(1+8) = 0.111. B gives 1/(5+6) = 0.091. Subtract using unrounded values to obtain -0.02.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (2, 6) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.054'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(2+6) = 0.125. B gives 1/(9+5) = 0.071. Subtract using unrounded values to obtain -0.054.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (2, 9) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.109'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(2+9) = 0.091. B gives 1/(3+2) = 0.2. Subtract using unrounded values to obtain 0.109.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (6, 9) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.076'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(6+9) = 0.067. B gives 1/(1+6) = 0.143. Subtract using unrounded values to obtain 0.076.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (5, 1) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.083'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(5+1) = 0.167. B gives 1/(4+8) = 0.083. Subtract using unrounded values to obtain -0.083.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (5, 9) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.071'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(5+9) = 0.071. B gives 1/(6+1) = 0.143. Subtract using unrounded values to obtain 0.071.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (8, 7) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.01'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(8+7) = 0.067. B gives 1/(6+7) = 0.077. Subtract using unrounded values to obtain 0.01.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (1, 1) and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.429'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(1+1) = 0.5. B gives 1/(7+7) = 0.071. Subtract using unrounded values to obtain -0.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (1, 9) and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.017'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(1+9) = 0.1. B gives 1/(3+9) = 0.083. Subtract using unrounded values to obtain -0.017.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (7, 6) and B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.014'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(7+6) = 0.077. B gives 1/(7+4) = 0.091. Subtract using unrounded values to obtain 0.014.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (3, 4) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.107'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(3+4) = 0.143. B gives 1/(3+1) = 0.25. Subtract using unrounded values to obtain 0.107.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (7, 3) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.009'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(7+3) = 0.1. B gives 1/(9+2) = 0.091. Subtract using unrounded values to obtain -0.009.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (9, 8) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.018'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(9+8) = 0.059. B gives 1/(9+4) = 0.077. Subtract using unrounded values to obtain 0.018.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (5, 6) and B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.109'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(5+6) = 0.091. B gives 1/(4+1) = 0.2. Subtract using unrounded values to obtain 0.109.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (9, 5) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.071'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(9+5) = 0.071. B gives 1/(2+5) = 0.143. Subtract using unrounded values to obtain 0.071.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (3, 2) and B uses (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.05'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(3+2) = 0.2. B gives 1/(2+2) = 0.25. Subtract using unrounded values to obtain 0.05.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (1, 6) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.08'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(1+6) = 0.143. B gives 1/(8+8) = 0.062. Subtract using unrounded values to obtain -0.08.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (4, 8) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.083'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(4+8) = 0.083. B gives 1/(1+5) = 0.167. Subtract using unrounded values to obtain 0.083.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (6, 1) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.071'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(6+1) = 0.143. B gives 1/(6+8) = 0.071. Subtract using unrounded values to obtain -0.071.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (6, 7) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.005'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(6+7) = 0.077. B gives 1/(8+6) = 0.071. Subtract using unrounded values to obtain -0.005.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (7, 7) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.071'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(7+7) = 0.071. B gives 1/(4+3) = 0.143. Subtract using unrounded values to obtain 0.071.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the mean hours in a stable M/M/1 system with service rate 2x+y, find the signed change from A to B. x = arrival rate per hour. y = service increment per hour.
    A uses (3, 9) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.028'
  explanation: Mean time in system. R = 1/(x+y). A gives 1/(3+9) = 0.083. B gives 1/(7+2) = 0.111. Subtract using unrounded values to obtain 0.028.
  concept: Change across cases
  variant: true
  type: identification
order: 9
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
- or-1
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

## Distinguish time in line from time in service

Assume an M/M/1 queue with Poisson arrivals at eight customers per hour, independent exponential service times averaging five minutes, one server and no abandonment. Service capacity is twelve per hour. Utilization is 8/12 = two thirds. Expected time in the system is 1/(12 − 8) hour, or fifteen minutes.

Subtract the mean service time to obtain ten minutes of waiting. Multiplying eight arrivals per hour by 10/60 hour gives an average queue of 4/3 customers. Including service gives two customers in the system. At twelve arrivals per hour the denominator vanishes and the model has no finite steady mean. Short observations can still show a small line temporarily.

For arrival rate λ and service rate μ in matching units, require λ < μ. The M/M/1 mean system time W = 1/(μ−λ). Subtract 1/μ to find queue wait. Little’s relation L = λW gives the mean number in the system.

## Mean time in system · utilization

{{Utilization|Arrival rate divided by service rate in a stable single-server model}}. Find the mean hours in a stable M/M/1 system with service rate 2x+y. x = arrival rate per hour. y = service increment per hour.

With x = 6 and y = 3, the calculation gives `1/(6+3) = 0.111`. Hold y at 3 and raise x to 7. The result becomes `1/(7+3) = 0.1`. The change attributable to this one input under the stated model is **-0.011**.

Service must exceed arrivals for steady state. Waiting before service excludes the service time itself.

An M/M/1 queue has arrivals of 6 per hour and service capacity 10 per hour. Find average minutes spent waiting before service.

The total system time is 1/(10−6) = 0.25 hour. Mean service time is 1/10 = 0.10 hour. Subtract and convert 0.15 hour to minutes by multiplying by 60. The 15-minute system time includes service.
