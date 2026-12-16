---
id: cat-abstract
title: Abstract Reasoning · Alternating tile patterns
subject: Entrance Exam Review
pillar: academics
summary: A rotation preserves tile count. Group steps into pairs with one addition and one rotation. Four steps therefore contain two increases even if the picture changes
  each time.
objectives:
- Track two concurrent rules and eliminate a tempting answer by parity.
- Calculate the tiles after four steps alternating add x and rotate, starting with addition.
formulas:
- name: Two-step invariant
  expr: R = 2 × x+y
  when: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Invariant
  definition: Feature preserved by a specified transformation.
- term: Period
  definition: Smallest positive number of steps returning a repeating state.
- term: Parity
  definition: Classification of an integer as even or odd.
- term: State
  definition: Complete description of the features that can change.
- term: Transformation
  definition: Rule mapping a previous state to a new one.
- term: Rotation
  definition: Turn around a specified center through a stated angle.
worked_problems:
- id: case-1
  problem: Find the tiles after four steps alternating add x and rotate, starting with addition. Tiles added per growth step = 6. Starting tile count = 3.
  given: x = 6, y = 3
  required: tiles after four steps alternating add x and rotate, starting with addition
  steps:
  - A rotation preserves tile count. Group steps into pairs with one addition and one rotation. Four steps therefore contain two increases even if the picture changes each
    time.
  - x = tiles added per growth step. y = starting tile count.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 6+3 = 15.
  answer: '15'
  common_mistakes: Finite examples fit many rules. Use the stated transformation constraints and check orientation separately.
- id: case-2
  problem: Find the tiles after four steps alternating add x and rotate, starting with addition. Tiles added per growth step = 4. Starting tile count = 5.
  given: x = 4, y = 5
  required: tiles after four steps alternating add x and rotate, starting with addition
  steps:
  - A rotation preserves tile count. Group steps into pairs with one addition and one rotation. Four steps therefore contain two increases even if the picture changes each
    time.
  - x = tiles added per growth step. y = starting tile count.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 4+5 = 13.
  - Check against the first case. The signed change is 13 − (15) = -2.
  answer: '13'
  common_mistakes: Finite examples fit many rules. Use the stated transformation constraints and check orientation separately.
- id: case-9
  problem: An arrow initially points north. Odd moves rotate it 90 degrees clockwise. Even moves add a dot without rotating. Where does it point after 17 moves?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Nine odd moves occur from 1 through 17 inclusive.
  - Four quarter-turns restore orientation. Nine leaves one extra turn.
  - Turn clockwise once from north.
  answer: East
  common_mistakes: Counting the eight dot additions as turns changes the answer.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: An arrow initially points north. Odd moves rotate it 90 degrees clockwise. Even moves add a dot without rotating. Where does it point after 17 moves? Give a one-word
    answer.
  answer: East
  explanation: Nine odd moves occur from 1 through 17 inclusive. Four quarter-turns restore orientation. Nine leaves one extra turn. Turn clockwise once from north. Counting
    the eight dot additions as turns changes the answer.
  variant: true
  concept: Abstract Reasoning
- id: model-1
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 1 and y
    = 7. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. 2 × 1+7 = 9
  concept: Two-step invariant
  variant: true
  choices:
  - A. 10
  - B. 11
  - C. 8
  - D. 9
- id: model-2
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 7 and y
    = 5. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Two-step invariant. R = 2 × x+y. 2 × 7+5 = 19
  concept: Two-step invariant
  variant: true
  choices:
  - A. 17
  - B. 21
  - C. 19
  - D. 18
- id: model-3
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 1 and y
    = 5. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Two-step invariant. R = 2 × x+y. 2 × 1+5 = 7
  concept: Two-step invariant
  variant: true
  choices:
  - A. 7
  - B. 5
  - C. 6
  - D. 9
- id: model-4
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 6 and y
    = 1. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. 2 × 6+1 = 13
  concept: Two-step invariant
  variant: true
  choices:
  - A. 6
  - B. 13
  - C. 7
  - D. 16
- id: model-5
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 9 and y
    = 1. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. 2 × 9+1 = 19
  concept: Two-step invariant
  variant: true
  choices:
  - A. 9
  - B. 19
  - C. 11
  - D. 20
- id: model-6
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 2 and y
    = 8. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. 2 × 2+8 = 12
  concept: Two-step invariant
  variant: true
  choices:
  - A. 14
  - B. 16
  - C. 13
  - D. 12
- id: model-7
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 6 and y
    = 7. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Two-step invariant. R = 2 × x+y. 2 × 6+7 = 19
  concept: Two-step invariant
  variant: true
  choices:
  - A. 20
  - B. 23
  - C. 19
  - D. 13
- id: model-8
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 4 and y
    = 9. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. 2 × 4+9 = 17
  concept: Two-step invariant
  variant: true
  choices:
  - A. 21
  - B. 17
  - C. 19
  - D. 20
- id: model-9
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 8 and y
    = 5. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. 2 × 8+5 = 21
  concept: Two-step invariant
  variant: true
  choices:
  - A. 18
  - B. 20
  - C. 24
  - D. 21
- id: model-10
  difficulty: easy
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. Use x = 8 and y
    = 6. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. 2 × 8+6 = 22
  concept: Two-step invariant
  variant: true
  choices:
  - A. 48
  - B. 22
  - C. 21
  - D. 14
- id: model-11
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    9. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+9 = 21.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 24
  - B. 54
  - C. 15
  - D. 21
- id: model-12
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    5. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+5 = 11.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 11
  - B. 15
  - C. 14
  - D. 12
- id: model-13
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    5. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+5 = 13.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 9
  - B. 15
  - C. 14
  - D. 13
- id: model-14
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    4. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+4 = 22.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 22
  - B. 13
  - C. 36
  - D. 25
- id: model-15
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    4. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+4 = 18.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 15
  - B. 20
  - C. 18
  - D. 22
- id: model-16
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    8. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+8 = 22.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 24
  - B. 15
  - C. 22
  - D. 26
- id: model-17
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    2. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+2 = 16.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 11
  - B. 18
  - C. 16
  - D. 14
- id: model-18
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    1. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+1 = 11.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 11
  - B. 14
  - C. 12
  - D. 6
- id: model-19
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    8. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+8 = 26.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 26
  - B. 29
  - C. 28
  - D. 17
- id: model-20
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    2. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+2 = 8.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 6
  - B. 5
  - C. 10
  - D. 8
- id: model-21
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    6. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+6 = 16.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 16
  - B. 11
  - C. 18
  - D. 17
- id: model-22
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    1. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+1 = 5.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 2
  - B. 3
  - C. 9
  - D. 5
- id: model-23
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    7. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+7 = 21.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 14
  - B. 25
  - C. 24
  - D. 21
- id: model-24
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    8. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+8 = 16.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 16
  - B. 12
  - C. 19
  - D. 18
- id: model-25
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    1. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+1 = 7.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 11
  - B. 8
  - C. 7
  - D. 3
- id: model-26
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    2. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+2 = 20.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 13
  - B. 23
  - C. 20
  - D. 24
- id: model-27
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    5. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+5 = 17.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 19
  - B. 17
  - C. 30
  - D. 20
- id: model-28
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    8. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+8 = 10.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 9
  - D. 11
- id: model-29
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    7. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+7 = 17.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 20
  - B. 17
  - C. 21
  - D. 35
- id: model-30
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    1. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+1 = 17.
  concept: Two-step invariant
  variant: true
  choices:
  - A. 20
  - B. 17
  - C. 9
  - D. 16
- id: model-31
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    8. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+8 = 14.
  concept: Two-step invariant
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    8. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+8 = 20.
  concept: Two-step invariant
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    2. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+2 = 14.
  concept: Two-step invariant
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    4. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+4 = 8.
  concept: Two-step invariant
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count. The recorded y is
    2. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Two-step invariant. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+2 = 18.
  concept: Two-step invariant
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (9, 6) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 9+6 = 24. B gives 2 × 2+5 = 9. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (4, 3) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 4+3 = 11. B gives 2 × 1+4 = 6. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (4, 6) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 4+6 = 14. B gives 2 × 5+5 = 15. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (1, 3) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 1+3 = 5. B gives 2 × 3+6 = 12. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (9, 5) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-13'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 9+5 = 23. B gives 2 × 2+6 = 10. Subtract using unrounded values to obtain -13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (7, 3) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 7+3 = 17. B gives 2 × 9+9 = 27. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (7, 6) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 7+6 = 20. B gives 2 × 1+6 = 8. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (8, 4) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 8+4 = 20. B gives 2 × 7+1 = 15. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (6, 3) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 6+3 = 15. B gives 2 × 5+4 = 14. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (9, 7) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 9+7 = 25. B gives 2 × 8+8 = 24. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (4, 1) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 4+1 = 9. B gives 2 × 8+9 = 25. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (7, 9) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 7+9 = 23. B gives 2 × 3+7 = 13. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (4, 4) and B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 4+4 = 12. B gives 2 × 6+4 = 16. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (2, 5) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 2+5 = 9. B gives 2 × 5+9 = 19. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (1, 4) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 1+4 = 6. B gives 2 × 5+8 = 18. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (5, 5) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 5+5 = 15. B gives 2 × 5+2 = 12. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (3, 6) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 3+6 = 12. B gives 2 × 1+1 = 3. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (2, 6) and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 2+6 = 10. B gives 2 × 3+9 = 15. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (9, 9) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-23'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 9+9 = 27. B gives 2 × 1+2 = 4. Subtract using unrounded values to obtain -23.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (1, 6) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 1+6 = 8. B gives 2 × 2+3 = 7. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (7, 1) and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 7+1 = 15. B gives 2 × 2+9 = 13. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (5, 4) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 5+4 = 14. B gives 2 × 4+2 = 10. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (8, 8) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 8+8 = 24. B gives 2 × 3+3 = 9. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (8, 9) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 8+9 = 25. B gives 2 × 3+4 = 10. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (3, 7) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 3+7 = 13. B gives 2 × 9+3 = 21. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (6, 4) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 6+4 = 16. B gives 2 × 1+9 = 11. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (5, 9) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 5+9 = 19. B gives 2 × 4+7 = 15. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (5, 8) and B uses (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 5+8 = 18. B gives 2 × 2+7 = 11. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (5, 2) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 5+2 = 12. B gives 2 × 8+3 = 19. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the tiles after four steps alternating add x and rotate, starting with addition, find the signed change from A to B. x = tiles added per growth step. y = starting
    tile count. A uses (1, 1) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Two-step invariant. R = 2 × x+y. A gives 2 × 1+1 = 3. B gives 2 × 8+7 = 23. Subtract using unrounded values to obtain 20.
  concept: Change across cases
  variant: true
  type: identification
order: 3
track: Entrance
contexts:
- review_college
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 13
prerequisites:
- math-functions
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://upcat.up.edu.ph/htmls/aboutupcat.html
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Separate the number of tiles from their orientation

Begin with three tiles pointing up. On odd steps add two tiles aligned with the others. On even steps rotate the whole set a quarter turn clockwise. After steps one and two there are five tiles pointing right. Steps three and four produce seven pointing down. Step five gives nine pointing down.

The sixth step changes direction again, giving nine pointing left. Every count is odd because additions are even. Eliminate an eight-tile option immediately, then distinguish remaining candidates by direction. A finite pattern can admit other mathematical continuations. Check any proposed rule against every visible transition and all instructions before choosing.

Track orientation and count in separate columns. Four quarter-turns restore a direction. Remove complete rotation cycles, then apply the remaining turns. A change in count need not imply a change in orientation.

## Two-step invariant · invariant

{{Invariant|Feature preserved by a specified transformation}}. Find the tiles after four steps alternating add x and rotate, starting with addition. x = tiles added per growth step. y = starting tile count.

With x = 6 and y = 3, the calculation gives `2 × 6+3 = 15`. Hold y at 3 and raise x to 7. The result becomes `2 × 7+3 = 17`. The change attributable to this one input under the stated model is **2**.

Finite examples fit many rules. Use the stated transformation constraints and check orientation separately.

An arrow initially points north. Odd moves rotate it 90 degrees clockwise. Even moves add a dot without rotating. Where does it point after 17 moves?

Nine odd moves occur from 1 through 17 inclusive. Four quarter-turns restore orientation. Nine leaves one extra turn. Turn clockwise once from north. Counting the eight dot additions as turns changes the answer.

For step forty there are twenty additions and twenty turns. Three initial tiles plus forty added tiles gives 43. Twenty quarter turns complete five full rotations, so the final orientation is up. At step forty-one the count reaches 45 while orientation stays up. This shortcut avoids drawing dozens of panels. If the first operation changed to rotation, the odd step would behave differently. Always identify whether the initial picture is labeled step zero or step one.
