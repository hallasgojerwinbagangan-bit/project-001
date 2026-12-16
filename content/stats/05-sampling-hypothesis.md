---
id: stats-sampling-hypothesis
subject: Statistics and Probability
title: Sampling and Introduction to Hypothesis Testing
summary: Compute standard errors and confidence intervals, formulate null and alternative hypotheses, distinguish Type I and Type II errors, and conduct a one-sample z-test.
  Independent observations contribute variance additively. Averaging n of them divides the variance by n, so the standard deviation falls by its square root. Use this model
  to find the standard error of the sample mean.
objectives:
- Compute the standard error of the sample mean and construct a confidence interval.
- State null and alternative hypotheses for a population mean and distinguish Type I from Type II errors.
- Defend an interval estimate and distinguish lack of precision from bias in the sampling frame.
prerequisites:
- stats-descriptive
- stats-normal-zscores
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Standard error of the mean
  expr: SE = sigma / sqrt(n)
  when: Use to measure how much the sample mean varies from sample to sample when population standard deviation sigma is known.
- name: One-sample z-test statistic
  expr: z = (x_bar - mu_0) / (sigma / sqrt(n))
  when: Use to test whether a sample mean differs significantly from a hypothesized population mean mu_0 when sigma is known.
- name: Confidence interval for the mean
  expr: x_bar +/- z_(alpha/2) * (sigma / sqrt(n))
  when: Use to estimate a plausible range for the population mean at a given confidence level when sigma is known.
- name: Standard error of a mean
  expr: R = x/y
  when: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Sampling distribution
  definition: The probability distribution of a sample statistic, such as the sample mean, over repeated random samples of the same size n.
- term: Standard error
  definition: The standard deviation of a sampling distribution, measuring how much a sample statistic varies from sample to sample.
- term: Null hypothesis (H0)
  definition: The default claim of no difference or no effect that is tested against sample evidence.
- term: Type I error
  definition: Rejecting a true null hypothesis (false positive), with probability equal to the significance level alpha.
- term: p-value
  definition: The probability of observing a test statistic at least as extreme as the computed value, assuming the null hypothesis is true.
- term: Precision
  definition: Degree to which repeated estimates cluster.
- term: Sampling frame
  definition: The list or mechanism through which a population can be reached. People missing from the frame cannot enter a simple random sample drawn exclusively from it.
- term: Type II error
  definition: Failure to reject a null hypothesis when the specified alternative holds. Its probability depends on the true effect, variability, design and rejection rule.
- term: Margin of error
  definition: Critical multiplier times the relevant standard error in a symmetric interval. It measures sampling uncertainty under assumptions and omits systematic measurement
    bias.
quiz:
- id: q1
  difficulty: easy
  question: A population has standard deviation sigma = 10. For random samples of size n = 25, what is the standard error of the sample mean?
  choices:
  - A. 2.0
  - B. 0.4
  - C. 2.5
  - D. 10.0
  answer: A
  explanation: 'A is correct because SE = sigma / sqrt(n) = 10 / sqrt(25) = 10 / 5 = 2.0. B multiplies instead of divides. C takes the square root of sigma or n incorrectly.
    D reports the population standard deviation instead of the standard error.

    '
- id: q2
  difficulty: easy
  question: Which statement correctly describes a Type I error in hypothesis testing?
  choices:
  - A. Failing to reject H0 when H0 is false.
  - B. Rejecting H0 when H0 is true.
  - C. Rejecting H0 when H0 is false.
  - D. Failing to reject H0 when H0 is true.
  answer: B
  explanation: 'B is correct because a Type I error is a false positive: rejecting the null hypothesis when it is actually true. A describes a Type II error (false negative).
    C is a correct decision. D is also a correct decision (true negative).

    '
- id: q3
  difficulty: medium
  question: 'In quality control, a batch is acceptable if its mean weight equals 500 g (H0). Rejecting a good batch is an example of:'
  choices:
  - A. A Type I error (producer's risk).
  - B. A Type II error (consumer's risk).
  - C. A correct decision.
  - D. Increasing the sample size.
  answer: A
  explanation: 'A is correct because rejecting a batch that actually meets the standard means rejecting a true H0, which is a Type I error. B occurs when a defective batch
    fails to be rejected. C is wrong because the good batch was wrongly rejected. D is a procedural option, not an error classification.

    '
- id: q4
  difficulty: medium
  question: A hypothesis test yields a p-value of 0.03. At significance level alpha = 0.05, what is the correct decision?
  choices:
  - A. Fail to reject H0 because 0.03 < 0.05.
  - B. Reject H0 because the p-value is less than alpha.
  - C. Accept H0 as definitely true.
  - D. Increase alpha to 0.01.
  answer: B
  explanation: 'B is correct because the decision rule is to reject H0 whenever p-value <= alpha; here 0.03 <= 0.05. A reverses the decision rule. C misunderstands hypothesis
    testing: we never prove H0 is definitely true. D lowers the threshold, which would weaken the evidence against H0.

    '
- id: q5
  difficulty: medium
  question: 'According to the Central Limit Theorem, as sample size n becomes sufficiently large, the sampling distribution of the sample mean approaches:'
  choices:
  - A. A uniform distribution regardless of the population.
  - B. A normal distribution regardless of the population shape.
  - C. A distribution identical to the raw population values.
  - D. A distribution with standard deviation equal to sigma.
  answer: B
  explanation: 'B is correct because the Central Limit Theorem states that sample means tend toward normality as n increases, even if the population is skewed or non-normal.
    A is false for sample means. C confuses the sampling distribution with the individual raw data. D ignores the 1/sqrt(n) reduction in standard error.

    '
- id: q6
  difficulty: hard
  question: A machine fills bottles with mean mu_0 = 50 mL under H0. A sample of n = 16 bottles has mean x_bar = 52 mL. Assume sigma = 4 mL and a two-tailed critical value
    z = +/-1.96 at alpha = 0.05. What is the test statistic and decision?
  choices:
  - A. z = 2.00; reject H0
  - B. z = 0.50; fail to reject H0
  - C. z = 8.00; reject H0
  - D. z = 1.50; fail to reject H0
  answer: A
  explanation: 'A is correct because SE = 4 / sqrt(16) = 1.0, and z = (52 - 50) / 1.0 = 2.00. Since |2.00| > 1.96, H0 is rejected at alpha = 0.05. B divides by sigma instead
    of standard error (2/4 = 0.50). C forgets to divide by sqrt(n) or uses wrong variance units. D miscalculates the standard error.

    '
- id: model-1
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 8 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. 8/2 = 4
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 7
  - B. 4
  - C. 3
  - D. 10
- id: model-2
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 9 and y = 4. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. 9/4 = 2.25
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 3.25
  - B. 5.25
  - C. 2.75
  - D. 2.25
- id: model-3
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 4 and y = 9. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. 4/9 = 0.444
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 3.444
  - B. 13
  - C. 0.444
  - D. -0.556
- id: model-4
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 6 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. 6/2 = 3
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 8
  - D. 0.333
- id: model-5
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 6 and y = 8. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. 6/8 = 0.75
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 1.75
  - B. -0.25
  - C. 48
  - D. 0.75
- id: model-6
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 9 and y = 2. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. 9/2 = 4.5
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 18
  - B. 6.5
  - C. 4.5
  - D. 11
- id: model-7
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 7 and y = 3. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. 7/3 = 2.333
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 3
  - B. 21
  - C. 4.333
  - D. 2.333
- id: model-8
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 6 and y = 4. Give the number
    only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. 6/4 = 1.5
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 0.5
  - B. 0.667
  - C. 3.5
  - D. 1.5
- id: model-9
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 6 and y = 7. Give the number
    only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. 6/7 = 0.857
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 2.857
  - B. 0.857
  - C. 1.143
  - D. 1.167
- id: model-10
  difficulty: easy
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. Use x = 1 and y = 7. Give the number
    only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. 1/7 = 0.143
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 2.143
  - B. 4.143
  - C. 0.143
  - D. 7
- id: model-11
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 9. The original x of
    4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. Correct x to 4 − 2 = 2. Then 2/9 = 0.222.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 3.222
  - B. 4.222
  - C. -0.778
  - D. 0.222
- id: model-12
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 1. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. Correct x to 6 − 2 = 4. Then 4/1 = 4.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 0.25
  - B. 7
  - C. 4
  - D. 8
- id: model-13
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 4. The original x of
    5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. Correct x to 5 − 2 = 3. Then 3/4 = 0.75.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 12
  - B. 1.25
  - C. 1.75
  - D. 0.75
- id: model-14
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 5. The original x of
    8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard error of a mean. R = x/y. Correct x to 8 − 2 = 6. Then 6/5 = 1.2.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 1.2
  - B. 5.2
  - C. 2.2
  - D. 11
- id: model-15
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 4. The original x of
    4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. Correct x to 4 − 2 = 2. Then 2/4 = 0.5.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 8
  - B. 3.5
  - C. 0.5
  - D. 1
- id: model-16
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 2. The original x of
    4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. Correct x to 4 − 2 = 2. Then 2/2 = 1.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 2
  - B. 1
  - C. 5
  - D. 0
- id: model-17
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 6. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. Correct x to 6 − 2 = 4. Then 4/6 = 0.667.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 24
  - B. 0.667
  - C. 2.667
  - D. 1
- id: model-18
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 5. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. Correct x to 6 − 2 = 4. Then 4/5 = 0.8.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 4.8
  - B. 0.8
  - C. 9
  - D. 1.2
- id: model-19
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 8. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard error of a mean. R = x/y. Correct x to 9 − 2 = 7. Then 7/8 = 0.875.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 0.875
  - B. 15
  - C. 1.875
  - D. 1.125
- id: model-20
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 2. The original x of
    7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. Correct x to 7 − 2 = 5. Then 5/2 = 2.5.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 0.4
  - B. 2.5
  - C. 6.5
  - D. 7
- id: model-21
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 1. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. Correct x to 9 − 2 = 7. Then 7/1 = 7.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 9
  - B. 7
  - C. 8
  - D. 6
- id: model-22
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 1. The original x of
    8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Standard error of a mean. R = x/y. Correct x to 8 − 2 = 6. Then 6/1 = 6.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 6
  - B. 5
  - C. 8
  - D. 0.167
- id: model-23
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 4. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. Correct x to 9 − 2 = 7. Then 7/4 = 1.75.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 28
  - B. 11
  - C. 1.75
  - D. 2.25
- id: model-24
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 2. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. Correct x to 9 − 2 = 7. Then 7/2 = 3.5.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 7.5
  - B. 4.5
  - C. 5.5
  - D. 3.5
- id: model-25
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 7. The original x of
    4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. Correct x to 4 − 2 = 2. Then 2/7 = 0.286.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 3.5
  - B. 2.286
  - C. 0.286
  - D. 9
- id: model-26
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 7. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. Correct x to 9 − 2 = 7. Then 7/7 = 1.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 5
  - B. 14
  - C. 1
  - D. 4
- id: model-27
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 2. The original x of
    5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Standard error of a mean. R = x/y. Correct x to 5 − 2 = 3. Then 3/2 = 1.5.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 0.5
  - B. 1.5
  - C. 5
  - D. 4.5
- id: model-28
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 8. The original x of
    10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. Correct x to 10 − 2 = 8. Then 8/8 = 1.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 5
  - B. 1.25
  - C. 2
  - D. 1
- id: model-29
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 8. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Standard error of a mean. R = x/y. Correct x to 6 − 2 = 4. Then 4/8 = 0.5.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 1.5
  - B. 12
  - C. 0.5
  - D. 0.75
- id: model-30
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 3. The original x of
    5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Standard error of a mean. R = x/y. Correct x to 5 − 2 = 3. Then 3/3 = 1.
  concept: Standard error of a mean
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 0
  - D. 1
- id: model-31
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 8. The original x of
    3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.125'
  explanation: Standard error of a mean. R = x/y. Correct x to 3 − 2 = 1. Then 1/8 = 0.125.
  concept: Standard error of a mean
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 5. The original x of
    7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Standard error of a mean. R = x/y. Correct x to 7 − 2 = 5. Then 5/5 = 1.
  concept: Standard error of a mean
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 7. The original x of
    7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.714'
  explanation: Standard error of a mean. R = x/y. Correct x to 7 − 2 = 5. Then 5/7 = 0.714.
  concept: Standard error of a mean
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 6. The original x of
    10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1.333'
  explanation: Standard error of a mean. R = x/y. Correct x to 10 − 2 = 8. Then 8/6 = 1.333.
  concept: Standard error of a mean
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the standard error of the sample mean. x = population standard deviation. y = square root of independent sample size. The recorded y is 3. The original x of
    10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2.667'
  explanation: Standard error of a mean. R = x/y. Correct x to 10 − 2 = 8. Then 8/3 = 2.667.
  concept: Standard error of a mean
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (2, 3) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.167'
  explanation: Standard error of a mean. R = x/y. A gives 2/3 = 0.667. B gives 1/2 = 0.5. Subtract using unrounded values to obtain -0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (3, 8) and B uses (1, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.264'
  explanation: Standard error of a mean. R = x/y. A gives 3/8 = 0.375. B gives 1/9 = 0.111. Subtract using unrounded values to obtain -0.264.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (1, 6) and B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.833'
  explanation: Standard error of a mean. R = x/y. A gives 1/6 = 0.167. B gives 9/3 = 3. Subtract using unrounded values to obtain 2.833.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (3, 1) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.5'
  explanation: Standard error of a mean. R = x/y. A gives 3/1 = 3. B gives 9/6 = 1.5. Subtract using unrounded values to obtain -1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (8, 1) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7.667'
  explanation: Standard error of a mean. R = x/y. A gives 8/1 = 8. B gives 2/6 = 0.333. Subtract using unrounded values to obtain -7.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (3, 7) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.571'
  explanation: Standard error of a mean. R = x/y. A gives 3/7 = 0.429. B gives 6/6 = 1. Subtract using unrounded values to obtain 0.571.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (8, 4) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Standard error of a mean. R = x/y. A gives 8/4 = 2. B gives 1/1 = 1. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (2, 8) and B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.417'
  explanation: Standard error of a mean. R = x/y. A gives 2/8 = 0.25. B gives 5/3 = 1.667. Subtract using unrounded values to obtain 1.417.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (5, 6) and B uses (9, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.167'
  explanation: Standard error of a mean. R = x/y. A gives 5/6 = 0.833. B gives 9/9 = 1. Subtract using unrounded values to obtain 0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (3, 5) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.025'
  explanation: Standard error of a mean. R = x/y. A gives 3/5 = 0.6. B gives 5/8 = 0.625. Subtract using unrounded values to obtain 0.025.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (4, 3) and B uses (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.167'
  explanation: Standard error of a mean. R = x/y. A gives 4/3 = 1.333. B gives 7/6 = 1.167. Subtract using unrounded values to obtain -0.167.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (5, 9) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.844'
  explanation: Standard error of a mean. R = x/y. A gives 5/9 = 0.556. B gives 7/5 = 1.4. Subtract using unrounded values to obtain 0.844.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (4, 4) and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.667'
  explanation: Standard error of a mean. R = x/y. A gives 4/4 = 1. B gives 3/9 = 0.333. Subtract using unrounded values to obtain -0.667.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (1, 2) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.3'
  explanation: Standard error of a mean. R = x/y. A gives 1/2 = 0.5. B gives 9/5 = 1.8. Subtract using unrounded values to obtain 1.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (1, 9) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.032'
  explanation: Standard error of a mean. R = x/y. A gives 1/9 = 0.111. B gives 8/7 = 1.143. Subtract using unrounded values to obtain 1.032.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (9, 3) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Standard error of a mean. R = x/y. A gives 9/3 = 3. B gives 9/1 = 9. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (9, 6) and B uses (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.5'
  explanation: Standard error of a mean. R = x/y. A gives 9/6 = 1.5. B gives 5/1 = 5. Subtract using unrounded values to obtain 3.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (2, 6) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.556'
  explanation: Standard error of a mean. R = x/y. A gives 2/6 = 0.333. B gives 8/9 = 0.889. Subtract using unrounded values to obtain 0.556.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (6, 6) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Standard error of a mean. R = x/y. A gives 6/6 = 1. B gives 2/1 = 2. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (1, 1) and B uses (4, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Standard error of a mean. R = x/y. A gives 1/1 = 1. B gives 4/2 = 2. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (5, 3) and B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.333'
  explanation: Standard error of a mean. R = x/y. A gives 5/3 = 1.667. B gives 1/3 = 0.333. Subtract using unrounded values to obtain -1.333.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (9, 9) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.222'
  explanation: Standard error of a mean. R = x/y. A gives 9/9 = 1. B gives 7/9 = 0.778. Subtract using unrounded values to obtain -0.222.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (5, 8) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.042'
  explanation: Standard error of a mean. R = x/y. A gives 5/8 = 0.625. B gives 6/9 = 0.667. Subtract using unrounded values to obtain 0.042.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (7, 6) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.767'
  explanation: Standard error of a mean. R = x/y. A gives 7/6 = 1.167. B gives 2/5 = 0.4. Subtract using unrounded values to obtain -0.767.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (7, 5) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.15'
  explanation: Standard error of a mean. R = x/y. A gives 7/5 = 1.4. B gives 1/4 = 0.25. Subtract using unrounded values to obtain -1.15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (3, 9) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.917'
  explanation: Standard error of a mean. R = x/y. A gives 3/9 = 0.333. B gives 5/4 = 1.25. Subtract using unrounded values to obtain 0.917.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (9, 5) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.2'
  explanation: Standard error of a mean. R = x/y. A gives 9/5 = 1.8. B gives 8/5 = 1.6. Subtract using unrounded values to obtain -0.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (8, 7) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.643'
  explanation: Standard error of a mean. R = x/y. A gives 8/7 = 1.143. B gives 3/6 = 0.5. Subtract using unrounded values to obtain -0.643.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (9, 1) and B uses (6, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Standard error of a mean. R = x/y. A gives 9/1 = 9. B gives 6/3 = 2. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the standard error of the sample mean, find the signed change from A to B. x = population standard deviation. y = square root of independent sample size. A
    uses (5, 1) and B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.714'
  explanation: Standard error of a mean. R = x/y. A gives 5/1 = 5. B gives 9/7 = 1.286. Subtract using unrounded values to obtain -3.714.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: A packaging line fills bags with a known population standard deviation sigma = 8 g. A sample of n = 64 bags has mean x_bar = 250 g. Compute the standard error and
    a 95% confidence interval for the mean, given z_0.025 = 1.96.
  given: x_bar = 250 g, sigma = 8 g, n = 64, z = 1.96
  required: Standard error and 95% confidence interval
  steps:
  - 'Compute the standard error: SE = sigma / sqrt(n) = 8 / sqrt(64).'
  - 'Simplify: sqrt(64) = 8, so SE = 8 / 8 = 1.0 g.'
  - 'Compute the margin of error: E = z * SE = 1.96 * 1.0 = 1.96 g.'
  - 'Construct the interval: x_bar +/- E = 250 +/- 1.96.'
  - 'Write the lower and upper bounds: [248.04, 251.96] g.'
  answer: SE = 1.0 g; 95% CI = [248.04 g, 251.96 g]
  common_mistakes: 'Using sigma directly instead of SE = sigma / sqrt(n), or multiplying 1.96 by sigma instead of by the standard error.

    '
- id: w2
  problem: 'A process is designed for a mean cycle time of 30 minutes (H0: mu = 30, Ha: mu != 30). A sample of n = 36 has mean x_bar = 32 minutes, with sigma = 6 minutes. Test
    at alpha = 0.05 using critical z = +/-1.96.'
  given: mu_0 = 30, x_bar = 32, sigma = 6, n = 36, alpha = 0.05, z_crit = +/-1.96
  required: Test statistic z and hypothesis-test decision
  steps:
  - 'State the hypotheses: H0: mu = 30, Ha: mu != 30 (two-tailed).'
  - 'Compute standard error: SE = sigma / sqrt(n) = 6 / sqrt(36) = 6 / 6 = 1.0.'
  - 'Compute test statistic: z = (x_bar - mu_0) / SE = (32 - 30) / 1.0 = 2.00.'
  - 'Compare |z| to critical value: |2.00| > 1.96.'
  - 'Decide: reject H0 at alpha = 0.05 because the test statistic falls in the rejection region.'
  answer: z = 2.00; reject H0 (evidence that the mean cycle time differs from 30 minutes)
  common_mistakes: 'Using a one-tailed critical value when Ha is two-tailed (mu != 30), or failing to divide sigma by sqrt(n) before computing z.

    '
- id: case-1
  problem: Find the standard error of the sample mean. Population standard deviation = 6. Square root of independent sample size = 3.
  given: x = 6, y = 3
  required: standard error of the sample mean
  steps:
  - Independent observations contribute variance additively. Averaging n of them divides the variance by n, so the standard deviation falls by its square root.
  - x = population standard deviation. y = square root of independent sample size.
  - Substitute into R = x/y.
  - Calculate R = 6/3 = 2.
  answer: '2'
  common_mistakes: Correlated observations can violate the independence assumption. Larger samples do not remove selection bias.
- id: case-2
  problem: Find the standard error of the sample mean. Population standard deviation = 4. Square root of independent sample size = 5.
  given: x = 4, y = 5
  required: standard error of the sample mean
  steps:
  - Independent observations contribute variance additively. Averaging n of them divides the variance by n, so the standard deviation falls by its square root.
  - x = population standard deviation. y = square root of independent sample size.
  - Substitute into R = x/y.
  - Calculate R = 4/5 = 0.8.
  - Check against the first case. The signed change is 0.8 − (2) = -1.2.
  answer: '0.8'
  common_mistakes: Correlated observations can violate the independence assumption. Larger samples do not remove selection bias.
pillar: academics
order: 10
track: Core
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 19
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
changelog: Extended applications, reasoning and glossary
---

## Overview

Sampling distributions and hypothesis testing form the core of statistical process control, acceptance sampling, and experimental verification in Industrial Engineering. They allow engineers to make defensible decisions about population parameters from limited samples. Entrance exams and introductory statistics test standard error, confidence intervals, null hypotheses, error types, and basic z-test conclusions.

## Key ideas

A {{Sampling distribution|the probability distribution of a sample statistic, such as the sample mean, over repeated random samples of the same size n}} describes how a statistic like `x_bar` behaves across repeated samples. Its spread is measured by the {{Standard error|the standard deviation of a sampling distribution, measuring how much a sample statistic varies from sample to sample}}, computed as `SE = sigma / sqrt(n)`. Increasing sample size `n` reduces standard error by `sqrt(n)`, making estimates more precise.

Because sample means are naturally variable, confidence intervals attach a margin of error to an estimate: `x_bar +/- z_(alpha/2) * SE`. A 95% confidence interval uses `z = 1.96` when `sigma` is known.

Hypothesis testing follows a structured six-step logic:
1. State the {{Null hypothesis (H0)|the default claim of no difference or no effect that is tested against sample evidence}} and the alternative hypothesis `Ha`.
2. Choose significance level `alpha` (commonly 0.05).
3. Compute the test statistic `z = (x_bar - mu_0) / SE`.
4. Determine the critical value or compare the {{p-value|the probability of observing a test statistic at least as extreme as the computed value, assuming the null hypothesis is true}} to `alpha`.
5. Decide: reject H0 if `p-value <= alpha` or `|z| > z_critical` (for a two-tailed test).
6. Interpret the decision in the context of the problem.

Errors can still occur when making decisions:
- A {{Type I error|rejecting a true null hypothesis (false positive), with probability equal to the significance level alpha}} happens when you reject a true H0.
- A Type II error happens when you fail to reject a false H0.
- Lowering `alpha` reduces Type I error risk but generally increases Type II error risk unless sample size increases.

## Formulas

- **Standard error of the mean:** `SE = sigma / sqrt(n)` — use to measure variability of `x_bar` when `sigma` is known.
- **One-sample z-test statistic:** `z = (x_bar - mu_0) / (sigma / sqrt(n))` — use to test a sample mean against hypothesized `mu_0`.
- **Confidence interval for the mean:** `x_bar +/- z_(alpha/2) * (sigma / sqrt(n))` — use to estimate a plausible range for the population mean.

## The population can disappear before sampling begins

A campus office wants the average wait experienced by everyone requesting a document during a term. It randomly selects 36 completed transactions from a database. The sample mean is twelve minutes and the sample standard deviation is six minutes. The office is ready to publish an interval for everyone who requested a document.

First ask what went into the database. Students who left before reaching the desk may have no completed transaction. A perfectly random draw from completed records then represents a narrower population. Increasing the number of selected receipts would improve precision for completed visits while still excluding people who abandoned the queue.

Suppose the intended population is revised to completed transactions. Assume observations can be treated as independent, the sampled fraction is small and the distribution has no severe skew or influential outliers. The estimated standard error is the sample standard deviation divided by the square root of the sample size. Here it is 6/√36 = 6/6 = 1 minute.

## Construct an interval with estimated spread

With an unknown population standard deviation, a conventional two-sided 95 percent interval for the mean uses a Student t multiplier. There are 36 − 1 = 35 degrees of freedom. The 0.975 quantile is approximately 2.030. The upper tail contains 0.025 because the excluded five percent is split between two ends.

Multiply 2.030 by the one-minute standard error. The margin is about 2.03 minutes. Subtract and add it to twelve to obtain approximately 9.97 to 14.03 minutes. The method has a long-run coverage interpretation under its assumptions. It does not predict that 95 percent of individual visitors will wait between those two numbers.

Now test a proposed population mean of ten minutes against a two-sided alternative at the five percent level. The test statistic is (12 − 10)/1 = 2. Its magnitude falls slightly below 2.030. The test therefore fails to reject the proposed mean. Ten also lies just inside the interval. Retaining more digits matters in a case close to a decision boundary.

## What a larger sample could change

Imagine a second independent sample of 144 visits with exactly the same mean and standard deviation. The estimated standard error becomes 6/12 = 0.5 minute. Multiplying the sample size by four has halved the standard error. The standardized difference from ten is now (12 − 10)/0.5 = 4. The evidence against the same null value is stronger even though the estimated difference remains two minutes.

Whether two minutes matters operationally depends on consequences. If the office handles many visits during a narrow break, two minutes per visit could matter greatly. A manager deciding between costly staffing options still needs arrival patterns and service capacity. A statistical threshold cannot supply those costs or preferences.

## A better collection plan

Sample across morning and evening windows, define the start event before observing and record whether each selected request reaches completion. Use consistent rules for withdrawals. Where repeated visits by the same person or clustering within one outage are likely, account for that dependence in the design or analysis. Treating every transaction as independent can make an interval look artificially precise.

When reporting the result, identify the population that actually entered the estimate, the point estimate, the interval and the main possible source of bias. The reader should be able to distinguish uncertainty that more observations could reduce from a coverage problem that calls for a different way to collect data.
