---
id: physics-2
title: General Physics 2 · Ohmic model
subject: STEM
pillar: academics
summary: A constant resistance gives a straight voltage-current graph through the origin. Its slope on a graph of voltage versus current is the resistance.
objectives:
- Diagnose whether constant slope alone supports a proportional voltage model.
- Calculate the potential difference in V in an ideal resistor model.
formulas:
- name: Ohm relation
  expr: R = x × y
  when: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms.
key_terms:
- term: Resistance
  definition: Ratio of potential difference to current for the specified operating point.
- term: Current
  definition: Rate of flow of electric charge.
- term: Potential difference
  definition: Energy transferred per unit charge between two points.
- term: Conductance
  definition: Reciprocal of nonzero resistance in an ideal resistor.
- term: Ohmic relationship
  definition: Proportional voltage and current under fixed physical conditions.
- term: Offset
  definition: A constant displacement of readings from the proposed reference.
worked_problems:
- id: case-1
  problem: Find the potential difference in V in an ideal resistor model. Current in A = 6. Resistance in ohms = 3.
  given: x = 6, y = 3
  required: potential difference in V in an ideal resistor model
  steps:
  - A constant resistance gives a straight voltage-current graph through the origin. Its slope on a graph of voltage versus current is the resistance.
  - x = current in A. y = resistance in ohms.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: A changing temperature can change the slope. A nonlinear component needs a different model.
- id: case-2
  problem: Find the potential difference in V in an ideal resistor model. Current in A = 4. Resistance in ohms = 5.
  given: x = 4, y = 5
  required: potential difference in V in an ideal resistor model
  steps:
  - A constant resistance gives a straight voltage-current graph through the origin. Its slope on a graph of voltage versus current is the resistance.
  - x = current in A. y = resistance in ohms.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: A changing temperature can change the slope. A nonlinear component needs a different model.
- id: case-9
  problem: Ideal 6 and 3 ohm resistors are represented in parallel across 12 V. Find total current in amperes.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Parallel branches share voltage.
  - Their currents are 12/6 = 2 and 12/3 = 4 amperes.
  - Add the two branch currents.
  answer: '6'
  common_mistakes: Adding resistances directly applies to a series arrangement.
legacy_item_ids:
  derived-quiz-medium-1njhppi: derived-quiz-medium-5j4k3q
  derived-quiz-medium-11am9x3: derived-quiz-medium-1wqrxlj
  derived-quiz-hard-165w9hz: derived-quiz-hard-6zkf93
  derived-practice-easy-17afuj1: derived-practice-easy-dbc6st
  derived-practice-medium-17afuj1: derived-practice-medium-dbc6st
  derived-practice-hard-17afuj1: derived-practice-hard-dbc6st
  derived-spot-easy-w5i118: derived-spot-easy-9x14nw
  derived-spot-medium-ohi6jv: derived-spot-medium-4bml6z
  derived-spot-hard-qou79u: derived-spot-hard-7xsos2
  derived-quiz-medium-xrr23d: derived-quiz-medium-lly61
  derived-quiz-medium-usve6z: derived-quiz-medium-1urgbln
  derived-quiz-hard-1558vf4: derived-quiz-hard-1qqdtf4
  derived-practice-easy-1mhn789: derived-practice-easy-1nex5dl
  derived-practice-medium-1mhn789: derived-practice-medium-1nex5dl
  derived-practice-hard-1mhn789: derived-practice-hard-1nex5dl
  derived-spot-easy-1fza7iw: derived-spot-easy-bmgek8
  derived-spot-medium-je4wm7: derived-spot-medium-1afqslb
  derived-spot-hard-lwfx86: derived-spot-hard-1xymjo6
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Ideal 6 and 3 ohm resistors are represented in parallel across 12 V. Find total current in amperes. Give a number only.
  answer: '6'
  explanation: Parallel branches share voltage. Their currents are 12/6 = 2 and 12/3 = 4 amperes. Add the two branch currents. Adding resistances directly applies to a series
    arrangement.
  variant: true
  concept: General Physics 2
- id: model-1
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 9 and y = 2. Choose the best answer. Round to three
    decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. 9 × 2 = 18
  concept: Ohm relation
  variant: true
  choices:
  - A. 18
  - B. 20
  - C. 19
  - D. 17
- id: model-2
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 8 and y = 7. Choose the best answer. Round to three
    decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. 8 × 7 = 56
  concept: Ohm relation
  variant: true
  choices:
  - A. 56
  - B. 60
  - C. 15
  - D. 70
- id: model-3
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 6 and y = 6. Choose the best answer. Round to three
    decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. 6 × 6 = 36
  concept: Ohm relation
  variant: true
  choices:
  - A. 39
  - B. 35
  - C. 12
  - D. 36
- id: model-4
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 7 and y = 8. Choose the best answer. Round to three
    decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. 7 × 8 = 56
  concept: Ohm relation
  variant: true
  choices:
  - A. 56
  - B. 15
  - C. 55
  - D. 59
- id: model-5
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 3 and y = 8. Choose the best answer. Round to three
    decimal places if needed.
  answer: C
  explanation: Ohm relation. R = x × y. 3 × 8 = 24
  concept: Ohm relation
  variant: true
  choices:
  - A. 11
  - B. 23
  - C. 24
  - D. 40
- id: model-6
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 9 and y = 4. Choose the best answer. Round to three
    decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. 9 × 4 = 36
  concept: Ohm relation
  variant: true
  choices:
  - A. 44
  - B. 37
  - C. 38
  - D. 36
- id: model-7
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 9 and y = 5. Choose the best answer. Round to three
    decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. 9 × 5 = 45
  concept: Ohm relation
  variant: true
  choices:
  - A. 49
  - B. 14
  - C. 48
  - D. 45
- id: model-8
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 1 and y = 8. Choose the best answer. Round to three
    decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. 1 × 8 = 8
  concept: Ohm relation
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 10
  - D. 7
- id: model-9
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 6 and y = 3. Choose the best answer. Round to three
    decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. 6 × 3 = 18
  concept: Ohm relation
  variant: true
  choices:
  - A. 20
  - B. 18
  - C. 19
  - D. 17
- id: model-10
  difficulty: easy
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. Use x = 6 and y = 8. Choose the best answer. Round to three
    decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. 6 × 8 = 48
  concept: Ohm relation
  variant: true
  choices:
  - A. 50
  - B. 48
  - C. 14
  - D. 49
- id: model-11
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 4. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 4 = 20.
  concept: Ohm relation
  variant: true
  choices:
  - A. 22
  - B. 21
  - C. 9
  - D. 20
- id: model-12
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 2. The original x of 9 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 2 = 14.
  concept: Ohm relation
  variant: true
  choices:
  - A. 14
  - B. 18
  - C. 13
  - D. 16
- id: model-13
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 5. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 5 = 20.
  concept: Ohm relation
  variant: true
  choices:
  - A. 21
  - B. 24
  - C. 19
  - D. 20
- id: model-14
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 8. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 8 = 40.
  concept: Ohm relation
  variant: true
  choices:
  - A. 40
  - B. 44
  - C. 56
  - D. 41
- id: model-15
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 1. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 1 = 3.
  concept: Ohm relation
  variant: true
  choices:
  - A. 3
  - B. 6
  - C. 2
  - D. 4
- id: model-16
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 7. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 7 = 14.
  concept: Ohm relation
  variant: true
  choices:
  - A. 14
  - B. 17
  - C. 9
  - D. 13
- id: model-17
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 2. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 2 = 4.
  concept: Ohm relation
  variant: true
  choices:
  - A. 4
  - B. 7
  - C. 3
  - D. 6
- id: model-18
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 6. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 6 = 18.
  concept: Ohm relation
  variant: true
  choices:
  - A. 30
  - B. 18
  - C. 20
  - D. 19
- id: model-19
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 4. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 4 = 24.
  concept: Ohm relation
  variant: true
  choices:
  - A. 24
  - B. 27
  - C. 23
  - D. 32
- id: model-20
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 7. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 7 = 21.
  concept: Ohm relation
  variant: true
  choices:
  - A. 35
  - B. 21
  - C. 24
  - D. 25
- id: model-21
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 4. The original x of 10 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Ohm relation. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 4 = 32.
  concept: Ohm relation
  variant: true
  choices:
  - A. 12
  - B. 33
  - C. 32
  - D. 35
- id: model-22
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 5. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Ohm relation. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 5 = 15.
  concept: Ohm relation
  variant: true
  choices:
  - A. 15
  - B. 25
  - C. 17
  - D. 16
- id: model-23
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 5. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 5 = 25.
  concept: Ohm relation
  variant: true
  choices:
  - A. 28
  - B. 25
  - C. 27
  - D. 35
- id: model-24
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 6. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Ohm relation. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 6 = 30.
  concept: Ohm relation
  variant: true
  choices:
  - A. 11
  - B. 29
  - C. 30
  - D. 34
- id: model-25
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 7. The original x of 9 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 7 = 49.
  concept: Ohm relation
  variant: true
  choices:
  - A. 63
  - B. 51
  - C. 14
  - D. 49
- id: model-26
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 4. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 4 = 12.
  concept: Ohm relation
  variant: true
  choices:
  - A. 14
  - B. 12
  - C. 7
  - D. 15
- id: model-27
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 9. The original x of 11 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 9 = 81.
  concept: Ohm relation
  variant: true
  choices:
  - A. 80
  - B. 99
  - C. 83
  - D. 81
- id: model-28
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 1. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 1 = 6.
  concept: Ohm relation
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 7
  - D. 10
- id: model-29
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 6. The original x of 11 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Ohm relation. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 6 = 54.
  concept: Ohm relation
  variant: true
  choices:
  - A. 53
  - B. 66
  - C. 15
  - D. 54
- id: model-30
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 3. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Ohm relation. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 3 = 15.
  concept: Ohm relation
  variant: true
  choices:
  - A. 21
  - B. 15
  - C. 8
  - D. 19
- id: model-31
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 8. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '32'
  explanation: Ohm relation. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 8 = 32.
  concept: Ohm relation
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 3. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Ohm relation. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 3 = 12.
  concept: Ohm relation
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 3. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '21'
  explanation: Ohm relation. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 3 = 21.
  concept: Ohm relation
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 6. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '48'
  explanation: Ohm relation. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 6 = 48.
  concept: Ohm relation
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms. The recorded y is 1. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Ohm relation. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 1 = 1.
  concept: Ohm relation
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (1, 3) and B
    uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Ohm relation. R = x × y. A gives 1 × 3 = 3. B gives 2 × 6 = 12. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (4, 4) and B
    uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Ohm relation. R = x × y. A gives 4 × 4 = 16. B gives 1 × 5 = 5. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (7, 9) and B
    uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-36'
  explanation: Ohm relation. R = x × y. A gives 7 × 9 = 63. B gives 9 × 3 = 27. Subtract using unrounded values to obtain -36.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (5, 9) and B
    uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-43'
  explanation: Ohm relation. R = x × y. A gives 5 × 9 = 45. B gives 1 × 2 = 2. Subtract using unrounded values to obtain -43.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (7, 1) and B
    uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Ohm relation. R = x × y. A gives 7 × 1 = 7. B gives 4 × 1 = 4. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (2, 1) and B
    uses (6, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Ohm relation. R = x × y. A gives 2 × 1 = 2. B gives 6 × 2 = 12. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (5, 2) and B
    uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Ohm relation. R = x × y. A gives 5 × 2 = 10. B gives 1 × 7 = 7. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (7, 4) and B
    uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Ohm relation. R = x × y. A gives 7 × 4 = 28. B gives 4 × 6 = 24. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (2, 3) and B
    uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '34'
  explanation: Ohm relation. R = x × y. A gives 2 × 3 = 6. B gives 8 × 5 = 40. Subtract using unrounded values to obtain 34.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (5, 7) and B
    uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-30'
  explanation: Ohm relation. R = x × y. A gives 5 × 7 = 35. B gives 5 × 1 = 5. Subtract using unrounded values to obtain -30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (4, 7) and B
    uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-19'
  explanation: Ohm relation. R = x × y. A gives 4 × 7 = 28. B gives 9 × 1 = 9. Subtract using unrounded values to obtain -19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (6, 7) and B
    uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Ohm relation. R = x × y. A gives 6 × 7 = 42. B gives 4 × 9 = 36. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (2, 4) and B
    uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Ohm relation. R = x × y. A gives 2 × 4 = 8. B gives 7 × 5 = 35. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (2, 6) and B
    uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Ohm relation. R = x × y. A gives 2 × 6 = 12. B gives 7 × 6 = 42. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (1, 5) and B
    uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '58'
  explanation: Ohm relation. R = x × y. A gives 1 × 5 = 5. B gives 9 × 7 = 63. Subtract using unrounded values to obtain 58.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (9, 3) and B
    uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Ohm relation. R = x × y. A gives 9 × 3 = 27. B gives 8 × 3 = 24. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (1, 2) and B
    uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Ohm relation. R = x × y. A gives 1 × 2 = 2. B gives 2 × 9 = 18. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (4, 1) and B
    uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Ohm relation. R = x × y. A gives 4 × 1 = 4. B gives 1 × 6 = 6. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (6, 2) and B
    uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Ohm relation. R = x × y. A gives 6 × 2 = 12. B gives 3 × 3 = 9. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (1, 7) and B
    uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '65'
  explanation: Ohm relation. R = x × y. A gives 1 × 7 = 7. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 65.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (4, 6) and B
    uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Ohm relation. R = x × y. A gives 4 × 6 = 24. B gives 4 × 2 = 8. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (8, 5) and B
    uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-31'
  explanation: Ohm relation. R = x × y. A gives 8 × 5 = 40. B gives 1 × 9 = 9. Subtract using unrounded values to obtain -31.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (5, 1) and B
    uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Ohm relation. R = x × y. A gives 5 × 1 = 5. B gives 3 × 2 = 6. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (9, 1) and B
    uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '21'
  explanation: Ohm relation. R = x × y. A gives 9 × 1 = 9. B gives 6 × 5 = 30. Subtract using unrounded values to obtain 21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (4, 9) and B
    uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28'
  explanation: Ohm relation. R = x × y. A gives 4 × 9 = 36. B gives 8 × 8 = 64. Subtract using unrounded values to obtain 28.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (7, 5) and B
    uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-27'
  explanation: Ohm relation. R = x × y. A gives 7 × 5 = 35. B gives 8 × 1 = 8. Subtract using unrounded values to obtain -27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (7, 6) and B
    uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-32'
  explanation: Ohm relation. R = x × y. A gives 7 × 6 = 42. B gives 2 × 5 = 10. Subtract using unrounded values to obtain -32.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (9, 7) and B
    uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Ohm relation. R = x × y. A gives 9 × 7 = 63. B gives 9 × 8 = 72. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (8, 3) and B
    uses (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Ohm relation. R = x × y. A gives 8 × 3 = 24. B gives 8 × 2 = 16. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the potential difference in V in an ideal resistor model, find the signed change from A to B. x = current in A. y = resistance in ohms. A uses (2, 9) and B
    uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14'
  explanation: Ohm relation. R = x × y. A gives 2 × 9 = 18. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -14.
  concept: Change across cases
  variant: true
  type: identification
order: 11
track: STEM
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 12
prerequisites:
- math-functions
verified_by: KitePorch
last_verified: '2026-12-17'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- KitePorch original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Corrected case-sensitive notation in two worked examples
---

## A graph with a nonzero intercept

An idealized data sheet pairs currents of 1, 2 and 3 A with readings of 5, 9 and 13 V. Each additional ampere corresponds to four volts, so the fitted slope is 4 ohms. Yet voltage divided by current gives 5, 4.5 and about 4.33 ohms. The line follows V = 4I + 1.

The extra volt could be a measurement offset or part of a more complex system. A proportional model requires zero intercept. Seek a documented reference measurement before subtracting a correction. A straight line can support a useful local rate of change even when the origin assumption fails.

In a series model the same current passes through each element. In a parallel model the potential difference is common to the branches. Use the shared quantity before combining currents or voltages.

## Ohm relation · resistance

{{Resistance|Ratio of potential difference to current for the specified operating point}}. Find the potential difference in V in an ideal resistor model. x = current in A. y = resistance in ohms.

A changing temperature can change the slope. A nonlinear component needs a different model.

Ideal 6 and 3 ohm resistors are represented in parallel across 12 V. Find total current in amperes.

Parallel branches share voltage. Their currents are 12/6 = 2 and 12/3 = 4 amperes. Add the two branch currents. Adding resistances directly applies to a series arrangement.
