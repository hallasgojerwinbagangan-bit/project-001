---
id: stats-normal-zscores
subject: Statistics and Probability
title: Normal Distribution and Z-scores
summary: Convert normal variables to standard z-scores, apply the empirical rule, and solve forward and inverse normal probability problems.
objectives:
  - Standardize raw scores into z-scores and interpret their relative standing.
  - Apply the 68-95-99.7 empirical rule to estimate probabilities in normal models.
  - Compute forward probabilities and inverse percentile values in applied engineering problems.
prerequisites:
  - stats-descriptive
  - stats-discrete-distributions
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Standard score (z-score)
    expr: "z = (x - mu) / sigma"
    when: Use to standardize a raw normal value x so it can be compared or looked up in the standard normal distribution.
  - name: Inverse standard score
    expr: "x = mu + z * sigma"
    when: Use to recover a raw value x when a percentile or standard z-score is known.
key_terms:
  - term: Normal distribution
    definition: A continuous bell-shaped probability distribution symmetric about its mean mu, with spread determined by standard deviation sigma.
  - term: Standard normal distribution
    definition: A normal distribution with mean mu = 0 and standard deviation sigma = 1, used as the universal lookup reference.
  - term: Z-score
    definition: The number of standard deviations a value x lies above or below the population mean.
  - term: Empirical rule
    definition: The benchmark stating that approximately 68% of normal data lie within 1 SD, 95% within 2 SD, and 99.7% within 3 SD of the mean.
quiz:
  - id: q1
    difficulty: easy
    question: A test has mean 70 and standard deviation 8. What is the z-score of a score of 86?
    choices:
      - "A. 1.0"
      - "B. 1.5"
      - "C. 2.0"
      - "D. 2.5"
    answer: C
    explanation: >
      C is correct because z = (86 - 70) / 8 = 16 / 8 = 2.0.
      A divides 8 by 8 instead of 16 by 8. B subtracts only 8 from 86.
      D adds an extra standard deviation by mistake.
  - id: q2
    difficulty: easy
    question: According to the empirical rule, approximately what percentage of normal data lies within 2 standard deviations of the mean?
    choices:
      - "A. 50%"
      - "B. 68%"
      - "C. 95%"
      - "D. 99.7%"
    answer: C
    explanation: >
      C is correct because the empirical rule assigns 95% to the interval mu +/- 2 sigma.
      A is only the central half of the curve. B corresponds to +/- 1 sigma.
      D corresponds to +/- 3 sigma.
  - id: q3
    difficulty: medium
    question: For a standard normal variable Z, what is P(Z < 1.0) given that the cumulative area at z = 1.0 is 0.8413?
    choices:
      - "A. 0.1587"
      - "B. 0.5000"
      - "C. 0.8413"
      - "D. 0.9772"
    answer: C
    explanation: >
      C is correct because the standard normal table gives the left-tail cumulative probability directly for z = 1.0 as 0.8413.
      A is the right-tail complement P(Z > 1.0) = 1 - 0.8413. B is the median z = 0 area.
      D is P(Z < 2.0).
  - id: q4
    difficulty: medium
    question: Process times are normally distributed with mean 20 minutes and SD 3 minutes. What raw time corresponds to z = 1.5?
    choices:
      - "A. 21.5 minutes"
      - "B. 24.5 minutes"
      - "C. 25.0 minutes"
      - "D. 18.5 minutes"
    answer: B
    explanation: >
      B is correct because x = mu + z * sigma = 20 + 1.5(3) = 20 + 4.5 = 24.5 minutes.
      A adds only half of a standard deviation. C forgets to add the mean offset correctly or multiplies 5 * 3 + something.
      D subtracts 1.5 instead of adding.
  - id: q5
    difficulty: medium
    question: "A z-score of -2.1 indicates that the raw value is:"
    choices:
      - "A. 2.1 units below zero."
      - "B. 2.1 standard deviations below the mean."
      - "C. 2.1 standard deviations above the mean."
      - "D. 2.1 percent below the median."
    answer: B
    explanation: >
      B is correct because a negative z-score means below the mean and the magnitude counts standard deviations.
      A confuses standard deviation units with raw zero. C treats a negative sign as positive.
      D confuses z-score with a percentage.
  - id: q6
    difficulty: hard
    question: Cylinder diameters follow a normal distribution with mean 50.0 mm and SD 0.5 mm. What is the probability that a cylinder is smaller than 49.25 mm, given P(Z < -1.5) = 0.0668?
    choices:
      - "A. 0.0668"
      - "B. 0.9332"
      - "C. 0.1587"
      - "D. 0.0228"
    answer: A
    explanation: >
      A is correct because z = (49.25 - 50.0) / 0.5 = -0.75 / 0.5 = -1.5, and the left-tail area is 0.0668.
      B is the complement P(X > 49.25). C corresponds to z = -1.0.
      D corresponds to z = -2.0.
worked_problems:
  - id: w1
    problem: Exam scores are normally distributed with mu = 50 and sigma = 10. Find the probability that a randomly selected student scores less than 65, given that the standard normal cumulative area at z = 1.5 is 0.9332.
    given: "mu = 50, sigma = 10, x = 65, P(Z < 1.5) = 0.9332"
    required: "P(X < 65)"
    steps:
      - "Standardize the raw score: z = (x - mu) / sigma."
      - "Substitute: z = (65 - 50) / 10 = 15 / 10 = 1.5."
      - "Look up the left-tail cumulative area for z = 1.5: 0.9332."
      - "Convert to percentage if desired: 93.32%."
    answer: "0.9332 (93.32%)"
    common_mistakes: >
      Forgetting to subtract mu before dividing by sigma, or reading the right-tail area (0.0668) instead of the left-tail cumulative area.
  - id: w2
    problem: Processing times for a machine are normally distributed with mu = 25 minutes and sigma = 4 minutes. Find the processing time at the 95th percentile, given z_95 = 1.645.
    given: "mu = 25, sigma = 4, z = 1.645"
    required: "x at the 95th percentile"
    steps:
      - "Rearrange the z-score formula to solve for x: x = mu + z * sigma."
      - "Substitute the known values: x = 25 + 1.645 * 4."
      - "Multiply: 1.645 * 4 = 6.58."
      - "Add the mean: 25 + 6.58 = 31.58 minutes."
    answer: "31.58 minutes"
    common_mistakes: >
      Using the z-score formula backwards (computing z from x instead of finding x), or using z = 1.96 (which is the 97.5th percentile) instead of the 95th percentile z = 1.645.
---

## Overview

The normal distribution is the central continuous model in statistics and quality engineering. It underpins statistical process control, capability indices, tolerance analysis, and inferential tests. Entrance exams regularly test z-score conversion, empirical-rule interpretation, and forward/inverse normal probabilities.

## Key ideas

A {{Normal distribution|a continuous bell-shaped probability distribution symmetric about its mean mu, with spread determined by standard deviation sigma}} is fully described by two parameters: mean `mu` and standard deviation `sigma`. The curve is symmetric about `mu`, peaks at `mu`, and approaches zero in both tails without touching the axis.

Because every normal curve has a different center and spread, raw values cannot be compared directly. Standardizing converts any normal variable into the {{Standard normal distribution|a normal distribution with mean mu = 0 and standard deviation sigma = 1, used as the universal lookup reference}} using the {{Z-score|the number of standard deviations a value x lies above or below the population mean}}: `z = (x - mu) / sigma`. A positive z-score lies above the mean; a negative z-score lies below the mean.

The {{Empirical rule|the benchmark stating that approximately 68% of normal data lie within 1 SD, 95% within 2 SD, and 99.7% within 3 SD of the mean}} provides quick probability estimates without tables:
- `mu +/- 1*sigma` contains ~68% of data.
- `mu +/- 2*sigma` contains ~95% of data.
- `mu +/- 3*sigma` contains ~99.7% of data.

Two directions of problems appear constantly:
1. **Forward problem:** given `x`, compute `z = (x - mu)/sigma`, then look up the cumulative area `P(Z < z)`.
2. **Inverse problem:** given a percentile or area, find the corresponding `z`, then solve for `x = mu + z * sigma`.

In Industrial Engineering, out-of-spec percentages (below lower limit or above upper limit) and process capability are computed directly through this standardization workflow.

## Formulas

- **Standard score (z-score):** `z = (x - mu) / sigma` — use to standardize a raw normal value for comparison or table lookup.
- **Inverse standard score:** `x = mu + z * sigma` — use to recover a raw value when a percentile or standard z-score is known.

## Worked examples

See `w1` for standardizing a raw exam score and reading the left-tail cumulative probability, and `w2` for finding the 95th percentile raw processing time using an inverse z-score.

## Quick check

Use the six quiz items to test z-score computation, empirical-rule percentages, standard normal cumulative lookup, inverse z-to-x conversion, z-score interpretation, and a specification-limit probability in a manufacturing setting.
