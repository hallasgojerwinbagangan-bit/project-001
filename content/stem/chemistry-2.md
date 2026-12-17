---
id: chemistry-2
title: General Chemistry 2 · Concentration and dilution
subject: STEM
pillar: academics
summary: Conservation of solute gives initial concentration times volume equal to final concentration times volume. The denominator is the entire final solution volume.
objectives:
- Recover final concentration after two portions are combined in an ideal volume model.
- Calculate the final concentration in mmol/L for a nonreacting solute.
formulas:
- name: Dilution
  expr: R = x/y
  when: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L.
key_terms:
- term: Concentration
  definition: Amount of specified solute per volume of solution.
- term: Solute
  definition: Component whose amount is being tracked in solution.
- term: Molarity
  definition: Amount of solute in moles per litre of solution.
- term: Solvent
  definition: Medium in which a solute is dissolved.
- term: Amount balance
  definition: Accounting for the quantity entering, leaving or remaining.
- term: Dilution
  definition: Decrease in concentration through addition of solvent while solute amount stays fixed.
worked_problems:
- id: case-1
  problem: Find the final concentration in mmol/L for a nonreacting solute. Conserved solute amount in mmol = 6. Final solution volume in L = 3.
  given: x = 6, y = 3
  required: final concentration in mmol/L for a nonreacting solute
  steps:
  - Conservation of solute gives initial concentration times volume equal to final concentration times volume. The denominator is the entire final solution volume.
  - x = conserved solute amount in mmol. y = final solution volume in L.
  - Substitute into R = x/y.
  - Calculate R = 6/3 = 2.
  answer: '2'
  common_mistakes: Added solvent volume alone is not the final volume. A reaction would invalidate the conserved amount assumption.
- id: case-2
  problem: Find the final concentration in mmol/L for a nonreacting solute. Conserved solute amount in mmol = 4. Final solution volume in L = 5.
  given: x = 4, y = 5
  required: final concentration in mmol/L for a nonreacting solute
  steps:
  - Conservation of solute gives initial concentration times volume equal to final concentration times volume. The denominator is the entire final solution volume.
  - x = conserved solute amount in mmol. y = final solution volume in L.
  - Substitute into R = x/y.
  - Calculate R = 4/5 = 0.8.
  - Check against the first case. The signed change is 0.8 − (2) = -1.2.
  answer: '0.8'
  common_mistakes: Added solvent volume alone is not the final volume. A reaction would invalidate the conserved amount assumption.
- id: case-9
  problem: A model solution contains 0.20 mol in 0.50 L. Its volume doubles with no solute loss. Find final molarity in mol/L.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Initial concentration is 0.20/0.50 = 0.40 mol/L.
  - Final volume is 1.00 L.
  - Divide the unchanged 0.20 mol by 1.00 L.
  answer: '0.2'
  common_mistakes: Concentration halves while amount stays fixed.
legacy_item_ids:
  derived-quiz-medium-sry2y7: derived-quiz-medium-168j5jj
  derived-quiz-medium-3e3gtp: derived-quiz-medium-11p4gi5
  derived-quiz-hard-k7fu9z: derived-quiz-hard-1qfd9k7
  derived-practice-easy-1nqbihp: derived-practice-easy-4mupa5
  derived-practice-medium-1nqbihp: derived-practice-medium-4mupa5
  derived-practice-hard-1nqbihp: derived-practice-hard-4mupa5
  derived-spot-easy-1xrgtjg: derived-spot-easy-6aj3jg
  derived-spot-medium-1fkytq3: derived-spot-medium-2m2skb
  derived-spot-hard-zrr62q: derived-spot-hard-v1odcy
  derived-quiz-medium-1n79e9r: derived-quiz-medium-17ev6e7
  derived-quiz-medium-1hw5h55: derived-quiz-medium-jibgvd
  derived-quiz-hard-h5a2jz: derived-quiz-hard-1enshqn
  derived-practice-easy-plbjzt: derived-practice-easy-1yvenmh
  derived-practice-medium-plbjzt: derived-practice-medium-1yvenmh
  derived-practice-hard-plbjzt: derived-practice-hard-1yvenmh
  derived-spot-easy-lvrqw: derived-spot-easy-sas6zc
  derived-spot-medium-1u8n0e7: derived-spot-medium-1o63ba7
  derived-spot-hard-1f05jme: derived-spot-hard-i5iuuu
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A model solution contains 0.20 mol in 0.50 L. Its volume doubles with no solute loss. Find final molarity in mol/L. Give a number only.
  answer: '0.2'
  explanation: Initial concentration is 0.20/0.50 = 0.40 mol/L. Final volume is 1.00 L. Divide the unchanged 0.20 mol by 1.00 L. Concentration halves while amount stays fixed.
  variant: true
  concept: General Chemistry 2
- id: model-1
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 1 and y = 7. Choose
    the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Dilution. R = x/y. 1/7 = 0.143
  concept: Dilution
  variant: true
  choices:
  - A. 3.143
  - B. 0.429
  - C. 4.143
  - D. 0.143
- id: model-2
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 1 and y = 1. Choose
    the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. 1/1 = 1
  concept: Dilution
  variant: true
  choices:
  - A. 1
  - B. 2
  - C. 3
  - D. 5
- id: model-3
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 3 and y = 7. Choose
    the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Dilution. R = x/y. 3/7 = 0.429
  concept: Dilution
  variant: true
  choices:
  - A. 1.429
  - B. 4.429
  - C. 0.429
  - D. 21
- id: model-4
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 8 and y = 1. Choose
    the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. 8/1 = 8
  concept: Dilution
  variant: true
  choices:
  - A. 12
  - B. 8
  - C. 9
  - D. 7
- id: model-5
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 7 and y = 9. Choose
    the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. 7/9 = 0.778
  concept: Dilution
  variant: true
  choices:
  - A. 0.778
  - B. 3.778
  - C. 1.778
  - D. 1
- id: model-6
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 6 and y = 5. Choose
    the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Dilution. R = x/y. 6/5 = 1.2
  concept: Dilution
  variant: true
  choices:
  - A. 4.2
  - B. 0.2
  - C. 0.833
  - D. 1.2
- id: model-7
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 2 and y = 6. Choose
    the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. 2/6 = 0.333
  concept: Dilution
  variant: true
  choices:
  - A. 0.333
  - B. 2.333
  - C. 4.333
  - D. 1.333
- id: model-8
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 9 and y = 6. Choose
    the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. 9/6 = 1.5
  concept: Dilution
  variant: true
  choices:
  - A. 1.5
  - B. 3.5
  - C. 1.833
  - D. 15
- id: model-9
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 6 and y = 3. Choose
    the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. 6/3 = 2
  concept: Dilution
  variant: true
  choices:
  - A. 2
  - B. 3
  - C. 9
  - D. 6
- id: model-10
  difficulty: easy
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. Use x = 4 and y = 3. Choose
    the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Dilution. R = x/y. 4/3 = 1.333
  concept: Dilution
  variant: true
  choices:
  - A. 3.333
  - B. 2.333
  - C. 1.333
  - D. 0.333
- id: model-11
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 5. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Dilution. R = x/y. Correct x to 4 − 2 = 2. Then 2/5 = 0.4.
  concept: Dilution
  variant: true
  choices:
  - A. 1.4
  - B. 10
  - C. 0.8
  - D. 0.4
- id: model-12
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 5. The original
    x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 9 − 2 = 7. Then 7/5 = 1.4.
  concept: Dilution
  variant: true
  choices:
  - A. 35
  - B. 1.4
  - C. 1.8
  - D. 5.4
- id: model-13
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 8. The original
    x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. Correct x to 11 − 2 = 9. Then 9/8 = 1.125.
  concept: Dilution
  variant: true
  choices:
  - A. 1.125
  - B. 72
  - C. 0.125
  - D. 4.125
- id: model-14
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 5. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 10 − 2 = 8. Then 8/5 = 1.6.
  concept: Dilution
  variant: true
  choices:
  - A. 5.6
  - B. 1.6
  - C. 2.6
  - D. 0.625
- id: model-15
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 9. The original
    x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. Correct x to 5 − 2 = 3. Then 3/9 = 0.333.
  concept: Dilution
  variant: true
  choices:
  - A. 0.333
  - B. 3.333
  - C. 4.333
  - D. 1.333
- id: model-16
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 8. The original
    x of 8 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Dilution. R = x/y. Correct x to 8 − 2 = 6. Then 6/8 = 0.75.
  concept: Dilution
  variant: true
  choices:
  - A. 3.75
  - B. 1.333
  - C. 0.75
  - D. 14
- id: model-17
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 7. The original
    x of 8 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 8 − 2 = 6. Then 6/7 = 0.857.
  concept: Dilution
  variant: true
  choices:
  - A. -0.143
  - B. 0.857
  - C. 3.857
  - D. 4.857
- id: model-18
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 1. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 4 − 2 = 2. Then 2/1 = 2.
  concept: Dilution
  variant: true
  choices:
  - A. 4
  - B. 2
  - C. 0.5
  - D. 1
- id: model-19
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 4. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 6 − 2 = 4. Then 4/4 = 1.
  concept: Dilution
  variant: true
  choices:
  - A. 8
  - B. 1
  - C. 16
  - D. 3
- id: model-20
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 6. The original
    x of 7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Dilution. R = x/y. Correct x to 7 − 2 = 5. Then 5/6 = 0.833.
  concept: Dilution
  variant: true
  choices:
  - A. 30
  - B. 1.2
  - C. -0.167
  - D. 0.833
- id: model-21
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 8. The original
    x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 4 − 2 = 2. Then 2/8 = 0.25.
  concept: Dilution
  variant: true
  choices:
  - A. -0.75
  - B. 0.25
  - C. 1.25
  - D. 16
- id: model-22
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 4. The original
    x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Dilution. R = x/y. Correct x to 9 − 2 = 7. Then 7/4 = 1.75.
  concept: Dilution
  variant: true
  choices:
  - A. 28
  - B. 0.75
  - C. 1.75
  - D. 2.25
- id: model-23
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 9. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. Correct x to 10 − 2 = 8. Then 8/9 = 0.889.
  concept: Dilution
  variant: true
  choices:
  - A. 0.889
  - B. -0.111
  - C. 72
  - D. 2.889
- id: model-24
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 8. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. Correct x to 10 − 2 = 8. Then 8/8 = 1.
  concept: Dilution
  variant: true
  choices:
  - A. 1
  - B. 16
  - C. 4
  - D. 5
- id: model-25
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 7. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Dilution. R = x/y. Correct x to 10 − 2 = 8. Then 8/7 = 1.143.
  concept: Dilution
  variant: true
  choices:
  - A. 1.143
  - B. 4.143
  - C. 0.143
  - D. 0.875
- id: model-26
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 2. The original
    x of 8 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 8 − 2 = 6. Then 6/2 = 3.
  concept: Dilution
  variant: true
  choices:
  - A. 7
  - B. 3
  - C. 12
  - D. 4
- id: model-27
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 4. The original
    x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 10 − 2 = 8. Then 8/4 = 2.
  concept: Dilution
  variant: true
  choices:
  - A. 12
  - B. 2
  - C. 1
  - D. 2.5
- id: model-28
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 2. The original
    x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Dilution. R = x/y. Correct x to 3 − 2 = 1. Then 1/2 = 0.5.
  concept: Dilution
  variant: true
  choices:
  - A. 4.5
  - B. 0.5
  - C. 3
  - D. 2.5
- id: model-29
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 2. The original
    x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Dilution. R = x/y. Correct x to 6 − 2 = 4. Then 4/2 = 2.
  concept: Dilution
  variant: true
  choices:
  - A. 8
  - B. 5
  - C. 0.5
  - D. 2
- id: model-30
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 8. The original
    x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Dilution. R = x/y. Correct x to 9 − 2 = 7. Then 7/8 = 0.875.
  concept: Dilution
  variant: true
  choices:
  - A. -0.125
  - B. 1.143
  - C. 0.875
  - D. 56
- id: model-31
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 4. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1.25'
  explanation: Dilution. R = x/y. Correct x to 7 − 2 = 5. Then 5/4 = 1.25.
  concept: Dilution
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 1. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Dilution. R = x/y. Correct x to 7 − 2 = 5. Then 5/1 = 5.
  concept: Dilution
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 8. The original
    x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.125'
  explanation: Dilution. R = x/y. Correct x to 3 − 2 = 1. Then 1/8 = 0.125.
  concept: Dilution
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 5. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Dilution. R = x/y. Correct x to 7 − 2 = 5. Then 5/5 = 1.
  concept: Dilution
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L. The recorded y is 2. The original
    x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2.5'
  explanation: Dilution. R = x/y. Correct x to 7 − 2 = 5. Then 5/2 = 2.5.
  concept: Dilution
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (2, 7) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.048'
  explanation: Dilution. R = x/y. A gives 2/7 = 0.286. B gives 7/3 = 2.333. Subtract using unrounded values to obtain 2.048.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (9, 5) and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.8'
  explanation: Dilution. R = x/y. A gives 9/5 = 1.8. B gives 7/7 = 1. Subtract using unrounded values to obtain -0.8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (3, 4) and B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5.25'
  explanation: Dilution. R = x/y. A gives 3/4 = 0.75. B gives 6/1 = 6. Subtract using unrounded values to obtain 5.25.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (9, 7) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.786'
  explanation: Dilution. R = x/y. A gives 9/7 = 1.286. B gives 2/4 = 0.5. Subtract using unrounded values to obtain -0.786.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (4, 1) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Dilution. R = x/y. A gives 4/1 = 4. B gives 6/6 = 1. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (3, 5) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.1'
  explanation: Dilution. R = x/y. A gives 3/5 = 0.6. B gives 4/8 = 0.5. Subtract using unrounded values to obtain -0.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (1, 9) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.889'
  explanation: Dilution. R = x/y. A gives 1/9 = 0.111. B gives 3/1 = 3. Subtract using unrounded values to obtain 2.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (5, 8) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.875'
  explanation: Dilution. R = x/y. A gives 5/8 = 0.625. B gives 3/2 = 1.5. Subtract using unrounded values to obtain 0.875.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (1, 5) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.6'
  explanation: Dilution. R = x/y. A gives 1/5 = 0.2. B gives 4/5 = 0.8. Subtract using unrounded values to obtain 0.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (7, 2) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.944'
  explanation: Dilution. R = x/y. A gives 7/2 = 3.5. B gives 5/9 = 0.556. Subtract using unrounded values to obtain -2.944.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (6, 4) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.125'
  explanation: Dilution. R = x/y. A gives 6/4 = 1.5. B gives 3/8 = 0.375. Subtract using unrounded values to obtain -1.125.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (1, 4) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.417'
  explanation: Dilution. R = x/y. A gives 1/4 = 0.25. B gives 8/3 = 2.667. Subtract using unrounded values to obtain 2.417.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (9, 1) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.333'
  explanation: Dilution. R = x/y. A gives 9/1 = 9. B gives 6/9 = 0.667. Subtract using unrounded values to obtain -8.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (7, 3) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.833'
  explanation: Dilution. R = x/y. A gives 7/3 = 2.333. B gives 3/6 = 0.5. Subtract using unrounded values to obtain -1.833.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (7, 7) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.429'
  explanation: Dilution. R = x/y. A gives 7/7 = 1. B gives 4/7 = 0.571. Subtract using unrounded values to obtain -0.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (6, 1) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Dilution. R = x/y. A gives 6/1 = 6. B gives 3/3 = 1. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (2, 4) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.167'
  explanation: Dilution. R = x/y. A gives 2/4 = 0.5. B gives 2/3 = 0.667. Subtract using unrounded values to obtain 0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (6, 6) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.5'
  explanation: Dilution. R = x/y. A gives 6/6 = 1. B gives 9/2 = 4.5. Subtract using unrounded values to obtain 3.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (4, 8) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.167'
  explanation: Dilution. R = x/y. A gives 4/8 = 0.5. B gives 4/6 = 0.667. Subtract using unrounded values to obtain 0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (3, 1) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Dilution. R = x/y. A gives 3/1 = 3. B gives 9/9 = 1. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (3, 2) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.167'
  explanation: Dilution. R = x/y. A gives 3/2 = 1.5. B gives 1/3 = 0.333. Subtract using unrounded values to obtain -1.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (4, 5) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.45'
  explanation: Dilution. R = x/y. A gives 4/5 = 0.8. B gives 9/4 = 2.25. Subtract using unrounded values to obtain 1.45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (5, 9) and B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.111'
  explanation: Dilution. R = x/y. A gives 5/9 = 0.556. B gives 5/3 = 1.667. Subtract using unrounded values to obtain 1.111.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (3, 8) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.339'
  explanation: Dilution. R = x/y. A gives 3/8 = 0.375. B gives 5/7 = 0.714. Subtract using unrounded values to obtain 0.339.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (8, 3) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.333'
  explanation: Dilution. R = x/y. A gives 8/3 = 2.667. B gives 9/3 = 3. Subtract using unrounded values to obtain 0.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (6, 9) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.333'
  explanation: Dilution. R = x/y. A gives 6/9 = 0.667. B gives 7/1 = 7. Subtract using unrounded values to obtain 6.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (3, 6) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.056'
  explanation: Dilution. R = x/y. A gives 3/6 = 0.5. B gives 4/9 = 0.444. Subtract using unrounded values to obtain -0.056.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (4, 7) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.762'
  explanation: Dilution. R = x/y. A gives 4/7 = 0.571. B gives 8/6 = 1.333. Subtract using unrounded values to obtain 0.762.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (3, 3) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.833'
  explanation: Dilution. R = x/y. A gives 3/3 = 1. B gives 1/6 = 0.167. Subtract using unrounded values to obtain -0.833.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the final concentration in mmol/L for a nonreacting solute, find the signed change from A to B. x = conserved solute amount in mmol. y = final solution volume
    in L. A uses (2, 3) and B uses (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.333'
  explanation: Dilution. R = x/y. A gives 2/3 = 0.667. B gives 2/2 = 1. Subtract using unrounded values to obtain 0.333.
  concept: Change across cases
  variant: true
  type: identification
order: 13
track: STEM
contexts:
- senior_high
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: DepEd SHS · subject crosswalk
semester: Flexible review
minutes: 13
prerequisites:
- chemistry-1
verified_by: KitePorch
last_verified: '2026-12-17'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- KitePorch original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Corrected case-sensitive notation in two worked examples
---

## The denominator belongs to the whole solution

A paper exercise gives 0.20 L of a 0.50 mol/L solution. The amount of solute is 0.20 × 0.50 = 0.10 mol. Another portion of the same solute contains 0.03 mol in 0.10 L. If volumes add and nothing reacts, the combined amount is 0.13 mol in 0.30 L.

Divide 0.13 by 0.30 to obtain approximately 0.433 mol/L. The simple average of 0.50 and 0.30 is 0.40, which would require equal volumes. If a problem specifies the measured final volume, use that measurement. Conservation of solute does not imply that separate liquid volumes always add exactly.

For a conserved solute, C₁V₁ = C₂V₂. Here C is concentration, V is total volume and the subscripts identify initial and final states. Millilitres cancel in a volume ratio if used consistently.

## Dilution · concentration

{{Concentration|Amount of specified solute per volume of solution}}. Find the final concentration in mmol/L for a nonreacting solute. x = conserved solute amount in mmol. y = final solution volume in L.

Added solvent volume alone is not the final volume. A reaction would invalidate the conserved amount assumption.

A model solution contains 0.20 mol in 0.50 L. Its volume doubles with no solute loss. Find final molarity in mol/L.

Initial concentration is 0.20/0.50 = 0.40 mol/L. Final volume is 1.00 L. Divide the unchanged 0.20 mol by 1.00 L. Concentration halves while amount stays fixed.
