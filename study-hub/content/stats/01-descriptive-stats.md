---
id: stats-descriptive
subject: Statistics and Probability
title: Descriptive Statistics - Central Tendency and Dispersion
summary: Summarize the centre and spread of observations. Use service waiting times to see how a long delay affects the mean, the median and comparisons between shifts.
objectives:
- Compute mean, median, and mode and choose the appropriate measure in the presence of outliers.
- Calculate sample variance, sample standard deviation, and range from raw data.
- Reconstruct the effect of one unusually long wait on typical service and variability.
prerequisites: []
last_verified: '2026-12-16'
verified_by: KitePorch
license: CC BY-NC-SA 4.0
sources:
- KitePorch original examples and exercises
formulas:
- name: Sample mean
  expr: x_bar = (sum of x_i) / n
  when: Use to find the arithmetic average of a sample dataset.
- name: Sample variance
  expr: s^2 = [sum (x_i - x_bar)^2] / (n - 1)
  when: Use to measure spread of a sample around the mean; divide by n - 1 for unbiased estimation.
- name: Coefficient of variation
  expr: CV = (s / x_bar) * 100%
  when: Compare relative spread for ratio-scale measurements with a meaningful zero and a positive mean safely away from zero.
- name: Mean of two waits
  expr: R = (x+y)/2
  when: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min.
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
- term: Interquartile range
  definition: Difference Q3 − Q1 between the upper and lower quartiles. It describes the spread of the middle portion of ordered observations.
- term: Resistant statistic
  definition: A summary relatively insensitive to the magnitude of a small number of extreme observations. The median resists changes in a single distant tail.
- term: Weighted mean
  definition: Sum of values multiplied by their weights divided by total weight. A group’s size is the appropriate weight when combining means over individual records.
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
  explanation: 'B is correct because the sum is 2 + 4 + 4 + 6 + 9 = 25, and 25 / 5 = 5. A is the median and mode rather than the mean. C adds incorrectly or divides by 4. D
    is the sum, not divided by n.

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
  explanation: 'B is correct because the extreme value 100 pulls the mean upward to 30.4, while the median remains 14, which reflects the typical cluster of values. A is distorted
    by the outlier. C and D measure spread, not central tendency.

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
  explanation: 'B is correct because dividing squared deviations by n - 1 gives an unbiased estimator of population variance (Bessel''s correction). A is unrelated to the choice
    of denominator. C confuses mean of deviations (which is zero) with the divisor. D describes a property of standard deviation, not the denominator.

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
  explanation: 'B is correct because zero spread means every value equals the mean, so all observations are the same. A and C confuse zero spread with zero value. D is false;
    the range is 0, not undefined.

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
  explanation: 'B is correct because CV_A = 5/50 = 10% and CV_B = 8/100 = 8%; lower CV indicates lower relative variability. A compares raw SDs despite very different means.
    C ignores the relative scale. D is unnecessary here because CV already normalizes by the mean.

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
  explanation: 'C is correct because both 2 and 3 occur twice, the highest frequency, making the dataset bimodal. A and B ignore that both values tie for highest frequency.
    D is wrong because the dataset has clear modes.

    '
- id: model-1
  difficulty: easy
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 6 and y = 5. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 7 and y = 5. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 5 and y = 2. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 6 and y = 9. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 4 and y = 4. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 3 and y = 1. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 9 and y = 8. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 3 and y = 8. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 6 and y = 7. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. Use x = 8 and y = 2. Choose the best answer.
    Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of
    5 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of
    6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of
    10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 2. The original x of
    11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 6. The original x of
    11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 5. The original x of
    6 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 8. The original x of
    9 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 7. The original x of
    11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 3. The original x of
    11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of
    3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 3. The original x of
    3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 8. The original x of
    10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 3. The original x of
    8 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 6. The original x of
    10 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 9. The original x of
    4 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 4. The original x of
    3 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 8. The original x of
    7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 1. The original x of
    7 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 4. The original x of
    11 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 1. The original x of
    8 was two units too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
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
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 6. The original x of
    8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Equal weights. R = (x+y)/2. Correct x to 8 − 2 = 6. Then (6+6)/2 = 6.
  concept: Equal weights
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 5. The original x of
    3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Equal weights. R = (x+y)/2. Correct x to 3 − 2 = 1. Then (1+5)/2 = 3.
  concept: Equal weights
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 7. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Equal weights. R = (x+y)/2. Correct x to 9 − 2 = 7. Then (7+7)/2 = 7.
  concept: Equal weights
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 4. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '5.5'
  explanation: Equal weights. R = (x+y)/2. Correct x to 9 − 2 = 7. Then (7+4)/2 = 5.5.
  concept: Equal weights
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the mean wait in minutes for these two observations. x = first waiting time in min. y = second waiting time in min. The recorded y is 7. The original x of
    3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Equal weights. R = (x+y)/2. Correct x to 3 − 2 = 1. Then (1+7)/2 = 4.
  concept: Equal weights
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (2, 2) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4.5'
  explanation: Equal weights. R = (x+y)/2. A gives (2+2)/2 = 2. B gives (8+5)/2 = 6.5. Subtract using unrounded values to obtain 4.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (7, 1) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Equal weights. R = (x+y)/2. A gives (7+1)/2 = 4. B gives (5+9)/2 = 7. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (9, 9) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Equal weights. R = (x+y)/2. A gives (9+9)/2 = 9. B gives (7+3)/2 = 5. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (9, 5) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.5'
  explanation: Equal weights. R = (x+y)/2. A gives (9+5)/2 = 7. B gives (1+6)/2 = 3.5. Subtract using unrounded values to obtain -3.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (2, 1) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Equal weights. R = (x+y)/2. A gives (2+1)/2 = 1.5. B gives (6+5)/2 = 5.5. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (2, 5) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (2+5)/2 = 3.5. B gives (2+4)/2 = 3. Subtract using unrounded values to obtain -0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (2, 7) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Equal weights. R = (x+y)/2. A gives (2+7)/2 = 4.5. B gives (4+7)/2 = 5.5. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (3, 7) and B uses (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Equal weights. R = (x+y)/2. A gives (3+7)/2 = 5. B gives (4+8)/2 = 6. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (6, 8) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Equal weights. R = (x+y)/2. A gives (6+8)/2 = 7. B gives (2+8)/2 = 5. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (8, 3) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Equal weights. R = (x+y)/2. A gives (8+3)/2 = 5.5. B gives (1+8)/2 = 4.5. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (6, 4) and B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Equal weights. R = (x+y)/2. A gives (6+4)/2 = 5. B gives (5+3)/2 = 4. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (3, 2) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Equal weights. R = (x+y)/2. A gives (3+2)/2 = 2.5. B gives (5+6)/2 = 5.5. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (5, 4) and B uses (3, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+4)/2 = 4.5. B gives (3+3)/2 = 3. Subtract using unrounded values to obtain -1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (8, 5) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Equal weights. R = (x+y)/2. A gives (8+5)/2 = 6.5. B gives (3+4)/2 = 3.5. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (5, 9) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Equal weights. R = (x+y)/2. A gives (5+9)/2 = 7. B gives (4+2)/2 = 3. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (7, 3) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (7+3)/2 = 5. B gives (6+5)/2 = 5.5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (1, 6) and B uses (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (1+6)/2 = 3.5. B gives (3+5)/2 = 4. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (1, 2) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.5'
  explanation: Equal weights. R = (x+y)/2. A gives (1+2)/2 = 1.5. B gives (7+9)/2 = 8. Subtract using unrounded values to obtain 6.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (2, 4) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Equal weights. R = (x+y)/2. A gives (2+4)/2 = 3. B gives (1+1)/2 = 1. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (4, 7) and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (4+7)/2 = 5.5. B gives (8+4)/2 = 6. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (4, 8) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (4+8)/2 = 6. B gives (7+6)/2 = 6.5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (2, 8) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Equal weights. R = (x+y)/2. A gives (2+8)/2 = 5. B gives (2+6)/2 = 4. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (1, 8) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (1+8)/2 = 4.5. B gives (4+6)/2 = 5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (5, 3) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+3)/2 = 4. B gives (8+1)/2 = 4.5. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (5, 6) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+6)/2 = 5.5. B gives (5+7)/2 = 6. Subtract using unrounded values to obtain 0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (3, 3) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.5'
  explanation: Equal weights. R = (x+y)/2. A gives (3+3)/2 = 3. B gives (2+3)/2 = 2.5. Subtract using unrounded values to obtain -0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (3, 4) and B uses (6, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Equal weights. R = (x+y)/2. A gives (3+4)/2 = 3.5. B gives (6+5)/2 = 5.5. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (4, 2) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.5'
  explanation: Equal weights. R = (x+y)/2. A gives (4+2)/2 = 3. B gives (7+2)/2 = 4.5. Subtract using unrounded values to obtain 1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (5, 5) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.5'
  explanation: Equal weights. R = (x+y)/2. A gives (5+5)/2 = 5. B gives (8+7)/2 = 7.5. Subtract using unrounded values to obtain 2.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the mean wait in minutes for these two observations, find the signed change from A to B. x = first waiting time in min. y = second waiting time in min. A uses
    (3, 5) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Equal weights. R = (x+y)/2. A gives (3+5)/2 = 4. B gives (9+1)/2 = 5. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: starter-01
  difficulty: easy
  starter: application
  concept: Resistance to outliers
  question: Four customers wait 4, 5, 5 and 6 minutes. One waits 70 minutes after a breakdown. Which summary best describes
    the middle wait while resisting that extreme value?
  choices:
  - A. Mean
  - B. Median
  - C. Range
  - D. Maximum
  answer: B
  explanation: The ordered middle wait is 5 minutes. The 70-minute delay pulls the mean up to 18 minutes.
- id: starter-02
  difficulty: easy
  starter: calculation
  concept: Reconstructing a total
  question: Six jobs average 12 minutes. Five of them take 60 minutes in total. How long did the remaining job take?
  choices:
  - A. 10 minutes
  - B. 60 minutes
  - C. 72 minutes
  - D. 12 minutes
  answer: D
  explanation: The overall time is 6 × 12 = 72 minutes. Subtract the known 60 minutes.
- id: starter-03
  difficulty: easy
  starter: error
  concept: Median ordering
  question: A clerk takes 9 as the median of 3, 9, 2, 5, 6 because it is the second entry. What is the correct method?
  choices:
  - A. Sort and take the third value, 5
  - B. Take the middle unsorted entry, 2
  - C. Take the highest value, 9
  - D. Average the endpoints, 4.5
  answer: A
  explanation: The sorted times are 2, 3, 5, 6, 9. Equal numbers of entries fall on each side of 5.
- id: starter-04
  difficulty: easy
  starter: concept
  concept: Spread
  question: Two queues both average 8 minutes. Queue A has a standard deviation of 1 minute and B has 4 minutes. Which
    statement follows?
  choices:
  - A. B is always slower
  - B. A has more customers
  - C. A has less variation around its mean
  - D. B has a higher median
  answer: C
  explanation: Standard deviation measures spread around the mean. It cannot establish a fixed ordering of every wait
    or the number of customers.
- id: starter-05
  difficulty: easy
  starter: calculation
  concept: Weighted mean
  question: A morning group of 10 students scores an average of 80. An afternoon group of 30 averages 60. What is the
    overall mean?
  choices:
  - A. 70
  - B. 65
  - C. 75
  - D. 60
  answer: B
  explanation: Combine total points and divide by total students. (10 × 80 + 30 × 60)/40 = 65.
- id: starter-06
  difficulty: easy
  starter: application
  concept: Mode
  question: A uniform shop records sizes S, M, L, M, XL, S, M. Which single size should it stock most heavily if this
    pattern continues?
  choices:
  - A. S
  - B. L
  - C. XL
  - D. M
  answer: D
  explanation: The mode is M with three orders. S has two and the others have one each.
- id: starter-07
  difficulty: easy
  starter: error
  concept: Variance units
  question: A report says that sample variance is 25 minutes and therefore standard deviation is 25 minutes. Which correction
    is valid?
  choices:
  - A. Variance is 25 min² and standard deviation is 5 min
  - B. Variance is 5 min² and standard deviation is 25 min
  - C. Both measures use min²
  - D. Standard deviation is 625 min
  answer: A
  explanation: Variance averages squared deviations with a sample adjustment. Its square root restores the original
    unit.
- id: starter-08
  difficulty: easy
  starter: calculation
  concept: Sample variance
  question: For a sample of three times 2, 4 and 6 seconds, what is the sample variance?
  choices:
  - A. 2 s²
  - B. 8/3 s²
  - C. 4 s²
  - D. 8 s²
  answer: C
  explanation: The mean is 4. Squared deviations total 4 + 0 + 4 = 8. Divide by 3 − 1 = 2 to get 4 s².
- id: starter-09
  difficulty: easy
  starter: concept
  concept: Translation of data
  question: Every recorded wait is corrected upward by exactly 2 minutes. Which statistic stays unchanged?
  choices:
  - A. Mean
  - B. Range
  - C. Median
  - D. Minimum
  answer: B
  explanation: The maximum and minimum both increase by 2. Their difference stays the same.
- id: starter-10
  difficulty: easy
  starter: application
  concept: Interquartile range
  question: A clinic reports a first quartile of 6 minutes and a third quartile of 15 minutes. What does the difference
    of 9 minutes describe?
  choices:
  - A. The width of the middle half of the waits
  - B. The mean wait
  - C. The longest wait
  - D. The distance between the minimum and maximum
  answer: A
  explanation: The interquartile range spans the 25th to the 75th percentile. It describes the central half of the distribution.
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
version: 2026.12.16-r4
curriculum_code: KitePorch independent review
semester: Flexible review
minutes: 18
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
changelog: Extended applications, reasoning and glossary
---

## Overview

Descriptive statistics summarize and communicate data before formal inference or modeling. In Industrial Engineering, they are used in quality control, process capability, time studies, and production reporting; in entrance exams, they test direct computation and interpretation of central tendency and spread.

## Key ideas

Measures of central tendency locate the "center" of a dataset. The {{Mean|the arithmetic average, equal to the sum of all observations divided by the number of observations}} uses every value and is best for symmetric data without extreme outliers. The {{Median|the middle value when data are arranged in ascending or descending order; robust to outliers}} is preferred when outliers or skewness are present. The mode is the most frequent value and works for categorical or multimodal data.

Measures of dispersion describe how spread out the data are. The range is quick but uses only two values. The {{Sample variance|the average squared deviation from the mean, divided by n - 1 for a sample}} uses all observations and divides by `n - 1` to correct bias when estimating population variance from a sample. The {{Standard deviation|the square root of variance, expressing spread in the same units as the original data}} returns the units to the original scale, making interpretation easier.

For comparable ratio-scale data with a meaningful zero and a positive mean safely away from zero, CV = (s / x_bar) × 100%. Converting minutes to seconds leaves CV unchanged. Changing from Celsius to Fahrenheit can change it because the zero is different.

Key distinctions to remember:
- Sample variance divides by `n - 1`; population variance divides by `N`.
- Outliers shift the mean but barely affect the median.
- Standard deviation is never negative, and equals zero only when all values are identical.

## Formulas

- **Sample mean:** `x_bar = (sum of x_i) / n` — use for arithmetic average of a sample.
- **Sample variance:** `s^2 = [sum (x_i - x_bar)^2] / (n - 1)` — use for unbiased sample spread.
- **Coefficient of variation:** `CV = (s / x_bar) * 100%` — use to compare relative variability across datasets.

## A service counter with one long delay

Seven students wait 2, 3, 3, 4, 5, 6 and 33 minutes. The clerk needs one number to describe an ordinary visit and another to estimate total time lost by the group. Those decisions favor different summaries. Write minutes beside each value before doing any calculation.

The total is 2 + 3 + 3 + 4 + 5 + 6 + 33 = 56 minutes. Divide by seven to get an eight-minute mean. The fourth ordered observation is four minutes, so the median is four. Three minutes occurs twice while every other duration occurs once, making three the mode. None of these answers contradicts the others. They summarize different properties of the same visits.

If the last wait had been 12 minutes, the total would fall by 21 minutes. The new mean is 35/7 = 5 minutes. The median remains four because the fourth position is unchanged. Use the median to describe a middle experience. Keep the mean and count when estimating aggregate delay. Multiplying the median by seven would produce 28 minutes and miss half the actual total.

## Flag an unusual observation without erasing it

Use the convention that excludes the central observation when forming halves for an odd-sized sample. The lower half is 2, 3, 3, giving Q1 = 3. The upper half is 5, 6, 33, giving Q3 = 6. The interquartile range is 6 − 3 = 3 minutes. Other conventions can give different quartiles in small samples, so state the rule used.

The upper screening fence is 6 + 1.5(3) = 10.5 minutes. The lower fence is 3 − 1.5(3) = −1.5 minutes. The 33-minute wait deserves investigation. A negative lower fence is a calculated reference boundary and does not imply that negative waiting times are possible.

Check the original timestamps. If a student waited for an equipment repair, retain the event in the overall service record. A separate summary for uninterrupted periods may help staffing decisions. Label the exclusion clearly. If the entry was a transcription error, document the correction against the original record.

## Account for every squared deviation

Subtract the mean of eight from each observation. The deviations are −6, −5, −5, −4, −3, −2 and 25. They sum to zero. Squaring and adding gives 36 + 25 + 25 + 16 + 9 + 4 + 625 = 740 square minutes.

If these seven visits form the entire population being described, divide by seven. The population variance is approximately 105.71 square minutes and the population standard deviation is approximately 10.28 minutes. If the visits are an independent random sample used to estimate a larger population variance, divide by six. The sample variance is approximately 123.33 square minutes and the sample standard deviation is about 11.11 minutes.

The long delay alone contributes 625 of the 740 squared minutes. That observation explains why the standard deviation is large even though most waits are close together. The standard deviation returns to the original unit through a square root. A variance of 123.33 minutes would have the wrong units.

## Combine shifts without losing the head count

An afternoon shift serves three students with a mean wait of two minutes. The afternoon total is six minutes. Combine it with the earlier 56 and divide by ten students to obtain 6.2 minutes per student. Simply averaging eight and two gives five, which treats both shifts equally despite their unequal sizes. Ask whether the intended unit is a shift or a student before assigning the weights.
