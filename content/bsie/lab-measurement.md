---
id: lab-measurement
title: Physics and Chemistry Lab · Measurement agreement
subject: Industrial Engineering
pillar: academics
summary: Subtract a reference from the observation to see direction. Taking the magnitude gives an error size in the original unit. Repeat measurements to examine spread.
objectives:
- Separate average signed error from the spread of repeat measurements.
- Calculate the absolute error in g.
formulas:
- name: Absolute deviation
  expr: R = abs(x-y)
  when: Find the absolute error in g. x = measured reading in g. y = reference reading in g.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Reference value
  definition: Agreed comparison value for evaluating a reading.
- term: Precision
  definition: Agreement among repeated measurements.
- term: Bias
  definition: Systematic departure from a reference value.
- term: Repeatability
  definition: Agreement of repeated results under specified unchanged conditions.
- term: Absolute error
  definition: Magnitude of the difference from an accepted reference.
- term: Resolution
  definition: Smallest displayed or distinguishable change under stated conditions.
worked_problems:
- id: case-1
  problem: Find the absolute error in g. Measured reading in g = 6. Reference reading in g = 3.
  given: x = 6, y = 3
  required: absolute error in g
  steps:
  - Subtract a reference from the observation to see direction. Taking the magnitude gives an error size in the original unit. Repeat measurements to examine spread.
  - x = measured reading in g. y = reference reading in g.
  - Substitute into R = abs(x-y).
  - Calculate R = abs(6-3) = 3.
  answer: '3'
  common_mistakes: A small spread alone does not guarantee accuracy. A biased instrument can give highly repeatable results.
- id: case-2
  problem: Find the absolute error in g. Measured reading in g = 4. Reference reading in g = 5.
  given: x = 4, y = 5
  required: absolute error in g
  steps:
  - Subtract a reference from the observation to see direction. Taking the magnitude gives an error size in the original unit. Repeat measurements to examine spread.
  - x = measured reading in g. y = reference reading in g.
  - Substitute into R = abs(x-y).
  - Calculate R = abs(4-5) = 1.
  - Check against the first case. The signed change is 1 − (3) = -2.
  answer: '1'
  common_mistakes: A small spread alone does not guarantee accuracy. A biased instrument can give highly repeatable results.
- id: case-9
  problem: Three readings are 10.1, 10.2 and 10.3 g for a 10.0 g reference. Find the mean signed bias in grams.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The readings sum to 30.6 g.
  - The mean is 30.6/3 = 10.2 g.
  - Subtract the reference from that mean.
  answer: '0.2'
  common_mistakes: A small range cannot rule out systematic bias.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Three readings are 10.1, 10.2 and 10.3 g for a 10.0 g reference. Find the mean signed bias in grams. Give a number only.
  answer: '0.2'
  explanation: The readings sum to 30.6 g. The mean is 30.6/3 = 10.2 g. Subtract the reference from that mean. A small range cannot rule out systematic bias.
  variant: true
  concept: Physics and Chemistry Lab
- id: model-1
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 3 and y = 4. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). abs(3-4) = 1
  concept: Absolute deviation
  variant: true
  choices:
  - A. 4
  - B. 0
  - C. 1
  - D. 7
- id: model-2
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 8 and y = 2. Give the number only, rounded to three decimal places
    if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). abs(8-2) = 6
  concept: Absolute deviation
  variant: true
  choices:
  - A. 9
  - B. 8
  - C. 5
  - D. 6
- id: model-3
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 8 and y = 5. Give the number only, rounded to three decimal places
    if needed.
  answer: A
  explanation: Absolute deviation. R = abs(x-y). abs(8-5) = 3
  concept: Absolute deviation
  variant: true
  choices:
  - A. 3
  - B. 7
  - C. 2
  - D. 40
- id: model-4
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 4 and y = 4. Give the number only, rounded to three decimal places
    if needed.
  answer: A
  explanation: Absolute deviation. R = abs(x-y). abs(4-4) = 0
  concept: Absolute deviation
  variant: true
  choices:
  - A. 0
  - B. 3
  - C. 4
  - D. 8
- id: model-5
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 2 and y = 5. Give the number only, rounded to three decimal places
    if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). abs(2-5) = 3
  concept: Absolute deviation
  variant: true
  choices:
  - A. 2
  - B. 6
  - C. 5
  - D. 3
- id: model-6
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 4 and y = 1. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). abs(4-1) = 3
  concept: Absolute deviation
  variant: true
  choices:
  - A. 2
  - B. 5
  - C. 3
  - D. 4
- id: model-7
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 6 and y = 3. Give the number only, rounded to three decimal places
    if needed.
  answer: B
  explanation: Absolute deviation. R = abs(x-y). abs(6-3) = 3
  concept: Absolute deviation
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 7
  - D. 6
- id: model-8
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 4 and y = 6. Give the number only, rounded to three decimal places
    if needed.
  answer: A
  explanation: Absolute deviation. R = abs(x-y). abs(4-6) = 2
  concept: Absolute deviation
  variant: true
  choices:
  - A. 2
  - B. 1
  - C. 24
  - D. 5
- id: model-9
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 3 and y = 7. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). abs(3-7) = 4
  concept: Absolute deviation
  variant: true
  choices:
  - A. 3
  - B. 21
  - C. 4
  - D. 10
- id: model-10
  difficulty: easy
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. Use x = 7 and y = 6. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). abs(7-6) = 1
  concept: Absolute deviation
  variant: true
  choices:
  - A. 5
  - B. 42
  - C. 1
  - D. 2
- id: model-11
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 7. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). Correct x to 6 − 2 = 4. Then abs(4-7) = 3.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 1
  - B. 7
  - C. 3
  - D. 4
- id: model-12
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 2. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). Correct x to 4 − 2 = 2. Then abs(2-2) = 0.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 2
  - B. 4
  - C. 0
  - D. -1
- id: model-13
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 3. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). Correct x to 9 − 2 = 7. Then abs(7-3) = 4.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 5
  - B. 6
  - C. 10
  - D. 4
- id: model-14
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 9. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Absolute deviation. R = abs(x-y). Correct x to 5 − 2 = 3. Then abs(3-9) = 6.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 5
  - D. 27
- id: model-15
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 6. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). Correct x to 10 − 2 = 8. Then abs(8-6) = 2.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 4
  - B. 1
  - C. 14
  - D. 2
- id: model-16
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 2. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Absolute deviation. R = abs(x-y). Correct x to 11 − 2 = 9. Then abs(9-2) = 7.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 9
  - B. 7
  - C. 10
  - D. 8
- id: model-17
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 8. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). Correct x to 9 − 2 = 7. Then abs(7-8) = 1.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 2
  - B. 5
  - C. 1
  - D. 4
- id: model-18
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 8. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). Correct x to 10 − 2 = 8. Then abs(8-8) = 0.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 1
  - B. 16
  - C. 2
  - D. 0
- id: model-19
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 4. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). Correct x to 7 − 2 = 5. Then abs(5-4) = 1.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 4
  - B. 9
  - C. 20
  - D. 1
- id: model-20
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 3. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Absolute deviation. R = abs(x-y). Correct x to 10 − 2 = 8. Then abs(8-3) = 5.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 4
  - B. 5
  - C. 7
  - D. 11
- id: model-21
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 7. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Absolute deviation. R = abs(x-y). Correct x to 8 − 2 = 6. Then abs(6-7) = 1.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 1
  - B. 5
  - C. 4
  - D. 13
- id: model-22
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 2. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Absolute deviation. R = abs(x-y). Correct x to 8 − 2 = 6. Then abs(6-2) = 4.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 6
  - B. 4
  - C. 8
  - D. 12
- id: model-23
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 4. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Absolute deviation. R = abs(x-y). Correct x to 3 − 2 = 1. Then abs(1-4) = 3.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 1
  - B. 3
  - C. 4
  - D. 7
- id: model-24
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 4. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Absolute deviation. R = abs(x-y). Correct x to 9 − 2 = 7. Then abs(7-4) = 3.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 3
  - B. 28
  - C. 4
  - D. 11
- id: model-25
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 9. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). Correct x to 8 − 2 = 6. Then abs(6-9) = 3.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 15
  - B. 4
  - C. 3
  - D. 54
- id: model-26
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 1. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). Correct x to 10 − 2 = 8. Then abs(8-1) = 7.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 8
  - B. 6
  - C. 10
  - D. 7
- id: model-27
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 5. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Absolute deviation. R = abs(x-y). Correct x to 8 − 2 = 6. Then abs(6-5) = 1.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 1
  - B. 2
  - C. 30
  - D. 0
- id: model-28
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 8. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Absolute deviation. R = abs(x-y). Correct x to 4 − 2 = 2. Then abs(2-8) = 6.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 5
  - B. 16
  - C. 4
  - D. 6
- id: model-29
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 9. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Absolute deviation. R = abs(x-y). Correct x to 7 − 2 = 5. Then abs(5-9) = 4.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 6
  - B. 45
  - C. 4
  - D. 3
- id: model-30
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 6. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Absolute deviation. R = abs(x-y). Correct x to 4 − 2 = 2. Then abs(2-6) = 4.
  concept: Absolute deviation
  variant: true
  choices:
  - A. 5
  - B. 4
  - C. 3
  - D. 7
- id: model-31
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 4. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Absolute deviation. R = abs(x-y). Correct x to 8 − 2 = 6. Then abs(6-4) = 2.
  concept: Absolute deviation
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 4. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Absolute deviation. R = abs(x-y). Correct x to 4 − 2 = 2. Then abs(2-4) = 2.
  concept: Absolute deviation
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 7. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Absolute deviation. R = abs(x-y). Correct x to 4 − 2 = 2. Then abs(2-7) = 5.
  concept: Absolute deviation
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 4. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Absolute deviation. R = abs(x-y). Correct x to 11 − 2 = 9. Then abs(9-4) = 5.
  concept: Absolute deviation
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the absolute error in g. x = measured reading in g. y = reference reading in g. The recorded y is 6. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Absolute deviation. R = abs(x-y). Correct x to 7 − 2 = 5. Then abs(5-6) = 1.
  concept: Absolute deviation
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (1, 5) and B uses (2, 9) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(1-5) = 4. B gives abs(2-9) = 7. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (3, 5) and B uses (5, 8) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(3-5) = 2. B gives abs(5-8) = 3. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (5, 1) and B uses (4, 2) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(5-1) = 4. B gives abs(4-2) = 2. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (3, 8) and B uses (8, 7) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(3-8) = 5. B gives abs(8-7) = 1. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (4, 9) and B uses (1, 8) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(4-9) = 5. B gives abs(1-8) = 7. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (4, 8) and B uses (3, 4) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(4-8) = 4. B gives abs(3-4) = 1. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (6, 8) and B uses (3, 6) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(6-8) = 2. B gives abs(3-6) = 3. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (5, 5) and B uses (3, 4) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(5-5) = 0. B gives abs(3-4) = 1. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (5, 2) and B uses (2, 3) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(5-2) = 3. B gives abs(2-3) = 1. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (9, 3) and B uses (9, 8) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(9-3) = 6. B gives abs(9-8) = 1. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (5, 7) and B uses (3, 4) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(5-7) = 2. B gives abs(3-4) = 1. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (7, 9) and B uses (1, 7) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(7-9) = 2. B gives abs(1-7) = 6. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (4, 3) and B uses (5, 3) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(4-3) = 1. B gives abs(5-3) = 2. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (2, 9) and B uses (9, 1) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(2-9) = 7. B gives abs(9-1) = 8. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (5, 8) and B uses (1, 3) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(5-8) = 3. B gives abs(1-3) = 2. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (4, 2) and B uses (8, 9) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(4-2) = 2. B gives abs(8-9) = 1. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (8, 7) and B uses (9, 9) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(8-7) = 1. B gives abs(9-9) = 0. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (1, 8) and B uses (1, 1) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(1-8) = 7. B gives abs(1-1) = 0. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (9, 5) and B uses (7, 1) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(9-5) = 4. B gives abs(7-1) = 6. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (3, 6) and B uses (3, 4) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(3-6) = 3. B gives abs(3-4) = 1. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (6, 6) and B uses (8, 4) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(6-6) = 0. B gives abs(8-4) = 4. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (2, 3) and B uses (9, 7) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(2-3) = 1. B gives abs(9-7) = 2. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (9, 8) and B uses (8, 2) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(9-8) = 1. B gives abs(8-2) = 6. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (7, 5) and B uses (1, 2) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(7-5) = 2. B gives abs(1-2) = 1. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (1, 7) and B uses (1, 6) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(1-7) = 6. B gives abs(1-6) = 5. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (5, 3) and B uses (3, 4) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(5-3) = 2. B gives abs(3-4) = 1. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (9, 1) and B uses (2, 1) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(9-1) = 8. B gives abs(2-1) = 1. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (1, 3) and B uses (7, 2) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(1-3) = 2. B gives abs(7-2) = 5. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (8, 9) and B uses (7, 7) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(8-9) = 1. B gives abs(7-7) = 0. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the absolute error in g, find the signed change from A to B. x = measured reading in g. y = reference reading in g. A uses (9, 9) and B uses (1, 9) in (x, y)
    order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Absolute deviation. R = abs(x-y). A gives abs(9-9) = 0. B gives abs(1-9) = 8. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
order: 20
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
- physical-science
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

## Repeated readings can agree and still miss a reference

A reference length is 50.00 mm. A fictional instrument returns 50.18, 50.20 and 50.22 mm. The mean is 50.20 mm. Mean minus reference gives +0.20 mm. The observed range is only 50.22 − 50.18 = 0.04 mm.

The readings are tightly grouped relative to their displacement from the reference. More repeats may refine the mean without removing a systematic offset. Inspect the reference uncertainty and measurement conditions before claiming a cause. State whether the reported error is signed or absolute. An absolute error of 0.20 mm does not say which direction needs investigation.

Compute mean reading minus reference to estimate signed bias. A positive result indicates readings tend high in this sample. Record instrument resolution and measurement conditions before drawing conclusions.

## Absolute deviation · reference value

{{Reference value|Agreed comparison value for evaluating a reading}}. Find the absolute error in g. x = measured reading in g. y = reference reading in g.

With x = 6 and y = 3, the calculation gives `abs(6-3) = 3`. Hold y at 3 and raise x to 7. The result becomes `abs(7-3) = 4`. The change attributable to this one input under the stated model is **1**.

A small spread alone does not guarantee accuracy. A biased instrument can give highly repeatable results.

Three readings are 10.1, 10.2 and 10.3 g for a 10.0 g reference. Find the mean signed bias in grams.

The readings sum to 30.6 g. The mean is 30.6/3 = 10.2 g. Subtract the reference from that mean. A small range cannot rule out systematic bias.
