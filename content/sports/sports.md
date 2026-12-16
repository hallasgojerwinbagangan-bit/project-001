---
id: sports
title: Sports · Comparing performance splits
subject: Sports
pillar: academics
summary: Divide total elapsed seconds by the number of completed equal laps. Compare individual splits with that benchmark to identify variation in pacing.
objectives:
- Recover individual lap durations from a running stopwatch.
- Calculate the average lap time in seconds.
formulas:
- name: Average split
  expr: R = 60 × x/y
  when: Find the average lap time in seconds. x = elapsed minutes. y = equal laps.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Split
  definition: Time taken to complete a defined segment.
- term: Elapsed time
  definition: Difference between a start reading and a finish reading.
- term: Average lap time
  definition: Total elapsed time divided by laps completed.
- term: Cumulative time
  definition: Elapsed duration measured from the original start.
- term: Pace
  definition: Time needed to cover a specified distance.
- term: Timing resolution
  definition: Smallest time increment the recording method can display.
worked_problems:
- id: case-1
  problem: Find the average lap time in seconds. Elapsed minutes = 6. Equal laps = 3.
  given: x = 6, y = 3
  required: average lap time in seconds
  steps:
  - Divide total elapsed seconds by the number of completed equal laps. Compare individual splits with that benchmark to identify variation in pacing.
  - x = elapsed minutes. y = equal laps.
  - Substitute into R = 60 × x/y.
  - Calculate R = 60 × 6/3 = 120.
  answer: '120'
  common_mistakes: Average lap time cannot show which lap was slowest. Compare performances only across equal lap lengths.
- id: case-2
  problem: Find the average lap time in seconds. Elapsed minutes = 4. Equal laps = 5.
  given: x = 4, y = 5
  required: average lap time in seconds
  steps:
  - Divide total elapsed seconds by the number of completed equal laps. Compare individual splits with that benchmark to identify variation in pacing.
  - x = elapsed minutes. y = equal laps.
  - Substitute into R = 60 × x/y.
  - Calculate R = 60 × 4/5 = 48.
  - Check against the first case. The signed change is 48 − (120) = -72.
  answer: '48'
  common_mistakes: Average lap time cannot show which lap was slowest. Compare performances only across equal lap lengths.
quiz:
- id: model-1
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 2 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. 60 × 2/2 = 60
  concept: Average split
  variant: true
  choices:
  - A. 60
  - B. 63
  - C. 64
  - D. 4
- id: model-2
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 1 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. 60 × 1/2 = 30
  concept: Average split
  variant: true
  choices:
  - A. 2
  - B. 30
  - C. 90
  - D. 120
- id: model-3
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 2 and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. 60 × 2/3 = 40
  concept: Average split
  variant: true
  choices:
  - A. 40
  - B. 42
  - C. 43
  - D. 44
- id: model-4
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 6 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Average split. R = 60 × x/y. 60 × 6/6 = 60
  concept: Average split
  variant: true
  choices:
  - A. 63
  - B. 64
  - C. 36
  - D. 60
- id: model-5
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 7 and y = 9. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Average split. R = 60 × x/y. 60 × 7/9 = 46.667
  concept: Average split
  variant: true
  choices:
  - A. 48.667
  - B. 77.143
  - C. 60
  - D. 46.667
- id: model-6
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 1 and y = 1. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. 60 × 1/1 = 60
  concept: Average split
  variant: true
  choices:
  - A. 60
  - B. 2
  - C. 63
  - D. 59
- id: model-7
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 5 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. 60 × 5/8 = 37.5
  concept: Average split
  variant: true
  choices:
  - A. 40
  - B. 37.5
  - C. 40.5
  - D. 13
- id: model-8
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 4 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Average split. R = 60 × x/y. 60 × 4/2 = 120
  concept: Average split
  variant: true
  choices:
  - A. 122
  - B. 121
  - C. 120
  - D. 30
- id: model-9
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 7 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Average split. R = 60 × x/y. 60 × 7/2 = 210
  concept: Average split
  variant: true
  choices:
  - A. 209
  - B. 212
  - C. 210
  - D. 17.143
- id: model-10
  difficulty: easy
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. Use x = 5 and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. 60 × 5/4 = 75
  concept: Average split
  variant: true
  choices:
  - A. 75
  - B. 77
  - C. 9
  - D. 79
- id: model-11
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 8. The original x of 10 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Average split. R = 60 × x/y. Correct x to 10 − 2 = 8. Then 60 × 8/8 = 60.
  concept: Average split
  variant: true
  choices:
  - A. 75
  - B. 63
  - C. 62
  - D. 60
- id: model-12
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 3. The original x of 11 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Average split. R = 60 × x/y. Correct x to 11 − 2 = 9. Then 60 × 9/3 = 180.
  concept: Average split
  variant: true
  choices:
  - A. 184
  - B. 12
  - C. 220
  - D. 180
- id: model-13
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 9. The original x of 8 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 8 − 2 = 6. Then 60 × 6/9 = 40.
  concept: Average split
  variant: true
  choices:
  - A. 44
  - B. 40
  - C. 39
  - D. 54
- id: model-14
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 9. The original x of 5 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Average split. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/9 = 20.
  concept: Average split
  variant: true
  choices:
  - A. 21
  - B. 180
  - C. 20
  - D. 23
- id: model-15
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 8. The original x of 3 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 3 − 2 = 1. Then 60 × 1/8 = 7.5.
  concept: Average split
  variant: true
  choices:
  - A. 22.5
  - B. 7.5
  - C. 9.5
  - D. 480
- id: model-16
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 4. The original x of 6 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. Correct x to 6 − 2 = 4. Then 60 × 4/4 = 60.
  concept: Average split
  variant: true
  choices:
  - A. 60
  - B. 8
  - C. 90
  - D. 59
- id: model-17
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 2. The original x of 5 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/2 = 90.
  concept: Average split
  variant: true
  choices:
  - A. 91
  - B. 90
  - C. 5
  - D. 94
- id: model-18
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 4. The original x of 8 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 8 − 2 = 6. Then 60 × 6/4 = 90.
  concept: Average split
  variant: true
  choices:
  - A. 91
  - B. 90
  - C. 40
  - D. 120
- id: model-19
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 1. The original x of 5 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/1 = 180.
  concept: Average split
  variant: true
  choices:
  - A. 180
  - B. 183
  - C. 182
  - D. 179
- id: model-20
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 5. The original x of 8 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Average split. R = 60 × x/y. Correct x to 8 − 2 = 6. Then 60 × 6/5 = 72.
  concept: Average split
  variant: true
  choices:
  - A. 50
  - B. 11
  - C. 71
  - D. 72
- id: model-21
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 7. The original x of 8 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 8 − 2 = 6. Then 60 × 6/7 = 51.429.
  concept: Average split
  variant: true
  choices:
  - A. 68.571
  - B. 51.429
  - C. 54.429
  - D. 70
- id: model-22
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 9. The original x of 3 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. Correct x to 3 − 2 = 1. Then 60 × 1/9 = 6.667.
  concept: Average split
  variant: true
  choices:
  - A. 6.667
  - B. 20
  - C. 8.667
  - D. 5.667
- id: model-23
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 5. The original x of 10 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. Correct x to 10 − 2 = 8. Then 60 × 8/5 = 96.
  concept: Average split
  variant: true
  choices:
  - A. 96
  - B. 100
  - C. 98
  - D. 120
- id: model-24
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 6. The original x of 4 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Average split. R = 60 × x/y. Correct x to 4 − 2 = 2. Then 60 × 2/6 = 20.
  concept: Average split
  variant: true
  choices:
  - A. 40
  - B. 180
  - C. 22
  - D. 20
- id: model-25
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 5. The original x of 9 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Average split. R = 60 × x/y. Correct x to 9 − 2 = 7. Then 60 × 7/5 = 84.
  concept: Average split
  variant: true
  choices:
  - A. 83
  - B. 86
  - C. 85
  - D. 84
- id: model-26
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 1. The original x of 11 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 11 − 2 = 9. Then 60 × 9/1 = 540.
  concept: Average split
  variant: true
  choices:
  - A. 544
  - B. 540
  - C. 539
  - D. 6.667
- id: model-27
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 5. The original x of 6 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Average split. R = 60 × x/y. Correct x to 6 − 2 = 4. Then 60 × 4/5 = 48.
  concept: Average split
  variant: true
  choices:
  - A. 9
  - B. 51
  - C. 48
  - D. 20
- id: model-28
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 9. The original x of 10 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 10 − 2 = 8. Then 60 × 8/9 = 53.333.
  concept: Average split
  variant: true
  choices:
  - A. 56.333
  - B. 53.333
  - C. 57.333
  - D. 66.667
- id: model-29
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 6. The original x of 3 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Average split. R = 60 × x/y. Correct x to 3 − 2 = 1. Then 60 × 1/6 = 10.
  concept: Average split
  variant: true
  choices:
  - A. 10
  - B. 360
  - C. 9
  - D. 12
- id: model-30
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 7. The original x of 11 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Average split. R = 60 × x/y. Correct x to 11 − 2 = 9. Then 60 × 9/7 = 77.143.
  concept: Average split
  variant: true
  choices:
  - A. 16
  - B. 77.143
  - C. 81.143
  - D. 78.143
- id: model-31
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 6. The original x of 5 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Average split. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/6 = 30.
  concept: Average split
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 8. The original x of 11 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: '67.5'
  explanation: Average split. R = 60 × x/y. Correct x to 11 − 2 = 9. Then 60 × 9/8 = 67.5.
  concept: Average split
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 5. The original x of 5 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: '36'
  explanation: Average split. R = 60 × x/y. Correct x to 5 − 2 = 3. Then 60 × 3/5 = 36.
  concept: Average split
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 5. The original x of 11 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: '108'
  explanation: Average split. R = 60 × x/y. Correct x to 11 − 2 = 9. Then 60 × 9/5 = 108.
  concept: Average split
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the average lap time in seconds. x = elapsed minutes. y = equal laps. The recorded y is 3. The original x of 9 was two units too high. Use the corrected x.
    Give the number only, rounded to three decimal places if needed.
  answer: '140'
  explanation: Average split. R = 60 × x/y. Correct x to 9 − 2 = 7. Then 60 × 7/3 = 140.
  concept: Average split
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (7, 7) and B uses (2, 4) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Average split. R = 60 × x/y. A gives 60 × 7/7 = 60. B gives 60 × 2/4 = 30. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (2, 8) and B uses (8, 7) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '53.571'
  explanation: Average split. R = 60 × x/y. A gives 60 × 2/8 = 15. B gives 60 × 8/7 = 68.571. Subtract using unrounded values to obtain 53.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (8, 2) and B uses (5, 9) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-206.667'
  explanation: Average split. R = 60 × x/y. A gives 60 × 8/2 = 240. B gives 60 × 5/9 = 33.333. Subtract using unrounded values to obtain -206.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (3, 7) and B uses (4, 8) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.286'
  explanation: Average split. R = 60 × x/y. A gives 60 × 3/7 = 25.714. B gives 60 × 4/8 = 30. Subtract using unrounded values to obtain 4.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (1, 5) and B uses (4, 9) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14.667'
  explanation: Average split. R = 60 × x/y. A gives 60 × 1/5 = 12. B gives 60 × 4/9 = 26.667. Subtract using unrounded values to obtain 14.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (7, 6) and B uses (6, 1) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '290'
  explanation: Average split. R = 60 × x/y. A gives 60 × 7/6 = 70. B gives 60 × 6/1 = 360. Subtract using unrounded values to obtain 290.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (5, 2) and B uses (8, 6) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-70'
  explanation: Average split. R = 60 × x/y. A gives 60 × 5/2 = 150. B gives 60 × 8/6 = 80. Subtract using unrounded values to obtain -70.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (2, 7) and B uses (1, 7) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.571'
  explanation: Average split. R = 60 × x/y. A gives 60 × 2/7 = 17.143. B gives 60 × 1/7 = 8.571. Subtract using unrounded values to obtain -8.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (4, 3) and B uses (1, 3) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-60'
  explanation: Average split. R = 60 × x/y. A gives 60 × 4/3 = 80. B gives 60 × 1/3 = 20. Subtract using unrounded values to obtain -60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (5, 7) and B uses (3, 3) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17.143'
  explanation: Average split. R = 60 × x/y. A gives 60 × 5/7 = 42.857. B gives 60 × 3/3 = 60. Subtract using unrounded values to obtain 17.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (2, 1) and B uses (4, 1) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '120'
  explanation: Average split. R = 60 × x/y. A gives 60 × 2/1 = 120. B gives 60 × 4/1 = 240. Subtract using unrounded values to obtain 120.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (5, 1) and B uses (8, 4) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-180'
  explanation: Average split. R = 60 × x/y. A gives 60 × 5/1 = 300. B gives 60 × 8/4 = 120. Subtract using unrounded values to obtain -180.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (4, 6) and B uses (7, 1) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '380'
  explanation: Average split. R = 60 × x/y. A gives 60 × 4/6 = 40. B gives 60 × 7/1 = 420. Subtract using unrounded values to obtain 380.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (2, 4) and B uses (8, 1) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '450'
  explanation: Average split. R = 60 × x/y. A gives 60 × 2/4 = 30. B gives 60 × 8/1 = 480. Subtract using unrounded values to obtain 450.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (8, 7) and B uses (2, 9) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-55.238'
  explanation: Average split. R = 60 × x/y. A gives 60 × 8/7 = 68.571. B gives 60 × 2/9 = 13.333. Subtract using unrounded values to obtain -55.238.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (5, 9) and B uses (5, 5) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '26.667'
  explanation: Average split. R = 60 × x/y. A gives 60 × 5/9 = 33.333. B gives 60 × 5/5 = 60. Subtract using unrounded values to obtain 26.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (4, 8) and B uses (7, 8) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22.5'
  explanation: Average split. R = 60 × x/y. A gives 60 × 4/8 = 30. B gives 60 × 7/8 = 52.5. Subtract using unrounded values to obtain 22.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (4, 9) and B uses (4, 7) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.619'
  explanation: Average split. R = 60 × x/y. A gives 60 × 4/9 = 26.667. B gives 60 × 4/7 = 34.286. Subtract using unrounded values to obtain 7.619.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (6, 1) and B uses (3, 8) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-337.5'
  explanation: Average split. R = 60 × x/y. A gives 60 × 6/1 = 360. B gives 60 × 3/8 = 22.5. Subtract using unrounded values to obtain -337.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (8, 6) and B uses (9, 6) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Average split. R = 60 × x/y. A gives 60 × 8/6 = 80. B gives 60 × 9/6 = 90. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (1, 7) and B uses (6, 8) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '36.429'
  explanation: Average split. R = 60 × x/y. A gives 60 × 1/7 = 8.571. B gives 60 × 6/8 = 45. Subtract using unrounded values to obtain 36.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (1, 3) and B uses (8, 3) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '140'
  explanation: Average split. R = 60 × x/y. A gives 60 × 1/3 = 20. B gives 60 × 8/3 = 160. Subtract using unrounded values to obtain 140.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (3, 3) and B uses (2, 5) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-36'
  explanation: Average split. R = 60 × x/y. A gives 60 × 3/3 = 60. B gives 60 × 2/5 = 24. Subtract using unrounded values to obtain -36.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (4, 1) and B uses (5, 6) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-190'
  explanation: Average split. R = 60 × x/y. A gives 60 × 4/1 = 240. B gives 60 × 5/6 = 50. Subtract using unrounded values to obtain -190.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (8, 4) and B uses (2, 2) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-60'
  explanation: Average split. R = 60 × x/y. A gives 60 × 8/4 = 120. B gives 60 × 2/2 = 60. Subtract using unrounded values to obtain -60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (7, 1) and B uses (3, 4) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-375'
  explanation: Average split. R = 60 × x/y. A gives 60 × 7/1 = 420. B gives 60 × 3/4 = 45. Subtract using unrounded values to obtain -375.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (8, 1) and B uses (9, 2) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-210'
  explanation: Average split. R = 60 × x/y. A gives 60 × 8/1 = 480. B gives 60 × 9/2 = 270. Subtract using unrounded values to obtain -210.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (2, 9) and B uses (5, 3) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '86.667'
  explanation: Average split. R = 60 × x/y. A gives 60 × 2/9 = 13.333. B gives 60 × 5/3 = 100. Subtract using unrounded values to obtain 86.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (5, 5) and B uses (1, 4) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-45'
  explanation: Average split. R = 60 × x/y. A gives 60 × 5/5 = 60. B gives 60 × 1/4 = 15. Subtract using unrounded values to obtain -45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the average lap time in seconds, find the signed change from A to B. x = elapsed minutes. y = equal laps. A uses (7, 8) and B uses (9, 4) in (x, y) order. Subtract
    A from B. Give the number only, rounded to three decimal places if needed.
  answer: '82.5'
  explanation: Average split. R = 60 × x/y. A gives 60 × 7/8 = 52.5. B gives 60 × 9/4 = 135. Subtract using unrounded values to obtain 82.5.
  concept: Change across cases
  variant: true
  type: identification
order: 1
track: Sports
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 12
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

## Read cumulative timings at the finish line

A timing sheet shows 1 minute 12 seconds, 2 minutes 23 seconds and 3 minutes 39 seconds. Convert each to seconds before subtraction. The readings become 72, 143 and 219. Lap durations are 72, 143 − 72 = 71, and 219 − 143 = 76 seconds.

The mean is 219/3 = 73 seconds. The last lap took five seconds longer than the second. A coach would need information about distance, timing accuracy and conditions before explaining why. Treating 3 minutes 39 seconds as 3.39 minutes would yield 203.4 seconds, a substantial conversion error.

## Average split · split

{{Split|Time taken to complete a defined segment}}. Find the average lap time in seconds. x = elapsed minutes. y = equal laps.

With x = 6 and y = 3, the calculation gives `60 × 6/3 = 120`. Hold y at 3 and raise x to 7. The result becomes `60 × 7/3 = 140`. The change attributable to this one input under the stated model is **20**.

Average lap time cannot show which lap was slowest. Compare performances only across equal lap lengths.

For a second runner the same three laps take 73 seconds each. The runners have the same total time, but their pacing differs. The first runner’s range is 76 − 71 = five seconds, while the second runner’s range is zero at the displayed precision. A result rounded to whole seconds can conceal smaller differences. Use the recorded precision when describing consistency.
