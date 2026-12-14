---
id: stats-descriptive
subject: Statistics and Probability
title: Descriptive Statistics - Central Tendency and Dispersion
summary: Compute and interpret mean, median, mode, range, variance, standard deviation, and coefficient of variation for sample datasets.
objectives:
  - Compute mean, median, and mode and choose the appropriate measure in the presence of outliers.
  - Calculate sample variance, sample standard deviation, and range from raw data.
  - Compare relative variability across datasets using the coefficient of variation.
prerequisites: []
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Sample mean
    expr: "x_bar = (sum of x_i) / n"
    when: Use to find the arithmetic average of a sample dataset.
  - name: Sample variance
    expr: "s^2 = [sum (x_i - x_bar)^2] / (n - 1)"
    when: Use to measure spread of a sample around the mean; divide by n - 1 for unbiased estimation.
  - name: Coefficient of variation
    expr: "CV = (s / x_bar) * 100%"
    when: Use to compare variability between datasets with different units or very different means.
key_terms:
  - term: Mean
    definition: The arithmetic average, equal to the sum of all observations divided by the number of observations.
  - term: Median
    definition: The middle value when data are arranged in ascending or descending order; robust to outliers.
  - term: Sample variance
    definition: The average squared deviation from the mean, divided by n - 1 for a sample.
  - term: Standard deviation
    definition: The square root of variance, expressing spread in the same units as the original data.
quiz:
  - id: q1
    difficulty: easy
    question: What is the mean of the dataset 2, 4, 4, 6, 9?
    choices:
      - "A. 4"
      - "B. 5"
      - "C. 6"
      - "D. 25"
    answer: B
    explanation: >
      B is correct because the sum is 2 + 4 + 4 + 6 + 9 = 25, and 25 / 5 = 5.
      A is the median and mode rather than the mean. C adds incorrectly or divides by 4.
      D is the sum, not divided by n.
  - id: q2
    difficulty: easy
    question: For the dataset 10, 12, 14, 16, 100, which measure of central tendency best represents a typical value?
    choices:
      - "A. Mean"
      - "B. Median"
      - "C. Range"
      - "D. Variance"
    answer: B
    explanation: >
      B is correct because the extreme value 100 pulls the mean upward to 30.4, while the median remains 14, which reflects the typical cluster of values.
      A is distorted by the outlier. C and D measure spread, not central tendency.
  - id: q3
    difficulty: medium
    question: Why does the sample variance formula divide by (n - 1) instead of n?
    choices:
      - "A. To make the variance larger than the range."
      - "B. To correct bias when estimating population variance from a sample."
      - "C. Because the mean is always zero."
      - "D. Because standard deviation is always positive."
    answer: B
    explanation: >
      B is correct because dividing squared deviations by n - 1 gives an unbiased estimator of population variance (Bessel's correction).
      A is unrelated to the choice of denominator. C confuses mean of deviations (which is zero) with the divisor.
      D describes a property of standard deviation, not the denominator.
  - id: q4
    difficulty: medium
    question: If the standard deviation of a dataset is 0, what must be true?
    choices:
      - "A. The mean is 0."
      - "B. All observations are identical."
      - "C. The median is 0."
      - "D. The range is undefined."
    answer: B
    explanation: >
      B is correct because zero spread means every value equals the mean, so all observations are the same.
      A and C confuse zero spread with zero value. D is false; the range is 0, not undefined.
  - id: q5
    difficulty: medium
    question: Machine A has mean production time 50 s (SD = 5 s). Machine B has mean production time 100 s (SD = 8 s). Which machine is relatively more consistent?
    choices:
      - "A. Machine A, because its SD is smaller."
      - "B. Machine B, because its coefficient of variation is smaller."
      - "C. They are equally consistent because both have positive SD."
      - "D. Cannot be determined without the sample size."
    answer: B
    explanation: >
      B is correct because CV_A = 5/50 = 10% and CV_B = 8/100 = 8%; lower CV indicates lower relative variability.
      A compares raw SDs despite very different means. C ignores the relative scale.
      D is unnecessary here because CV already normalizes by the mean.
  - id: q6
    difficulty: hard
    question: What is the mode of the dataset 1, 2, 2, 3, 3, 4?
    choices:
      - "A. 2 only"
      - "B. 3 only"
      - "C. 2 and 3 (bimodal)"
      - "D. No mode"
    answer: C
    explanation: >
      C is correct because both 2 and 3 occur twice, the highest frequency, making the dataset bimodal.
      A and B ignore that both values tie for highest frequency. D is wrong because the dataset has clear modes.
worked_problems:
  - id: w1
    problem: For the sample 4, 8, 6, 10, 12, compute the mean, sample variance, and sample standard deviation.
    given: "Sample values: 4, 8, 6, 10, 12 (n = 5)"
    required: "x_bar, s^2, and s"
    steps:
      - "Order the data if helpful: 4, 6, 8, 10, 12. Sum = 40, so x_bar = 40 / 5 = 8."
      - "Compute deviations from the mean: -4, -2, 0, 2, 4."
      - "Square the deviations: 16, 4, 0, 4, 16. Sum of squares = 40."
      - "Divide by n - 1: s^2 = 40 / (5 - 1) = 40 / 4 = 10."
      - "Take the square root: s = sqrt(10) ≈ 3.16."
    answer: "x_bar = 8, s^2 = 10, s ≈ 3.16"
    common_mistakes: >
      Dividing by n = 5 instead of n - 1 = 4 (that gives population variance 8, not sample variance), or forgetting to square deviations before summing.
  - id: w2
    problem: Compare the consistency of Line A (mean = 50, SD = 5) and Line B (mean = 100, SD = 8) using the coefficient of variation.
    given: "Line A: mean 50, SD 5; Line B: mean 100, SD 8"
    required: "Coefficient of variation for each line and the more consistent line"
    steps:
      - "Compute CV for Line A: CV_A = (5 / 50) * 100% = 10%."
      - "Compute CV for Line B: CV_B = (8 / 100) * 100% = 8%."
      - "Compare: 8% < 10%, so Line B has lower relative variability."
    answer: "Line B is relatively more consistent (CV = 8% vs. 10%)"
    common_mistakes: >
      Choosing Line A just because its raw SD (5) is smaller than Line B's (8), ignoring the difference in means.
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

## Worked examples

See `w1` for computing sample mean, variance, and standard deviation from raw data using `n - 1`, and `w2` for comparing consistency between two production lines with different means using CV.

## Quick check

Complete the six quiz items to test mean vs. median with outliers, Bessel's correction (`n - 1`), zero standard deviation, CV comparison, and bimodal data.
