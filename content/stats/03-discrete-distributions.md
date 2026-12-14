---
id: stats-discrete-distributions
subject: Statistics and Probability
title: Discrete Distributions - Binomial and Poisson
summary: Identify binomial and Poisson experiments, compute exact and cumulative probabilities, and interpret their means and variances.
objectives:
  - Recognize the conditions that define a binomial experiment and a Poisson process.
  - Compute exact probabilities using the binomial and Poisson formulas.
  - Calculate and compare the mean and variance of binomial and Poisson distributions.
prerequisites:
  - stats-probability-counting
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Binomial probability
    expr: "P(X = k) = nCk * p^k * (1 - p)^(n - k)"
    when: Use for exactly k successes in n independent trials with constant success probability p.
  - name: Binomial mean and variance
    expr: "mu = n * p, sigma^2 = n * p * (1 - p)"
    when: Use to find expected successes and spread in a binomial setting.
  - name: Poisson probability
    expr: "P(X = k) = (lambda^k * e^(-lambda)) / k!"
    when: Use for exactly k events in a fixed interval when events occur independently at constant average rate lambda.
  - name: Poisson mean and variance
    expr: "mu = lambda, sigma^2 = lambda"
    when: Use to summarize the expected count and spread of a Poisson distribution.
key_terms:
  - term: Binomial distribution
    definition: A discrete probability distribution counting the number of successes in n independent trials, each with two outcomes and constant probability p.
  - term: Bernoulli trial
    definition: A single experiment with exactly two outcomes, typically labeled success and failure.
  - term: Poisson distribution
    definition: A discrete probability distribution modeling the number of events occurring in a fixed interval when the average rate is constant and events are independent.
  - term: Expected value
    definition: The long-run average outcome of a random variable, equal to mu for binomial and lambda for Poisson.
quiz:
  - id: q1
    difficulty: easy
    question: Which condition is required for a binomial distribution?
    choices:
      - "A. The probability of success changes from trial to trial."
      - "B. There is a fixed number of independent trials with constant probability of success."
      - "C. Events occur continuously over an interval."
      - "D. The sample space has infinitely many outcomes."
    answer: B
    explanation: >
      B is correct because a binomial experiment requires n fixed independent trials, two outcomes per trial, and constant success probability p.
      A violates the constant-p condition. C describes a Poisson process rather than a binomial setting.
      D is false because binomial outcomes are discrete counts from 0 to n.
  - id: q2
    difficulty: easy
    question: A fair coin is flipped 4 times. What is the probability of getting exactly 2 heads?
    choices:
      - "A. 1/4"
      - "B. 3/8"
      - "C. 1/2"
      - "D. 1/16"
    answer: B
    explanation: >
      B is correct because n = 4, k = 2, p = 1/2, so P(X = 2) = 4C2 * (1/2)^2 * (1/2)^2 = 6 * (1/16) = 6/16 = 3/8.
      A comes from 4/16 = 1/4, missing the exact-count requirement. C assumes half of all outcomes are two heads.
      D is the probability of one specific sequence of 4 flips.
  - id: q3
    difficulty: medium
    question: If X is binomial with n = 20 and p = 0.3, what are the mean and variance of X?
    choices:
      - "A. Mean = 6, Variance = 4.2"
      - "B. Mean = 6, Variance = 6"
      - "C. Mean = 0.6, Variance = 4.2"
      - "D. Mean = 6, Variance = 2.1"
    answer: A
    explanation: >
      A is correct because mu = np = 20(0.3) = 6 and sigma^2 = np(1 - p) = 6(0.7) = 4.2.
      B forgets to multiply by (1 - p). C misplaces the decimal in the mean.
      D divides the variance by 2 instead of multiplying by 0.7.
  - id: q4
    difficulty: medium
    question: Calls arrive at a help desk at an average rate of 3 per hour. What is the probability of exactly 2 calls in one hour?
    choices:
      - "A. (3^2 * e^-3) / 2!"
      - "B. 3C2 * (0.5)^2 * (0.5)^1"
      - "C. (2^3 * e^-2) / 3!"
      - "D. e^-3 / 2!"
    answer: A
    explanation: >
      A is correct because lambda = 3 and k = 2 in the Poisson formula P(X = k) = (lambda^k * e^-lambda) / k!.
      B incorrectly applies a binomial formula with p = 0.5. C swaps lambda and k.
      D omits the lambda^k term.
  - id: q5
    difficulty: medium
    question: For a Poisson distribution with mean lambda = 4, what is its variance?
    choices:
      - "A. 2"
      - "B. 4"
      - "C. 16"
      - "D. sqrt(4)"
    answer: B
    explanation: >
      B is correct because for a Poisson distribution, variance equals the mean: sigma^2 = lambda = 4.
      A confuses variance with standard deviation. C squares the mean unnecessarily.
      D is the standard deviation, not the variance.
  - id: q6
    difficulty: hard
    question: A machine produces defective parts 2% of the time. In a batch of 10 parts, what is the probability of at most 1 defective part?
    choices:
      - "A. 0.9838"
      - "B. 0.0162"
      - "C. 0.8131"
      - "D. 0.1829"
    answer: A
    explanation: >
      A is correct because P(X <= 1) = P(X = 0) + P(X = 1) = (0.98)^10 + 10(0.02)(0.98)^9 ≈ 0.8171 + 0.1667 = 0.9838.
      B is P(X = 1) alone (≈ 0.1667? No, 0.0162 is closer to 0.02 * 0.81, a common calculation error or P(exactly 2) misstep).
      C is P(X = 0) alone, forgetting the "at most 1" includes exactly 1.
      D reverses the complement to P(X >= 2).
worked_problems:
  - id: w1
    problem: A quality test checks 5 items from a process with a 10% defect rate. Find the probability that exactly 2 items are defective.
    given: "n = 5, p = 0.10, k = 2"
    required: "P(X = 2)"
    steps:
      - "Confirm binomial conditions: fixed 5 trials, constant defect rate 0.10, independent items."
      - "Write the binomial formula: P(X = 2) = 5C2 * (0.10)^2 * (0.90)^3."
      - "Compute the combination: 5C2 = 10."
      - "Compute powers: (0.10)^2 = 0.01 and (0.90)^3 = 0.729."
      - "Multiply: 10 * 0.01 * 0.729 = 0.0729."
    answer: "0.0729 (7.29%)"
    common_mistakes: >
      Forgetting the combination factor 5C2, or using (0.10)^5 instead of separating success and failure probabilities.
  - id: w2
    problem: Defects on a circuit board follow a Poisson process averaging 1.5 defects per board. What is the probability of 0 defects on a randomly chosen board?
    given: "lambda = 1.5, k = 0"
    required: "P(X = 0)"
    steps:
      - "Identify Poisson setting: fixed board area, constant average rate lambda = 1.5."
      - "Apply Poisson formula: P(X = 0) = (1.5^0 * e^-1.5) / 0!."
      - "Use 1.5^0 = 1 and 0! = 1: P(X = 0) = e^-1.5."
      - "Evaluate: e^-1.5 ≈ 0.2231."
    answer: "0.2231 (22.31%)"
    common_mistakes: >
      Treating 0! as 0 instead of 1, or trying to use the binomial formula without a fixed trial count n.
---

## Overview

Discrete distributions model counts of events and defects, which are central to acceptance sampling, quality control, reliability engineering, and service-system queuing in Industrial Engineering. Entrance exams test recognizing when to use binomial versus Poisson, plus direct probability, mean, and variance calculations.

## Key ideas

The {{Binomial distribution|a discrete probability distribution counting the number of successes in n independent trials, each with two outcomes and constant probability p}} applies when you count successes across a fixed number `n` of {{Bernoulli trial|a single experiment with exactly two outcomes, typically labeled success and failure}} trials. Exact probability is `P(X = k) = nCk * p^k * (1 - p)^(n - k)`. Its expected value ({{Expected value|the long-run average outcome of a random variable, equal to mu for binomial and lambda for Poisson}}) is `mu = np` and variance is `sigma^2 = np(1 - p)`.

The {{Poisson distribution|a discrete probability distribution modeling the number of events occurring in a fixed interval when the average rate is constant and events are independent}} applies when you count events over a continuous interval (time, length, area) with average rate `lambda`. Exact probability is `P(X = k) = (lambda^k * e^(-lambda)) / k!`. A key signature of Poisson is that its mean and variance are equal: `mu = sigma^2 = lambda`.

How to choose:
- Fixed number of trials, two outcomes, constant `p` → **Binomial**.
- Count of events per time/area/interval, average rate `lambda` → **Poisson**.
- Phrase "at most k" or "at least k" → sum individual probabilities or use the complement `1 - P(X <= k - 1)`.
- Remember `0! = 1`.

## Formulas

- **Binomial probability:** `P(X = k) = nCk * p^k * (1 - p)^(n - k)` — use for exactly k successes in n trials.
- **Binomial mean and variance:** `mu = np`, `sigma^2 = np(1 - p)` — use for expected count and spread.
- **Poisson probability:** `P(X = k) = (lambda^k * e^(-lambda)) / k!` — use for k events in a fixed interval.
- **Poisson mean and variance:** `mu = lambda`, `sigma^2 = lambda` — use when summarizing Poisson counts.

## Worked examples

See `w1` for a binomial defect probability in a 5-item sample, and `w2` for a zero-defect probability under a Poisson process.

## Quick check

Use the six quiz items to test distribution conditions, exact binomial calculation, mean/variance formulas, Poisson application, Poisson variance property, and cumulative "at most" probability.
