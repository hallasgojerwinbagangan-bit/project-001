---
id: stats-normal-zscores
subject: Statistics and Probability
title: Normal Distribution and Z-scores
summary: Convert normal variables to standard z-scores, apply the empirical rule, and solve forward and inverse normal probability problems. Dividing a deviation by the spread
  counts standard deviations. That scale makes results from different tests comparable. Use this model to find the z-score.
objectives:
- Standardize raw scores into z-scores and interpret their relative standing.
- Apply the 68-95-99.7 empirical rule to estimate probabilities in normal models.
- Convert a service target into a raw cutoff and check which tail describes late orders.
prerequisites:
- stats-descriptive
- stats-discrete-distributions
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Standard score (z-score)
  expr: z = (x - mu) / sigma
  when: Use to standardize a raw normal value x so it can be compared or looked up in the standard normal distribution.
- name: Inverse standard score
  expr: x = mu + z * sigma
  when: Use to recover a raw value x when a percentile or standard z-score is known.
- name: Standardization
  expr: R = x/y
  when: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Normal distribution
  definition: A continuous bell-shaped probability distribution symmetric about its mean mu, with spread determined by standard deviation sigma.
- term: Standard normal distribution
  definition: A normal distribution with mean mu = 0 and standard deviation sigma = 1, used as the universal lookup reference.
- term: Z-score
  definition: The number of standard deviations a value x lies above or below the population mean.
- term: Empirical rule
  definition: The benchmark stating that approximately 68% of normal data lie within 1 SD, 95% within 2 SD, and 99.7% within 3 SD of the mean.
- term: Deviation
  definition: Signed observation minus its reference mean.
- term: Cumulative distribution function
  definition: The function F(x) giving the probability of a value at or below x. A standard normal table may provide this area directly or use a different convention.
- term: Quantile
  definition: A value associated with a specified cumulative probability. For a continuous strictly increasing distribution, the p quantile has probability p to its left.
- term: Standardization
  definition: Subtracting the mean and dividing by a positive standard deviation to express position in units of spread. This rescaling alone cannot establish a normal shape.
quiz:
- id: q1
  difficulty: easy
  question: A test has mean 70 and standard deviation 8. What is the z-score of a score of 86?
  choices:
  - A. 1.0
  - B. 1.5
  - C. 2.0
  - D. 2.5
  answer: C
  explanation: 'C is correct because z = (86 - 70) / 8 = 16 / 8 = 2.0. A divides 8 by 8 instead of 16 by 8. B subtracts only 8 from 86. D adds an extra standard deviation by
    mistake.

    '
- id: q2
  difficulty: easy
  question: According to the empirical rule, approximately what percentage of normal data lies within 2 standard deviations of the mean?
  choices:
  - A. 50%
  - B. 68%
  - C. 95%
  - D. 99.7%
  answer: C
  explanation: 'C is correct because the empirical rule assigns 95% to the interval mu +/- 2 sigma. A is only the central half of the curve. B corresponds to +/- 1 sigma. D
    corresponds to +/- 3 sigma.

    '
- id: q3
  difficulty: medium
  question: For a standard normal variable Z, what is P(Z < 1.0) given that the cumulative area at z = 1.0 is 0.8413?
  choices:
  - A. 0.1587
  - B. 0.5000
  - C. 0.8413
  - D. 0.9772
  answer: C
  explanation: 'C is correct because the standard normal table gives the left-tail cumulative probability directly for z = 1.0 as 0.8413. A is the right-tail complement P(Z
    > 1.0) = 1 - 0.8413. B is the median z = 0 area. D is P(Z < 2.0).

    '
- id: q4
  difficulty: medium
  question: Process times are normally distributed with mean 20 minutes and SD 3 minutes. What raw time corresponds to z = 1.5?
  choices:
  - A. 21.5 minutes
  - B. 24.5 minutes
  - C. 25.0 minutes
  - D. 18.5 minutes
  answer: B
  explanation: 'B is correct because x = mu + z * sigma = 20 + 1.5(3) = 20 + 4.5 = 24.5 minutes. A adds only half of a standard deviation. C forgets to add the mean offset
    correctly or multiplies 5 * 3 + something. D subtracts 1.5 instead of adding.

    '
- id: q5
  difficulty: medium
  question: 'A z-score of -2.1 indicates that the raw value is:'
  choices:
  - A. 2.1 units below zero.
  - B. 2.1 standard deviations below the mean.
  - C. 2.1 standard deviations above the mean.
  - D. 2.1 percent below the median.
  answer: B
  explanation: 'B is correct because a negative z-score means below the mean and the magnitude counts standard deviations. A confuses standard deviation units with raw zero.
    C treats a negative sign as positive. D confuses z-score with a percentage.

    '
- id: q6
  difficulty: hard
  question: Cylinder diameters follow a normal distribution with mean 50.0 mm and SD 0.5 mm. What is the probability that a cylinder is smaller than 49.25 mm, given P(Z < -1.5)
    = 0.0668?
  choices:
  - A. 0.0668
  - B. 0.9332
  - C. 0.1587
  - D. 0.0228
  answer: A
  explanation: 'A is correct because z = (49.25 - 50.0) / 0.5 = -0.75 / 0.5 = -1.5, and the left-tail area is 0.0668. B is the complement P(X > 49.25). C corresponds to z =
    -1.0. D corresponds to z = -2.0.

    '
- id: model-1
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 7 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. 7/9 = 0.778
  concept: Standardization
  variant: true
  choices:
  - A. 16
  - B. 3.778
  - C. 0.778
  - D. 1.286
- id: model-2
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 3 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. 3/8 = 0.375
  concept: Standardization
  variant: true
  choices:
  - A. 3.375
  - B. 0.375
  - C. 0.625
  - D. 1.375
- id: model-3
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 4 and y = 3. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Standardization. R = x/y. 4/3 = 1.333
  concept: Standardization
  variant: true
  choices:
  - A. 1.333
  - B. 12
  - C. 4.333
  - D. 3.333
- id: model-4
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 7 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Standardization. R = x/y. 7/8 = 0.875
  concept: Standardization
  variant: true
  choices:
  - A. 0.875
  - B. 15
  - C. 1.125
  - D. 2.875
- id: model-5
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 7 and y = 3. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. 7/3 = 2.333
  concept: Standardization
  variant: true
  choices:
  - A. 1.333
  - B. 2.333
  - C. 6.333
  - D. 5.333
- id: model-6
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 3 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Standardization. R = x/y. 3/2 = 1.5
  concept: Standardization
  variant: true
  choices:
  - A. 4.5
  - B. 0.667
  - C. 5
  - D. 1.5
- id: model-7
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 1 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: A
  explanation: Standardization. R = x/y. 1/2 = 0.5
  concept: Standardization
  variant: true
  choices:
  - A. 0.5
  - B. 2.5
  - C. 3.5
  - D. 1.5
- id: model-8
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 5 and y = 4. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Standardization. R = x/y. 5/4 = 1.25
  concept: Standardization
  variant: true
  choices:
  - A. 9
  - B. 4.25
  - C. 3.25
  - D. 1.25
- id: model-9
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 3 and y = 3. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. 3/3 = 1
  concept: Standardization
  variant: true
  choices:
  - A. 3
  - B. 1.667
  - C. 1
  - D. 0
- id: model-10
  difficulty: easy
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. Use x = 5 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. 5/2 = 2.5
  concept: Standardization
  variant: true
  choices:
  - A. 10
  - B. 2.5
  - C. 5.5
  - D. 3.5
- id: model-11
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 8. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 4 − 2 = 2. Then 2/8 = 0.25.
  concept: Standardization
  variant: true
  choices:
  - A. 4
  - B. 10
  - C. 0.25
  - D. 16
- id: model-12
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 8. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 3 − 2 = 1. Then 1/8 = 0.125.
  concept: Standardization
  variant: true
  choices:
  - A. -0.875
  - B. 2.125
  - C. 0.125
  - D. 9
- id: model-13
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 7. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standardization. R = x/y. Correct x to 9 − 2 = 7. Then 7/7 = 1.
  concept: Standardization
  variant: true
  choices:
  - A. 1
  - B. 14
  - C. 1.286
  - D. 4
- id: model-14
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 2. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. Correct x to 6 − 2 = 4. Then 4/2 = 2.
  concept: Standardization
  variant: true
  choices:
  - A. 1
  - B. 2
  - C. 4
  - D. 3
- id: model-15
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 2. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standardization. R = x/y. Correct x to 8 − 2 = 6. Then 6/2 = 3.
  concept: Standardization
  variant: true
  choices:
  - A. 4
  - B. 5
  - C. 6
  - D. 3
- id: model-16
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 7. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 8 − 2 = 6. Then 6/7 = 0.857.
  concept: Standardization
  variant: true
  choices:
  - A. -0.143
  - B. 1.167
  - C. 0.857
  - D. 1.857
- id: model-17
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 6. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. Correct x to 7 − 2 = 5. Then 5/6 = 0.833.
  concept: Standardization
  variant: true
  choices:
  - A. 1.2
  - B. 0.833
  - C. 1.833
  - D. -0.167
- id: model-18
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 8. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. Correct x to 11 − 2 = 9. Then 9/8 = 1.125.
  concept: Standardization
  variant: true
  choices:
  - A. 1.375
  - B. 1.125
  - C. 5.125
  - D. 17
- id: model-19
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 4. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 11 − 2 = 9. Then 9/4 = 2.25.
  concept: Standardization
  variant: true
  choices:
  - A. 0.444
  - B. 6.25
  - C. 2.25
  - D. 1.25
- id: model-20
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 6. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standardization. R = x/y. Correct x to 4 − 2 = 2. Then 2/6 = 0.333.
  concept: Standardization
  variant: true
  choices:
  - A. 4.333
  - B. 12
  - C. 0.667
  - D. 0.333
- id: model-21
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 4. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standardization. R = x/y. Correct x to 5 − 2 = 3. Then 3/4 = 0.75.
  concept: Standardization
  variant: true
  choices:
  - A. 1.75
  - B. 2.75
  - C. 7
  - D. 0.75
- id: model-22
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 4. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 8 − 2 = 6. Then 6/4 = 1.5.
  concept: Standardization
  variant: true
  choices:
  - A. 2
  - B. 0.5
  - C. 1.5
  - D. 10
- id: model-23
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 8. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 7 − 2 = 5. Then 5/8 = 0.625.
  concept: Standardization
  variant: true
  choices:
  - A. 1.625
  - B. 40
  - C. 0.625
  - D. 2.625
- id: model-24
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 1. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standardization. R = x/y. Correct x to 4 − 2 = 2. Then 2/1 = 2.
  concept: Standardization
  variant: true
  choices:
  - A. 2
  - B. 5
  - C. 3
  - D. 0.5
- id: model-25
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 2. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. Correct x to 9 − 2 = 7. Then 7/2 = 3.5.
  concept: Standardization
  variant: true
  choices:
  - A. 5.5
  - B. 3.5
  - C. 2.5
  - D. 7.5
- id: model-26
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 4. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standardization. R = x/y. Correct x to 3 − 2 = 1. Then 1/4 = 0.25.
  concept: Standardization
  variant: true
  choices:
  - A. 3.25
  - B. 5
  - C. 4.25
  - D. 0.25
- id: model-27
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 5. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 9 − 2 = 7. Then 7/5 = 1.4.
  concept: Standardization
  variant: true
  choices:
  - A. 4.4
  - B. 1.8
  - C. 1.4
  - D. 0.4
- id: model-28
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 5. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standardization. R = x/y. Correct x to 4 − 2 = 2. Then 2/5 = 0.4.
  concept: Standardization
  variant: true
  choices:
  - A. 7
  - B. 0.4
  - C. 1.4
  - D. 2.4
- id: model-29
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 2. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standardization. R = x/y. Correct x to 4 − 2 = 2. Then 2/2 = 1.
  concept: Standardization
  variant: true
  choices:
  - A. 4
  - B. 0
  - C. 1
  - D. 2
- id: model-30
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 8. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standardization. R = x/y. Correct x to 6 − 2 = 4. Then 4/8 = 0.5.
  concept: Standardization
  variant: true
  choices:
  - A. 0.5
  - B. 0.75
  - C. 4.5
  - D. 2.5
- id: model-31
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 9. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.333'
  explanation: Standardization. R = x/y. Correct x to 5 − 2 = 3. Then 3/9 = 0.333.
  concept: Standardization
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 8. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Standardization. R = x/y. Correct x to 10 − 2 = 8. Then 8/8 = 1.
  concept: Standardization
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 7. The original x of 11 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1.286'
  explanation: Standardization. R = x/y. Correct x to 11 − 2 = 9. Then 9/7 = 1.286.
  concept: Standardization
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 4. The original x of 10 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Standardization. R = x/y. Correct x to 10 − 2 = 8. Then 8/4 = 2.
  concept: Standardization
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the z-score. x = deviation above the mean in points. y = positive standard deviation in points. The recorded y is 8. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.75'
  explanation: Standardization. R = x/y. Correct x to 8 − 2 = 6. Then 6/8 = 0.75.
  concept: Standardization
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (6, 5) and B uses
    (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.771'
  explanation: Standardization. R = x/y. A gives 6/5 = 1.2. B gives 3/7 = 0.429. Subtract using unrounded values to obtain -0.771.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (6, 3) and B uses
    (8, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Standardization. R = x/y. A gives 6/3 = 2. B gives 8/2 = 4. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (1, 3) and B uses
    (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.238'
  explanation: Standardization. R = x/y. A gives 1/3 = 0.333. B gives 4/7 = 0.571. Subtract using unrounded values to obtain 0.238.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (3, 6) and B uses
    (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.056'
  explanation: Standardization. R = x/y. A gives 3/6 = 0.5. B gives 5/9 = 0.556. Subtract using unrounded values to obtain 0.056.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (1, 1) and B uses
    (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.4'
  explanation: Standardization. R = x/y. A gives 1/1 = 1. B gives 3/5 = 0.6. Subtract using unrounded values to obtain -0.4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (8, 3) and B uses
    (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.167'
  explanation: Standardization. R = x/y. A gives 8/3 = 2.667. B gives 9/6 = 1.5. Subtract using unrounded values to obtain -1.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (8, 9) and B uses
    (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.222'
  explanation: Standardization. R = x/y. A gives 8/9 = 0.889. B gives 4/6 = 0.667. Subtract using unrounded values to obtain -0.222.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (1, 5) and B uses
    (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.6'
  explanation: Standardization. R = x/y. A gives 1/5 = 0.2. B gives 9/5 = 1.8. Subtract using unrounded values to obtain 1.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (9, 3) and B uses
    (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.286'
  explanation: Standardization. R = x/y. A gives 9/3 = 3. B gives 5/7 = 0.714. Subtract using unrounded values to obtain -2.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (4, 5) and B uses
    (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.2'
  explanation: Standardization. R = x/y. A gives 4/5 = 0.8. B gives 3/1 = 3. Subtract using unrounded values to obtain 2.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (4, 9) and B uses
    (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.222'
  explanation: Standardization. R = x/y. A gives 4/9 = 0.444. B gives 2/3 = 0.667. Subtract using unrounded values to obtain 0.222.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (2, 4) and B uses
    (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.167'
  explanation: Standardization. R = x/y. A gives 2/4 = 0.5. B gives 6/9 = 0.667. Subtract using unrounded values to obtain 0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (7, 4) and B uses
    (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.083'
  explanation: Standardization. R = x/y. A gives 7/4 = 1.75. B gives 5/3 = 1.667. Subtract using unrounded values to obtain -0.083.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (3, 7) and B uses
    (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.317'
  explanation: Standardization. R = x/y. A gives 3/7 = 0.429. B gives 1/9 = 0.111. Subtract using unrounded values to obtain -0.317.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (8, 2) and B uses
    (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Standardization. R = x/y. A gives 8/2 = 4. B gives 6/6 = 1. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (4, 7) and B uses
    (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.429'
  explanation: Standardization. R = x/y. A gives 4/7 = 0.571. B gives 9/9 = 1. Subtract using unrounded values to obtain 0.429.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (5, 9) and B uses
    (8, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.778'
  explanation: Standardization. R = x/y. A gives 5/9 = 0.556. B gives 8/6 = 1.333. Subtract using unrounded values to obtain 0.778.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (3, 5) and B uses
    (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.4'
  explanation: Standardization. R = x/y. A gives 3/5 = 0.6. B gives 5/5 = 1. Subtract using unrounded values to obtain 0.4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (9, 6) and B uses
    (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.1'
  explanation: Standardization. R = x/y. A gives 9/6 = 1.5. B gives 8/5 = 1.6. Subtract using unrounded values to obtain 0.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (4, 6) and B uses
    (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.5'
  explanation: Standardization. R = x/y. A gives 4/6 = 0.667. B gives 1/6 = 0.167. Subtract using unrounded values to obtain -0.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (9, 5) and B uses
    (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.657'
  explanation: Standardization. R = x/y. A gives 9/5 = 1.8. B gives 1/7 = 0.143. Subtract using unrounded values to obtain -1.657.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (5, 7) and B uses
    (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7.286'
  explanation: Standardization. R = x/y. A gives 5/7 = 0.714. B gives 8/1 = 8. Subtract using unrounded values to obtain 7.286.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (3, 1) and B uses
    (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.857'
  explanation: Standardization. R = x/y. A gives 3/1 = 3. B gives 8/7 = 1.143. Subtract using unrounded values to obtain -1.857.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (2, 3) and B uses
    (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.333'
  explanation: Standardization. R = x/y. A gives 2/3 = 0.667. B gives 4/4 = 1. Subtract using unrounded values to obtain 0.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (6, 9) and B uses
    (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.833'
  explanation: Standardization. R = x/y. A gives 6/9 = 0.667. B gives 9/2 = 4.5. Subtract using unrounded values to obtain 3.833.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (5, 3) and B uses
    (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.444'
  explanation: Standardization. R = x/y. A gives 5/3 = 1.667. B gives 2/9 = 0.222. Subtract using unrounded values to obtain -1.444.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (1, 9) and B uses
    (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.889'
  explanation: Standardization. R = x/y. A gives 1/9 = 0.111. B gives 4/1 = 4. Subtract using unrounded values to obtain 3.889.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (6, 6) and B uses
    (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.167'
  explanation: Standardization. R = x/y. A gives 6/6 = 1. B gives 7/6 = 1.167. Subtract using unrounded values to obtain 0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (9, 9) and B uses
    (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Standardization. R = x/y. A gives 9/9 = 1. B gives 7/1 = 7. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the z-score, find the signed change from A to B. x = deviation above the mean in points. y = positive standard deviation in points. A uses (8, 6) and B uses
    (2, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.048'
  explanation: Standardization. R = x/y. A gives 8/6 = 1.333. B gives 2/7 = 0.286. Subtract using unrounded values to obtain -1.048.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: Exam scores are normally distributed with mu = 50 and sigma = 10. Find the probability that a randomly selected student scores less than 65, given that the standard
    normal cumulative area at z = 1.5 is 0.9332.
  given: mu = 50, sigma = 10, x = 65, P(Z < 1.5) = 0.9332
  required: P(X < 65)
  steps:
  - 'Standardize the raw score: z = (x - mu) / sigma.'
  - 'Substitute: z = (65 - 50) / 10 = 15 / 10 = 1.5.'
  - 'Look up the left-tail cumulative area for z = 1.5: 0.9332.'
  - 'Convert to percentage if desired: 93.32%.'
  answer: 0.9332 (93.32%)
  common_mistakes: 'Forgetting to subtract mu before dividing by sigma, or reading the right-tail area (0.0668) instead of the left-tail cumulative area.

    '
- id: w2
  problem: Processing times for a machine are normally distributed with mu = 25 minutes and sigma = 4 minutes. Find the processing time at the 95th percentile, given z_95 =
    1.645.
  given: mu = 25, sigma = 4, z = 1.645
  required: x at the 95th percentile
  steps:
  - 'Rearrange the z-score formula to solve for x: x = mu + z * sigma.'
  - 'Substitute the known values: x = 25 + 1.645 * 4.'
  - 'Multiply: 1.645 * 4 = 6.58.'
  - 'Add the mean: 25 + 6.58 = 31.58 minutes.'
  answer: 31.58 minutes
  common_mistakes: 'Using the z-score formula backwards (computing z from x instead of finding x), or using z = 1.96 (which is the 97.5th percentile) instead of the 95th percentile
    z = 1.645.

    '
- id: case-1
  problem: Find the z-score. Deviation above the mean in points = 6. Positive standard deviation in points = 3.
  given: x = 6, y = 3
  required: z-score
  steps:
  - Dividing a deviation by the spread counts standard deviations. That scale makes results from different tests comparable.
  - x = deviation above the mean in points. y = positive standard deviation in points.
  - Substitute into R = x/y.
  - Calculate R = 6/3 = 2.
  answer: '2'
  common_mistakes: A standard score has no unit. A tail probability needs a distributional model.
- id: case-2
  problem: Find the z-score. Deviation above the mean in points = 4. Positive standard deviation in points = 5.
  given: x = 4, y = 5
  required: z-score
  steps:
  - Dividing a deviation by the spread counts standard deviations. That scale makes results from different tests comparable.
  - x = deviation above the mean in points. y = positive standard deviation in points.
  - Substitute into R = x/y.
  - Calculate R = 4/5 = 0.8.
  - Check against the first case. The signed change is 0.8 − (2) = -1.2.
  answer: '0.8'
  common_mistakes: A standard score has no unit. A tail probability needs a distributional model.
pillar: academics
order: 9
track: Core
contexts:
- college_broad
- review_college
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 18
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
changelog: Extended applications, reasoning and glossary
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

## How late is a twenty-minute job?

A service desk models completion times with a normal distribution having mean fourteen minutes and standard deviation three minutes. Let T denote the completion time for one randomly selected job under comparable operating conditions. A supervisor wants to estimate the share of jobs taking more than twenty minutes.

The cutoff lies six minutes above the mean. Divide the six-minute difference by three minutes per standard deviation to obtain z = 2. The units cancel. A z-score of two describes location. To obtain a probability we still need the distributional assumption and an area.

For a standard normal variable Z, the cumulative area Φ(2) is approximately 0.97725. This is the share at or below two standard deviations above the mean. The requested late jobs lie in the opposite tail. Subtract from one to obtain about 0.02275, or 2.275 percent. Out of 400 comparable jobs the expected number is 400 × 0.02275 = 9.1. An actual count is whole, while an expected count can be fractional.

## Read the heading on the table

Some reference tables report the area between zero and a positive z-score. At z = 2 such a table gives approximately 0.47725. Half of the distribution lies to the left of zero, so add 0.5 to obtain the cumulative area. For the right tail subtract 0.47725 from 0.5 directly. Both routes lead to the same probability.

A useful diagnostic is the entry at zero. A cumulative table starts with 0.5 there. A center-to-z table gives zero. A right-tail table also gives 0.5 at zero, but its entries decrease for increasing positive z. Inspect one more entry before deciding which subtraction to use.

For jobs between eleven and twenty minutes, the lower boundary has z = (11 − 14)/3 = −1. Its cumulative area is approximately 0.15866. Subtract this from 0.97725 to obtain 0.81859. A sketch should show an interval extending one standard deviation below and two above the mean. Using a symmetric two-tail rule would ignore the unequal endpoints.

## Work backward from a promise

Suppose the desk wants a deadline met by about 95 percent of comparable jobs. The upper five percent may exceed it, so the cumulative target is 0.95. The corresponding standard normal quantile is approximately 1.645. Reverse the standardization by multiplying by three minutes and adding fourteen. The model gives 14 + 3(1.645) = 18.935 minutes.

A whole-minute deadline of nineteen minutes lies just above this value. Rounding down to eighteen would lower the modeled coverage. A familiar value of 1.96 would place approximately 97.5 percent below the boundary because it is the upper endpoint of a central 95 percent interval. Counting tails before looking up a critical value prevents this common substitution.

## Decide whether the model deserves trust

Actual completion times cannot be negative, while a normal curve extends indefinitely in both directions. With the stated mean and spread, zero is more than four standard deviations below the mean. The lower-tail mismatch may be negligible for this particular use. A more serious concern could be frequent long delays produced by equipment outages.

Compare the predicted late share with observed delays across ordinary shifts and disrupted shifts. A single pooled curve might hide two different operating conditions. If the desk changes staffing or promises a faster service, collect new data before treating the old cutoff as reliable. Standardization will still produce numbers for an unsuitable model, which is why checking the process belongs beside the arithmetic.
