---
id: physics-engineers
title: Physics for Engineers · Shaft output models
subject: Industrial Engineering
pillar: academics
summary: Rotational work equals torque times angular displacement for constant aligned torque. Dividing by elapsed time gives the product of torque and angular speed.
objectives:
- Convert angular speed before using torque to estimate mechanical power.
- Calculate the mechanical power in W for aligned rotation.
formulas:
- name: Rotational power
  expr: R = x × y
  when: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s.
key_terms:
- term: Angular speed
  definition: Magnitude of the rate of angular displacement.
- term: Torque
  definition: Turning moment about a specified axis.
- term: Efficiency
  definition: Useful output power divided by input power.
- term: Rotational work
  definition: Torque integrated over angular displacement.
- term: Radian
  definition: Angle subtending an arc equal in length to the radius.
- term: Input power
  definition: Energy supplied per unit time at the chosen system boundary.
worked_problems:
- id: case-1
  problem: Find the mechanical power in W for aligned rotation. Constant torque in N m = 6. Angular speed in rad/s = 3.
  given: x = 6, y = 3
  required: mechanical power in W for aligned rotation
  steps:
  - Rotational work equals torque times angular displacement for constant aligned torque. Dividing by elapsed time gives the product of torque and angular speed.
  - x = constant torque in N m. y = angular speed in rad/s.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: Convert revolutions per minute to radians per second before using this model.
- id: case-2
  problem: Find the mechanical power in W for aligned rotation. Constant torque in N m = 4. Angular speed in rad/s = 5.
  given: x = 4, y = 5
  required: mechanical power in W for aligned rotation
  steps:
  - Rotational work equals torque times angular displacement for constant aligned torque. Dividing by elapsed time gives the product of torque and angular speed.
  - x = constant torque in N m. y = angular speed in rad/s.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: Convert revolutions per minute to radians per second before using this model.
- id: case-9
  problem: An ideal model takes 240 W input and delivers 18 N m at 10 rad/s. Find efficiency as a percent.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Output is 18 × 10 = 180 W.
  - Form output divided by input, 180/240 = 0.75.
  - Multiply by 100.
  answer: '75'
  common_mistakes: Check that the model does not create energy.
legacy_item_ids:
  derived-quiz-medium-3dq4cd: derived-quiz-medium-1qvtwd9
  derived-quiz-medium-1oucg7z: derived-quiz-medium-melypr
  derived-quiz-hard-8rsbpu: derived-quiz-hard-16nidv6
  derived-practice-easy-1ucw3o4: derived-practice-easy-3q5hx0
  derived-practice-medium-1ucw3o4: derived-practice-medium-3q5hx0
  derived-practice-hard-1ucw3o4: derived-practice-hard-3q5hx0
  derived-spot-easy-ydtix9: derived-spot-easy-1fiedf1
  derived-spot-medium-1dg6xl6: derived-spot-medium-z4fawa
  derived-spot-hard-16h82zr: derived-spot-hard-ga1nrb
  derived-quiz-medium-1tspun2: derived-quiz-medium-1rg4g3i
  derived-quiz-medium-11pmtqv: derived-quiz-medium-23w35j
  derived-quiz-hard-ksxabt: derived-quiz-hard-mz5kkp
  derived-practice-easy-1p2faik: derived-practice-easy-e4fsd8
  derived-practice-medium-1p2faik: derived-practice-medium-e4fsd8
  derived-practice-hard-1p2faik: derived-practice-hard-e4fsd8
  derived-spot-easy-ng7gf9: derived-spot-easy-1emn5mt
  derived-spot-medium-11935mq: derived-spot-medium-2ppy8y
  derived-spot-hard-k34jan: derived-spot-hard-1uqmxov
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: An ideal model takes 240 W input and delivers 18 N m at 10 rad/s. Find efficiency as a percent. Give a number only.
  answer: '75'
  explanation: Output is 18 × 10 = 180 W. Form output divided by input, 180/240 = 0.75. Multiply by 100. Check that the model does not create energy.
  variant: true
  concept: Physics for Engineers
- id: model-1
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 6 and y = 8. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. 6 × 8 = 48
  concept: Rotational power
  variant: true
  choices:
  - A. 52
  - B. 47
  - C. 48
  - D. 64
- id: model-2
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 3 and y = 7. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. 3 × 7 = 21
  concept: Rotational power
  variant: true
  choices:
  - A. 22
  - B. 20
  - C. 21
  - D. 10
- id: model-3
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 1 and y = 4. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. 1 × 4 = 4
  concept: Rotational power
  variant: true
  choices:
  - A. 8
  - B. 12
  - C. 4
  - D. 7
- id: model-4
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 7 and y = 4. Choose the best answer. Round
    to three decimal places if needed.
  answer: B
  explanation: Rotational power. R = x × y. 7 × 4 = 28
  concept: Rotational power
  variant: true
  choices:
  - A. 36
  - B. 28
  - C. 11
  - D. 31
- id: model-5
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 3 and y = 4. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. 3 × 4 = 12
  concept: Rotational power
  variant: true
  choices:
  - A. 14
  - B. 20
  - C. 12
  - D. 15
- id: model-6
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 5 and y = 8. Choose the best answer. Round
    to three decimal places if needed.
  answer: B
  explanation: Rotational power. R = x × y. 5 × 8 = 40
  concept: Rotational power
  variant: true
  choices:
  - A. 42
  - B. 40
  - C. 41
  - D. 43
- id: model-7
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 6 and y = 3. Choose the best answer. Round
    to three decimal places if needed.
  answer: A
  explanation: Rotational power. R = x × y. 6 × 3 = 18
  concept: Rotational power
  variant: true
  choices:
  - A. 18
  - B. 17
  - C. 24
  - D. 21
- id: model-8
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 2 and y = 5. Choose the best answer. Round
    to three decimal places if needed.
  answer: D
  explanation: Rotational power. R = x × y. 2 × 5 = 10
  concept: Rotational power
  variant: true
  choices:
  - A. 11
  - B. 14
  - C. 20
  - D. 10
- id: model-9
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 1 and y = 2. Choose the best answer. Round
    to three decimal places if needed.
  answer: A
  explanation: Rotational power. R = x × y. 1 × 2 = 2
  concept: Rotational power
  variant: true
  choices:
  - A. 2
  - B. 4
  - C. 1
  - D. 5
- id: model-10
  difficulty: easy
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. Use x = 8 and y = 1. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. 8 × 1 = 8
  concept: Rotational power
  variant: true
  choices:
  - A. 11
  - B. 10
  - C. 8
  - D. 9
- id: model-11
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 2. The original x of 10 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Rotational power. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 2 = 16.
  concept: Rotational power
  variant: true
  choices:
  - A. 20
  - B. 10
  - C. 18
  - D. 16
- id: model-12
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 8. The original x of 11 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 8 = 72.
  concept: Rotational power
  variant: true
  choices:
  - A. 75
  - B. 73
  - C. 72
  - D. 76
- id: model-13
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 7. The original x of 9 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Rotational power. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 7 = 49.
  concept: Rotational power
  variant: true
  choices:
  - A. 53
  - B. 63
  - C. 52
  - D. 49
- id: model-14
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 8. The original x of 9 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 8 = 56.
  concept: Rotational power
  variant: true
  choices:
  - A. 57
  - B. 60
  - C. 56
  - D. 55
- id: model-15
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 7. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 7 = 7.
  concept: Rotational power
  variant: true
  choices:
  - A. 9
  - B. 8
  - C. 7
  - D. 21
- id: model-16
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 4. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 4 = 24.
  concept: Rotational power
  variant: true
  choices:
  - A. 25
  - B. 23
  - C. 24
  - D. 28
- id: model-17
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 7. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Rotational power. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Rotational power
  variant: true
  choices:
  - A. 44
  - B. 42
  - C. 13
  - D. 46
- id: model-18
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 3. The original x of 11 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 3 = 27.
  concept: Rotational power
  variant: true
  choices:
  - A. 28
  - B. 12
  - C. 27
  - D. 33
- id: model-19
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 8. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Rotational power. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 8 = 24.
  concept: Rotational power
  variant: true
  choices:
  - A. 23
  - B. 24
  - C. 28
  - D. 27
- id: model-20
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 9. The original x of 10 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 9 = 72.
  concept: Rotational power
  variant: true
  choices:
  - A. 74
  - B. 75
  - C. 72
  - D. 73
- id: model-21
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 3. The original x of 9 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 3 = 21.
  concept: Rotational power
  variant: true
  choices:
  - A. 23
  - B. 10
  - C. 21
  - D. 22
- id: model-22
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 3. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 3 = 6.
  concept: Rotational power
  variant: true
  choices:
  - A. 7
  - B. 5
  - C. 6
  - D. 10
- id: model-23
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 3. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Rotational power. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 3 = 12.
  concept: Rotational power
  variant: true
  choices:
  - A. 12
  - B. 18
  - C. 14
  - D. 16
- id: model-24
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 8. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 8 = 16.
  concept: Rotational power
  variant: true
  choices:
  - A. 20
  - B. 15
  - C. 16
  - D. 32
- id: model-25
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 2. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Rotational power
  variant: true
  choices:
  - A. 13
  - B. 12
  - C. 10
  - D. 7
- id: model-26
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 1. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Rotational power. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 1 = 3.
  concept: Rotational power
  variant: true
  choices:
  - A. 5
  - B. 6
  - C. 7
  - D. 3
- id: model-27
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 4. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 4 = 20.
  concept: Rotational power
  variant: true
  choices:
  - A. 23
  - B. 19
  - C. 20
  - D. 22
- id: model-28
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 1. The original x of 11 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Rotational power. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 1 = 9.
  concept: Rotational power
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 9
  - D. 10
- id: model-29
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 4. The original x of 11 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Rotational power. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 4 = 36.
  concept: Rotational power
  variant: true
  choices:
  - A. 36
  - B. 44
  - C. 40
  - D. 39
- id: model-30
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 1. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Rotational power. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 1 = 6.
  concept: Rotational power
  variant: true
  choices:
  - A. 10
  - B. 8
  - C. 9
  - D. 6
- id: model-31
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 8. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '64'
  explanation: Rotational power. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 8 = 64.
  concept: Rotational power
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 5. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Rotational power. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 5 = 20.
  concept: Rotational power
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 3. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Rotational power. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 3 = 3.
  concept: Rotational power
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 1. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Rotational power. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 1 = 1.
  concept: Rotational power
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s. The recorded y is 7. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '28'
  explanation: Rotational power. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 7 = 28.
  concept: Rotational power
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (5, 1) and
    B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Rotational power. R = x × y. A gives 5 × 1 = 5. B gives 4 × 4 = 16. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (9, 7) and
    B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-55'
  explanation: Rotational power. R = x × y. A gives 9 × 7 = 63. B gives 1 × 8 = 8. Subtract using unrounded values to obtain -55.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (8, 4) and
    B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22'
  explanation: Rotational power. R = x × y. A gives 8 × 4 = 32. B gives 9 × 6 = 54. Subtract using unrounded values to obtain 22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (7, 5) and
    B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '13'
  explanation: Rotational power. R = x × y. A gives 7 × 5 = 35. B gives 8 × 6 = 48. Subtract using unrounded values to obtain 13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (8, 5) and
    B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-33'
  explanation: Rotational power. R = x × y. A gives 8 × 5 = 40. B gives 7 × 1 = 7. Subtract using unrounded values to obtain -33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (5, 3) and
    B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Rotational power. R = x × y. A gives 5 × 3 = 15. B gives 2 × 1 = 2. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (3, 9) and
    B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Rotational power. R = x × y. A gives 3 × 9 = 27. B gives 4 × 8 = 32. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (5, 5) and
    B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Rotational power. R = x × y. A gives 5 × 5 = 25. B gives 6 × 6 = 36. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (9, 9) and
    B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-57'
  explanation: Rotational power. R = x × y. A gives 9 × 9 = 81. B gives 4 × 6 = 24. Subtract using unrounded values to obtain -57.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (3, 3) and
    B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Rotational power. R = x × y. A gives 3 × 3 = 9. B gives 8 × 3 = 24. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (2, 9) and
    B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Rotational power. R = x × y. A gives 2 × 9 = 18. B gives 5 × 6 = 30. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (2, 2) and
    B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44'
  explanation: Rotational power. R = x × y. A gives 2 × 2 = 4. B gives 6 × 8 = 48. Subtract using unrounded values to obtain 44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (6, 9) and
    B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-46'
  explanation: Rotational power. R = x × y. A gives 6 × 9 = 54. B gives 2 × 4 = 8. Subtract using unrounded values to obtain -46.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (4, 4) and
    B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Rotational power. R = x × y. A gives 4 × 4 = 16. B gives 4 × 2 = 8. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (1, 8) and
    B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '48'
  explanation: Rotational power. R = x × y. A gives 1 × 8 = 8. B gives 8 × 7 = 56. Subtract using unrounded values to obtain 48.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (9, 6) and
    B uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-42'
  explanation: Rotational power. R = x × y. A gives 9 × 6 = 54. B gives 6 × 2 = 12. Subtract using unrounded values to obtain -42.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (8, 6) and
    B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-36'
  explanation: Rotational power. R = x × y. A gives 8 × 6 = 48. B gives 2 × 6 = 12. Subtract using unrounded values to obtain -36.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (7, 1) and
    B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28'
  explanation: Rotational power. R = x × y. A gives 7 × 1 = 7. B gives 5 × 7 = 35. Subtract using unrounded values to obtain 28.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (2, 1) and
    B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '61'
  explanation: Rotational power. R = x × y. A gives 2 × 1 = 2. B gives 7 × 9 = 63. Subtract using unrounded values to obtain 61.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (4, 8) and
    B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Rotational power. R = x × y. A gives 4 × 8 = 32. B gives 4 × 9 = 36. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (6, 6) and
    B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22'
  explanation: Rotational power. R = x × y. A gives 6 × 6 = 36. B gives 2 × 7 = 14. Subtract using unrounded values to obtain -22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (4, 6) and
    B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Rotational power. R = x × y. A gives 4 × 6 = 24. B gives 9 × 2 = 18. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (8, 3) and
    B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '21'
  explanation: Rotational power. R = x × y. A gives 8 × 3 = 24. B gives 9 × 5 = 45. Subtract using unrounded values to obtain 21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (5, 6) and
    B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-25'
  explanation: Rotational power. R = x × y. A gives 5 × 6 = 30. B gives 1 × 5 = 5. Subtract using unrounded values to obtain -25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (4, 1) and
    B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26'
  explanation: Rotational power. R = x × y. A gives 4 × 1 = 4. B gives 6 × 5 = 30. Subtract using unrounded values to obtain 26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (2, 4) and
    B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Rotational power. R = x × y. A gives 2 × 4 = 8. B gives 3 × 6 = 18. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (4, 2) and
    B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Rotational power. R = x × y. A gives 4 × 2 = 8. B gives 3 × 2 = 6. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (8, 7) and
    B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-47'
  explanation: Rotational power. R = x × y. A gives 8 × 7 = 56. B gives 1 × 9 = 9. Subtract using unrounded values to obtain -47.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (6, 2) and
    B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '33'
  explanation: Rotational power. R = x × y. A gives 6 × 2 = 12. B gives 5 × 9 = 45. Subtract using unrounded values to obtain 33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the mechanical power in W for aligned rotation, find the signed change from A to B. x = constant torque in N m. y = angular speed in rad/s. A uses (2, 6) and
    B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Rotational power. R = x × y. A gives 2 × 6 = 12. B gives 7 × 6 = 42. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
order: 3
track: BSIE
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: CHED CMO 96 s. 2017
semester: Flexible review
minutes: 12
prerequisites:
- physics-torque-rotation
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

## A rotating shaft reports revolutions per minute

A data sheet lists 300 revolutions per minute and steady torque of 4 N m in the direction of motion. Divide by sixty to obtain five revolutions per second. Each revolution spans 2π radians, giving 10π radians per second. Mechanical power is 4 × 10π = 40π W, about 125.7 W.

The same result follows from work per turn. A constant torque of four transfers 8π joules per revolution. Five turns per second transfer 40π joules per second. If the stated input is 160 W, output divided by input is about 0.785. This describes the given operating point. Torque and angular speed must come from the same observation.

If speed is specified in revolutions per minute, multiply by 2π/60 for radians per second. A rate of 60 revolutions per minute is one revolution per second, or 2π radians per second.

## Rotational power · angular speed

{{Angular speed|Magnitude of the rate of angular displacement}}. Find the mechanical power in W for aligned rotation. x = constant torque in N m. y = angular speed in rad/s.

Convert revolutions per minute to radians per second before using this model.

An ideal model takes 240 W input and delivers 18 N m at 10 rad/s. Find efficiency as a percent.

Output is 18 × 10 = 180 W. Form output divided by input, 180/240 = 0.75. Multiply by 100. Check that the model does not create energy.
