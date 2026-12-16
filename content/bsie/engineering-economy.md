---
id: engineering-economy
title: Engineering Economy · Discounting a single cash flow
subject: Industrial Engineering
pillar: academics
summary: Investing the present amount for one period multiplies it by one plus the effective rate. Reverse that multiplication to place the future payment on today’s timeline.
objectives:
- Calculate the present equivalent of delayed receipts and identify the break-even discount rate.
- Calculate the present value in thousands of pesos of a single payment in one year.
formulas:
- name: Single-payment present worth
  expr: R = 100 × x/(100+y)
  when: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Discount factor
  definition: Multiplier that converts a future amount to its current equivalent.
- term: Cash flow
  definition: Signed receipt or payment assigned to a time.
- term: Net present value
  definition: Sum of discounted cash flows including the initial investment.
- term: Present worth
  definition: Equivalent value at the chosen time origin.
- term: Discount rate
  definition: Per-period comparison rate used to move future amounts backward.
- term: Break-even rate
  definition: Rate at which discounted receipts equal discounted outlays in this example.
worked_problems:
- id: case-1
  problem: Find the present value in thousands of pesos of a single payment in one year. Future amount in thousands of pesos = 6. Effective annual interest in percent = 3.
  given: x = 6, y = 3
  required: present value in thousands of pesos of a single payment in one year
  steps:
  - Investing the present amount for one period multiplies it by one plus the effective rate. Reverse that multiplication to place the future payment on today’s timeline.
  - x = future amount in thousands of pesos. y = effective annual interest in percent.
  - Substitute into R = 100 × x/(100+y).
  - Calculate R = 100 × 6/(100+3) = 5.825.
  answer: '5.825'
  common_mistakes: A nominal quote with multiple compounding periods must be converted to the relevant effective rate. Keep signs consistent.
- id: case-2
  problem: Find the present value in thousands of pesos of a single payment in one year. Future amount in thousands of pesos = 4. Effective annual interest in percent = 5.
  given: x = 4, y = 5
  required: present value in thousands of pesos of a single payment in one year
  steps:
  - Investing the present amount for one period multiplies it by one plus the effective rate. Reverse that multiplication to place the future payment on today’s timeline.
  - x = future amount in thousands of pesos. y = effective annual interest in percent.
  - Substitute into R = 100 × x/(100+y).
  - Calculate R = 100 × 4/(100+5) = 3.81.
  - Check against the first case. The signed change is 3.81 − (5.825) = -2.016.
  answer: '3.81'
  common_mistakes: A nominal quote with multiple compounding periods must be converted to the relevant effective rate. Keep signs consistent.
- id: case-9
  problem: A project costs 200 pesos now and returns 110 at the end of each of two years. Find NPV at 10% per year to two decimal places.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Discount the first receipt to 110/1.1 = 100.
  - Discount the second to 110/1.1² = 90.90909…
  - Sum present receipts and deduct 200.
  answer: '-9.09'
  common_mistakes: Adding 220 directly to the initial outflow ignores timing.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A project costs 200 pesos now and returns 110 at the end of each of two years. Find NPV at 10% per year to two decimal places. Give a number only.
  answer: '-9.09'
  explanation: Discount the first receipt to 110/1.1 = 100. Discount the second to 110/1.1² = 90.90909… Sum present receipts and deduct 200. Adding 220 directly to the initial
    outflow ignores timing.
  variant: true
  concept: Engineering Economy
- id: model-1
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 3 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 3/(100+9) = 2.752
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 12
  - B. 5.752
  - C. 2.752
  - D. 8.738
- id: model-2
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 2 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 2/(100+1) = 1.98
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 5.98
  - B. 3.98
  - C. 1.98
  - D. 3
- id: model-3
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 3 and y = 5. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 3/(100+5) = 2.857
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 4.857
  - B. 2.857
  - C. 1.857
  - D. 3.857
- id: model-4
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 2 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 2/(100+6) = 1.887
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 12
  - B. 8
  - C. 0.887
  - D. 1.887
- id: model-5
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 7 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 7/(100+1) = 6.931
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 9.931
  - B. 8
  - C. 6.931
  - D. 8.911
- id: model-6
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 8 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 8/(100+2) = 7.843
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 8.843
  - B. 7.843
  - C. 11.843
  - D. 1.852
- id: model-7
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 9 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 9/(100+1) = 8.911
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 10.911
  - B. 8.911
  - C. 10
  - D. 12.911
- id: model-8
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 6 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 6/(100+8) = 5.556
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 4.556
  - B. 14
  - C. 7.547
  - D. 5.556
- id: model-9
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 2 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 2/(100+2) = 1.961
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 2.961
  - B. 3.922
  - C. 1.961
  - D. 4.961
- id: model-10
  difficulty: easy
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    Use x = 1 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Single-payment present worth. R = 100 × x/(100+y). 100 × 1/(100+1) = 0.99
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 4.99
  - B. 0.99
  - C. 3.99
  - D. 2.97
- id: model-11
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 6. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 10 − 2 = 8. Then 100 × 8/(100+6) = 7.547.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 48
  - B. 5.556
  - C. 7.547
  - D. 14
- id: model-12
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 9. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 10 − 2 = 8. Then 100 × 8/(100+9) = 7.339.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 8.333
  - B. 72
  - C. 7.339
  - D. 8.339
- id: model-13
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 5. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 3 − 2 = 1. Then 100 × 1/(100+5) = 0.952.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 0.952
  - B. 5
  - C. -0.048
  - D. 2.952
- id: model-14
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 7. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 6 − 2 = 4. Then 100 × 4/(100+7) = 3.738.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 28
  - B. 3.738
  - C. 6.738
  - D. 7.738
- id: model-15
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 3. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 8 − 2 = 6. Then 100 × 6/(100+3) = 5.825.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 6.825
  - B. 2.83
  - C. 7.825
  - D. 5.825
- id: model-16
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 6. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 3 − 2 = 1. Then 100 × 1/(100+6) = 0.943.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 0.943
  - B. 2.83
  - C. 5.941
  - D. 4.943
- id: model-17
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 7. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 4 − 2 = 2. Then 100 × 2/(100+7) = 1.869.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 6.863
  - B. 0.869
  - C. 1.869
  - D. 3.869
- id: model-18
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 3. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 7 − 2 = 5. Then 100 × 5/(100+3) = 4.854.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 4.854
  - B. 6.796
  - C. 15
  - D. 3.854
- id: model-19
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 3. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 4 − 2 = 2. Then 100 × 2/(100+3) = 1.942.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 5.942
  - B. 0.942
  - C. 1.942
  - D. 6
- id: model-20
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 7. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 9 − 2 = 7. Then 100 × 7/(100+7) = 6.542.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 9.542
  - B. 7.542
  - C. 8.542
  - D. 6.542
- id: model-21
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 9. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 9 − 2 = 7. Then 100 × 7/(100+9) = 6.422.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 7.422
  - B. 6.422
  - C. 8.257
  - D. 16
- id: model-22
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 7. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 11 − 2 = 9. Then 100 × 9/(100+7) = 8.411.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 63
  - B. 10.411
  - C. 8.411
  - D. 16
- id: model-23
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 4. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 9 − 2 = 7. Then 100 × 7/(100+4) = 6.731.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 6.731
  - B. 10.731
  - C. 28
  - D. 11
- id: model-24
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 4. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 6 − 2 = 4. Then 100 × 4/(100+4) = 3.846.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 2.846
  - B. 4.846
  - C. 3.846
  - D. 7.846
- id: model-25
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 9. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 6 − 2 = 4. Then 100 × 4/(100+9) = 3.67.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 3.67
  - B. 2.67
  - C. 5.67
  - D. 4.67
- id: model-26
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 7. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 5 − 2 = 3. Then 100 × 3/(100+7) = 2.804.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 6.796
  - B. 2.804
  - C. 10
  - D. 4.804
- id: model-27
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 9. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 11 − 2 = 9. Then 100 × 9/(100+9) = 8.257.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 12.257
  - B. 11.257
  - C. 10.257
  - D. 8.257
- id: model-28
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 6. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 9 − 2 = 7. Then 100 × 7/(100+6) = 6.604.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 6.604
  - B. 7.604
  - C. 42
  - D. 5.604
- id: model-29
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 5. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 7 − 2 = 5. Then 100 × 5/(100+5) = 4.762.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 3.762
  - B. 25
  - C. 8.762
  - D. 4.762
- id: model-30
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 6. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 7 − 2 = 5. Then 100 × 5/(100+6) = 4.717.
  concept: Single-payment present worth
  variant: true
  choices:
  - A. 30
  - B. 11
  - C. 4.717
  - D. 8.717
- id: model-31
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 5. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1.905'
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 4 − 2 = 2. Then 100 × 2/(100+5) = 1.905.
  concept: Single-payment present worth
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 8. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2.778'
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 5 − 2 = 3. Then 100 × 3/(100+8) = 2.778.
  concept: Single-payment present worth
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 1. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '4.95'
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 7 − 2 = 5. Then 100 × 5/(100+1) = 4.95.
  concept: Single-payment present worth
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 5. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '8.571'
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 11 − 2 = 9. Then 100 × 9/(100+5) = 8.571.
  concept: Single-payment present worth
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.
    The recorded y is 4. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1.923'
  explanation: Single-payment present worth. R = 100 × x/(100+y). Correct x to 4 − 2 = 2. Then 100 × 2/(100+4) = 1.923.
  concept: Single-payment present worth
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (3, 3) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.95'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 3/(100+3) = 2.913. B gives 100 × 7/(100+2) = 6.863. Subtract using unrounded values to obtain
    3.95.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (6, 6) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.776'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 6/(100+6) = 5.66. B gives 100 × 3/(100+4) = 2.885. Subtract using unrounded values to obtain
    -2.776.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (7, 8) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.511'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 7/(100+8) = 6.481. B gives 100 × 3/(100+1) = 2.97. Subtract using unrounded values to obtain
    -3.511.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (4, 2) and B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.848'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 4/(100+2) = 3.922. B gives 100 × 6/(100+4) = 5.769. Subtract using unrounded values to obtain
    1.848.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (2, 8) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.069'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 2/(100+8) = 1.852. B gives 100 × 8/(100+1) = 7.921. Subtract using unrounded values to obtain
    6.069.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (9, 3) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.108'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 9/(100+3) = 8.738. B gives 100 × 5/(100+8) = 4.63. Subtract using unrounded values to obtain
    -4.108.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (3, 6) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5.824'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 3/(100+6) = 2.83. B gives 100 × 9/(100+4) = 8.654. Subtract using unrounded values to obtain
    5.824.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (1, 2) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.787'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 1/(100+2) = 0.98. B gives 100 × 8/(100+3) = 7.767. Subtract using unrounded values to obtain
    6.787.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (9, 8) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.431'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 9/(100+8) = 8.333. B gives 100 × 5/(100+2) = 4.902. Subtract using unrounded values to obtain
    -3.431.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (6, 7) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.682'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 6/(100+7) = 5.607. B gives 100 × 1/(100+8) = 0.926. Subtract using unrounded values to obtain
    -4.682.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (1, 7) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.556'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 1/(100+7) = 0.935. B gives 100 × 9/(100+6) = 8.491. Subtract using unrounded values to obtain
    7.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (6, 9) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.697'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 6/(100+9) = 5.505. B gives 100 × 5/(100+4) = 4.808. Subtract using unrounded values to obtain
    -0.697.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (4, 1) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.257'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 4/(100+1) = 3.96. B gives 100 × 4/(100+8) = 3.704. Subtract using unrounded values to obtain
    -0.257.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (7, 2) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.053'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 7/(100+2) = 6.863. B gives 100 × 4/(100+5) = 3.81. Subtract using unrounded values to obtain
    -3.053.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (3, 4) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5.939'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 3/(100+4) = 2.885. B gives 100 × 9/(100+2) = 8.824. Subtract using unrounded values to obtain
    5.939.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (3, 1) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.009'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 3/(100+1) = 2.97. B gives 100 × 1/(100+4) = 0.962. Subtract using unrounded values to obtain
    -2.009.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (6, 4) and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.113'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 6/(100+4) = 5.769. B gives 100 × 6/(100+2) = 5.882. Subtract using unrounded values to obtain
    0.113.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (8, 1) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.147'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 8/(100+1) = 7.921. B gives 100 × 4/(100+6) = 3.774. Subtract using unrounded values to obtain
    -4.147.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (5, 8) and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.795'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 5/(100+8) = 4.63. B gives 100 × 2/(100+9) = 1.835. Subtract using unrounded values to obtain
    -2.795.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (9, 4) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.94'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 9/(100+4) = 8.654. B gives 100 × 6/(100+5) = 5.714. Subtract using unrounded values to obtain
    -2.94.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (8, 3) and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.075'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 8/(100+3) = 7.767. B gives 100 × 8/(100+4) = 7.692. Subtract using unrounded values to obtain
    -0.075.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (5, 2) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.894'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 5/(100+2) = 4.902. B gives 100 × 7/(100+3) = 6.796. Subtract using unrounded values to obtain
    1.894.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (1, 8) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.747'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 1/(100+8) = 0.926. B gives 100 × 5/(100+7) = 4.673. Subtract using unrounded values to obtain
    3.747.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (9, 6) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5.549'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 9/(100+6) = 8.491. B gives 100 × 3/(100+2) = 2.941. Subtract using unrounded values to obtain
    -5.549.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (5, 4) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.837'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 5/(100+4) = 4.808. B gives 100 × 1/(100+3) = 0.971. Subtract using unrounded values to obtain
    -3.837.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (4, 8) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.704'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 4/(100+8) = 3.704. B gives 100 × 8/(100+8) = 7.407. Subtract using unrounded values to obtain
    3.704.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (4, 5) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.892'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 4/(100+5) = 3.81. B gives 100 × 1/(100+9) = 0.917. Subtract using unrounded values to obtain
    -2.892.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (9, 2) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.347'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 9/(100+2) = 8.824. B gives 100 × 8/(100+7) = 7.477. Subtract using unrounded values to obtain
    -1.347.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (1, 4) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.922'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 1/(100+4) = 0.962. B gives 100 × 4/(100+3) = 3.883. Subtract using unrounded values to obtain
    2.922.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the present value in thousands of pesos of a single payment in one year, find the signed change from A to B. x = future amount in thousands of pesos. y = effective
    annual interest in percent. A uses (6, 2) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.295'
  explanation: Single-payment present worth. R = 100 × x/(100+y). A gives 100 × 6/(100+2) = 5.882. B gives 100 × 5/(100+9) = 4.587. Subtract using unrounded values to obtain
    -1.295.
  concept: Change across cases
  variant: true
  type: identification
order: 7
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

## Compare cash flows at one date

A fictional project costs ₱10,000 now and returns ₱11,000 exactly one year later with no other cash flows. At an assumed eight percent annual effective comparison rate, divide 11,000 by 1.08. Present value is ₱10,185.19, giving a net present value of about ₱185.19.

The zero-net-value condition is 11,000/(1 + i) = 10,000. Multiplication gives 1 + i = 1.10, so i = 0.10. At twelve percent the present receipt falls to ₱9,821.43. The sign changes because the comparison rate changed. This exercise assumes known receipts and excludes fees, taxes, uncertainty and inflation adjustments.

For payment F received at period n with effective rate i per period, present value P = F/(1+i)^n. Plot payments on a timeline and bring them to the same date before adding.

## Single-payment present worth · discount factor

{{Discount factor|Multiplier that converts a future amount to its current equivalent}}. Find the present value in thousands of pesos of a single payment in one year. x = future amount in thousands of pesos. y = effective annual interest in percent.

With x = 6 and y = 3, the calculation gives `100 × 6/(100+3) = 5.825`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(100+3) = 6.796`. The change attributable to this one input under the stated model is **0.971**.

A nominal quote with multiple compounding periods must be converted to the relevant effective rate. Keep signs consistent.

A project costs 200 pesos now and returns 110 at the end of each of two years. Find NPV at 10% per year to two decimal places.

Discount the first receipt to 110/1.1 = 100. Discount the second to 110/1.1² = 90.90909… Sum present receipts and deduct 200. Adding 220 directly to the initial outflow ignores timing.
