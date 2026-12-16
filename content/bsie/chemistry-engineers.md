---
id: chemistry-engineers
title: Chemistry for Engineers · Component balance
subject: Industrial Engineering
pillar: academics
summary: For conserved material, the total mass is the sum of the two input masses. Divide one component by the total to compare formulations of different batch sizes.
objectives:
- Recover a mixed mass fraction when the incoming streams have unequal flow rates.
- Calculate the first component mass percentage in a closed two-component mixture.
formulas:
- name: Mass fraction
  expr: R = 100 × x/(x+y)
  when: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Mass fraction
  definition: Mass of one constituent divided by total mixture mass.
- term: Component balance
  definition: Accounting for a selected substance across a process boundary.
- term: Steady state
  definition: Operating condition with no accumulation of the quantity considered.
- term: Mass flow rate
  definition: Mass crossing a boundary per unit time.
- term: Accumulation
  definition: Change in stored material per unit time.
- term: Conserved component
  definition: Constituent whose quantity is unchanged by processes inside the selected boundary.
worked_problems:
- id: case-1
  problem: Find the first component mass percentage in a closed two-component mixture. Component mass in kg = 6. Other component mass in kg = 3.
  given: x = 6, y = 3
  required: first component mass percentage in a closed two-component mixture
  steps:
  - For conserved material, the total mass is the sum of the two input masses. Divide one component by the total to compare formulations of different batch sizes.
  - x = component mass in kg. y = other component mass in kg.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: A volume percentage requires volume information. Equal masses can occupy unequal volumes.
- id: case-2
  problem: Find the first component mass percentage in a closed two-component mixture. Component mass in kg = 4. Other component mass in kg = 5.
  given: x = 4, y = 5
  required: first component mass percentage in a closed two-component mixture
  steps:
  - For conserved material, the total mass is the sum of the two input masses. Divide one component by the total to compare formulations of different batch sizes.
  - x = component mass in kg. y = other component mass in kg.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: A volume percentage requires volume information. Equal masses can occupy unequal volumes.
- id: case-9
  problem: A 30 kg stream contains 10% solids by mass. Only water leaves. Find final mass in kg at 25% solids.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Initial solids are 30 × 0.10 = 3 kg.
  - The same 3 kg must equal one quarter of final mass.
  - Compute 3 / 0.25.
  answer: '12'
  common_mistakes: Water removed is 18 kg, a different requested result.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A 30 kg stream contains 10% solids by mass. Only water leaves. Find final mass in kg at 25% solids. Give a number only.
  answer: '12'
  explanation: Initial solids are 30 × 0.10 = 3 kg. The same 3 kg must equal one quarter of final mass. Compute 3 / 0.25. Water removed is 18 kg, a different requested result.
  variant: true
  concept: Chemistry for Engineers
- id: model-1
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 7 and y = 7. Give
    the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 7/(7+7) = 50
  concept: Mass fraction
  variant: true
  choices:
  - A. 49
  - B. 53
  - C. 50
  - D. 51
- id: model-2
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 8 and y = 9. Give
    the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 8/(8+9) = 47.059
  concept: Mass fraction
  variant: true
  choices:
  - A. 17
  - B. 51.059
  - C. 46.059
  - D. 47.059
- id: model-3
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 9 and y = 4. Give
    the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 9/(9+4) = 69.231
  concept: Mass fraction
  variant: true
  choices:
  - A. 68.231
  - B. 36
  - C. 73.333
  - D. 69.231
- id: model-4
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 1 and y = 3. Give
    the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 1/(1+3) = 25
  concept: Mass fraction
  variant: true
  choices:
  - A. 25
  - B. 50
  - C. 3
  - D. 4
- id: model-5
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 4 and y = 8. Give
    the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 4/(4+8) = 33.333
  concept: Mass fraction
  variant: true
  choices:
  - A. 33.333
  - B. 36.333
  - C. 34.333
  - D. 35.333
- id: model-6
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 8 and y = 2. Give
    the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 8/(8+2) = 80
  concept: Mass fraction
  variant: true
  choices:
  - A. 81
  - B. 83.333
  - C. 80
  - D. 83
- id: model-7
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 5 and y = 7. Give
    the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 5/(5+7) = 41.667
  concept: Mass fraction
  variant: true
  choices:
  - A. 44.667
  - B. 41.667
  - C. 12
  - D. 42.667
- id: model-8
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 8 and y = 6. Give
    the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 8/(8+6) = 57.143
  concept: Mass fraction
  variant: true
  choices:
  - A. 57.143
  - B. 61.143
  - C. 58.143
  - D. 56.143
- id: model-9
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 9 and y = 2. Give
    the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 9/(9+2) = 81.818
  concept: Mass fraction
  variant: true
  choices:
  - A. 11
  - B. 82.818
  - C. 84.615
  - D. 81.818
- id: model-10
  difficulty: easy
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. Use x = 4 and y = 9. Give
    the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). 100 × 4/(4+9) = 30.769
  concept: Mass fraction
  variant: true
  choices:
  - A. 30.769
  - B. 36
  - C. 13
  - D. 40
- id: model-11
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 6. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+6) = 25.
  concept: Mass fraction
  variant: true
  choices:
  - A. 25
  - B. 24
  - C. 26
  - D. 28
- id: model-12
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 3. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+3) = 72.727.
  concept: Mass fraction
  variant: true
  choices:
  - A. 11
  - B. 72.727
  - C. 76.727
  - D. 74.727
- id: model-13
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 8. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+8) = 27.273.
  concept: Mass fraction
  variant: true
  choices:
  - A. 28.273
  - B. 27.273
  - C. 31.273
  - D. 26.273
- id: model-14
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 8. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+8) = 52.941.
  concept: Mass fraction
  variant: true
  choices:
  - A. 52.941
  - B. 57.895
  - C. 47.059
  - D. 72
- id: model-15
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 7. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+7) = 30.
  concept: Mass fraction
  variant: true
  choices:
  - A. 31
  - B. 32
  - C. 30
  - D. 34
- id: model-16
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 1. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+1) = 50.
  concept: Mass fraction
  variant: true
  choices:
  - A. 53
  - B. 52
  - C. 50
  - D. 1
- id: model-17
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 2. The original
    x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+2) = 77.778.
  concept: Mass fraction
  variant: true
  choices:
  - A. 77.778
  - B. 81.778
  - C. 14
  - D. 79.778
- id: model-18
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 1. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+1) = 75.
  concept: Mass fraction
  variant: true
  choices:
  - A. 25
  - B. 78
  - C. 77
  - D. 75
- id: model-19
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 6. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+6) = 33.333.
  concept: Mass fraction
  variant: true
  choices:
  - A. 34.333
  - B. 33.333
  - C. 37.333
  - D. 45.455
- id: model-20
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 8. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+8) = 50.
  concept: Mass fraction
  variant: true
  choices:
  - A. 51
  - B. 53
  - C. 50
  - D. 54
- id: model-21
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 5. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+5) = 50.
  concept: Mass fraction
  variant: true
  choices:
  - A. 50
  - B. 54
  - C. 51
  - D. 53
- id: model-22
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 3. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+3) = 62.5.
  concept: Mass fraction
  variant: true
  choices:
  - A. 70
  - B. 8
  - C. 62.5
  - D. 63.5
- id: model-23
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 3. The original
    x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+3) = 57.143.
  concept: Mass fraction
  variant: true
  choices:
  - A. 56.143
  - B. 60.143
  - C. 57.143
  - D. 12
- id: model-24
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 4. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+4) = 33.333.
  concept: Mass fraction
  variant: true
  choices:
  - A. 34.333
  - B. 33.333
  - C. 32.333
  - D. 36.333
- id: model-25
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 3. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+3) = 50.
  concept: Mass fraction
  variant: true
  choices:
  - A. 49
  - B. 50
  - C. 54
  - D. 62.5
- id: model-26
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 7. The original
    x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+7) = 53.333.
  concept: Mass fraction
  variant: true
  choices:
  - A. 53.333
  - B. 56
  - C. 55.333
  - D. 57.333
- id: model-27
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 2. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+2) = 75.
  concept: Mass fraction
  variant: true
  choices:
  - A. 12
  - B. 75
  - C. 77
  - D. 80
- id: model-28
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 8. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+8) = 42.857.
  concept: Mass fraction
  variant: true
  choices:
  - A. 46.857
  - B. 48
  - C. 42.857
  - D. 45.857
- id: model-29
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 3. The original
    x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+3) = 75.
  concept: Mass fraction
  variant: true
  choices:
  - A. 74
  - B. 12
  - C. 25
  - D. 75
- id: model-30
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 5. The original
    x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+5) = 54.545.
  concept: Mass fraction
  variant: true
  choices:
  - A. 61.538
  - B. 54.545
  - C. 30
  - D. 53.545
- id: model-31
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 9. The original
    x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '18.182'
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+9) = 18.182.
  concept: Mass fraction
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 9. The original
    x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '25'
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+9) = 25.
  concept: Mass fraction
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 1. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '83.333'
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+1) = 83.333.
  concept: Mass fraction
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 6. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '14.286'
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+6) = 14.286.
  concept: Mass fraction
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg. The recorded y is 6. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '45.455'
  explanation: Mass fraction. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+6) = 45.455.
  concept: Mass fraction
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (7, 3) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15.714'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 7/(7+3) = 70. B gives 100 × 6/(6+1) = 85.714. Subtract using unrounded values to obtain 15.714.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (6, 6) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-38.889'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 6/(6+6) = 50. B gives 100 × 1/(1+8) = 11.111. Subtract using unrounded values to obtain -38.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (1, 9) and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '56.667'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 1/(1+9) = 10. B gives 100 × 8/(8+4) = 66.667. Subtract using unrounded values to obtain 56.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (2, 5) and B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '51.429'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 2/(2+5) = 28.571. B gives 100 × 4/(4+1) = 80. Subtract using unrounded values to obtain 51.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (9, 7) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10.417'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 9/(9+7) = 56.25. B gives 100 × 4/(4+2) = 66.667. Subtract using unrounded values to obtain 10.417.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (9, 5) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14.286'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 9/(9+5) = 64.286. B gives 100 × 9/(9+9) = 50. Subtract using unrounded values to obtain -14.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (5, 9) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10.952'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 5/(5+9) = 35.714. B gives 100 × 7/(7+8) = 46.667. Subtract using unrounded values to obtain 10.952.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (5, 2) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21.429'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 5/(5+2) = 71.429. B gives 100 × 4/(4+4) = 50. Subtract using unrounded values to obtain -21.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (5, 4) and B uses (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18.056'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 5/(5+4) = 55.556. B gives 100 × 3/(3+5) = 37.5. Subtract using unrounded values to obtain -18.056.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (2, 8) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24.444'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 2/(2+8) = 20. B gives 100 × 4/(4+5) = 44.444. Subtract using unrounded values to obtain 24.444.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (8, 1) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-35.043'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 8/(8+1) = 88.889. B gives 100 × 7/(7+6) = 53.846. Subtract using unrounded values to obtain -35.043.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (3, 2) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17.143'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 3/(3+2) = 60. B gives 100 × 3/(3+4) = 42.857. Subtract using unrounded values to obtain -17.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (6, 4) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26.667'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 6/(6+4) = 60. B gives 100 × 1/(1+2) = 33.333. Subtract using unrounded values to obtain -26.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (6, 1) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-73.214'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 6/(6+1) = 85.714. B gives 100 × 1/(1+7) = 12.5. Subtract using unrounded values to obtain -73.214.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (1, 8) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '32.639'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 1/(1+8) = 11.111. B gives 100 × 7/(7+9) = 43.75. Subtract using unrounded values to obtain 32.639.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (8, 4) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.333'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 8/(8+4) = 66.667. B gives 100 × 7/(7+5) = 58.333. Subtract using unrounded values to obtain -8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (4, 1) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-63.333'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 4/(4+1) = 80. B gives 100 × 1/(1+5) = 16.667. Subtract using unrounded values to obtain -63.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (4, 2) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5.128'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 4/(4+2) = 66.667. B gives 100 × 8/(8+5) = 61.538. Subtract using unrounded values to obtain -5.128.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (9, 9) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 9/(9+9) = 50. B gives 100 × 6/(6+9) = 40. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (7, 8) and B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16.97'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 7/(7+8) = 46.667. B gives 100 × 7/(7+4) = 63.636. Subtract using unrounded values to obtain 16.97.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (4, 4) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16.667'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 4/(4+4) = 50. B gives 100 × 6/(6+3) = 66.667. Subtract using unrounded values to obtain 16.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (3, 5) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '22.5'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 3/(3+5) = 37.5. B gives 100 × 9/(9+6) = 60. Subtract using unrounded values to obtain 22.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (4, 5) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '45.556'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 4/(4+5) = 44.444. B gives 100 × 9/(9+1) = 90. Subtract using unrounded values to obtain 45.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (7, 6) and B uses (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.846'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 7/(7+6) = 53.846. B gives 100 × 2/(2+2) = 50. Subtract using unrounded values to obtain -3.846.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (3, 4) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44.643'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 3/(3+4) = 42.857. B gives 100 × 7/(7+1) = 87.5. Subtract using unrounded values to obtain 44.643.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (1, 2) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '33.333'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 1/(1+2) = 33.333. B gives 100 × 2/(2+1) = 66.667. Subtract using unrounded values to obtain 33.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (1, 7) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '23.864'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 1/(1+7) = 12.5. B gives 100 × 4/(4+7) = 36.364. Subtract using unrounded values to obtain 23.864.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (7, 9) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.75'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 7/(7+9) = 43.75. B gives 100 × 2/(2+3) = 40. Subtract using unrounded values to obtain -3.75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (7, 5) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12.179'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 7/(7+5) = 58.333. B gives 100 × 6/(6+7) = 46.154. Subtract using unrounded values to obtain -12.179.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the first component mass percentage in a closed two-component mixture, find the signed change from A to B. x = component mass in kg. y = other component mass
    in kg. A uses (1, 5) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '23.333'
  explanation: Mass fraction. R = 100 × x/(x+y). A gives 100 × 1/(1+5) = 16.667. B gives 100 × 4/(4+6) = 40. Subtract using unrounded values to obtain 23.333.
  concept: Change across cases
  variant: true
  type: identification
order: 4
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
- chemistry-1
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

## Balance a conserved component across two streams

Two hypothetical feeds carry 20 and 80 kg per hour. Their specified component fractions are 0.10 and 0.35 by mass. The first contributes 2 kg of component per hour and the second contributes 28. With no reaction, loss or accumulation, the outlet contains 30 kg per hour of component in 100 kg per hour of mixture.

The outlet mass fraction is 30/100 = 0.30. A plain average of 0.10 and 0.35 would give 0.225 and implicitly weight both feeds equally. Check that the result lies inside the range of inlet fractions. If the measured outlet were 0.40, investigate the stated boundary or an unrecorded input before accepting the balance.

For a nonreacting species at steady state, its total incoming mass rate equals its total outgoing mass rate. Multiply each stream flow by its own mass fraction before combining streams.

## Mass fraction · mass fraction

{{Mass fraction|Mass of one constituent divided by total mixture mass}}. Find the first component mass percentage in a closed two-component mixture. x = component mass in kg. y = other component mass in kg.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

A volume percentage requires volume information. Equal masses can occupy unequal volumes.

A 30 kg stream contains 10% solids by mass. Only water leaves. Find final mass in kg at 25% solids.

Initial solids are 30 × 0.10 = 3 kg. The same 3 kg must equal one quarter of final mass. Compute 3 / 0.25. Water removed is 18 kg, a different requested result.
