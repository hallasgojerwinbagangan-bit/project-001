---
id: basic-calculus
title: Basic Calculus · Instantaneous change
subject: STEM
pillar: academics
summary: The difference quotient of a cubic reduces to 3t²+3th+h². Taking the limit as h tends to zero leaves 3t². The linear term adds a constant velocity. Use this model to find the
  velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units.
objectives:
- Explain how instantaneous rate enters the model.
- Calculate the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units.
- Separate an input change from a change in the assumptions.
formulas:
- name: Instantaneous velocity
  expr: R = 3 × x^2+y
  when: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Instantaneous rate
  definition: Limit of an average change over a shrinking interval.
- term: Difference quotient
  definition: Change in output divided by a nonzero change in input.
- term: Chain rule
  definition: Rule multiplying the outer derivative at the inner value by the inner derivative.
worked_problems:
- id: case-1
  problem: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. Time in s = 6. Linear coefficient in m/s = 3.
  given: x = 6, y = 3
  required: velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units
  steps:
  - The difference quotient of a cubic reduces to 3t²+3th+h². Taking the limit as h tends to zero leaves 3t². The linear term adds a constant velocity.
  - x = time in s. y = linear coefficient in m/s.
  - Substitute into R = 3 × x^2+y.
  - Calculate R = 3 × 6^2+3 = 111.
  answer: '111'
  common_mistakes: Substitution into position gives metres. Differentiate first to obtain metres per second.
- id: case-2
  problem: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. Time in s = 4. Linear coefficient in m/s = 5.
  given: x = 4, y = 5
  required: velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units
  steps:
  - The difference quotient of a cubic reduces to 3t²+3th+h². Taking the limit as h tends to zero leaves 3t². The linear term adds a constant velocity.
  - x = time in s. y = linear coefficient in m/s.
  - Substitute into R = 3 × x^2+y.
  - Calculate R = 3 × 4^2+5 = 53.
  - Check against the first case. The signed change is 53 − (111) = -58.
  answer: '53'
  common_mistakes: Substitution into position gives metres. Differentiate first to obtain metres per second.
- id: case-9
  problem: What is the slope of the tangent to f(t)=(2t+1)³ at t=1?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Apply the outer power rule to get 3(2t+1)².
  - Multiply by the inner derivative 2.
  - At t=1, compute 6 × 3².
  answer: '54'
  common_mistakes: Omitting the chain factor gives half the slope.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: What is the slope of the tangent to f(t)=(2t+1)³ at t=1? Give a number only.
  answer: '54'
  explanation: Apply the outer power rule to get 3(2t+1)². Multiply by the inner derivative 2. At t=1, compute 6 × 3². Omitting the chain factor gives half the slope.
  variant: true
  concept: Basic Calculus
- id: model-1
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 9 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 9^2+4 = 247
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 247
  - B. 13
  - C. 250
  - D. 251
- id: model-2
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 6 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 6^2+4 = 112
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 115
  - B. 112
  - C. 114
  - D. 116
- id: model-3
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 2 and y = 9. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 2^2+9 = 21
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 57
  - B. 18
  - C. 21
  - D. 20
- id: model-4
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 4 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 4^2+5 = 53
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 53
  - B. 54
  - C. 56
  - D. 20
- id: model-5
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 1 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 1^2+5 = 8
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 9
  - B. 11
  - C. 8
  - D. 12
- id: model-6
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 8 and y = 6. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 8^2+6 = 198
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 116
  - B. 14
  - C. 198
  - D. 197
- id: model-7
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 5 and y = 7. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 5^2+7 = 82
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 35
  - B. 84
  - C. 152
  - D. 82
- id: model-8
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 2 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 2^2+8 = 20
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 56
  - B. 16
  - C. 20
  - D. 24
- id: model-9
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 7 and y = 7. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 7^2+7 = 154
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 153
  - B. 14
  - C. 156
  - D. 154
- id: model-10
  difficulty: easy
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Use x = 3 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. 3 × 3^2+2 = 29
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 30
  - B. 33
  - C. 29
  - D. 15
- id: model-11
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 7. The original x of 4 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 4 − 2 = 2. Then 3 × 2^2+7 = 19.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 14
  - B. 19
  - C. 9
  - D. 21
- id: model-12
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 1. The original x of 3 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 3 − 2 = 1. Then 3 × 1^2+1 = 4.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 6
  - B. 4
  - C. 1
  - D. 7
- id: model-13
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 9. The original x of 5 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 5 − 2 = 3. Then 3 × 3^2+9 = 36.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 38
  - B. 36
  - C. 246
  - D. 39
- id: model-14
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 6. The original x of 4 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 4 − 2 = 2. Then 3 × 2^2+6 = 18.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 18
  - B. 54
  - C. 17
  - D. 21
- id: model-15
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 1. The original x of 11 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 11 − 2 = 9. Then 3 × 9^2+1 = 244.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 245
  - B. 243
  - C. 244
  - D. 10
- id: model-16
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 7. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 10 − 2 = 8. Then 3 × 8^2+7 = 199.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 201
  - B. 199
  - C. 155
  - D. 200
- id: model-17
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 9. The original x of 9 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 9 − 2 = 7. Then 3 × 7^2+9 = 156.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 16
  - B. 158
  - C. 252
  - D. 156
- id: model-18
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 6. The original x of 7 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 7 − 2 = 5. Then 3 × 5^2+6 = 81.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 153
  - B. 84
  - C. 11
  - D. 81
- id: model-19
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 6. The original x of 8 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 8 − 2 = 6. Then 3 × 6^2+6 = 114.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 12
  - B. 198
  - C. 114
  - D. 116
- id: model-20
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 4. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 10 − 2 = 8. Then 3 × 8^2+4 = 196.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 12
  - B. 32
  - C. 196
  - D. 199
- id: model-21
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 7. The original x of 6 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 6 − 2 = 4. Then 3 × 4^2+7 = 55.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 57
  - B. 11
  - C. 59
  - D. 55
- id: model-22
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 1. The original x of 4 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 4 − 2 = 2. Then 3 × 2^2+1 = 13.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 5
  - B. 49
  - C. 13
  - D. 15
- id: model-23
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 1. The original x of 5 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 5 − 2 = 3. Then 3 × 3^2+1 = 28.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 6
  - B. 28
  - C. 30
  - D. 27
- id: model-24
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 1. The original x of 8 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 8 − 2 = 6. Then 3 × 6^2+1 = 109.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 193
  - B. 113
  - C. 9
  - D. 109
- id: model-25
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 6. The original x of 3 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 3 − 2 = 1. Then 3 × 1^2+6 = 9.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 9
  - B. 12
  - C. 7
  - D. 109
- id: model-26
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 5. The original x of 11 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 11 − 2 = 9. Then 3 × 9^2+5 = 248.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 248
  - B. 249
  - C. 247
  - D. 84
- id: model-27
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 6. The original x of 6 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 6 − 2 = 4. Then 3 × 4^2+6 = 54.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 24
  - B. 112
  - C. 58
  - D. 54
- id: model-28
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 9. The original x of 10 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 10 − 2 = 8. Then 3 × 8^2+9 = 201.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 251
  - B. 204
  - C. 201
  - D. 202
- id: model-29
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 4. The original x of 7 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 7 − 2 = 5. Then 3 × 5^2+4 = 79.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 79
  - B. 78
  - C. 151
  - D. 82
- id: model-30
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 6. The original x of 9 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 9 − 2 = 7. Then 3 × 7^2+6 = 153.
  concept: Instantaneous velocity
  variant: true
  choices:
  - A. 42
  - B. 153
  - C. 152
  - D. 115
- id: model-31
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 4. The original x of 9 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '151'
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 9 − 2 = 7. Then 3 × 7^2+4 = 151.
  concept: Instantaneous velocity
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 7. The original x of 8 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '115'
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 8 − 2 = 6. Then 3 × 6^2+7 = 115.
  concept: Instantaneous velocity
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 9. The original x of 6 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '57'
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 6 − 2 = 4. Then 3 × 4^2+9 = 57.
  concept: Instantaneous velocity
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 5. The original x of 9 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '152'
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 9 − 2 = 7. Then 3 × 7^2+5 = 152.
  concept: Instantaneous velocity
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. The recorded y is 9. The original x of 3 was
    two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Instantaneous velocity. R = 3 × x^2+y. Correct x to 3 − 2 = 1. Then 3 × 1^2+9 = 12.
  concept: Instantaneous velocity
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (4,
    4) and B uses (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 4^2+4 = 52. B gives 3 × 3^2+5 = 32. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (6,
    5) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-106'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 6^2+5 = 113. B gives 3 × 1^2+4 = 7. Subtract using unrounded values to obtain -106.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (4,
    8) and B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 4^2+8 = 56. B gives 3 × 4^2+1 = 49. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (8,
    8) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-149'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 8^2+8 = 200. B gives 3 × 4^2+3 = 51. Subtract using unrounded values to obtain -149.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (4,
    2) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '147'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 4^2+2 = 50. B gives 3 × 8^2+5 = 197. Subtract using unrounded values to obtain 147.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (6,
    8) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-39'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 6^2+8 = 116. B gives 3 × 5^2+2 = 77. Subtract using unrounded values to obtain -39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (5,
    3) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-72'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 5^2+3 = 78. B gives 3 × 1^2+3 = 6. Subtract using unrounded values to obtain -72.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (8,
    1) and B uses (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 8^2+1 = 193. B gives 3 × 8^2+2 = 194. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (2,
    2) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '232'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 2^2+2 = 14. B gives 3 × 9^2+3 = 246. Subtract using unrounded values to obtain 232.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (3,
    4) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '164'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 3^2+4 = 31. B gives 3 × 8^2+3 = 195. Subtract using unrounded values to obtain 164.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (9,
    9) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-236'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 9^2+9 = 252. B gives 3 × 2^2+4 = 16. Subtract using unrounded values to obtain -236.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (9,
    6) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-138'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 9^2+6 = 249. B gives 3 × 6^2+3 = 111. Subtract using unrounded values to obtain -138.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (5,
    5) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '75'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 5^2+5 = 80. B gives 3 × 7^2+8 = 155. Subtract using unrounded values to obtain 75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (3,
    5) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '213'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 3^2+5 = 32. B gives 3 × 9^2+2 = 245. Subtract using unrounded values to obtain 213.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (1,
    4) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '141'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 1^2+4 = 7. B gives 3 × 7^2+1 = 148. Subtract using unrounded values to obtain 141.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (4,
    1) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-34'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 4^2+1 = 49. B gives 3 × 2^2+3 = 15. Subtract using unrounded values to obtain -34.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (4,
    3) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '66'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 4^2+3 = 51. B gives 3 × 6^2+9 = 117. Subtract using unrounded values to obtain 66.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (8,
    5) and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-87'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 8^2+5 = 197. B gives 3 × 6^2+2 = 110. Subtract using unrounded values to obtain -87.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (5,
    2) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-47'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 5^2+2 = 77. B gives 3 × 3^2+3 = 30. Subtract using unrounded values to obtain -47.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (1,
    3) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '143'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 1^2+3 = 6. B gives 3 × 7^2+2 = 149. Subtract using unrounded values to obtain 143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (8,
    2) and B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '56'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 8^2+2 = 194. B gives 3 × 9^2+7 = 250. Subtract using unrounded values to obtain 56.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (9,
    3) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-212'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 9^2+3 = 246. B gives 3 × 3^2+7 = 34. Subtract using unrounded values to obtain -212.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (8,
    3) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-185'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 8^2+3 = 195. B gives 3 × 1^2+7 = 10. Subtract using unrounded values to obtain -185.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (2,
    4) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 2^2+4 = 16. B gives 3 × 1^2+8 = 11. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (6,
    3) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '39'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 6^2+3 = 111. B gives 3 × 7^2+3 = 150. Subtract using unrounded values to obtain 39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (7,
    8) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-71'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 7^2+8 = 155. B gives 3 × 5^2+9 = 84. Subtract using unrounded values to obtain -71.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (9,
    2) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-228'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 9^2+2 = 245. B gives 3 × 2^2+5 = 17. Subtract using unrounded values to obtain -228.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (7,
    1) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-113'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 7^2+1 = 148. B gives 3 × 3^2+8 = 35. Subtract using unrounded values to obtain -113.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (2,
    3) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '68'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 2^2+3 = 15. B gives 3 × 5^2+8 = 83. Subtract using unrounded values to obtain 68.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units, find the signed change from A to B. x = time in s. y = linear coefficient in m/s. A uses (6,
    9) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-41'
  explanation: Instantaneous velocity. R = 3 × x^2+y. A gives 3 × 6^2+9 = 117. B gives 3 × 5^2+1 = 76. Subtract using unrounded values to obtain -41.
  concept: Change across cases
  variant: true
  type: identification
order: 7
track: STEM
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r3
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 25
prerequisites:
- math-functions
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: Editorial build and structural checks only
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Expanded review and checks
---

## How the model works

The difference quotient of a cubic reduces to 3t²+3th+h². Taking the limit as h tends to zero leaves 3t². The linear term adds a constant velocity.

Use **Instantaneous velocity** when the requested quantity is the velocity in m/s at t=x for position s(t)=t³+yt in SI numerical units. x = time in s. y = linear coefficient in m/s. Recall the meaning of {{Instantaneous rate|Limit of an average change over a shrinking interval}} before using the model.

## Reasoning beyond the formula

A difference quotient is the slope joining two points. A finite limiting slope as they approach the same point gives the derivative. At an absolute-value corner the one-sided slopes disagree.

## Compare two decisions

With x = 6 and y = 3, the calculation gives `3 × 6^2+3 = 111`. Hold y at 3 and raise x to 7. The result becomes `3 × 7^2+3 = 150`. The change attributable to this one input under the stated model is **39**. If both inputs vary at once, this comparison no longer isolates x.

## Trap to avoid

Substitution into position gives metres. Differentiate first to obtain metres per second.

## Independent check

Use x = 8 and y = 4, then exchange the two values. Predict whether the result changes before calculating.

- First case gives `3 × 8^2+4 = 196`.
- Exchanged values give `3 × 4^2+8 = 56`.
- The result changes. Keep each value attached to the correct label.

Round once at the end of a calculation. Report the requested unit in written work. For the numerical drills enter the number alone.

## Test the assumption

What is the slope of the tangent to f(t)=(2t+1)³ at t=1?

Before looking at the worked solution, explain why the following distinction matters. Omitting the chain factor gives half the slope.
