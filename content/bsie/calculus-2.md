---
id: calculus-2
title: Calculus 2 · Integrating a flow rate
subject: Industrial Engineering
pillar: academics
summary: Each small time interval contributes approximately its width times the rate. The antiderivative t²+yt evaluated at the endpoints gives the exact area for the stated
  model.
objectives:
- Integrate a net rate separately from total movement through a system.
- Calculate the litres accumulated from 0 to x with rate r(t)=2t+y in minute units.
formulas:
- name: Definite integral
  expr: R = x^2+x × y
  when: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min.
key_terms:
- term: Accumulation
  definition: Integral of a signed rate over an interval.
- term: Antiderivative
  definition: Function whose derivative equals the integrand.
- term: Signed area
  definition: Integral contribution counted negatively below the horizontal axis.
- term: Net change
  definition: Ending amount less starting amount.
- term: Definite integral
  definition: Limit of signed rate contributions over a specified interval.
- term: Initial value
  definition: Amount already present when observation starts.
worked_problems:
- id: case-1
  problem: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. Ending time in min = 6. Starting rate in L/min = 3.
  given: x = 6, y = 3
  required: litres accumulated from 0 to x with rate r(t)=2t+y in minute units
  steps:
  - Each small time interval contributes approximately its width times the rate. The antiderivative t²+yt evaluated at the endpoints gives the exact area for the stated model.
  - x = ending time in min. y = starting rate in L/min.
  - Substitute into R = x^2+x × y.
  - Calculate R = 6^2+6 × 3 = 54.
  answer: '54'
  common_mistakes: A zero starting time removes the lower term here. Other intervals require both endpoints.
- id: case-2
  problem: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. Ending time in min = 4. Starting rate in L/min = 5.
  given: x = 4, y = 5
  required: litres accumulated from 0 to x with rate r(t)=2t+y in minute units
  steps:
  - Each small time interval contributes approximately its width times the rate. The antiderivative t²+yt evaluated at the endpoints gives the exact area for the stated model.
  - x = ending time in min. y = starting rate in L/min.
  - Substitute into R = x^2+x × y.
  - Calculate R = 4^2+4 × 5 = 36.
  - Check against the first case. The signed change is 36 − (54) = -18.
  answer: '36'
  common_mistakes: A zero starting time removes the lower term here. Other intervals require both endpoints.
- id: case-9
  problem: Find the area between y=2x and y=x² from x=0 to x=2.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - On this interval 2x−x² is nonnegative.
  - Integrate the difference to obtain x²−x³/3.
  - At the upper endpoint compute 4−8/3. The lower endpoint contributes zero.
  answer: 4/3
  common_mistakes: If curves cross inside the interval, split the integral.
legacy_item_ids:
  derived-quiz-medium-1u12cui: derived-quiz-medium-a71i7e
  derived-quiz-medium-18piehq: derived-quiz-medium-198wbzy
  derived-quiz-hard-151vowa: derived-quiz-hard-14fg2wa
  derived-practice-easy-1170zxt: derived-practice-easy-16qyvyp
  derived-practice-medium-1170zxt: derived-practice-medium-16qyvyp
  derived-practice-hard-1170zxt: derived-practice-hard-16qyvyp
  derived-spot-easy-1sxoe3k: derived-spot-easy-1xj7ruo
  derived-spot-medium-1xzbjwn: derived-spot-medium-b2s7on
  derived-spot-hard-i05bqm: derived-spot-hard-taf9qm
  derived-quiz-medium-bn2zuq: derived-quiz-medium-taqkiq
  derived-quiz-medium-1gdeovi: derived-quiz-medium-nhlij2
  derived-quiz-hard-9lh4mq: derived-quiz-hard-gdrimq
  derived-practice-easy-16px49t: derived-practice-easy-1xwnsld
  derived-practice-medium-16px49t: derived-practice-medium-1xwnsld
  derived-practice-hard-16px49t: derived-practice-hard-1xwnsld
  derived-spot-easy-ljc040: derived-spot-easy-rp13jk
  derived-spot-medium-1727aif: derived-spot-medium-r5mx07
  derived-spot-hard-3ku45a: derived-spot-hard-d1qzha
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Find the area between y=2x and y=x² from x=0 to x=2. Use a simplified fraction.
  answer: 4/3
  explanation: On this interval 2x−x² is nonnegative. Integrate the difference to obtain x²−x³/3. At the upper endpoint compute 4−8/3. The lower endpoint contributes zero.
    If curves cross inside the interval, split the integral.
  variant: true
  concept: Calculus 2
- id: model-1
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 1 and y = 3. Choose the
    best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. 1^2+1 × 3 = 4
  concept: Definite integral
  variant: true
  choices:
  - A. 7
  - B. 18
  - C. 4
  - D. 12
- id: model-2
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 4 and y = 8. Choose the
    best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. 4^2+4 × 8 = 48
  concept: Definite integral
  variant: true
  choices:
  - A. 47
  - B. 32
  - C. 48
  - D. 52
- id: model-3
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 6 and y = 4. Choose the
    best answer. Round to three decimal places if needed.
  answer: B
  explanation: Definite integral. R = x^2+x × y. 6^2+6 × 4 = 60
  concept: Definite integral
  variant: true
  choices:
  - A. 61
  - B. 60
  - C. 96
  - D. 63
- id: model-4
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 6 and y = 6. Choose the
    best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. 6^2+6 × 6 = 72
  concept: Definite integral
  variant: true
  choices:
  - A. 73
  - B. 71
  - C. 72
  - D. 112
- id: model-5
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 5 and y = 1. Choose the
    best answer. Round to three decimal places if needed.
  answer: D
  explanation: Definite integral. R = x^2+x × y. 5^2+5 × 1 = 30
  concept: Definite integral
  variant: true
  choices:
  - A. 33
  - B. 56
  - C. 31
  - D. 30
- id: model-6
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 4 and y = 7. Choose the
    best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. 4^2+4 × 7 = 44
  concept: Definite integral
  variant: true
  choices:
  - A. 48
  - B. 43
  - C. 44
  - D. 28
- id: model-7
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 5 and y = 7. Choose the
    best answer. Round to three decimal places if needed.
  answer: B
  explanation: Definite integral. R = x^2+x × y. 5^2+5 × 7 = 60
  concept: Definite integral
  variant: true
  choices:
  - A. 84
  - B. 60
  - C. 59
  - D. 64
- id: model-8
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 8 and y = 1. Choose the
    best answer. Round to three decimal places if needed.
  answer: A
  explanation: Definite integral. R = x^2+x × y. 8^2+8 × 1 = 72
  concept: Definite integral
  variant: true
  choices:
  - A. 72
  - B. 8
  - C. 71
  - D. 74
- id: model-9
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 9 and y = 4. Choose the
    best answer. Round to three decimal places if needed.
  answer: B
  explanation: Definite integral. R = x^2+x × y. 9^2+9 × 4 = 117
  concept: Definite integral
  variant: true
  choices:
  - A. 165
  - B. 117
  - C. 52
  - D. 121
- id: model-10
  difficulty: easy
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. Use x = 7 and y = 7. Choose the
    best answer. Round to three decimal places if needed.
  answer: D
  explanation: Definite integral. R = x^2+x × y. 7^2+7 × 7 = 98
  concept: Definite integral
  variant: true
  choices:
  - A. 100
  - B. 99
  - C. 101
  - D. 98
- id: model-11
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 6. The original
    x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 11 − 2 = 9. Then 9^2+9 × 6 = 135.
  concept: Definite integral
  variant: true
  choices:
  - A. 134
  - B. 136
  - C. 135
  - D. 15
- id: model-12
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 3. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Definite integral. R = x^2+x × y. Correct x to 10 − 2 = 8. Then 8^2+8 × 3 = 88.
  concept: Definite integral
  variant: true
  choices:
  - A. 88
  - B. 130
  - C. 11
  - D. 24
- id: model-13
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 8. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Definite integral. R = x^2+x × y. Correct x to 4 − 2 = 2. Then 2^2+2 × 8 = 20.
  concept: Definite integral
  variant: true
  choices:
  - A. 24
  - B. 80
  - C. 10
  - D. 20
- id: model-14
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 2. The original
    x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 11 − 2 = 9. Then 9^2+9 × 2 = 99.
  concept: Definite integral
  variant: true
  choices:
  - A. 102
  - B. 22
  - C. 99
  - D. 11
- id: model-15
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 1. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Definite integral. R = x^2+x × y. Correct x to 4 − 2 = 2. Then 2^2+2 × 1 = 6.
  concept: Definite integral
  variant: true
  choices:
  - A. 6
  - B. 3
  - C. 8
  - D. 5
- id: model-16
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 5. The original
    x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 3 − 2 = 1. Then 1^2+1 × 5 = 6.
  concept: Definite integral
  variant: true
  choices:
  - A. 7
  - B. 9
  - C. 6
  - D. 24
- id: model-17
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 1. The original
    x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 5 − 2 = 3. Then 3^2+3 × 1 = 12.
  concept: Definite integral
  variant: true
  choices:
  - A. 3
  - B. 4
  - C. 12
  - D. 11
- id: model-18
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 4. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Definite integral. R = x^2+x × y. Correct x to 6 − 2 = 4. Then 4^2+4 × 4 = 32.
  concept: Definite integral
  variant: true
  choices:
  - A. 16
  - B. 60
  - C. 8
  - D. 32
- id: model-19
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 1. The original
    x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Definite integral. R = x^2+x × y. Correct x to 9 − 2 = 7. Then 7^2+7 × 1 = 56.
  concept: Definite integral
  variant: true
  choices:
  - A. 60
  - B. 56
  - C. 59
  - D. 55
- id: model-20
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 6. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 4 − 2 = 2. Then 2^2+2 × 6 = 16.
  concept: Definite integral
  variant: true
  choices:
  - A. 15
  - B. 8
  - C. 16
  - D. 19
- id: model-21
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 5. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Definite integral. R = x^2+x × y. Correct x to 6 − 2 = 4. Then 4^2+4 × 5 = 36.
  concept: Definite integral
  variant: true
  choices:
  - A. 36
  - B. 66
  - C. 38
  - D. 20
- id: model-22
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 2. The original
    x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 3 − 2 = 1. Then 1^2+1 × 2 = 3.
  concept: Definite integral
  variant: true
  choices:
  - A. 7
  - B. 15
  - C. 3
  - D. 4
- id: model-23
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 2. The original
    x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Definite integral. R = x^2+x × y. Correct x to 9 − 2 = 7. Then 7^2+7 × 2 = 63.
  concept: Definite integral
  variant: true
  choices:
  - A. 18
  - B. 63
  - C. 14
  - D. 99
- id: model-24
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 4. The original
    x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Definite integral. R = x^2+x × y. Correct x to 3 − 2 = 1. Then 1^2+1 × 4 = 5.
  concept: Definite integral
  variant: true
  choices:
  - A. 5
  - B. 4
  - C. 6
  - D. 7
- id: model-25
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 4. The original
    x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Definite integral. R = x^2+x × y. Correct x to 9 − 2 = 7. Then 7^2+7 × 4 = 77.
  concept: Definite integral
  variant: true
  choices:
  - A. 77
  - B. 76
  - C. 28
  - D. 81
- id: model-26
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 2. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Definite integral. R = x^2+x × y. Correct x to 6 − 2 = 4. Then 4^2+4 × 2 = 24.
  concept: Definite integral
  variant: true
  choices:
  - A. 12
  - B. 48
  - C. 25
  - D. 24
- id: model-27
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 7. The original
    x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 5 − 2 = 3. Then 3^2+3 × 7 = 30.
  concept: Definite integral
  variant: true
  choices:
  - A. 21
  - B. 10
  - C. 30
  - D. 29
- id: model-28
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 1. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Definite integral. R = x^2+x × y. Correct x to 6 − 2 = 4. Then 4^2+4 × 1 = 20.
  concept: Definite integral
  variant: true
  choices:
  - A. 42
  - B. 20
  - C. 24
  - D. 22
- id: model-29
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 3. The original
    x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Definite integral. R = x^2+x × y. Correct x to 9 − 2 = 7. Then 7^2+7 × 3 = 70.
  concept: Definite integral
  variant: true
  choices:
  - A. 73
  - B. 69
  - C. 70
  - D. 71
- id: model-30
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 4. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Definite integral. R = x^2+x × y. Correct x to 4 − 2 = 2. Then 2^2+2 × 4 = 12.
  concept: Definite integral
  variant: true
  choices:
  - A. 12
  - B. 8
  - C. 14
  - D. 24
- id: model-31
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 5. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Definite integral. R = x^2+x × y. Correct x to 5 − 2 = 3. Then 3^2+3 × 5 = 24.
  concept: Definite integral
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 8. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Definite integral. R = x^2+x × y. Correct x to 3 − 2 = 1. Then 1^2+1 × 8 = 9.
  concept: Definite integral
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 8. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '33'
  explanation: Definite integral. R = x^2+x × y. Correct x to 5 − 2 = 3. Then 3^2+3 × 8 = 33.
  concept: Definite integral
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 6. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Definite integral. R = x^2+x × y. Correct x to 5 − 2 = 3. Then 3^2+3 × 6 = 27.
  concept: Definite integral
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min. The recorded y is 5. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Definite integral. R = x^2+x × y. Correct x to 4 − 2 = 2. Then 2^2+2 × 5 = 14.
  concept: Definite integral
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (9, 8) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-75'
  explanation: Definite integral. R = x^2+x × y. A gives 9^2+9 × 8 = 153. B gives 6^2+6 × 7 = 78. Subtract using unrounded values to obtain -75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (8, 2) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '46'
  explanation: Definite integral. R = x^2+x × y. A gives 8^2+8 × 2 = 80. B gives 9^2+9 × 5 = 126. Subtract using unrounded values to obtain 46.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (2, 9) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '69'
  explanation: Definite integral. R = x^2+x × y. A gives 2^2+2 × 9 = 22. B gives 7^2+7 × 6 = 91. Subtract using unrounded values to obtain 69.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (4, 6) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22'
  explanation: Definite integral. R = x^2+x × y. A gives 4^2+4 × 6 = 40. B gives 3^2+3 × 3 = 18. Subtract using unrounded values to obtain -22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (8, 7) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-70'
  explanation: Definite integral. R = x^2+x × y. A gives 8^2+8 × 7 = 120. B gives 5^2+5 × 5 = 50. Subtract using unrounded values to obtain -70.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (6, 3) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Definite integral. R = x^2+x × y. A gives 6^2+6 × 3 = 54. B gives 6^2+6 × 8 = 84. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (5, 3) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Definite integral. R = x^2+x × y. A gives 5^2+5 × 3 = 40. B gives 4^2+4 × 3 = 28. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (2, 2) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '154'
  explanation: Definite integral. R = x^2+x × y. A gives 2^2+2 × 2 = 8. B gives 9^2+9 × 9 = 162. Subtract using unrounded values to obtain 154.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (9, 7) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-79'
  explanation: Definite integral. R = x^2+x × y. A gives 9^2+9 × 7 = 144. B gives 5^2+5 × 8 = 65. Subtract using unrounded values to obtain -79.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (3, 9) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Definite integral. R = x^2+x × y. A gives 3^2+3 × 9 = 36. B gives 5^2+5 × 6 = 55. Subtract using unrounded values to obtain 19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (7, 8) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Definite integral. R = x^2+x × y. A gives 7^2+7 × 8 = 105. B gives 8^2+8 × 5 = 104. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (9, 3) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Definite integral. R = x^2+x × y. A gives 9^2+9 × 3 = 108. B gives 8^2+8 × 8 = 128. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (6, 9) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Definite integral. R = x^2+x × y. A gives 6^2+6 × 9 = 90. B gives 7^2+7 × 5 = 84. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (6, 7) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-63'
  explanation: Definite integral. R = x^2+x × y. A gives 6^2+6 × 7 = 78. B gives 3^2+3 × 2 = 15. Subtract using unrounded values to obtain -63.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (9, 5) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-105'
  explanation: Definite integral. R = x^2+x × y. A gives 9^2+9 × 5 = 126. B gives 3^2+3 × 4 = 21. Subtract using unrounded values to obtain -105.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (7, 6) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21'
  explanation: Definite integral. R = x^2+x × y. A gives 7^2+7 × 6 = 91. B gives 5^2+5 × 9 = 70. Subtract using unrounded values to obtain -21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (3, 3) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Definite integral. R = x^2+x × y. A gives 3^2+3 × 3 = 18. B gives 5^2+5 × 4 = 45. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (5, 5) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Definite integral. R = x^2+x × y. A gives 5^2+5 × 5 = 50. B gives 4^2+4 × 9 = 52. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (6, 8) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-74'
  explanation: Definite integral. R = x^2+x × y. A gives 6^2+6 × 8 = 84. B gives 1^2+1 × 9 = 10. Subtract using unrounded values to obtain -74.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (4, 3) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Definite integral. R = x^2+x × y. A gives 4^2+4 × 3 = 28. B gives 5^2+5 × 2 = 35. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (9, 9) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-155'
  explanation: Definite integral. R = x^2+x × y. A gives 9^2+9 × 9 = 162. B gives 1^2+1 × 6 = 7. Subtract using unrounded values to obtain -155.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (5, 8) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-55'
  explanation: Definite integral. R = x^2+x × y. A gives 5^2+5 × 8 = 65. B gives 2^2+2 × 3 = 10. Subtract using unrounded values to obtain -55.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (5, 6) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '57'
  explanation: Definite integral. R = x^2+x × y. A gives 5^2+5 × 6 = 55. B gives 7^2+7 × 9 = 112. Subtract using unrounded values to obtain 57.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (8, 5) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Definite integral. R = x^2+x × y. A gives 8^2+8 × 5 = 104. B gives 8^2+8 × 6 = 112. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (8, 8) and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-32'
  explanation: Definite integral. R = x^2+x × y. A gives 8^2+8 × 8 = 128. B gives 8^2+8 × 4 = 96. Subtract using unrounded values to obtain -32.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (7, 5) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-82'
  explanation: Definite integral. R = x^2+x × y. A gives 7^2+7 × 5 = 84. B gives 1^2+1 × 1 = 2. Subtract using unrounded values to obtain -82.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (3, 2) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '75'
  explanation: Definite integral. R = x^2+x × y. A gives 3^2+3 × 2 = 15. B gives 9^2+9 × 1 = 90. Subtract using unrounded values to obtain 75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (3, 4) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '45'
  explanation: Definite integral. R = x^2+x × y. A gives 3^2+3 × 4 = 21. B gives 6^2+6 × 5 = 66. Subtract using unrounded values to obtain 45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (5, 9) and B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-52'
  explanation: Definite integral. R = x^2+x × y. A gives 5^2+5 × 9 = 70. B gives 2^2+2 × 7 = 18. Subtract using unrounded values to obtain -52.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the litres accumulated from 0 to x with rate r(t)=2t+y in minute units, find the signed change from A to B. x = ending time in min. y = starting rate in L/min.
    A uses (5, 4) and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Definite integral. R = x^2+x × y. A gives 5^2+5 × 4 = 45. B gives 6^2+6 × 2 = 48. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
order: 2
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
- calculus-1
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

## An inflow can change sign

Suppose r(t) = 2t − 4 liters per minute for t from zero to five minutes. The signed amount is the change in F(t) = t² − 4t. At five minutes F is 25 − 20 = 5 liters and at zero it is zero. The net addition is five liters.

At t = 2 the rate changes sign. F(2) = −4 means four liters have left by then. From minute two to minute five the increase is 5 − (−4) = nine liters. Total movement is 4 + 9 = thirteen liters. A container starting with only three liters would run out before the predicted reversal and invalidate the assumed outflow.

For continuous f and F with F′=f, the definite integral on [a,b] is F(b)−F(a). To find geometrical area, split at sign changes and add positive area magnitudes.

## Definite integral · accumulation

{{Accumulation|Integral of a signed rate over an interval}}. Find the litres accumulated from 0 to x with rate r(t)=2t+y in minute units. x = ending time in min. y = starting rate in L/min.

A zero starting time removes the lower term here. Other intervals require both endpoints.

Find the area between y=2x and y=x² from x=0 to x=2.

On this interval 2x−x² is nonnegative. Integrate the difference to obtain x²−x³/3. At the upper endpoint compute 4−8/3. The lower endpoint contributes zero. If curves cross inside the interval, split the integral.
