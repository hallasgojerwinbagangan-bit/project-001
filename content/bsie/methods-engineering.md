---
id: methods-engineering
title: Methods Engineering · Standard time
subject: Industrial Engineering
pillar: academics
summary: Normal time excludes allowances. When allowances occupy a fraction of standard time, the remaining fraction must equal normal time divided by standard time.
objectives:
- Derive standard time when an allowance is defined as a share of the entire cycle.
- Calculate the standard minutes per unit.
formulas:
- name: Standard time
  expr: R = 100 × x/(100-y)
  when: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Normal time
  definition: Observed task time adjusted for the selected performance rating.
- term: Performance rating
  definition: Factor relating observed pace to the selected reference pace.
- term: Allowance
  definition: Time provision for specified needs and interruptions.
- term: Observed time
  definition: Recorded duration before rating adjustments.
- term: Element
  definition: Recognizable portion of a task timed separately.
- term: Standard time
  definition: Time assigned to a defined method under declared performance and allowance conventions.
worked_problems:
- id: case-1
  problem: Find the standard minutes per unit. Normal minutes per unit = 6. Allowance as a percentage of standard time = 3.
  given: x = 6, y = 3
  required: standard minutes per unit
  steps:
  - Normal time excludes allowances. When allowances occupy a fraction of standard time, the remaining fraction must equal normal time divided by standard time.
  - x = normal minutes per unit. y = allowance as a percentage of standard time.
  - Substitute into R = 100 × x/(100-y).
  - Calculate R = 100 × 6/(100-3) = 6.186.
  answer: '6.186'
  common_mistakes: An allowance quoted as a fraction of normal time uses multiplication by one plus the fraction. Check the denominator first.
- id: case-2
  problem: Find the standard minutes per unit. Normal minutes per unit = 4. Allowance as a percentage of standard time = 5.
  given: x = 4, y = 5
  required: standard minutes per unit
  steps:
  - Normal time excludes allowances. When allowances occupy a fraction of standard time, the remaining fraction must equal normal time divided by standard time.
  - x = normal minutes per unit. y = allowance as a percentage of standard time.
  - Substitute into R = 100 × x/(100-y).
  - Calculate R = 100 × 4/(100-5) = 4.211.
  - Check against the first case. The signed change is 4.211 − (6.186) = -1.975.
  answer: '4.211'
  common_mistakes: An allowance quoted as a fraction of normal time uses multiplication by one plus the fraction. Check the denominator first.
- id: case-9
  problem: An observed job takes 5 minutes at 120% rating. Allowances are 20% of standard time. Find the standard time in minutes.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Multiply observed time by 1.20 to obtain 6 normal minutes.
  - Normal time is 80% of standard time.
  - Divide 6 by 0.8.
  answer: '7.5'
  common_mistakes: Multiplying by 1.20 again uses the wrong allowance basis.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: An observed job takes 5 minutes at 120% rating. Allowances are 20% of standard time. Find the standard time in minutes. Give a number only.
  answer: '7.5'
  explanation: Multiply observed time by 1.20 to obtain 6 normal minutes. Normal time is 80% of standard time. Divide 6 by 0.8. Multiplying by 1.20 again uses the wrong allowance
    basis.
  variant: true
  concept: Methods Engineering
- id: model-1
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 3 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). 100 × 3/(100-3) = 3.093
  concept: Standard time
  variant: true
  choices:
  - A. 5.093
  - B. 3.093
  - C. 2.093
  - D. 5.155
- id: model-2
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 5 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Standard time. R = 100 × x/(100-y). 100 × 5/(100-2) = 5.102
  concept: Standard time
  variant: true
  choices:
  - A. 7.102
  - B. 4.102
  - C. 5.102
  - D. 8.102
- id: model-3
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 4 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). 100 × 4/(100-8) = 4.348
  concept: Standard time
  variant: true
  choices:
  - A. 3.348
  - B. 4.348
  - C. 8.333
  - D. 32
- id: model-4
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 4 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). 100 × 4/(100-2) = 4.082
  concept: Standard time
  variant: true
  choices:
  - A. 7.082
  - B. 4.082
  - C. 8.082
  - D. 3.082
- id: model-5
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 6 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). 100 × 6/(100-5) = 6.316
  concept: Standard time
  variant: true
  choices:
  - A. 7.316
  - B. 6.316
  - C. 30
  - D. 5.316
- id: model-6
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 1 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Standard time. R = 100 × x/(100-y). 100 × 1/(100-4) = 1.042
  concept: Standard time
  variant: true
  choices:
  - A. 4.04
  - B. 5
  - C. 4.042
  - D. 1.042
- id: model-7
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 1 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). 100 × 1/(100-8) = 1.087
  concept: Standard time
  variant: true
  choices:
  - A. 1.087
  - B. 3.087
  - C. 2.087
  - D. 8.081
- id: model-8
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 2 and y = 1. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Standard time. R = 100 × x/(100-y). 100 × 2/(100-1) = 2.02
  concept: Standard time
  variant: true
  choices:
  - A. 3.02
  - B. 4.04
  - C. 2.02
  - D. 5.02
- id: model-9
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 5 and y = 3. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). 100 × 5/(100-3) = 5.155
  concept: Standard time
  variant: true
  choices:
  - A. 5.155
  - B. 8.155
  - C. 8
  - D. 7.216
- id: model-10
  difficulty: easy
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. Use x = 9 and y = 6. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Standard time. R = 100 × x/(100-y). 100 × 9/(100-6) = 9.574
  concept: Standard time
  variant: true
  choices:
  - A. 6.593
  - B. 8.574
  - C. 13.574
  - D. 9.574
- id: model-11
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 1. The original x of 6 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 6 − 2 = 4. Then 100 × 4/(100-1) = 4.04.
  concept: Standard time
  variant: true
  choices:
  - A. 1.042
  - B. 5.04
  - C. 4.04
  - D. 5
- id: model-12
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 3. The original x of 6 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 6 − 2 = 4. Then 100 × 4/(100-3) = 4.124.
  concept: Standard time
  variant: true
  choices:
  - A. 7.124
  - B. 4.124
  - C. 12
  - D. 3.124
- id: model-13
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 1. The original x of 7 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 7 − 2 = 5. Then 100 × 5/(100-1) = 5.051.
  concept: Standard time
  variant: true
  choices:
  - A. 6.051
  - B. 5.051
  - C. 7.071
  - D. 9.051
- id: model-14
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 9. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 3 − 2 = 1. Then 100 × 1/(100-9) = 1.099.
  concept: Standard time
  variant: true
  choices:
  - A. 9
  - B. 5.099
  - C. 1.099
  - D. 3.099
- id: model-15
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 9. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 10 − 2 = 8. Then 100 × 8/(100-9) = 8.791.
  concept: Standard time
  variant: true
  choices:
  - A. 8.791
  - B. 7.791
  - C. 12.791
  - D. 10.791
- id: model-16
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 5. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 5 − 2 = 3. Then 100 × 3/(100-5) = 3.158.
  concept: Standard time
  variant: true
  choices:
  - A. 7.158
  - B. 6.158
  - C. 3.158
  - D. 15
- id: model-17
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 9. The original x of 8 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 8 − 2 = 6. Then 100 × 6/(100-9) = 6.593.
  concept: Standard time
  variant: true
  choices:
  - A. 10.593
  - B. 5.593
  - C. 8.593
  - D. 6.593
- id: model-18
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 6. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 3 − 2 = 1. Then 100 × 1/(100-6) = 1.064.
  concept: Standard time
  variant: true
  choices:
  - A. 1.064
  - B. 4.064
  - C. 0.064
  - D. 6.061
- id: model-19
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 1. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 9 − 2 = 7. Then 100 × 7/(100-1) = 7.071.
  concept: Standard time
  variant: true
  choices:
  - A. 6.071
  - B. 7.071
  - C. 10.071
  - D. 8.071
- id: model-20
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 2. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 5 − 2 = 3. Then 100 × 3/(100-2) = 3.061.
  concept: Standard time
  variant: true
  choices:
  - A. 3.061
  - B. 5
  - C. 6.061
  - D. 7.061
- id: model-21
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 3. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 11 − 2 = 9. Then 100 × 9/(100-3) = 9.278.
  concept: Standard time
  variant: true
  choices:
  - A. 9.278
  - B. 11.34
  - C. 12
  - D. 3.297
- id: model-22
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 6. The original x of 6 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 6 − 2 = 4. Then 100 × 4/(100-6) = 4.255.
  concept: Standard time
  variant: true
  choices:
  - A. 6.383
  - B. 6.25
  - C. 8.255
  - D. 4.255
- id: model-23
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 1. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 10 − 2 = 8. Then 100 × 8/(100-1) = 8.081.
  concept: Standard time
  variant: true
  choices:
  - A. 10.081
  - B. 9
  - C. 8
  - D. 8.081
- id: model-24
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 1. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 3 − 2 = 1. Then 100 × 1/(100-1) = 1.01.
  concept: Standard time
  variant: true
  choices:
  - A. 2.01
  - B. 2
  - C. 1
  - D. 1.01
- id: model-25
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 8. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 11 − 2 = 9. Then 100 × 9/(100-8) = 9.783.
  concept: Standard time
  variant: true
  choices:
  - A. 9.783
  - B. 12.783
  - C. 10.783
  - D. 17
- id: model-26
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 9. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 9 − 2 = 7. Then 100 × 7/(100-9) = 7.692.
  concept: Standard time
  variant: true
  choices:
  - A. 9.89
  - B. 9.677
  - C. 7.692
  - D. 6.692
- id: model-27
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 3. The original x of 8 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 8 − 2 = 6. Then 100 × 6/(100-3) = 6.186.
  concept: Standard time
  variant: true
  choices:
  - A. 8.247
  - B. 18
  - C. 3.191
  - D. 6.186
- id: model-28
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 4. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 9 − 2 = 7. Then 100 × 7/(100-4) = 7.292.
  concept: Standard time
  variant: true
  choices:
  - A. 7.292
  - B. 9.292
  - C. 9.375
  - D. 11.292
- id: model-29
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 2. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 10 − 2 = 8. Then 100 × 8/(100-2) = 8.163.
  concept: Standard time
  variant: true
  choices:
  - A. 11.163
  - B. 8.163
  - C. 10
  - D. 16
- id: model-30
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 2. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 3 − 2 = 1. Then 100 × 1/(100-2) = 1.02.
  concept: Standard time
  variant: true
  choices:
  - A. 3
  - B. 2.02
  - C. 1.02
  - D. 0.02
- id: model-31
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 4. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '9.375'
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 11 − 2 = 9. Then 100 × 9/(100-4) = 9.375.
  concept: Standard time
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 6. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '8.511'
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 10 − 2 = 8. Then 100 × 8/(100-6) = 8.511.
  concept: Standard time
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 8. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '7.609'
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 9 − 2 = 7. Then 100 × 7/(100-8) = 7.609.
  concept: Standard time
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 2. The original x of 4 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2.041'
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 4 − 2 = 2. Then 100 × 2/(100-2) = 2.041.
  concept: Standard time
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time. The recorded y is 8. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '8.696'
  explanation: Standard time. R = 100 × x/(100-y). Correct x to 10 − 2 = 8. Then 100 × 8/(100-8) = 8.696.
  concept: Standard time
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (7, 5)
    and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.049'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 7/(100-5) = 7.368. B gives 100 × 5/(100-6) = 5.319. Subtract using unrounded values to obtain -2.049.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (9, 2)
    and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.973'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 9/(100-2) = 9.184. B gives 100 × 4/(100-5) = 4.211. Subtract using unrounded values to obtain -4.973.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (9, 7)
    and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.617'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 9/(100-7) = 9.677. B gives 100 × 6/(100-1) = 6.061. Subtract using unrounded values to obtain -3.617.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (3, 4)
    and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.927'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 3/(100-4) = 3.125. B gives 100 × 2/(100-9) = 2.198. Subtract using unrounded values to obtain -0.927.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (2, 5)
    and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.074'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 2/(100-5) = 2.105. B gives 100 × 1/(100-3) = 1.031. Subtract using unrounded values to obtain -1.074.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (1, 7)
    and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.141'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 1/(100-7) = 1.075. B gives 100 × 7/(100-3) = 7.216. Subtract using unrounded values to obtain 6.141.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (2, 3)
    and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.146'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 2/(100-3) = 2.062. B gives 100 × 5/(100-4) = 5.208. Subtract using unrounded values to obtain 3.146.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (5, 9)
    and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.952'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 5/(100-9) = 5.495. B gives 100 × 7/(100-6) = 7.447. Subtract using unrounded values to obtain 1.952.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (8, 5)
    and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.12'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 8/(100-5) = 8.421. B gives 100 × 4/(100-7) = 4.301. Subtract using unrounded values to obtain -4.12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (6, 8)
    and B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.399'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 6/(100-8) = 6.522. B gives 100 × 6/(100-2) = 6.122. Subtract using unrounded values to obtain -0.399.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (3, 8)
    and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.987'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 3/(100-8) = 3.261. B gives 100 × 8/(100-3) = 8.247. Subtract using unrounded values to obtain 4.987.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (7, 2)
    and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.459'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 7/(100-2) = 7.143. B gives 100 × 8/(100-7) = 8.602. Subtract using unrounded values to obtain 1.459.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (3, 6)
    and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.204'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 3/(100-6) = 3.191. B gives 100 × 4/(100-9) = 4.396. Subtract using unrounded values to obtain 1.204.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (5, 6)
    and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.056'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 5/(100-6) = 5.319. B gives 100 × 5/(100-5) = 5.263. Subtract using unrounded values to obtain -0.056.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (4, 5)
    and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.241'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 4/(100-5) = 4.211. B gives 100 × 6/(100-7) = 6.452. Subtract using unrounded values to obtain 2.241.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (6, 1)
    and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.626'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 6/(100-1) = 6.061. B gives 100 × 5/(100-8) = 5.435. Subtract using unrounded values to obtain -0.626.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (2, 9)
    and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.833'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 2/(100-9) = 2.198. B gives 100 × 3/(100-1) = 3.03. Subtract using unrounded values to obtain 0.833.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (1, 3)
    and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.266'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 1/(100-3) = 1.031. B gives 100 × 3/(100-9) = 3.297. Subtract using unrounded values to obtain 2.266.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (7, 3)
    and B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.966'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 7/(100-3) = 7.216. B gives 100 × 6/(100-4) = 6.25. Subtract using unrounded values to obtain -0.966.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (5, 4)
    and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.125'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 5/(100-4) = 5.208. B gives 100 × 8/(100-4) = 8.333. Subtract using unrounded values to obtain 3.125.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (7, 6)
    and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.394'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 7/(100-6) = 7.447. B gives 100 × 1/(100-5) = 1.053. Subtract using unrounded values to obtain -6.394.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (4, 7)
    and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5.589'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 4/(100-7) = 4.301. B gives 100 × 9/(100-9) = 9.89. Subtract using unrounded values to obtain 5.589.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (6, 2)
    and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.039'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 6/(100-2) = 6.122. B gives 100 × 2/(100-4) = 2.083. Subtract using unrounded values to obtain -4.039.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (8, 3)
    and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.864'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 8/(100-3) = 8.247. B gives 100 × 6/(100-6) = 6.383. Subtract using unrounded values to obtain -1.864.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (8, 7)
    and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6.474'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 8/(100-7) = 8.602. B gives 100 × 2/(100-6) = 2.128. Subtract using unrounded values to obtain -6.474.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (4, 9)
    and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.981'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 4/(100-9) = 4.396. B gives 100 × 5/(100-7) = 5.376. Subtract using unrounded values to obtain 0.981.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (5, 5)
    and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.037'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 5/(100-5) = 5.263. B gives 100 × 3/(100-7) = 3.226. Subtract using unrounded values to obtain -2.037.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (6, 7)
    and B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4.301'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 6/(100-7) = 6.452. B gives 100 × 2/(100-7) = 2.151. Subtract using unrounded values to obtain -4.301.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (5, 8)
    and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.039'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 5/(100-8) = 5.435. B gives 100 × 9/(100-5) = 9.474. Subtract using unrounded values to obtain 4.039.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the standard minutes per unit, find the signed change from A to B. x = normal minutes per unit. y = allowance as a percentage of standard time. A uses (3, 1)
    and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.497'
  explanation: Standard time. R = 100 × x/(100-y). A gives 100 × 3/(100-1) = 3.03. B gives 100 × 7/(100-7) = 7.527. Subtract using unrounded values to obtain 4.497.
  concept: Change across cases
  variant: true
  type: identification
order: 17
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

## Which time does the allowance refer to?

A task averages 4.8 minutes at an observed performance rating of 110 percent. Under a multiplicative rating convention, normal time is 4.8 × 1.10 = 5.28 minutes. Suppose a stated allowance occupies twelve percent of standard time S. The productive portion is 0.88S, which must equal 5.28.

Divide by 0.88 to obtain S = six minutes. If the policy instead added twelve percent of normal time, the result would be 5.28 × 1.12 = 5.9136 minutes. Both calculations follow their own definitions. Check the allowance base before comparing studies, and document the method, work conditions and rating rationale.

Multiply observed time by a rating written as a decimal. For an allowance a expressed as a fraction of standard time, divide the resulting normal time by 1−a. Record the basis of a before comparing estimates.

## Standard time · normal time

{{Normal time|Observed task time adjusted for the selected performance rating}}. Find the standard minutes per unit. x = normal minutes per unit. y = allowance as a percentage of standard time.

With x = 6 and y = 3, the calculation gives `100 × 6/(100-3) = 6.186`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(100-3) = 7.216`. The change attributable to this one input under the stated model is **1.031**.

An allowance quoted as a fraction of normal time uses multiplication by one plus the fraction. Check the denominator first.

An observed job takes 5 minutes at 120% rating. Allowances are 20% of standard time. Find the standard time in minutes.

Multiply observed time by 1.20 to obtain 6 normal minutes. Normal time is 80% of standard time. Divide 6 by 0.8. Multiplying by 1.20 again uses the wrong allowance basis.
