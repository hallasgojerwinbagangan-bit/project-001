---
id: gas-data
title: General Academic Strand · Reading a community survey
subject: GAS
pillar: academics
summary: Define the population being summarized before reporting a percentage. Excluding undecided responses changes the denominator and should be stated explicitly.
objectives:
- Weight subgroup results using population shares rather than equal response counts.
- Calculate the support percentage among respondents choosing one of these two options.
formulas:
- name: Survey share
  expr: R = 100 × x/(x+y)
  when: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Sampling frame
  definition: List or mechanism from which respondents can be selected.
- term: Eligible population
  definition: People meeting the survey inclusion rule.
- term: Survey weight
  definition: Factor specifying how much influence a response has on an estimate.
- term: Poststratification
  definition: Adjustment to align group weights with known population shares.
- term: Nonresponse
  definition: Failure to obtain a usable reply from a selected person.
- term: Coverage error
  definition: Mismatch between the intended population and those accessible to selection.
worked_problems:
- id: case-1
  problem: Find the support percentage among respondents choosing one of these two options. Respondents supporting a proposal = 6. Respondents opposing it = 3.
  given: x = 6, y = 3
  required: support percentage among respondents choosing one of these two options
  steps:
  - Define the population being summarized before reporting a percentage. Excluding undecided responses changes the denominator and should be stated explicitly.
  - x = respondents supporting a proposal. y = respondents opposing it.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 6/(6+3) = 66.667.
  answer: '66.667'
  common_mistakes: A voluntary survey cannot establish the preference of every resident. Report how respondents were recruited.
- id: case-2
  problem: Find the support percentage among respondents choosing one of these two options. Respondents supporting a proposal = 4. Respondents opposing it = 5.
  given: x = 4, y = 5
  required: support percentage among respondents choosing one of these two options
  steps:
  - Define the population being summarized before reporting a percentage. Excluding undecided responses changes the denominator and should be stated explicitly.
  - x = respondents supporting a proposal. y = respondents opposing it.
  - Substitute into R = 100 × x/(x+y).
  - Calculate R = 100 × 4/(4+5) = 44.444.
  - Check against the first case. The signed change is 44.444 − (66.667) = -22.222.
  answer: '44.444'
  common_mistakes: A voluntary survey cannot establish the preference of every resident. Report how respondents were recruited.
quiz:
- id: model-1
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 3 and
    y = 9. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Survey share. R = 100 × x/(x+y). 100 × 3/(3+9) = 25
  concept: Survey share
  variant: true
  choices:
  - A. 26
  - B. 29
  - C. 25
  - D. 27
- id: model-2
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 1 and
    y = 1. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Survey share. R = 100 × x/(x+y). 100 × 1/(1+1) = 50
  concept: Survey share
  variant: true
  choices:
  - A. 51
  - B. 2
  - C. 50
  - D. 54
- id: model-3
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 4 and
    y = 2. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Survey share. R = 100 × x/(x+y). 100 × 4/(4+2) = 66.667
  concept: Survey share
  variant: true
  choices:
  - A. 69.667
  - B. 66.667
  - C. 33.333
  - D. 75
- id: model-4
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 2 and
    y = 8. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). 100 × 2/(2+8) = 20
  concept: Survey share
  variant: true
  choices:
  - A. 21
  - B. 10
  - C. 16
  - D. 20
- id: model-5
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 9 and
    y = 9. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Survey share. R = 100 × x/(x+y). 100 × 9/(9+9) = 50
  concept: Survey share
  variant: true
  choices:
  - A. 52
  - B. 18
  - C. 50
  - D. 81
- id: model-6
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 2 and
    y = 2. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). 100 × 2/(2+2) = 50
  concept: Survey share
  variant: true
  choices:
  - A. 54
  - B. 52
  - C. 53
  - D. 50
- id: model-7
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 7 and
    y = 5. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Survey share. R = 100 × x/(x+y). 100 × 7/(7+5) = 58.333
  concept: Survey share
  variant: true
  choices:
  - A. 64.286
  - B. 58.333
  - C. 60.333
  - D. 41.667
- id: model-8
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 5 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). 100 × 5/(5+6) = 45.455
  concept: Survey share
  variant: true
  choices:
  - A. 11
  - B. 54.545
  - C. 47.455
  - D. 45.455
- id: model-9
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 4 and
    y = 8. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Survey share. R = 100 × x/(x+y). 100 × 4/(4+8) = 33.333
  concept: Survey share
  variant: true
  choices:
  - A. 35.333
  - B. 33.333
  - C. 66.667
  - D. 37.333
- id: model-10
  difficulty: easy
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. Use x = 6 and
    y = 8. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). 100 × 6/(6+8) = 42.857
  concept: Survey share
  variant: true
  choices:
  - A. 48
  - B. 45.857
  - C. 57.143
  - D. 42.857
- id: model-11
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 2. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+2) = 75.
  concept: Survey share
  variant: true
  choices:
  - A. 75
  - B. 77
  - C. 79
  - D. 8
- id: model-12
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 6. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+6) = 53.846.
  concept: Survey share
  variant: true
  choices:
  - A. 53.846
  - B. 46.154
  - C. 56.846
  - D. 55.846
- id: model-13
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 4. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+4) = 66.667.
  concept: Survey share
  variant: true
  choices:
  - A. 33.333
  - B. 70.667
  - C. 66.667
  - D. 69.667
- id: model-14
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 9. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+9) = 35.714.
  concept: Survey share
  variant: true
  choices:
  - A. 35.714
  - B. 14
  - C. 34.714
  - D. 36.714
- id: model-15
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 4. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+4) = 50.
  concept: Survey share
  variant: true
  choices:
  - A. 52
  - B. 50
  - C. 54
  - D. 60
- id: model-16
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 4. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+4) = 42.857.
  concept: Survey share
  variant: true
  choices:
  - A. 43.857
  - B. 57.143
  - C. 41.857
  - D. 42.857
- id: model-17
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 7. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+7) = 36.364.
  concept: Survey share
  variant: true
  choices:
  - A. 11
  - B. 39.364
  - C. 46.154
  - D. 36.364
- id: model-18
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 7. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 9 − 2 = 7. Then 100 × 7/(7+7) = 50.
  concept: Survey share
  variant: true
  choices:
  - A. 14
  - B. 49
  - C. 52
  - D. 50
- id: model-19
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 3. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+3) = 62.5.
  concept: Survey share
  variant: true
  choices:
  - A. 62.5
  - B. 64.5
  - C. 65.5
  - D. 63.5
- id: model-20
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 7. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+7) = 12.5.
  concept: Survey share
  variant: true
  choices:
  - A. 14.5
  - B. 11.5
  - C. 8
  - D. 12.5
- id: model-21
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 5. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+5) = 37.5.
  concept: Survey share
  variant: true
  choices:
  - A. 62.5
  - B. 50
  - C. 8
  - D. 37.5
- id: model-22
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 3. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+3) = 75.
  concept: Survey share
  variant: true
  choices:
  - A. 75
  - B. 78
  - C. 27
  - D. 76
- id: model-23
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 7. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+7) = 53.333.
  concept: Survey share
  variant: true
  choices:
  - A. 53.333
  - B. 56.333
  - C. 55.333
  - D. 57.333
- id: model-24
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 9. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 6 − 2 = 4. Then 100 × 4/(4+9) = 30.769.
  concept: Survey share
  variant: true
  choices:
  - A. 33.769
  - B. 31.769
  - C. 32.769
  - D. 30.769
- id: model-25
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 3. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 4 − 2 = 2. Then 100 × 2/(2+3) = 40.
  concept: Survey share
  variant: true
  choices:
  - A. 39
  - B. 42
  - C. 40
  - D. 44
- id: model-26
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 2. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+2) = 80.
  concept: Survey share
  variant: true
  choices:
  - A. 84
  - B. 83.333
  - C. 80
  - D. 20
- id: model-27
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 7. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 7 − 2 = 5. Then 100 × 5/(5+7) = 41.667.
  concept: Survey share
  variant: true
  choices:
  - A. 41.667
  - B. 35
  - C. 45.667
  - D. 44.667
- id: model-28
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 9. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+9) = 10.
  concept: Survey share
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 90
  - D. 25
- id: model-29
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 6. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 8 − 2 = 6. Then 100 × 6/(6+6) = 50.
  concept: Survey share
  variant: true
  choices:
  - A. 36
  - B. 12
  - C. 53
  - D. 50
- id: model-30
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 8. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 5 − 2 = 3. Then 100 × 3/(3+8) = 27.273.
  concept: Survey share
  variant: true
  choices:
  - A. 30.273
  - B. 28.273
  - C. 27.273
  - D. 11
- id: model-31
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 5. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '64.286'
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+5) = 64.286.
  concept: Survey share
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 3. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '72.727'
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+3) = 72.727.
  concept: Survey share
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 8. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '11.111'
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 3 − 2 = 1. Then 100 × 1/(1+8) = 11.111.
  concept: Survey share
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 4. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '69.231'
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 11 − 2 = 9. Then 100 × 9/(9+4) = 69.231.
  concept: Survey share
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it. The recorded
    y is 8. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Survey share. R = 100 × x/(x+y). Correct x to 10 − 2 = 8. Then 100 × 8/(8+8) = 50.
  concept: Survey share
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (5, 5) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 5/(5+5) = 50. B gives 100 × 3/(3+2) = 60. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (3, 6) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-19.048'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 3/(3+6) = 33.333. B gives 100 × 1/(1+6) = 14.286. Subtract using unrounded values to obtain -19.048.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (7, 4) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-46.97'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 7/(7+4) = 63.636. B gives 100 × 1/(1+5) = 16.667. Subtract using unrounded values to obtain -46.97.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (9, 7) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '25.568'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 9/(9+7) = 56.25. B gives 100 × 9/(9+2) = 81.818. Subtract using unrounded values to obtain 25.568.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (7, 9) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.75'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 7/(7+9) = 43.75. B gives 100 × 4/(4+6) = 40. Subtract using unrounded values to obtain -3.75.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (2, 7) and B uses (4, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '34.921'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 2/(2+7) = 22.222. B gives 100 × 4/(4+3) = 57.143. Subtract using unrounded values to obtain 34.921.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (7, 2) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-44.444'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 7/(7+2) = 77.778. B gives 100 × 2/(2+4) = 33.333. Subtract using unrounded values to obtain -44.444.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (1, 3) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30.556'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 1/(1+3) = 25. B gives 100 × 5/(5+4) = 55.556. Subtract using unrounded values to obtain 30.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (5, 2) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.429'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 5/(5+2) = 71.429. B gives 100 × 7/(7+3) = 70. Subtract using unrounded values to obtain -1.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (2, 9) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11.818'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 2/(2+9) = 18.182. B gives 100 × 3/(3+7) = 30. Subtract using unrounded values to obtain 11.818.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (2, 1) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 2/(2+1) = 66.667. B gives 100 × 7/(7+8) = 46.667. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (6, 4) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-31.429'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 6/(6+4) = 60. B gives 100 × 2/(2+5) = 28.571. Subtract using unrounded values to obtain -31.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (1, 4) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '70'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 1/(1+4) = 20. B gives 100 × 9/(9+1) = 90. Subtract using unrounded values to obtain 70.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (3, 2) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27.5'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 3/(3+2) = 60. B gives 100 × 7/(7+1) = 87.5. Subtract using unrounded values to obtain 27.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (1, 6) and B uses (9, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '38.655'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 1/(1+6) = 14.286. B gives 100 × 9/(9+8) = 52.941. Subtract using unrounded values to obtain 38.655.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (1, 5) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '66.667'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 1/(1+5) = 16.667. B gives 100 × 5/(5+1) = 83.333. Subtract using unrounded values to obtain 66.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (9, 2) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21.818'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 9/(9+2) = 81.818. B gives 100 × 9/(9+6) = 60. Subtract using unrounded values to obtain -21.818.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (4, 6) and B uses (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '17.143'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 4/(4+6) = 40. B gives 100 × 8/(8+6) = 57.143. Subtract using unrounded values to obtain 17.143.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (4, 3) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '31.746'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 4/(4+3) = 57.143. B gives 100 × 8/(8+1) = 88.889. Subtract using unrounded values to obtain 31.746.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (2, 4) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11.111'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 2/(2+4) = 33.333. B gives 100 × 4/(4+5) = 44.444. Subtract using unrounded values to obtain 11.111.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (5, 4) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.497'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 5/(5+4) = 55.556. B gives 100 × 8/(8+9) = 47.059. Subtract using unrounded values to obtain -8.497.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (7, 3) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8.462'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 7/(7+3) = 70. B gives 100 × 8/(8+5) = 61.538. Subtract using unrounded values to obtain -8.462.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (3, 7) and B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 3/(3+7) = 30. B gives 100 × 4/(4+1) = 80. Subtract using unrounded values to obtain 50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (7, 8) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.879'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 7/(7+8) = 46.667. B gives 100 × 6/(6+5) = 54.545. Subtract using unrounded values to obtain 7.879.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (2, 5) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9.89'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 2/(2+5) = 28.571. B gives 100 × 5/(5+8) = 38.462. Subtract using unrounded values to obtain 9.89.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (9, 1) and B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 9/(9+1) = 90. B gives 100 × 3/(3+1) = 75. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (7, 1) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-47.5'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 7/(7+1) = 87.5. B gives 100 × 6/(6+9) = 40. Subtract using unrounded values to obtain -47.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (9, 8) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.941'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 9/(9+8) = 52.941. B gives 100 × 3/(3+3) = 50. Subtract using unrounded values to obtain -2.941.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (5, 1) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-58.333'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 5/(5+1) = 83.333. B gives 100 × 2/(2+6) = 25. Subtract using unrounded values to obtain -58.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the support percentage among respondents choosing one of these two options, find the signed change from A to B. x = respondents supporting a proposal. y = respondents
    opposing it. A uses (9, 6) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26.667'
  explanation: Survey share. R = 100 × x/(x+y). A gives 100 × 9/(9+6) = 60. B gives 100 × 1/(1+2) = 33.333. Subtract using unrounded values to obtain -26.667.
  concept: Change across cases
  variant: true
  type: identification
order: 1
track: GAS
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

## A survey with unequal section sizes

A campus group contains eighty daytime and twenty evening members. Ten respondents from each section participate. Eight daytime respondents and four evening respondents support a proposal. Pooling replies produces 12/20 = 60 percent, giving each section half the influence.

Using the stated population shares produces 0.8 × 0.8 + 0.2 × 0.4 = 0.72, or 72 percent. This adjustment assumes the respondents are informative about their own sections. If only enthusiasts replied, weighting by section size does not remove that bias. Document the invitation method and the number missed in each group.

## Survey share · sampling frame

{{Sampling frame|List or mechanism from which respondents can be selected}}. Find the support percentage among respondents choosing one of these two options. x = respondents supporting a proposal. y = respondents opposing it.

With x = 6 and y = 3, the calculation gives `100 × 6/(6+3) = 66.667`. Hold y at 3 and raise x to 7. The result becomes `100 × 7/(7+3) = 70`. The change attributable to this one input under the stated model is **3.333**.

A voluntary survey cannot establish the preference of every resident. Report how respondents were recruited.

To plan a follow-up, list the reasons a person could be missing. An evening class may never receive a daytime announcement. Another student may receive it and decline. A third may reply after the deadline. Each creates a different documentation need. Publishing a response rate without explaining how invitations were distributed can make the sample appear more representative than it was.
