---
id: biology-1
title: General Biology 1 · Microscopy and cell size
subject: STEM
pillar: academics
summary: Estimate size by comparing a row of cells with a calibrated field diameter. A larger image on the screen does not make the specimen larger.
objectives:
- Estimate a cell width from a reference printed on the same image.
- Calculate the estimated mean cell width in micrometres.
formulas:
- name: Field calibration
  expr: R = 100 × x/y
  when: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Calibration
  definition: Connecting an image measurement to a known physical distance.
- term: Magnification
  definition: Ratio of image length to actual length in identical units.
- term: Resolution
  definition: Ability to distinguish nearby features as separate.
- term: Scale bar
  definition: Graphic reference indicating a represented distance.
- term: Field of view
  definition: Region visible within an image boundary.
- term: Measurement uncertainty
  definition: Range of plausible error arising from scale and edge interpretation.
worked_problems:
- id: case-1
  problem: Find the estimated mean cell width in micrometres. Field diameter in hundreds of micrometres = 6. Equal cells spanning the diameter end to end = 3.
  given: x = 6, y = 3
  required: estimated mean cell width in micrometres
  steps:
  - Estimate size by comparing a row of cells with a calibrated field diameter. A larger image on the screen does not make the specimen larger.
  - x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end.
  - Substitute into R = 100 × x/y.
  - Calculate R = 100 × 6/3 = 200.
  answer: '200'
  common_mistakes: Gaps, partial cells and tilted specimens bias the estimate. Use a calibrated scale at the selected magnification.
- id: case-2
  problem: Find the estimated mean cell width in micrometres. Field diameter in hundreds of micrometres = 4. Equal cells spanning the diameter end to end = 5.
  given: x = 4, y = 5
  required: estimated mean cell width in micrometres
  steps:
  - Estimate size by comparing a row of cells with a calibrated field diameter. A larger image on the screen does not make the specimen larger.
  - x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end.
  - Substitute into R = 100 × x/y.
  - Calculate R = 100 × 4/5 = 80.
  - Check against the first case. The signed change is 80 − (200) = -120.
  answer: '80'
  common_mistakes: Gaps, partial cells and tilted specimens bias the estimate. Use a calibrated scale at the selected magnification.
- id: case-9
  problem: An image is 36 mm wide at 600 times magnification. What is the real width in micrometres?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Convert the image width to 36,000 micrometres.
  - Magnification is image size divided by real size.
  - Divide 36,000 by 600.
  answer: '60'
  common_mistakes: A resized screenshot can invalidate a printed magnification factor.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: An image is 36 mm wide at 600 times magnification. What is the real width in micrometres? Give a number only.
  answer: '60'
  explanation: Convert the image width to 36,000 micrometres. Magnification is image size divided by real size. Divide 36,000 by 600. A resized screenshot can invalidate a
    printed magnification factor.
  variant: true
  concept: General Biology 1
- id: model-1
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 3 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. 100 × 3/6 = 50
  concept: Field calibration
  variant: true
  choices:
  - A. 49
  - B. 50
  - C. 51
  - D. 83.333
- id: model-2
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 2 and
    y = 9. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Field calibration. R = 100 × x/y. 100 × 2/9 = 22.222
  concept: Field calibration
  variant: true
  choices:
  - A. 21.222
  - B. 26.222
  - C. 22.222
  - D. 23.222
- id: model-3
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 8 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. 100 × 8/6 = 133.333
  concept: Field calibration
  variant: true
  choices:
  - A. 133.333
  - B. 135.333
  - C. 137.333
  - D. 166.667
- id: model-4
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 4 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. 100 × 4/7 = 57.143
  concept: Field calibration
  variant: true
  choices:
  - A. 175
  - B. 57.143
  - C. 28
  - D. 60.143
- id: model-5
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 6 and
    y = 1. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. 100 × 6/1 = 600
  concept: Field calibration
  variant: true
  choices:
  - A. 600
  - B. 603
  - C. 601
  - D. 16.667
- id: model-6
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 2 and
    y = 4. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. 100 × 2/4 = 50
  concept: Field calibration
  variant: true
  choices:
  - A. 50
  - B. 8
  - C. 100
  - D. 51
- id: model-7
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 3 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Field calibration. R = 100 × x/y. 100 × 3/7 = 42.857
  concept: Field calibration
  variant: true
  choices:
  - A. 43.857
  - B. 46.857
  - C. 42.857
  - D. 41.857
- id: model-8
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 6 and
    y = 4. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. 100 × 6/4 = 150
  concept: Field calibration
  variant: true
  choices:
  - A. 150
  - B. 151
  - C. 152
  - D. 10
- id: model-9
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 6 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Field calibration. R = 100 × x/y. 100 × 6/6 = 100
  concept: Field calibration
  variant: true
  choices:
  - A. 36
  - B. 104
  - C. 102
  - D. 100
- id: model-10
  difficulty: easy
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. Use x = 2 and
    y = 5. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. 100 × 2/5 = 40
  concept: Field calibration
  variant: true
  choices:
  - A. 10
  - B. 40
  - C. 41
  - D. 42
- id: model-11
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 7. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. Correct x to 7 − 2 = 5. Then 100 × 5/7 = 71.429.
  concept: Field calibration
  variant: true
  choices:
  - A. 75.429
  - B. 71.429
  - C. 140
  - D. 70.429
- id: model-12
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 6. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. Correct x to 3 − 2 = 1. Then 100 × 1/6 = 16.667.
  concept: Field calibration
  variant: true
  choices:
  - A. 16.667
  - B. 6
  - C. 7
  - D. 19.667
- id: model-13
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 4. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Field calibration. R = 100 × x/y. Correct x to 5 − 2 = 3. Then 100 × 3/4 = 75.
  concept: Field calibration
  variant: true
  choices:
  - A. 74
  - B. 77
  - C. 75
  - D. 7
- id: model-14
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 1. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/1 = 800.
  concept: Field calibration
  variant: true
  choices:
  - A. 800
  - B. 801
  - C. 1000
  - D. 804
- id: model-15
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 2. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Field calibration. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/2 = 400.
  concept: Field calibration
  variant: true
  choices:
  - A. 500
  - B. 25
  - C. 403
  - D. 400
- id: model-16
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 3. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. Correct x to 4 − 2 = 2. Then 100 × 2/3 = 66.667.
  concept: Field calibration
  variant: true
  choices:
  - A. 66.667
  - B. 150
  - C. 5
  - D. 68.667
- id: model-17
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 3. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Field calibration. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/3 = 266.667.
  concept: Field calibration
  variant: true
  choices:
  - A. 11
  - B. 333.333
  - C. 266.667
  - D. 265.667
- id: model-18
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 6. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. Correct x to 7 − 2 = 5. Then 100 × 5/6 = 83.333.
  concept: Field calibration
  variant: true
  choices:
  - A. 83.333
  - B. 84.333
  - C. 87.333
  - D. 86.333
- id: model-19
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 4. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. Correct x to 9 − 2 = 7. Then 100 × 7/4 = 175.
  concept: Field calibration
  variant: true
  choices:
  - A. 174
  - B. 175
  - C. 179
  - D. 177
- id: model-20
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 8. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. Correct x to 3 − 2 = 1. Then 100 × 1/8 = 12.5.
  concept: Field calibration
  variant: true
  choices:
  - A. 12.5
  - B. 14.5
  - C. 15.5
  - D. 8
- id: model-21
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 4. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. Correct x to 7 − 2 = 5. Then 100 × 5/4 = 125.
  concept: Field calibration
  variant: true
  choices:
  - A. 9
  - B. 125
  - C. 126
  - D. 80
- id: model-22
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 9. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Field calibration. R = 100 × x/y. Correct x to 7 − 2 = 5. Then 100 × 5/9 = 55.556.
  concept: Field calibration
  variant: true
  choices:
  - A. 57.556
  - B. 59.556
  - C. 55.556
  - D. 56.556
- id: model-23
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 2. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. Correct x to 4 − 2 = 2. Then 100 × 2/2 = 100.
  concept: Field calibration
  variant: true
  choices:
  - A. 4
  - B. 100
  - C. 99
  - D. 102
- id: model-24
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 6. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. Correct x to 4 − 2 = 2. Then 100 × 2/6 = 33.333.
  concept: Field calibration
  variant: true
  choices:
  - A. 33.333
  - B. 8
  - C. 36.333
  - D. 12
- id: model-25
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 5. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Field calibration. R = 100 × x/y. Correct x to 3 − 2 = 1. Then 100 × 1/5 = 20.
  concept: Field calibration
  variant: true
  choices:
  - A. 21
  - B. 22
  - C. 6
  - D. 20
- id: model-26
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 6. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Field calibration. R = 100 × x/y. Correct x to 9 − 2 = 7. Then 100 × 7/6 = 116.667.
  concept: Field calibration
  variant: true
  choices:
  - A. 116.667
  - B. 42
  - C. 150
  - D. 85.714
- id: model-27
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 9. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Field calibration. R = 100 × x/y. Correct x to 8 − 2 = 6. Then 100 × 6/9 = 66.667.
  concept: Field calibration
  variant: true
  choices:
  - A. 54
  - B. 150
  - C. 66.667
  - D. 65.667
- id: model-28
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 1. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Field calibration. R = 100 × x/y. Correct x to 9 − 2 = 7. Then 100 × 7/1 = 700.
  concept: Field calibration
  variant: true
  choices:
  - A. 7
  - B. 701
  - C. 702
  - D. 700
- id: model-29
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 9. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Field calibration. R = 100 × x/y. Correct x to 11 − 2 = 9. Then 100 × 9/9 = 100.
  concept: Field calibration
  variant: true
  choices:
  - A. 101
  - B. 100
  - C. 104
  - D. 122.222
- id: model-30
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 1. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Field calibration. R = 100 × x/y. Correct x to 5 − 2 = 3. Then 100 × 3/1 = 300.
  concept: Field calibration
  variant: true
  choices:
  - A. 301
  - B. 33.333
  - C. 303
  - D. 300
- id: model-31
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 9. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '88.889'
  explanation: Field calibration. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/9 = 88.889.
  concept: Field calibration
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 9. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '11.111'
  explanation: Field calibration. R = 100 × x/y. Correct x to 3 − 2 = 1. Then 100 × 1/9 = 11.111.
  concept: Field calibration
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 5. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '80'
  explanation: Field calibration. R = 100 × x/y. Correct x to 6 − 2 = 4. Then 100 × 4/5 = 80.
  concept: Field calibration
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 9. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '33.333'
  explanation: Field calibration. R = 100 × x/y. Correct x to 5 − 2 = 3. Then 100 × 3/9 = 33.333.
  concept: Field calibration
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end. The recorded
    y is 4. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '200'
  explanation: Field calibration. R = 100 × x/y. Correct x to 10 − 2 = 8. Then 100 × 8/4 = 200.
  concept: Field calibration
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (4, 2) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-150'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 4/2 = 200. B gives 100 × 3/6 = 50. Subtract using unrounded values to obtain -150.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (5, 8) and B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '104.167'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 5/8 = 62.5. B gives 100 × 5/3 = 166.667. Subtract using unrounded values to obtain 104.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (4, 1) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-350'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 4/1 = 400. B gives 100 × 4/8 = 50. Subtract using unrounded values to obtain -350.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (6, 2) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-250'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 6/2 = 300. B gives 100 × 3/6 = 50. Subtract using unrounded values to obtain -250.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (6, 7) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '364.286'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 6/7 = 85.714. B gives 100 × 9/2 = 450. Subtract using unrounded values to obtain 364.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (2, 7) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '151.429'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 2/7 = 28.571. B gives 100 × 9/5 = 180. Subtract using unrounded values to obtain 151.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (7, 5) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 7/5 = 140. B gives 100 × 1/1 = 100. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (3, 2) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-125'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 3/2 = 150. B gives 100 × 2/8 = 25. Subtract using unrounded values to obtain -125.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (9, 4) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '125'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 9/4 = 225. B gives 100 × 7/2 = 350. Subtract using unrounded values to obtain 125.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (1, 7) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '885.714'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 1/7 = 14.286. B gives 100 × 9/1 = 900. Subtract using unrounded values to obtain 885.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (6, 3) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '300'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 6/3 = 200. B gives 100 × 5/1 = 500. Subtract using unrounded values to obtain 300.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (7, 8) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-50'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 7/8 = 87.5. B gives 100 × 3/8 = 37.5. Subtract using unrounded values to obtain -50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (8, 7) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '35.714'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 8/7 = 114.286. B gives 100 × 9/6 = 150. Subtract using unrounded values to obtain 35.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (2, 1) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-100'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 2/1 = 200. B gives 100 × 8/8 = 100. Subtract using unrounded values to obtain -100.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (5, 3) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-116.667'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 5/3 = 166.667. B gives 100 × 1/2 = 50. Subtract using unrounded values to obtain -116.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (4, 8) and B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '78.571'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 4/8 = 50. B gives 100 × 9/7 = 128.571. Subtract using unrounded values to obtain 78.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (9, 3) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-225'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 9/3 = 300. B gives 100 × 6/8 = 75. Subtract using unrounded values to obtain -225.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (9, 2) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-383.333'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 9/2 = 450. B gives 100 × 4/6 = 66.667. Subtract using unrounded values to obtain -383.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (9, 5) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-80'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 9/5 = 180. B gives 100 × 5/5 = 100. Subtract using unrounded values to obtain -80.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (1, 1) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 1/1 = 100. B gives 100 × 6/5 = 120. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (2, 8) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '19.444'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 2/8 = 25. B gives 100 × 4/9 = 44.444. Subtract using unrounded values to obtain 19.444.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (7, 2) and B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-237.5'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 7/2 = 350. B gives 100 × 9/8 = 112.5. Subtract using unrounded values to obtain -237.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (9, 1) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-822.222'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 9/1 = 900. B gives 100 × 7/9 = 77.778. Subtract using unrounded values to obtain -822.222.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (5, 1) and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-400'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 5/1 = 500. B gives 100 × 7/7 = 100. Subtract using unrounded values to obtain -400.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (3, 8) and B uses (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22.5'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 3/8 = 37.5. B gives 100 × 3/5 = 60. Subtract using unrounded values to obtain 22.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (9, 6) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16.667'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 9/6 = 150. B gives 100 × 4/3 = 133.333. Subtract using unrounded values to obtain -16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (8, 8) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 8/8 = 100. B gives 100 × 8/5 = 160. Subtract using unrounded values to obtain 60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (1, 2) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 1/2 = 50. B gives 100 × 3/3 = 100. Subtract using unrounded values to obtain 50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (9, 7) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-28.571'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 9/7 = 128.571. B gives 100 × 4/4 = 100. Subtract using unrounded values to obtain -28.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the estimated mean cell width in micrometres, find the signed change from A to B. x = field diameter in hundreds of micrometres. y = equal cells spanning the
    diameter end to end. A uses (6, 8) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '158.333'
  explanation: Field calibration. R = 100 × x/y. A gives 100 × 6/8 = 75. B gives 100 × 7/3 = 233.333. Subtract using unrounded values to obtain 158.333.
  concept: Change across cases
  variant: true
  type: identification
order: 8
track: STEM
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 13
prerequisites:
- math-functions
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Read a scale bar after an image is resized

In a textbook micrograph a bar marked 20 micrometers measures 16 mm on paper. A cell on that page spans 36 mm. Its image is 36/16 = 2.25 times the bar’s length. Multiplying by 20 gives a represented width of 45 micrometers. The millimeters cancel before the conversion.

Photocopy the entire image at half size. The printed lengths become 8 and 18 mm, leaving the same ratio. A copied magnification label by itself would no longer describe the resized page. A bar resized separately from the image would also invalidate the comparison. A larger picture cannot restore details missing from the original.

At a larger magnification, the diameter of the visible field usually decreases for the same eyepiece. Enlarging a blurred image cannot restore details absent from the original measurement.

## Field calibration · calibration

{{Calibration|Connecting an image measurement to a known physical distance}}. Find the estimated mean cell width in micrometres. x = field diameter in hundreds of micrometres. y = equal cells spanning the diameter end to end.

With x = 6 and y = 3, the calculation gives `100 × 6/3 = 200`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/3 = 233.333`. The change attributable to this one input under the stated model is **33.333**.

Gaps, partial cells and tilted specimens bias the estimate. Use a calibrated scale at the selected magnification.

An image is 36 mm wide at 600 times magnification. What is the real width in micrometres?

Convert the image width to 36,000 micrometres. Magnification is image size divided by real size. Divide 36,000 by 600. A resized screenshot can invalidate a printed magnification factor.
