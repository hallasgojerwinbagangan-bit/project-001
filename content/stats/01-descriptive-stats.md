---
id: stats-descriptive
subject: Statistics and Probability
title: Descriptive Statistics - Central Tendency and Dispersion
summary: Compute and interpret mean, median, mode, range, variance, standard deviation, and coefficient of variation for sample datasets. Redistributing the combined time equally between
  two observations preserves their total. The mean is the equal share. Use this model to find the mean wait in minutes for these two observations.
objectives:
- Compute mean, median, and mode and choose the appropriate measure in the presence of outliers.
- Calculate sample variance, sample standard deviation, and range from raw data.
- Explain how total waiting time enters the model.
- Calculate the mean wait in minutes for these two observations.
- Separate an input change from a change in the assumptions.
prerequisites: []
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Sample mean
  expr: x_bar = (sum of x_i) / n
  when: Use to find the arithmetic average of a sample dataset.
- name: Sample variance
  expr: s^2 = [sum (x_i - x_bar)^2] / (n - 1)
  when: Use to measure spread of a sample around the mean; divide by n - 1 for unbiased estimation.
- name: Coefficient of variation
  expr: CV = (s / x_bar) * 100%
  when: Use to compare variability between datasets with different units or very different means.
- name: Equal weights
  expr: R = (x+y)/2
  when: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Mean
  definition: The arithmetic average, equal to the sum of all observations divided by the number of observations.
- term: Median
  definition: The middle value when data are arranged in ascending or descending order; robust to outliers.
- term: Sample variance
  definition: The average squared deviation from the mean, divided by n - 1 for a sample.
- term: Standard deviation
  definition: The square root of variance, expressing spread in the same units as the original data.
- term: Total waiting time
  definition: Sum of all recorded waits.
quiz:
- id: q1
  difficulty: easy
  question: What is the mean of the dataset 2, 4, 4, 6, 9?
  choices:
  - A. 4
  - B. 5
  - C. 6
  - D. 25
  answer: B
  explanation: 'B is correct because the sum is 2 + 4 + 4 + 6 + 9 = 25, and 25 / 5 = 5. A is the median and mode rather than the mean. C adds incorrectly or divides by 4. D is the sum,
    not divided by n.

    '
- id: q2
  difficulty: easy
  question: For the dataset 10, 12, 14, 16, 100, which measure of central tendency best represents a typical value?
  choices:
  - A. Mean
  - B. Median
  - C. Range
  - D. Variance
  answer: B
  explanation: 'B is correct because the extreme value 100 pulls the mean upward to 30.4, while the median remains 14, which reflects the typical cluster of values. A is distorted by
    the outlier. C and D measure spread, not central tendency.

    '
- id: q3
  difficulty: medium
  question: Why does the sample variance formula divide by (n - 1) instead of n?
  choices:
  - A. To make the variance larger than the range.
  - B. To correct bias when estimating population variance from a sample.
  - C. Because the mean is always zero.
  - D. Because standard deviation is always positive.
  answer: B
  explanation: 'B is correct because dividing squared deviations by n - 1 gives an unbiased estimator of population variance (Bessel''s correction). A is unrelated to the choice of denominator.
    C confuses mean of deviations (which is zero) with the divisor. D describes a property of standard deviation, not the denominator.

    '
- id: q4
  difficulty: medium
  question: If the standard deviation of a dataset is 0, what must be true?
  choices:
  - A. The mean is 0.
  - B. All observations are identical.
  - C. The median is 0.
  - D. The range is undefined.
  answer: B
  explanation: 'B is correct because zero spread means every value equals the mean, so all observations are the same. A and C confuse zero spread with zero value. D is false; the range
    is 0, not undefined.

    '
- id: q5
  difficulty: medium
  question: Machine A has mean production time 50 s (SD = 5 s). Machine B has mean production time 100 s (SD = 8 s). Which machine is relatively more consistent?
  choices:
  - A. Machine A, because its SD is smaller.
  - B. Machine B, because its coefficient of variation is smaller.
  - C. They are equally consistent because both have positive SD.
  - D. Cannot be determined without the sample size.
  answer: B
  explanation: 'B is correct because CV_A = 5/50 = 10% and CV_B = 8/100 = 8%; lower CV indicates lower relative variability. A compares raw SDs despite very different means. C ignores
    the relative scale. D is unnecessary here because CV already normalizes by the mean.

    '
- id: q6
  difficulty: hard
  question: What is the mode of the dataset 1, 2, 2, 3, 3, 4?
  choices:
  - A. 2 only
  - B. 3 only
  - C. 2 and 3 (bimodal)
  - D. No mode
  answer: C
  explanation: 'C is correct because both 2 and 3 occur twice, the highest frequency, making the dataset bimodal. A and B ignore that both values tie for highest frequency. D is wrong
    because the dataset has clear modes.

    '
- id: model-1
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 6 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. (6+5)/2 = 5.5
  concept: Equal weights
  variant: true
  choices:
  - A. 8.5
  - B. 6.5
  - C. 5.5
  - D. 11
- id: model-2
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 7 and y = 5. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. (7+5)/2 = 6
  concept: Equal weights
  variant: true
  choices:
  - A. 12
  - B. 35
  - C. 5
  - D. 6
- id: model-3
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 5 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. (5+2)/2 = 3.5
  concept: Equal weights
  variant: true
  choices:
  - A. 6.5
  - B. 7.5
  - C. 3.5
  - D. 4.5
- id: model-4
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 6 and y = 9. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. (6+9)/2 = 7.5
  concept: Equal weights
  variant: true
  choices:
  - A. 9.5
  - B. 7.5
  - C. 54
  - D. 11.5
- id: model-5
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 4 and y = 4. Give the number only, rounded
    to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. (4+4)/2 = 4
  concept: Equal weights
  variant: true
  choices:
  - A. 6
  - B. 16
  - C. 8
  - D. 4
- id: model-6
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 3 and y = 1. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. (3+1)/2 = 2
  concept: Equal weights
  variant: true
  choices:
  - A. 5
  - B. 2
  - C. 1
  - D. 3
- id: model-7
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 9 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. (9+8)/2 = 8.5
  concept: Equal weights
  variant: true
  choices:
  - A. 9.5
  - B. 17
  - C. 8.5
  - D. 72
- id: model-8
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 3 and y = 8. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Equal weights. R = (x+y)/2. (3+8)/2 = 5.5
  concept: Equal weights
  variant: true
  choices:
  - A. 5.5
  - B. 9.5
  - C. 7.5
  - D. 8.5
- id: model-9
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 6 and y = 7. Give the number only, rounded
    to three decimal places if needed.
  answer: A
  explanation: Equal weights. R = (x+y)/2. (6+7)/2 = 6.5
  concept: Equal weights
  variant: true
  choices:
  - A. 6.5
  - B. 9.5
  - C. 5.5
  - D. 7.5
- id: model-10
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 8 and y = 2. Give the number only, rounded
    to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. (8+2)/2 = 5
  concept: Equal weights
  variant: true
  choices:
  - A. 7
  - B. 5
  - C. 4
  - D. 9
- id: model-11
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of 5 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. Correct x to 5 − 2 = 3. Then (3+9)/2 = 6.
  concept: Equal weights
  variant: true
  choices:
  - A. 5
  - B. 8
  - C. 27
  - D. 6
- id: model-12
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of 6 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. Correct x to 6 − 2 = 4. Then (4+9)/2 = 6.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 9.5
  - B. 6.5
  - C. 36
  - D. 7.5
- id: model-13
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. Correct x to 10 − 2 = 8. Then (8+9)/2 = 8.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 9.5
  - B. 7.5
  - C. 8.5
  - D. 17
- id: model-14
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 2. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. Correct x to 11 − 2 = 9. Then (9+2)/2 = 5.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 11
  - B. 5.5
  - C. 4.5
  - D. 6.5
- id: model-15
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 6. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. Correct x to 11 − 2 = 9. Then (9+6)/2 = 7.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 8.5
  - B. 54
  - C. 11.5
  - D. 7.5
- id: model-16
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 5. The original x of 6 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. Correct x to 6 − 2 = 4. Then (4+5)/2 = 4.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 3.5
  - B. 5.5
  - C. 6.5
  - D. 4.5
- id: model-17
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 8. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. Correct x to 9 − 2 = 7. Then (7+8)/2 = 7.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 56
  - B. 15
  - C. 9.5
  - D. 7.5
- id: model-18
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 7. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. Correct x to 11 − 2 = 9. Then (9+7)/2 = 8.
  concept: Equal weights
  variant: true
  choices:
  - A. 16
  - B. 63
  - C. 11
  - D. 8
- id: model-19
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 3. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. Correct x to 11 − 2 = 9. Then (9+3)/2 = 6.
  concept: Equal weights
  variant: true
  choices:
  - A. 10
  - B. 9
  - C. 6
  - D. 12
- id: model-20
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. Correct x to 3 − 2 = 1. Then (1+9)/2 = 5.
  concept: Equal weights
  variant: true
  choices:
  - A. 10
  - B. 5
  - C. 4
  - D. 6
- id: model-21
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 3. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Equal weights. R = (x+y)/2. Correct x to 3 − 2 = 1. Then (1+3)/2 = 2.
  concept: Equal weights
  variant: true
  choices:
  - A. 2
  - B. 4
  - C. 5
  - D. 6
- id: model-22
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 8. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. Correct x to 10 − 2 = 8. Then (8+8)/2 = 8.
  concept: Equal weights
  variant: true
  choices:
  - A. 7
  - B. 64
  - C. 8
  - D. 10
- id: model-23
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 3. The original x of 8 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. Correct x to 8 − 2 = 6. Then (6+3)/2 = 4.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 5.5
  - B. 4.5
  - C. 6.5
  - D. 3.5
- id: model-24
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 6. The original x of 10 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. Correct x to 10 − 2 = 8. Then (8+6)/2 = 7.
  concept: Equal weights
  variant: true
  choices:
  - A. 14
  - B. 8
  - C. 6
  - D. 7
- id: model-25
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of 4 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Equal weights. R = (x+y)/2. Correct x to 4 − 2 = 2. Then (2+9)/2 = 5.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 18
  - B. 8.5
  - C. 6.5
  - D. 5.5
- id: model-26
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 4. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Equal weights. R = (x+y)/2. Correct x to 3 − 2 = 1. Then (1+4)/2 = 2.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 3.5
  - B. 2.5
  - C. 4.5
  - D. 5
- id: model-27
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 8. The original x of 7 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Equal weights. R = (x+y)/2. Correct x to 7 − 2 = 5. Then (5+8)/2 = 6.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 6.5
  - B. 40
  - C. 9.5
  - D. 7.5
- id: model-28
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 1. The original x of 7 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. Correct x to 7 − 2 = 5. Then (5+1)/2 = 3.
  concept: Equal weights
  variant: true
  choices:
  - A. 7
  - B. 2
  - C. 3
  - D. 6
- id: model-29
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 4. The original x of 11 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. Correct x to 11 − 2 = 9. Then (9+4)/2 = 6.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 36
  - B. 10.5
  - C. 6.5
  - D. 5.5
- id: model-30
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 1. The original x of 8 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Equal weights. R = (x+y)/2. Correct x to 8 − 2 = 6. Then (6+1)/2 = 3.5.
  concept: Equal weights
  variant: true
  choices:
  - A. 7.5
  - B. 5.5
  - C. 3.5
  - D. 4.5
- id: model-31
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 6. The original x of 8 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Equal weights. R = (x+y)/2. Correct x to 8 − 2 = 6. Then (6+6)/2 = 6.
  concept: Equal weights
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 5. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Equal weights. R = (x+y)/2. Correct x to 3 − 2 = 1. Then (1+5)/2 = 3.
  concept: Equal weights
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 7. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Equal weights. R = (x+y)/2. Correct x to 9 − 2 = 7. Then (7+7)/2 = 7.
  concept: Equal weights
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 4. The original x of 9 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '5.5'
  explanation: Equal weights. R = (x+y)/2. Correct x to 9 − 2 = 7. Then (7+4)/2 = 5.5.
  concept: Equal weights
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 7. The original x of 3 was two
    units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Equal weights. R = (x+y)/2. Correct x to 3 − 2 = 1. Then (1+7)/2 = 4.
  concept: Equal weights
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (2, 2)
    and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.5'
  explanation: Equal weights. R = (x+y)/2. A gives (2+2)/2 = 2. B gives (8+5)/2 = 6.5. Subtract using unrounded values to obtain 4.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (7, 1)
    and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Equal weights. R = (x+y)/2. A gives (7+1)/2 = 4. B gives (5+9)/2 = 7. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (9, 9)
    and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Equal weights. R = (x+y)/2. A gives (9+9)/2 = 9. B gives (7+3)/2 = 5. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (9, 5)
    and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.5'
  explanation: Equal weights. R = (x+y)/2. A gives (9+5)/2 = 7. B gives (1+6)/2 = 3.5. Subtract using unrounded values to obtain -3.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (2, 1)
    and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Equal weights. R = (x+y)/2. A gives (2+1)/2 = 1.5. B gives (6+5)/2 = 5.5. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (2, 5)
    and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (2+5)/2 = 3.5. B gives (2+4)/2 = 3. Subtract using unrounded values to obtain -0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (2, 7)
    and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Equal weights. R = (x+y)/2. A gives (2+7)/2 = 4.5. B gives (4+7)/2 = 5.5. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (3, 7)
    and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Equal weights. R = (x+y)/2. A gives (3+7)/2 = 5. B gives (4+8)/2 = 6. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (6, 8)
    and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Equal weights. R = (x+y)/2. A gives (6+8)/2 = 7. B gives (2+8)/2 = 5. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (8, 3)
    and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Equal weights. R = (x+y)/2. A gives (8+3)/2 = 5.5. B gives (1+8)/2 = 4.5. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (6, 4)
    and B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Equal weights. R = (x+y)/2. A gives (6+4)/2 = 5. B gives (5+3)/2 = 4. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (3, 2)
    and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Equal weights. R = (x+y)/2. A gives (3+2)/2 = 2.5. B gives (5+6)/2 = 5.5. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (5, 4)
    and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+4)/2 = 4.5. B gives (3+3)/2 = 3. Subtract using unrounded values to obtain -1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (8, 5)
    and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Equal weights. R = (x+y)/2. A gives (8+5)/2 = 6.5. B gives (3+4)/2 = 3.5. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (5, 9)
    and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Equal weights. R = (x+y)/2. A gives (5+9)/2 = 7. B gives (4+2)/2 = 3. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (7, 3)
    and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (7+3)/2 = 5. B gives (6+5)/2 = 5.5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (1, 6)
    and B uses (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (1+6)/2 = 3.5. B gives (3+5)/2 = 4. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (1, 2)
    and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.5'
  explanation: Equal weights. R = (x+y)/2. A gives (1+2)/2 = 1.5. B gives (7+9)/2 = 8. Subtract using unrounded values to obtain 6.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (2, 4)
    and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Equal weights. R = (x+y)/2. A gives (2+4)/2 = 3. B gives (1+1)/2 = 1. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (4, 7)
    and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (4+7)/2 = 5.5. B gives (8+4)/2 = 6. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (4, 8)
    and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (4+8)/2 = 6. B gives (7+6)/2 = 6.5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (2, 8)
    and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Equal weights. R = (x+y)/2. A gives (2+8)/2 = 5. B gives (2+6)/2 = 4. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (1, 8)
    and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (1+8)/2 = 4.5. B gives (4+6)/2 = 5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (5, 3)
    and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+3)/2 = 4. B gives (8+1)/2 = 4.5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (5, 6)
    and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+6)/2 = 5.5. B gives (5+7)/2 = 6. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (3, 3)
    and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (3+3)/2 = 3. B gives (2+3)/2 = 2.5. Subtract using unrounded values to obtain -0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (3, 4)
    and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Equal weights. R = (x+y)/2. A gives (3+4)/2 = 3.5. B gives (6+5)/2 = 5.5. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (4, 2)
    and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.5'
  explanation: Equal weights. R = (x+y)/2. A gives (4+2)/2 = 3. B gives (7+2)/2 = 4.5. Subtract using unrounded values to obtain 1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (5, 5)
    and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+5)/2 = 5. B gives (8+7)/2 = 7.5. Subtract using unrounded values to obtain 2.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses (3, 5)
    and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Equal weights. R = (x+y)/2. A gives (3+5)/2 = 4. B gives (9+1)/2 = 5. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: For the sample 4, 8, 6, 10, 12, compute the mean, sample variance, and sample standard deviation.
  given: 'Sample values: 4, 8, 6, 10, 12 (n = 5)'
  required: x_bar, s^2, and s
  steps:
  - 'Order the data if helpful: 4, 6, 8, 10, 12. Sum = 40, so x_bar = 40 / 5 = 8.'
  - 'Compute deviations from the mean: -4, -2, 0, 2, 4.'
  - 'Square the deviations: 16, 4, 0, 4, 16. Sum of squares = 40.'
  - 'Divide by n - 1: s^2 = 40 / (5 - 1) = 40 / 4 = 10.'
  - 'Take the square root: s = sqrt(10) ≈ 3.16.'
  answer: x_bar = 8, s^2 = 10, s ≈ 3.16
  common_mistakes: 'Dividing by n = 5 instead of n - 1 = 4 (that gives population variance 8, not sample variance), or forgetting to square deviations before summing.

    '
- id: w2
  problem: Compare the consistency of Line A (mean = 50, SD = 5) and Line B (mean = 100, SD = 8) using the coefficient of variation.
  given: 'Line A: mean 50, SD 5; Line B: mean 100, SD 8'
  required: Coefficient of variation for each line and the more consistent line
  steps:
  - 'Compute CV for Line A: CV_A = (5 / 50) * 100% = 10%.'
  - 'Compute CV for Line B: CV_B = (8 / 100) * 100% = 8%.'
  - 'Compare: 8% < 10%, so Line B has lower relative variability.'
  answer: Line B is relatively more consistent (CV = 8% vs. 10%)
  common_mistakes: 'Choosing Line A just because its raw SD (5) is smaller than Line B''s (8), ignoring the difference in means.

    '
- id: case-1
  problem: Find the mean wait in minutes for these two observations. First waiting time in min = 6. Second waiting time in min = 3.
  given: x = 6, y = 3
  required: mean wait in minutes for these two observations
  steps:
  - Redistributing the combined time equally between two observations preserves their total. The mean is the equal share.
  - x = first waiting time in min. y = second waiting time in min.
  - Substitute into R = (x+y)/2.
  - Calculate R = (6+3)/2 = 4.5.
  answer: '4.5'
  common_mistakes: The mean must lie between the observed limits. Do not divide by the range.
- id: case-2
  problem: Find the mean wait in minutes for these two observations. First waiting time in min = 4. Second waiting time in min = 5.
  given: x = 4, y = 5
  required: mean wait in minutes for these two observations
  steps:
  - Redistributing the combined time equally between two observations preserves their total. The mean is the equal share.
  - x = first waiting time in min. y = second waiting time in min.
  - Substitute into R = (x+y)/2.
  - Calculate R = (4+5)/2 = 4.5.
  - Check against the first case. The signed change is 4.5 − (4.5) = 0.
  answer: '4.5'
  common_mistakes: The mean must lie between the observed limits. Do not divide by the range.
pillar: academics
order: 6
track: Core
contexts:
- college_broad
- review_college
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r3
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 25
verification_scope: Editorial build and structural checks only
changelog: Expanded review and checks
---

## Overview

Descriptive statistics summarize and communicate data before formal inference or modeling. In Industrial Engineering, they are used in quality control, process capability, time studies, and production reporting; in entrance exams, they test direct computation and interpretation of central tendency and spread.

## Key ideas

Measures of central tendency locate the "center" of a dataset. The {{Mean|the arithmetic average, equal to the sum of all observations divided by the number of observations}} uses every value and is best for symmetric data without extreme outliers. The {{Median|the middle value when data are arranged in ascending or descending order; robust to outliers}} is preferred when outliers or skewness are present. The mode is the most frequent value and works for categorical or multimodal data.

Measures of dispersion describe how spread out the data are. The range is quick but uses only two values. The {{Sample variance|the average squared deviation from the mean, divided by n - 1 for a sample}} uses all observations and divides by `n - 1` to correct bias when estimating population variance from a sample. The {{Standard deviation|the square root of variance, expressing spread in the same units as the original data}} returns the units to the original scale, making interpretation easier.

When comparing two datasets with different units or very different means, raw standard deviation can be misleading. The coefficient of variation normalizes spread by the mean: `CV = (s / x_bar) * 100%`. Lower CV means relatively more consistent data.

Key distinctions to remember:
- Sample variance divides by `n - 1`; population variance divides by `N`.
- Outliers shift the mean but barely affect the median.
- Standard deviation is never negative, and equals zero only when all values are identical.

## Formulas

- **Sample mean:** `x_bar = (sum of x_i) / n` — use for arithmetic average of a sample.
- **Sample variance:** `s^2 = [sum (x_i - x_bar)^2] / (n - 1)` — use for unbiased sample spread.
- **Coefficient of variation:** `CV = (s / x_bar) * 100%` — use to compare relative variability across datasets.

## Applied extension · Arithmetic mean

## How the model works

Redistributing the combined time equally between two observations preserves their total. The mean is the equal share.

Use **Equal weights** when the requested quantity is the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Recall the meaning of {{Total waiting time|Sum of all recorded waits}} before using the model.

## Compare two decisions

With x = 6 and y = 3, the calculation gives `(6+3)/2 = 4.5`. Hold y at 3 and raise x to 7. The result becomes `(7+3)/2 = 5`. The change attributable to this one input under the stated model is **0.5**. If both inputs vary at once, this comparison no longer isolates x.

## Trap to avoid

The mean must lie between the observed limits. Do not divide by the range.

## Independent check

Use x = 8 and y = 4, then exchange the two values. Predict whether the result changes before calculating.

- First case gives `(8+4)/2 = 6`.
- Exchanged values give `(4+8)/2 = 6`.
- The two numerical results agree here. The input labels still specify different roles.

Round once at the end of a calculation. Report the requested unit in written work. For the numerical drills enter the number alone.
