---
id: empowerment-tech
title: Empowerment Technologies · Planning a publication
subject: Technical-Vocational
pillar: academics
summary: A page request sends bytes for each uncached resource. Add transferred sizes and distinguish the first visit from a cached visit.
objectives:
- Estimate an initial page transfer and a later optional download separately.
- Calculate the uncompressed total in MB excluding overhead.
formulas:
- name: Transfer budget
  expr: R = x × y
  when: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each.
key_terms:
- term: Payload
  definition: Content bytes carried by a transfer.
- term: Bandwidth
  definition: Data capacity per unit time.
- term: Latency
  definition: Delay before a requested exchange produces a response.
- term: Throughput
  definition: Data actually transferred per unit time.
- term: Cache
  definition: Reusable stored copy of a resource.
- term: Lazy loading
  definition: Deferring a resource request until the user needs it.
worked_problems:
- id: case-1
  problem: Find the uncompressed total in MB excluding overhead. Number of media files = 6. Size in decimal MB each = 3.
  given: x = 6, y = 3
  required: uncompressed total in MB excluding overhead
  steps:
  - A page request sends bytes for each uncached resource. Add transferred sizes and distinguish the first visit from a cached visit.
  - x = number of media files. y = size in decimal MB each.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: A megabyte represents eight megabits. Network overhead and variable rates affect actual transfer time.
- id: case-2
  problem: Find the uncompressed total in MB excluding overhead. Number of media files = 4. Size in decimal MB each = 5.
  given: x = 4, y = 5
  required: uncompressed total in MB excluding overhead
  steps:
  - A page request sends bytes for each uncached resource. Add transferred sizes and distinguish the first visit from a cached visit.
  - x = number of media files. y = size in decimal MB each.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: A megabyte represents eight megabits. Network overhead and variable rates affect actual transfer time.
- id: case-9
  problem: A page transfers 1.5 decimal MB over a constant 3 megabit/s connection. Estimate seconds ignoring overhead.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Multiply 1.5 MB by eight bits per byte.
  - The payload is 12 megabits.
  - Divide 12 by 3.
  answer: '4'
  common_mistakes: Real loading can also include request delays.
legacy_item_ids:
  derived-quiz-medium-18gajd6: derived-quiz-medium-1bfo3ii
  derived-quiz-medium-1qwszqi: derived-quiz-medium-e2biga
  derived-quiz-hard-1scayer: derived-quiz-hard-jfazub
  derived-practice-easy-1ojqqa1: derived-practice-easy-lm3vih
  derived-practice-medium-1ojqqa1: derived-practice-medium-lm3vih
  derived-practice-hard-1ojqqa1: derived-practice-hard-lm3vih
  derived-spot-easy-1s5qcco: derived-spot-easy-1vmh8o
  derived-spot-medium-oinqmn: derived-spot-medium-10mfkun
  derived-spot-hard-5f9bnq: derived-spot-hard-15x6qdi
  derived-quiz-medium-14hh3e1: derived-quiz-medium-17wwzop
  derived-quiz-medium-1qqbvki: derived-quiz-medium-q1uej6
  derived-quiz-hard-1ksvz2s: derived-quiz-hard-fj9x3o
  derived-practice-easy-vag975: derived-practice-easy-1f6dcsx
  derived-practice-medium-vag975: derived-practice-medium-1f6dcsx
  derived-practice-hard-vag975: derived-practice-hard-1f6dcsx
  derived-spot-easy-231wxs: derived-spot-easy-1bzhyf4
  derived-spot-medium-krch7r: derived-spot-medium-1b52mqv
  derived-spot-hard-bmt1zi: derived-spot-hard-1fjhyoe
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A page transfers 1.5 decimal MB over a constant 3 megabit/s connection. Estimate seconds ignoring overhead. Give a number only.
  answer: '4'
  explanation: Multiply 1.5 MB by eight bits per byte. The payload is 12 megabits. Divide 12 by 3. Real loading can also include request delays.
  variant: true
  concept: Empowerment Technologies
- id: model-1
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 9 and y = 5. Choose the best answer. Round
    to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. 9 × 5 = 45
  concept: Transfer budget
  variant: true
  choices:
  - A. 44
  - B. 45
  - C. 48
  - D. 14
- id: model-2
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 2 and y = 6. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. 2 × 6 = 12
  concept: Transfer budget
  variant: true
  choices:
  - A. 11
  - B. 24
  - C. 12
  - D. 15
- id: model-3
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 5 and y = 3. Choose the best answer. Round
    to three decimal places if needed.
  answer: A
  explanation: Transfer budget. R = x × y. 5 × 3 = 15
  concept: Transfer budget
  variant: true
  choices:
  - A. 15
  - B. 17
  - C. 8
  - D. 19
- id: model-4
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 7 and y = 9. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. 7 × 9 = 63
  concept: Transfer budget
  variant: true
  choices:
  - A. 64
  - B. 62
  - C. 63
  - D. 66
- id: model-5
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 7 and y = 4. Choose the best answer. Round
    to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. 7 × 4 = 28
  concept: Transfer budget
  variant: true
  choices:
  - A. 36
  - B. 31
  - C. 28
  - D. 29
- id: model-6
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 9 and y = 9. Choose the best answer. Round
    to three decimal places if needed.
  answer: A
  explanation: Transfer budget. R = x × y. 9 × 9 = 81
  concept: Transfer budget
  variant: true
  choices:
  - A. 81
  - B. 80
  - C. 85
  - D. 18
- id: model-7
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 1 and y = 8. Choose the best answer. Round
    to three decimal places if needed.
  answer: A
  explanation: Transfer budget. R = x × y. 1 × 8 = 8
  concept: Transfer budget
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 24
  - D. 12
- id: model-8
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 6 and y = 2. Choose the best answer. Round
    to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. 6 × 2 = 12
  concept: Transfer budget
  variant: true
  choices:
  - A. 14
  - B. 12
  - C. 15
  - D. 13
- id: model-9
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 4 and y = 6. Choose the best answer. Round
    to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. 4 × 6 = 24
  concept: Transfer budget
  variant: true
  choices:
  - A. 25
  - B. 24
  - C. 26
  - D. 27
- id: model-10
  difficulty: easy
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. Use x = 3 and y = 1. Choose the best answer. Round
    to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. 3 × 1 = 3
  concept: Transfer budget
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 6
  - D. 5
- id: model-11
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 8. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 8 = 24.
  concept: Transfer budget
  variant: true
  choices:
  - A. 23
  - B. 11
  - C. 24
  - D. 40
- id: model-12
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 1. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Transfer budget. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 1 = 5.
  concept: Transfer budget
  variant: true
  choices:
  - A. 5
  - B. 8
  - C. 7
  - D. 6
- id: model-13
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 1. The original x of 11 was two
    units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 1 = 9.
  concept: Transfer budget
  variant: true
  choices:
  - A. 8
  - B. 10
  - C. 9
  - D. 12
- id: model-14
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 1. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 1 = 6.
  concept: Transfer budget
  variant: true
  choices:
  - A. 7
  - B. 5
  - C. 6
  - D. 9
- id: model-15
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 8. The original x of 11 was two
    units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 8 = 72.
  concept: Transfer budget
  variant: true
  choices:
  - A. 76
  - B. 71
  - C. 72
  - D. 88
- id: model-16
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 5. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 5 = 30.
  concept: Transfer budget
  variant: true
  choices:
  - A. 29
  - B. 31
  - C. 30
  - D. 11
- id: model-17
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 5. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 5 = 10.
  concept: Transfer budget
  variant: true
  choices:
  - A. 9
  - B. 13
  - C. 10
  - D. 20
- id: model-18
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 7. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 7 = 7.
  concept: Transfer budget
  variant: true
  choices:
  - A. 10
  - B. 7
  - C. 8
  - D. 11
- id: model-19
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 1. The original x of 9 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 1 = 7.
  concept: Transfer budget
  variant: true
  choices:
  - A. 10
  - B. 7
  - C. 8
  - D. 9
- id: model-20
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 1. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 1 = 1.
  concept: Transfer budget
  variant: true
  choices:
  - A. 4
  - B. 1
  - C. 2
  - D. 0
- id: model-21
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 3. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 3 = 12.
  concept: Transfer budget
  variant: true
  choices:
  - A. 14
  - B. 16
  - C. 12
  - D. 11
- id: model-22
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 3. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 3 = 3.
  concept: Transfer budget
  variant: true
  choices:
  - A. 2
  - B. 9
  - C. 3
  - D. 7
- id: model-23
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 4. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Transfer budget. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 4 = 8.
  concept: Transfer budget
  variant: true
  choices:
  - A. 12
  - B. 6
  - C. 11
  - D. 8
- id: model-24
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 1. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Transfer budget. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 1 = 4.
  concept: Transfer budget
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 4
  - D. 3
- id: model-25
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 7. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Transfer budget. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Transfer budget
  variant: true
  choices:
  - A. 41
  - B. 46
  - C. 56
  - D. 42
- id: model-26
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 1. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Transfer budget. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Transfer budget
  variant: true
  choices:
  - A. 2
  - B. 6
  - C. 1
  - D. 5
- id: model-27
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 2. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Transfer budget. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Transfer budget
  variant: true
  choices:
  - A. 11
  - B. 10
  - C. 9
  - D. 12
- id: model-28
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 9. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Transfer budget. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 9 = 9.
  concept: Transfer budget
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 27
  - D. 9
- id: model-29
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 9. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Transfer budget. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 9 = 27.
  concept: Transfer budget
  variant: true
  choices:
  - A. 45
  - B. 28
  - C. 30
  - D. 27
- id: model-30
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 6. The original x of 10 was two
    units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Transfer budget. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 6 = 48.
  concept: Transfer budget
  variant: true
  choices:
  - A. 48
  - B. 50
  - C. 14
  - D. 49
- id: model-31
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 8. The original x of 4 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Transfer budget. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 8 = 16.
  concept: Transfer budget
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 4. The original x of 8 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Transfer budget. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 4 = 24.
  concept: Transfer budget
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 5. The original x of 5 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Transfer budget. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 5 = 15.
  concept: Transfer budget
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 2. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Transfer budget. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 2 = 16.
  concept: Transfer budget
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each. The recorded y is 5. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Transfer budget. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 5 = 5.
  concept: Transfer budget
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (5, 8) and
    B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Transfer budget. R = x × y. A gives 5 × 8 = 40. B gives 7 × 7 = 49. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (1, 4) and
    B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Transfer budget. R = x × y. A gives 1 × 4 = 4. B gives 8 × 3 = 24. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (2, 7) and
    B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '13'
  explanation: Transfer budget. R = x × y. A gives 2 × 7 = 14. B gives 9 × 3 = 27. Subtract using unrounded values to obtain 13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (6, 3) and
    B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Transfer budget. R = x × y. A gives 6 × 3 = 18. B gives 9 × 5 = 45. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (5, 7) and
    B uses (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-31'
  explanation: Transfer budget. R = x × y. A gives 5 × 7 = 35. B gives 2 × 2 = 4. Subtract using unrounded values to obtain -31.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (4, 4) and
    B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Transfer budget. R = x × y. A gives 4 × 4 = 16. B gives 4 × 8 = 32. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (7, 6) and
    B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Transfer budget. R = x × y. A gives 7 × 6 = 42. B gives 4 × 9 = 36. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (8, 4) and
    B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22'
  explanation: Transfer budget. R = x × y. A gives 8 × 4 = 32. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (9, 7) and
    B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-43'
  explanation: Transfer budget. R = x × y. A gives 9 × 7 = 63. B gives 4 × 5 = 20. Subtract using unrounded values to obtain -43.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (5, 9) and
    B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-27'
  explanation: Transfer budget. R = x × y. A gives 5 × 9 = 45. B gives 9 × 2 = 18. Subtract using unrounded values to obtain -27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (7, 2) and
    B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22'
  explanation: Transfer budget. R = x × y. A gives 7 × 2 = 14. B gives 9 × 4 = 36. Subtract using unrounded values to obtain 22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (8, 9) and
    B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Transfer budget. R = x × y. A gives 8 × 9 = 72. B gives 8 × 8 = 64. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (5, 6) and
    B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Transfer budget. R = x × y. A gives 5 × 6 = 30. B gives 5 × 4 = 20. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (7, 7) and
    B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-47'
  explanation: Transfer budget. R = x × y. A gives 7 × 7 = 49. B gives 1 × 2 = 2. Subtract using unrounded values to obtain -47.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (8, 3) and
    B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Transfer budget. R = x × y. A gives 8 × 3 = 24. B gives 7 × 5 = 35. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (9, 3) and
    B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18'
  explanation: Transfer budget. R = x × y. A gives 9 × 3 = 27. B gives 3 × 3 = 9. Subtract using unrounded values to obtain -18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (3, 6) and
    B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Transfer budget. R = x × y. A gives 3 × 6 = 18. B gives 1 × 6 = 6. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (2, 2) and
    B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Transfer budget. R = x × y. A gives 2 × 2 = 4. B gives 3 × 2 = 6. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (4, 8) and
    B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22'
  explanation: Transfer budget. R = x × y. A gives 4 × 8 = 32. B gives 9 × 6 = 54. Subtract using unrounded values to obtain 22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (4, 9) and
    B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Transfer budget. R = x × y. A gives 4 × 9 = 36. B gives 2 × 3 = 6. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (6, 9) and
    B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-36'
  explanation: Transfer budget. R = x × y. A gives 6 × 9 = 54. B gives 2 × 9 = 18. Subtract using unrounded values to obtain -36.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (4, 5) and
    B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Transfer budget. R = x × y. A gives 4 × 5 = 20. B gives 5 × 5 = 25. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (9, 2) and
    B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Transfer budget. R = x × y. A gives 9 × 2 = 18. B gives 4 × 7 = 28. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (9, 4) and
    B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Transfer budget. R = x × y. A gives 9 × 4 = 36. B gives 6 × 8 = 48. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (8, 8) and
    B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-56'
  explanation: Transfer budget. R = x × y. A gives 8 × 8 = 64. B gives 4 × 2 = 8. Subtract using unrounded values to obtain -56.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (5, 4) and
    B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Transfer budget. R = x × y. A gives 5 × 4 = 20. B gives 8 × 1 = 8. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (1, 2) and
    B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Transfer budget. R = x × y. A gives 1 × 2 = 2. B gives 3 × 4 = 12. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (7, 5) and
    B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Transfer budget. R = x × y. A gives 7 × 5 = 35. B gives 6 × 6 = 36. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (3, 3) and
    B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '47'
  explanation: Transfer budget. R = x × y. A gives 3 × 3 = 9. B gives 7 × 8 = 56. Subtract using unrounded values to obtain 47.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the uncompressed total in MB excluding overhead, find the signed change from A to B. x = number of media files. y = size in decimal MB each. A uses (1, 6) and
    B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '34'
  explanation: Transfer budget. R = x × y. A gives 1 × 6 = 6. B gives 8 × 5 = 40. Subtract using unrounded values to obtain 34.
  concept: Change across cases
  variant: true
  type: identification
order: 2
track: TVL
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 12
prerequisites: []
verified_by: KitePorch
last_verified: '2026-12-17'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- https://www.tesda.gov.ph/About/TESDA/85
- KitePorch original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Corrected case-sensitive notation in two worked examples
---

## Calculate the data cost of an unnecessary preview

A page contains 80 kB of text and eight 150 kB images. Sending everything on first view costs 80 + 8 × 150 = 1,280 kB. Sending two images immediately reduces the initial transfer to 380 kB. The saving is 900 kB for a reader who stops there.

A reader who opens all eight still receives the entire image payload unless compression or reuse helps. At a hypothetical 800 kilobits per second, 380 decimal kilobytes represents 3,040 kilobits and a transfer floor of 3.8 seconds. Network setup, queuing and rendering can add time. Test on an uncached visit as well as a repeat visit.

Separate transfer time from request latency. Reusing a cached style sheet removes most transfer work but may still require a validation request. Measure first and repeat loads independently.

## Transfer budget · payload

{{Payload|Content bytes carried by a transfer}}. Find the uncompressed total in MB excluding overhead. x = number of media files. y = size in decimal MB each.

A megabyte represents eight megabits. Network overhead and variable rates affect actual transfer time.

A page transfers 1.5 decimal MB over a constant 3 megabit/s connection. Estimate seconds ignoring overhead.

Multiply 1.5 MB by eight bits per byte. The payload is 12 megabits. Divide 12 by 3. Real loading can also include request delays.
