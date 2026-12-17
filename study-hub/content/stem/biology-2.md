---
id: biology-2
title: General Biology 2 · Allele frequencies
subject: STEM
pillar: academics
summary: Each diploid individual carries two copies at an autosomal locus. Count copies of the allele and divide by all copies sampled.
objectives:
- Calculate allele frequencies from a complete diploid genotype table.
- Calculate the allele A frequency given x total copies across all groups.
formulas:
- name: Gene counting
  expr: R = x/(20 × y)
  when: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms.
key_terms:
- term: Allele
  definition: One of the sequence alternatives at a genetic locus.
- term: Genotype
  definition: Allele combination at a specified locus.
- term: Heterozygote
  definition: Individual carrying two different alleles at the locus.
- term: Homozygote
  definition: An individual with two matching allele copies at the diploid locus considered.
- term: Locus
  definition: Position of interest in a genome.
- term: Allele pool
  definition: Set of allele copies included in a frequency calculation.
worked_problems:
- id: case-1
  problem: Find the allele A frequency given x total copies across all groups. Total copies of allele A in the sample = 6. Number of groups of ten diploid organisms = 3.
  given: x = 6, y = 3
  required: allele A frequency given x total copies across all groups
  steps:
  - Each diploid individual carries two copies at an autosomal locus. Count copies of the allele and divide by all copies sampled.
  - x = total copies of allele A in the sample. y = number of groups of ten diploid organisms.
  - Substitute into R = x/(20 × y).
  - Calculate R = 6/(20 × 3) = 0.1.
  answer: '0.1'
  common_mistakes: Heterozygotes contribute one A copy each. A frequency alone cannot establish random mating.
- id: case-2
  problem: Find the allele A frequency given x total copies across all groups. Total copies of allele A in the sample = 4. Number of groups of ten diploid organisms = 5.
  given: x = 4, y = 5
  required: allele A frequency given x total copies across all groups
  steps:
  - Each diploid individual carries two copies at an autosomal locus. Count copies of the allele and divide by all copies sampled.
  - x = total copies of allele A in the sample. y = number of groups of ten diploid organisms.
  - Substitute into R = x/(20 × y).
  - Calculate R = 4/(20 × 5) = 0.04.
  - Check against the first case. The signed change is 0.04 − (0.1) = -0.06.
  answer: '0.04'
  common_mistakes: Heterozygotes contribute one A copy each. A frequency alone cannot establish random mating.
- id: case-9
  problem: A sample contains 12 AA, 16 Aa and 12 aa individuals. Find the frequency of allele A.
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - Total individuals are 12 + 16 + 12 = 40.
  - Count A copies as 2 × 12 + 16 = 40.
  - Divide 40 by the 80 total allele copies.
  answer: '0.5'
  common_mistakes: The fraction of individuals carrying A is a different quantity.
legacy_item_ids:
  derived-quiz-hard-quneao: derived-quiz-hard-zzwuil
  derived-quiz-medium-1a74bsj: derived-quiz-medium-tna97s
  derived-quiz-medium-xrtuec: derived-quiz-medium-7vzmgo
  derived-quiz-hard-11uxjtx: derived-quiz-hard-ucj0l0
  derived-practice-easy-1ocdi5q: derived-practice-easy-tpns1x
  derived-practice-medium-1ocdi5q: derived-practice-medium-tpns1x
  derived-practice-hard-1ocdi5q: derived-practice-hard-tpns1x
  derived-spot-easy-1nbhh1j: derived-spot-easy-15h5wys
  derived-spot-medium-1m9i454: derived-spot-medium-1uf8dlf
  derived-spot-hard-1xi462p: derived-spot-hard-1h5tkbu
  derived-quiz-medium-1sdu3l4: derived-quiz-medium-em9n8x
  derived-quiz-medium-1iz03ug: derived-quiz-medium-3agpno
  derived-quiz-hard-afw3ua: derived-quiz-hard-93d3sp
  derived-practice-easy-lbsmia: derived-practice-easy-11zq9m9
  derived-practice-medium-lbsmia: derived-practice-medium-11zq9m9
  derived-practice-hard-lbsmia: derived-practice-hard-11zq9m9
  derived-spot-easy-ofsu5n: derived-spot-easy-ehig80
  derived-spot-medium-1v034pg: derived-spot-medium-1bt7phj
  derived-spot-hard-vqnosd: derived-spot-hard-4ys3xq
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: A sample contains 12 AA, 16 Aa and 12 aa individuals. Find the frequency of allele A. Give a number only.
  answer: '0.5'
  explanation: Total individuals are 12 + 16 + 12 = 40. Count A copies as 2 × 12 + 16 = 40. Divide 40 by the 80 total allele copies. The fraction of individuals carrying A
    is a different quantity.
  variant: true
  concept: General Biology 2
- id: model-1
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 1
    and y = 3. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). 1/(20 × 3) = 0.017
  concept: Gene counting
  variant: true
  choices:
  - A. 0.05
  - B. 0.017
  - C. 3.017
  - D. 4.017
- id: model-2
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 6
    and y = 2. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). 6/(20 × 2) = 0.15
  concept: Gene counting
  variant: true
  choices:
  - A. 0.15
  - B. 0.2
  - C. -0.85
  - D. 1.15
- id: model-3
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 8
    and y = 9. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). 8/(20 × 9) = 0.044
  concept: Gene counting
  variant: true
  choices:
  - A. -0.956
  - B. 0.044
  - C. 17
  - D. 4.044
- id: model-4
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 8
    and y = 2. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Gene counting. R = x/(20 × y). 8/(20 × 2) = 0.2
  concept: Gene counting
  variant: true
  choices:
  - A. 4.2
  - B. 0.25
  - C. 0.2
  - D. 0.013
- id: model-5
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 3
    and y = 8. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Gene counting. R = x/(20 × y). 3/(20 × 8) = 0.019
  concept: Gene counting
  variant: true
  choices:
  - A. 4.019
  - B. 0.031
  - C. 0.019
  - D. 3.019
- id: model-6
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 3
    and y = 3. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). 3/(20 × 3) = 0.05
  concept: Gene counting
  variant: true
  choices:
  - A. 1.05
  - B. 0.05
  - C. 9
  - D. 4.05
- id: model-7
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 6
    and y = 4. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). 6/(20 × 4) = 0.075
  concept: Gene counting
  variant: true
  choices:
  - A. 0.075
  - B. 0.1
  - C. 10
  - D. 1.075
- id: model-8
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 1
    and y = 2. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). 1/(20 × 2) = 0.025
  concept: Gene counting
  variant: true
  choices:
  - A. 0.025
  - B. 0.1
  - C. 4.025
  - D. 3.025
- id: model-9
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 3
    and y = 1. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). 3/(20 × 1) = 0.15
  concept: Gene counting
  variant: true
  choices:
  - A. 0.15
  - B. 4.15
  - C. 3
  - D. 3.15
- id: model-10
  difficulty: easy
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. Use x = 6
    and y = 1. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). 6/(20 × 1) = 0.3
  concept: Gene counting
  variant: true
  choices:
  - A. 0.008
  - B. 0.3
  - C. 6
  - D. -0.7
- id: model-11
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 7. The original x of 7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). Correct x to 7 − 2 = 5. Then 5/(20 × 7) = 0.036.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.07
  - B. 0.036
  - C. 35
  - D. 4.036
- id: model-12
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 8. The original x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Gene counting. R = x/(20 × y). Correct x to 4 − 2 = 2. Then 2/(20 × 8) = 0.013.
  concept: Gene counting
  variant: true
  choices:
  - A. 16
  - B. 2.013
  - C. 3.013
  - D. 0.013
- id: model-13
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 6. The original x of 7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). Correct x to 7 − 2 = 5. Then 5/(20 × 6) = 0.042.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.042
  - B. 3.042
  - C. 4.042
  - D. -0.958
- id: model-14
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 4. The original x of 10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). Correct x to 10 − 2 = 8. Then 8/(20 × 4) = 0.1.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.1
  - B. 4.1
  - C. 0.025
  - D. 0.125
- id: model-15
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 6. The original x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Gene counting. R = x/(20 × y). Correct x to 5 − 2 = 3. Then 3/(20 × 6) = 0.025.
  concept: Gene counting
  variant: true
  choices:
  - A. 18
  - B. 3.025
  - C. 1.025
  - D. 0.025
- id: model-16
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 4. The original x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). Correct x to 3 − 2 = 1. Then 1/(20 × 4) = 0.013.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.013
  - B. 4.013
  - C. 2.013
  - D. -0.988
- id: model-17
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 3. The original x of 8 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Gene counting. R = x/(20 × y). Correct x to 8 − 2 = 6. Then 6/(20 × 3) = 0.1.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.133
  - B. 18
  - C. -0.9
  - D. 0.1
- id: model-18
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 9. The original x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). Correct x to 5 − 2 = 3. Then 3/(20 × 9) = 0.017.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.017
  - B. 4.017
  - C. 12
  - D. 0.15
- id: model-19
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 7. The original x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Gene counting. R = x/(20 × y). Correct x to 6 − 2 = 4. Then 4/(20 × 7) = 0.029.
  concept: Gene counting
  variant: true
  choices:
  - A. 4.029
  - B. 11
  - C. 28
  - D. 0.029
- id: model-20
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 1. The original x of 6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). Correct x to 6 − 2 = 4. Then 4/(20 × 1) = 0.2.
  concept: Gene counting
  variant: true
  choices:
  - A. 4.2
  - B. 0.2
  - C. -0.8
  - D. 1.2
- id: model-21
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 4. The original x of 7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). Correct x to 7 − 2 = 5. Then 5/(20 × 4) = 0.062.
  concept: Gene counting
  variant: true
  choices:
  - A. -0.938
  - B. 0.062
  - C. 0.04
  - D. 2.062
- id: model-22
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 4. The original x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Gene counting. R = x/(20 × y). Correct x to 11 − 2 = 9. Then 9/(20 × 4) = 0.113.
  concept: Gene counting
  variant: true
  choices:
  - A. 2.112
  - B. 36
  - C. 0.113
  - D. 1.113
- id: model-23
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 5. The original x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Gene counting. R = x/(20 × y). Correct x to 11 − 2 = 9. Then 9/(20 × 5) = 0.09.
  concept: Gene counting
  variant: true
  choices:
  - A. 2.09
  - B. 0.028
  - C. 45
  - D. 0.09
- id: model-24
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 5. The original x of 5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Gene counting. R = x/(20 × y). Correct x to 5 − 2 = 3. Then 3/(20 × 5) = 0.03.
  concept: Gene counting
  variant: true
  choices:
  - A. 4.03
  - B. 8
  - C. -0.97
  - D. 0.03
- id: model-25
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 5. The original x of 3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Gene counting. R = x/(20 × y). Correct x to 3 − 2 = 1. Then 1/(20 × 5) = 0.01.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.03
  - B. 1.01
  - C. 0.01
  - D. 4.01
- id: model-26
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 3. The original x of 4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Gene counting. R = x/(20 × y). Correct x to 4 − 2 = 2. Then 2/(20 × 3) = 0.033.
  concept: Gene counting
  variant: true
  choices:
  - A. 1.033
  - B. 2.033
  - C. 0.033
  - D. 6
- id: model-27
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 5. The original x of 7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Gene counting. R = x/(20 × y). Correct x to 7 − 2 = 5. Then 5/(20 × 5) = 0.05.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.07
  - B. 0.05
  - C. 4.05
  - D. -0.95
- id: model-28
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 7. The original x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). Correct x to 9 − 2 = 7. Then 7/(20 × 7) = 0.05.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.05
  - B. 0.064
  - C. 4.05
  - D. 1.05
- id: model-29
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 3. The original x of 11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). Correct x to 11 − 2 = 9. Then 9/(20 × 3) = 0.15.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.15
  - B. 0.017
  - C. 12
  - D. -0.85
- id: model-30
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 5. The original x of 9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Gene counting. R = x/(20 × y). Correct x to 9 − 2 = 7. Then 7/(20 × 5) = 0.07.
  concept: Gene counting
  variant: true
  choices:
  - A. 0.07
  - B. 2.07
  - C. 4.07
  - D. 12
- id: model-31
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 9. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.011'
  explanation: Gene counting. R = x/(20 × y). Correct x to 4 − 2 = 2. Then 2/(20 × 9) = 0.011.
  concept: Gene counting
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 6. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.017'
  explanation: Gene counting. R = x/(20 × y). Correct x to 4 − 2 = 2. Then 2/(20 × 6) = 0.017.
  concept: Gene counting
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 1. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.05'
  explanation: Gene counting. R = x/(20 × y). Correct x to 3 − 2 = 1. Then 1/(20 × 1) = 0.05.
  concept: Gene counting
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 8. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.056'
  explanation: Gene counting. R = x/(20 × y). Correct x to 11 − 2 = 9. Then 9/(20 × 8) = 0.056.
  concept: Gene counting
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms. The recorded
    y is 2. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.125'
  explanation: Gene counting. R = x/(20 × y). Correct x to 7 − 2 = 5. Then 5/(20 × 2) = 0.125.
  concept: Gene counting
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (4, 3) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.024'
  explanation: Gene counting. R = x/(20 × y). A gives 4/(20 × 3) = 0.067. B gives 6/(20 × 7) = 0.043. Subtract using unrounded values to obtain -0.024.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (1, 8) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.244'
  explanation: Gene counting. R = x/(20 × y). A gives 1/(20 × 8) = 0.006. B gives 5/(20 × 1) = 0.25. Subtract using unrounded values to obtain 0.244.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (5, 9) and B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.012'
  explanation: Gene counting. R = x/(20 × y). A gives 5/(20 × 9) = 0.028. B gives 4/(20 × 5) = 0.04. Subtract using unrounded values to obtain 0.012.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (7, 3) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.092'
  explanation: Gene counting. R = x/(20 × y). A gives 7/(20 × 3) = 0.117. B gives 4/(20 × 8) = 0.025. Subtract using unrounded values to obtain -0.092.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (6, 9) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.067'
  explanation: Gene counting. R = x/(20 × y). A gives 6/(20 × 9) = 0.033. B gives 2/(20 × 1) = 0.1. Subtract using unrounded values to obtain 0.067.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (7, 1) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.3'
  explanation: Gene counting. R = x/(20 × y). A gives 7/(20 × 1) = 0.35. B gives 6/(20 × 6) = 0.05. Subtract using unrounded values to obtain -0.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (8, 7) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.018'
  explanation: Gene counting. R = x/(20 × y). A gives 8/(20 × 7) = 0.057. B gives 9/(20 × 6) = 0.075. Subtract using unrounded values to obtain 0.018.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (8, 6) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.045'
  explanation: Gene counting. R = x/(20 × y). A gives 8/(20 × 6) = 0.067. B gives 3/(20 × 7) = 0.021. Subtract using unrounded values to obtain -0.045.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (2, 7) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.211'
  explanation: Gene counting. R = x/(20 × y). A gives 2/(20 × 7) = 0.014. B gives 9/(20 × 2) = 0.225. Subtract using unrounded values to obtain 0.211.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (7, 9) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.136'
  explanation: Gene counting. R = x/(20 × y). A gives 7/(20 × 9) = 0.039. B gives 7/(20 × 2) = 0.175. Subtract using unrounded values to obtain 0.136.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (3, 4) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.043'
  explanation: Gene counting. R = x/(20 × y). A gives 3/(20 × 4) = 0.037. B gives 8/(20 × 5) = 0.08. Subtract using unrounded values to obtain 0.043.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (5, 8) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.019'
  explanation: Gene counting. R = x/(20 × y). A gives 5/(20 × 8) = 0.031. B gives 4/(20 × 4) = 0.05. Subtract using unrounded values to obtain 0.019.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (2, 4) and B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.058'
  explanation: Gene counting. R = x/(20 × y). A gives 2/(20 × 4) = 0.025. B gives 5/(20 × 3) = 0.083. Subtract using unrounded values to obtain 0.058.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (6, 7) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.057'
  explanation: Gene counting. R = x/(20 × y). A gives 6/(20 × 7) = 0.043. B gives 4/(20 × 2) = 0.1. Subtract using unrounded values to obtain 0.057.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (5, 1) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.175'
  explanation: Gene counting. R = x/(20 × y). A gives 5/(20 × 1) = 0.25. B gives 3/(20 × 2) = 0.075. Subtract using unrounded values to obtain -0.175.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (4, 5) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.02'
  explanation: Gene counting. R = x/(20 × y). A gives 4/(20 × 5) = 0.04. B gives 6/(20 × 5) = 0.06. Subtract using unrounded values to obtain 0.02.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (4, 8) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.013'
  explanation: Gene counting. R = x/(20 × y). A gives 4/(20 × 8) = 0.025. B gives 6/(20 × 8) = 0.037. Subtract using unrounded values to obtain 0.013.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (2, 1) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.094'
  explanation: Gene counting. R = x/(20 × y). A gives 2/(20 × 1) = 0.1. B gives 1/(20 × 9) = 0.006. Subtract using unrounded values to obtain -0.094.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (6, 6) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.033'
  explanation: Gene counting. R = x/(20 × y). A gives 6/(20 × 6) = 0.05. B gives 1/(20 × 3) = 0.017. Subtract using unrounded values to obtain -0.033.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (9, 6) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.375'
  explanation: Gene counting. R = x/(20 × y). A gives 9/(20 × 6) = 0.075. B gives 9/(20 × 1) = 0.45. Subtract using unrounded values to obtain 0.375.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (3, 7) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.022'
  explanation: Gene counting. R = x/(20 × y). A gives 3/(20 × 7) = 0.021. B gives 7/(20 × 8) = 0.044. Subtract using unrounded values to obtain 0.022.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (9, 2) and B uses (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.203'
  explanation: Gene counting. R = x/(20 × y). A gives 9/(20 × 2) = 0.225. B gives 4/(20 × 9) = 0.022. Subtract using unrounded values to obtain -0.203.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (7, 2) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.167'
  explanation: Gene counting. R = x/(20 × y). A gives 7/(20 × 2) = 0.175. B gives 1/(20 × 6) = 0.008. Subtract using unrounded values to obtain -0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (8, 5) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.03'
  explanation: Gene counting. R = x/(20 × y). A gives 8/(20 × 5) = 0.08. B gives 9/(20 × 9) = 0.05. Subtract using unrounded values to obtain -0.03.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (4, 4) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.033'
  explanation: Gene counting. R = x/(20 × y). A gives 4/(20 × 4) = 0.05. B gives 1/(20 × 3) = 0.017. Subtract using unrounded values to obtain -0.033.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (5, 3) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.05'
  explanation: Gene counting. R = x/(20 × y). A gives 5/(20 × 3) = 0.083. B gives 4/(20 × 6) = 0.033. Subtract using unrounded values to obtain -0.05.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (4, 2) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.08'
  explanation: Gene counting. R = x/(20 × y). A gives 4/(20 × 2) = 0.1. B gives 2/(20 × 5) = 0.02. Subtract using unrounded values to obtain -0.08.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (3, 2) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.068'
  explanation: Gene counting. R = x/(20 × y). A gives 3/(20 × 2) = 0.075. B gives 1/(20 × 7) = 0.007. Subtract using unrounded values to obtain -0.068.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (6, 5) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.002'
  explanation: Gene counting. R = x/(20 × y). A gives 6/(20 × 5) = 0.06. B gives 7/(20 × 6) = 0.058. Subtract using unrounded values to obtain -0.002.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the allele A frequency given x total copies across all groups, find the signed change from A to B. x = total copies of allele A in the sample. y = number of
    groups of ten diploid organisms. A uses (6, 8) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.362'
  explanation: Gene counting. R = x/(20 × y). A gives 6/(20 × 8) = 0.037. B gives 8/(20 × 1) = 0.4. Subtract using unrounded values to obtain 0.362.
  concept: Change across cases
  variant: true
  type: identification
order: 9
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
- biology-1
verified_by: KitePorch
last_verified: '2026-12-17'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
sources:
- https://www.deped.gov.ph/wp-content/uploads/5_4_2026_SSHS-Key-Features.pdf
- KitePorch original examples and exercises
license: CC BY-NC-SA 4.0
changelog: Corrected case-sensitive notation in two worked examples
---

## Count copies before comparing groups

A hypothetical population of twenty diploid individuals includes six AA, ten Aa and four aa individuals. Count A copies as twice the AA count plus the Aa count. This gives 2 × 6 + 10 = 22 of forty copies. The frequency of A is 22/40 = 0.55. The remaining eighteen copies yield 0.45 for a.

Sixteen individuals carry A, so the carrier proportion is 16/20 = 0.80. It answers a different question from copy frequency. A second group with eleven AA and nine aa individuals also has 22 A copies but contains no heterozygotes. Frequencies alone cannot reconstruct the genotype counts without further assumptions.

In a sample with genotype counts AA, Aa and aa, count A twice for each AA and once for each Aa. Divide by twice the number of diploid individuals. The two allele frequencies sum to one in a two-allele model.

## Gene counting · allele

{{Allele|One of the sequence alternatives at a genetic locus}}. Find the allele A frequency given x total copies across all groups. x = total copies of allele A in the sample. y = number of groups of ten diploid organisms.

Heterozygotes contribute one A copy each. A frequency alone cannot establish random mating.

A sample contains 12 AA, 16 Aa and 12 aa individuals. Find the frequency of allele A.

Total individuals are 12 + 16 + 12 = 40. Count A copies as 2 × 12 + 16 = 40. Divide 40 by the 80 total allele copies. The fraction of individuals carrying A is a different quantity.
