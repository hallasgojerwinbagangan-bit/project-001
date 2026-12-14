---
id: stats-sampling-hypothesis
subject: Statistics and Probability
title: Sampling and Introduction to Hypothesis Testing
summary: Compute standard errors and confidence intervals, formulate null and alternative hypotheses, distinguish Type I and Type II errors, and conduct a one-sample z-test.
objectives:
  - Compute the standard error of the sample mean and construct a confidence interval.
  - State null and alternative hypotheses for a population mean and distinguish Type I from Type II errors.
  - Perform a one-sample z-test and interpret the resulting test statistic and p-value against a significance level alpha.
prerequisites:
  - stats-descriptive
  - stats-normal-zscores
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Standard error of the mean
    expr: "SE = sigma / sqrt(n)"
    when: Use to measure how much the sample mean varies from sample to sample when population standard deviation sigma is known.
  - name: One-sample z-test statistic
    expr: "z = (x_bar - mu_0) / (sigma / sqrt(n))"
    when: Use to test whether a sample mean differs significantly from a hypothesized population mean mu_0 when sigma is known.
  - name: Confidence interval for the mean
    expr: "x_bar +/- z_(alpha/2) * (sigma / sqrt(n))"
    when: Use to estimate a plausible range for the population mean at a given confidence level when sigma is known.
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
quiz:
  - id: q1
    difficulty: easy
    question: A population has standard deviation sigma = 10. For random samples of size n = 25, what is the standard error of the sample mean?
    choices:
      - "A. 2.0"
      - "B. 0.4"
      - "C. 2.5"
      - "D. 10.0"
    answer: A
    explanation: >
      A is correct because SE = sigma / sqrt(n) = 10 / sqrt(25) = 10 / 5 = 2.0.
      B multiplies instead of divides. C takes the square root of sigma or n incorrectly.
      D reports the population standard deviation instead of the standard error.
  - id: q2
    difficulty: easy
    question: Which statement correctly describes a Type I error in hypothesis testing?
    choices:
      - "A. Failing to reject H0 when H0 is false."
      - "B. Rejecting H0 when H0 is true."
      - "C. Rejecting H0 when H0 is false."
      - "D. Failing to reject H0 when H0 is true."
    answer: B
    explanation: >
      B is correct because a Type I error is a false positive: rejecting the null hypothesis when it is actually true.
      A describes a Type II error (false negative). C is a correct decision.
      D is also a correct decision (true negative).
  - id: q3
    difficulty: medium
    question: "In quality control, a batch is acceptable if its mean weight equals 500 g (H0). Rejecting a good batch is an example of:"
    choices:
      - "A. A Type I error (producer's risk)."
      - "B. A Type II error (consumer's risk)."
      - "C. A correct decision."
      - "D. Increasing the sample size."
    answer: A
    explanation: >
      A is correct because rejecting a batch that actually meets the standard means rejecting a true H0, which is a Type I error.
      B occurs when a defective batch fails to be rejected. C is wrong because the good batch was wrongly rejected.
      D is a procedural option, not an error classification.
  - id: q4
    difficulty: medium
    question: A hypothesis test yields a p-value of 0.03. At significance level alpha = 0.05, what is the correct decision?
    choices:
      - "A. Fail to reject H0 because 0.03 < 0.05."
      - "B. Reject H0 because the p-value is less than alpha."
      - "C. Accept H0 as definitely true."
      - "D. Increase alpha to 0.01."
    answer: B
    explanation: >
      B is correct because the decision rule is to reject H0 whenever p-value <= alpha; here 0.03 <= 0.05.
      A reverses the decision rule. C misunderstands hypothesis testing: we never prove H0 is definitely true.
      D lowers the threshold, which would weaken the evidence against H0.
  - id: q5
    difficulty: medium
    question: "According to the Central Limit Theorem, as sample size n becomes sufficiently large, the sampling distribution of the sample mean approaches:"
    choices:
      - "A. A uniform distribution regardless of the population."
      - "B. A normal distribution regardless of the population shape."
      - "C. A distribution identical to the raw population values."
      - "D. A distribution with standard deviation equal to sigma."
    answer: B
    explanation: >
      B is correct because the Central Limit Theorem states that sample means tend toward normality as n increases, even if the population is skewed or non-normal.
      A is false for sample means. C confuses the sampling distribution with the individual raw data.
      D ignores the 1/sqrt(n) reduction in standard error.
  - id: q6
    difficulty: hard
    question: A machine fills bottles with mean mu_0 = 50 mL under H0. A sample of n = 16 bottles has mean x_bar = 52 mL. Assume sigma = 4 mL and a two-tailed critical value z = +/-1.96 at alpha = 0.05. What is the test statistic and decision?
    choices:
      - "A. z = 2.00; reject H0"
      - "B. z = 0.50; fail to reject H0"
      - "C. z = 8.00; reject H0"
      - "D. z = 1.50; fail to reject H0"
    answer: A
    explanation: >
      A is correct because SE = 4 / sqrt(16) = 1.0, and z = (52 - 50) / 1.0 = 2.00. Since |2.00| > 1.96, H0 is rejected at alpha = 0.05.
      B divides by sigma instead of standard error (2/4 = 0.50). C forgets to divide by sqrt(n) or uses wrong variance units.
      D miscalculates the standard error.
worked_problems:
  - id: w1
    problem: A packaging line fills bags with a known population standard deviation sigma = 8 g. A sample of n = 64 bags has mean x_bar = 250 g. Compute the standard error and a 95% confidence interval for the mean, given z_0.025 = 1.96.
    given: "x_bar = 250 g, sigma = 8 g, n = 64, z = 1.96"
    required: "Standard error and 95% confidence interval"
    steps:
      - "Compute the standard error: SE = sigma / sqrt(n) = 8 / sqrt(64)."
      - "Simplify: sqrt(64) = 8, so SE = 8 / 8 = 1.0 g."
      - "Compute the margin of error: E = z * SE = 1.96 * 1.0 = 1.96 g."
      - "Construct the interval: x_bar +/- E = 250 +/- 1.96."
      - "Write the lower and upper bounds: [248.04, 251.96] g."
    answer: "SE = 1.0 g; 95% CI = [248.04 g, 251.96 g]"
    common_mistakes: >
      Using sigma directly instead of SE = sigma / sqrt(n), or multiplying 1.96 by sigma instead of by the standard error.
  - id: w2
    problem: "A process is designed for a mean cycle time of 30 minutes (H0: mu = 30, Ha: mu != 30). A sample of n = 36 has mean x_bar = 32 minutes, with sigma = 6 minutes. Test at alpha = 0.05 using critical z = +/-1.96."
    given: "mu_0 = 30, x_bar = 32, sigma = 6, n = 36, alpha = 0.05, z_crit = +/-1.96"
    required: "Test statistic z and hypothesis-test decision"
    steps:
      - "State the hypotheses: H0: mu = 30, Ha: mu != 30 (two-tailed)."
      - "Compute standard error: SE = sigma / sqrt(n) = 6 / sqrt(36) = 6 / 6 = 1.0."
      - "Compute test statistic: z = (x_bar - mu_0) / SE = (32 - 30) / 1.0 = 2.00."
      - "Compare |z| to critical value: |2.00| > 1.96."
      - "Decide: reject H0 at alpha = 0.05 because the test statistic falls in the rejection region."
    answer: "z = 2.00; reject H0 (evidence that the mean cycle time differs from 30 minutes)"
    common_mistakes: >
      Using a one-tailed critical value when Ha is two-tailed (mu != 30), or failing to divide sigma by sqrt(n) before computing z.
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

## Worked examples

See `w1` for computing standard error and a 95% confidence interval for bag weights, and `w2` for performing a complete two-tailed one-sample z-test on cycle time.

## Quick check

Use the six quiz items to test standard error calculation, Type I vs. Type II error identification, p-value decision rules, Central Limit Theorem interpretation, and a complete z-test decision.
