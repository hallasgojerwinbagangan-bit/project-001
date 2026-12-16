---
id: stats-discrete-distributions
subject: Statistics and Probability
title: Discrete Distributions - Binomial and Poisson
summary: Identify binomial and Poisson experiments, compute exact and cumulative probabilities, and interpret their means and variances. Each of the ten tickets is equally
  likely. The sum of their prizes divided by ten gives the long-run average payout. Use this model to find the expected gross payout in pesos per uniform draw with losing payout
  zero.
objectives:
- Recognize the conditions that define a binomial experiment and a Poisson process.
- Compute exact probabilities using the binomial and Poisson formulas.
- Choose a count model from the observation process and check the effect of sampling without replacement.
prerequisites:
- stats-probability-counting
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Binomial probability
  expr: P(X = k) = nCk * p^k * (1 - p)^(n - k)
  when: Use for exactly k successes in n independent trials with constant success probability p.
- name: Binomial mean and variance
  expr: mu = n * p, sigma^2 = n * p * (1 - p)
  when: Use to find expected successes and spread in a binomial setting.
- name: Poisson probability
  expr: P(X = k) = (lambda^k * e^(-lambda)) / k!
  when: Use for exactly k events in a fixed interval when events occur independently at constant average rate lambda.
- name: Poisson mean and variance
  expr: mu = lambda, sigma^2 = lambda
  when: Use to summarize the expected count and spread of a Poisson distribution.
- name: Weighted outcome
  expr: R = x × y/10
  when: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Binomial distribution
  definition: A discrete probability distribution counting the number of successes in n independent trials, each with two outcomes and constant probability p.
- term: Bernoulli trial
  definition: A single experiment with exactly two outcomes, typically labeled success and failure.
- term: Poisson distribution
  definition: A discrete probability distribution modeling the number of events occurring in a fixed interval when the average rate is constant and events are independent.
- term: Expected value
  definition: The long-run average outcome of a random variable, equal to mu for binomial and lambda for Poisson.
- term: Uniform draw
  definition: Selection giving every ticket equal probability.
- term: Probability mass function
  definition: A rule assigning a probability to each possible discrete value. All masses must be nonnegative and together sum to one.
- term: Rate parameter
  definition: Expected event count per specified amount of exposure. Multiply by the observation interval in corresponding units to obtain a Poisson mean.
- term: Hypergeometric model
  definition: Distribution of the number of marked objects in a uniform sample drawn without replacement from a finite population with a fixed number of marked objects.
quiz:
- id: q1
  difficulty: easy
  question: Which condition is required for a binomial distribution?
  choices:
  - A. The probability of success changes from trial to trial.
  - B. There is a fixed number of independent trials with constant probability of success.
  - C. Events occur continuously over an interval.
  - D. The sample space has infinitely many outcomes.
  answer: B
  explanation: 'B is correct because a binomial experiment requires n fixed independent trials, two outcomes per trial, and constant success probability p. A violates the constant-p
    condition. C describes a Poisson process rather than a binomial setting. D is false because binomial outcomes are discrete counts from 0 to n.

    '
- id: q2
  difficulty: easy
  question: A fair coin is flipped 4 times. What is the probability of getting exactly 2 heads?
  choices:
  - A. 1/4
  - B. 3/8
  - C. 1/2
  - D. 1/16
  answer: B
  explanation: 'B is correct because n = 4, k = 2, p = 1/2, so P(X = 2) = 4C2 * (1/2)^2 * (1/2)^2 = 6 * (1/16) = 6/16 = 3/8. A comes from 4/16 = 1/4, missing the exact-count
    requirement. C assumes half of all outcomes are two heads. D is the probability of one specific sequence of 4 flips.

    '
- id: q3
  difficulty: medium
  question: If X is binomial with n = 20 and p = 0.3, what are the mean and variance of X?
  choices:
  - A. Mean = 6, Variance = 4.2
  - B. Mean = 6, Variance = 6
  - C. Mean = 0.6, Variance = 4.2
  - D. Mean = 6, Variance = 2.1
  answer: A
  explanation: 'A is correct because mu = np = 20(0.3) = 6 and sigma^2 = np(1 - p) = 6(0.7) = 4.2. B forgets to multiply by (1 - p). C misplaces the decimal in the mean. D
    divides the variance by 2 instead of multiplying by 0.7.

    '
- id: q4
  difficulty: medium
  question: Calls arrive at a help desk at an average rate of 3 per hour. What is the probability of exactly 2 calls in one hour?
  choices:
  - A. (3^2 * e^-3) / 2!
  - B. 3C2 * (0.5)^2 * (0.5)^1
  - C. (2^3 * e^-2) / 3!
  - D. e^-3 / 2!
  answer: A
  explanation: 'A is correct because lambda = 3 and k = 2 in the Poisson formula P(X = k) = (lambda^k * e^-lambda) / k!. B incorrectly applies a binomial formula with p = 0.5.
    C swaps lambda and k. D omits the lambda^k term.

    '
- id: q5
  difficulty: medium
  question: For a Poisson distribution with mean lambda = 4, what is its variance?
  choices:
  - A. 2
  - B. 4
  - C. 16
  - D. sqrt(4)
  answer: B
  explanation: 'B is correct because for a Poisson distribution, variance equals the mean: sigma^2 = lambda = 4. A confuses variance with standard deviation. C squares the
    mean unnecessarily. D is the standard deviation, not the variance.

    '
- id: q6
  difficulty: hard
  question: A machine produces defective parts 2% of the time. In a batch of 10 parts, what is the probability of at most 1 defective part?
  choices:
  - A. 0.9838
  - B. 0.0162
  - C. 0.8131
  - D. 0.1829
  answer: A
  explanation: 'A is correct because P(X <= 1) = P(X = 0) + P(X = 1) = (0.98)^10 + 10(0.02)(0.98)^9 ≈ 0.8171 + 0.1667 = 0.9838. B is P(X = 1) alone (≈ 0.1667? No, 0.0162 is
    closer to 0.02 * 0.81, a common calculation error or P(exactly 2) misstep). C is P(X = 0) alone, forgetting the "at most 1" includes exactly 1. D reverses the complement
    to P(X >= 2).

    '
- id: model-1
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 9 and
    y = 9. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Weighted outcome. R = x × y/10. 9 × 9/10 = 8.1
  concept: Weighted outcome
  variant: true
  choices:
  - A. 12.1
  - B. 8.1
  - C. 9.9
  - D. 7.1
- id: model-2
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 8 and
    y = 5. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. 8 × 5/10 = 4
  concept: Weighted outcome
  variant: true
  choices:
  - A. 6
  - B. 40
  - C. 3
  - D. 4
- id: model-3
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 8 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Weighted outcome. R = x × y/10. 8 × 6/10 = 4.8
  concept: Weighted outcome
  variant: true
  choices:
  - A. 8.8
  - B. 7.8
  - C. 4.8
  - D. 14
- id: model-4
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 3 and
    y = 6. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Weighted outcome. R = x × y/10. 3 × 6/10 = 1.8
  concept: Weighted outcome
  variant: true
  choices:
  - A. 0.8
  - B. 5.8
  - C. 1.8
  - D. 9
- id: model-5
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 5 and
    y = 5. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. 5 × 5/10 = 2.5
  concept: Weighted outcome
  variant: true
  choices:
  - A. 2.5
  - B. 3.5
  - C. 6.5
  - D. 1.5
- id: model-6
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 7 and
    y = 2. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Weighted outcome. R = x × y/10. 7 × 2/10 = 1.4
  concept: Weighted outcome
  variant: true
  choices:
  - A. 4.4
  - B. 1.4
  - C. 3.4
  - D. 1.8
- id: model-7
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 1 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. 1 × 7/10 = 0.7
  concept: Weighted outcome
  variant: true
  choices:
  - A. 0.7
  - B. 8
  - C. 4.7
  - D. 2.7
- id: model-8
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 9 and
    y = 1. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. 9 × 1/10 = 0.9
  concept: Weighted outcome
  variant: true
  choices:
  - A. 0.9
  - B. 4.9
  - C. 1.9
  - D. 9
- id: model-9
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 2 and
    y = 3. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. 2 × 3/10 = 0.6
  concept: Weighted outcome
  variant: true
  choices:
  - A. 3.6
  - B. 6
  - C. 1.6
  - D. 0.6
- id: model-10
  difficulty: easy
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. Use x = 4 and
    y = 7. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Weighted outcome. R = x × y/10. 4 × 7/10 = 2.8
  concept: Weighted outcome
  variant: true
  choices:
  - A. 4.8
  - B. 3.8
  - C. 2.8
  - D. 28
- id: model-11
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 8. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. Correct x to 4 − 2 = 2. Then 2 × 8/10 = 1.6.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 10
  - B. 5.6
  - C. 16
  - D. 1.6
- id: model-12
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 8. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. Correct x to 9 − 2 = 7. Then 7 × 8/10 = 5.6.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 9.6
  - B. 6.6
  - C. 4.6
  - D. 5.6
- id: model-13
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 9. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Weighted outcome. R = x × y/10. Correct x to 6 − 2 = 4. Then 4 × 9/10 = 3.6.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 36
  - B. 5.4
  - C. 3.6
  - D. 13
- id: model-14
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 5. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. Correct x to 11 − 2 = 9. Then 9 × 5/10 = 4.5.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 4.5
  - B. 14
  - C. 6.5
  - D. 45
- id: model-15
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 4. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 4/10 = 3.2.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 3.2
  - B. 5.2
  - C. 4
  - D. 2.2
- id: model-16
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 3. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. Correct x to 6 − 2 = 4. Then 4 × 3/10 = 1.2.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 1.2
  - B. 5.2
  - C. 4.2
  - D. 1.8
- id: model-17
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 5. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. Correct x to 9 − 2 = 7. Then 7 × 5/10 = 3.5.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 12
  - B. 7.5
  - C. 5.5
  - D. 3.5
- id: model-18
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 1. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. Correct x to 6 − 2 = 4. Then 4 × 1/10 = 0.4.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 0.4
  - B. 3.4
  - C. -0.6
  - D. 2.4
- id: model-19
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 7. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. Correct x to 4 − 2 = 2. Then 2 × 7/10 = 1.4.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 0.4
  - B. 2.4
  - C. 9
  - D. 1.4
- id: model-20
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 7. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. Correct x to 11 − 2 = 9. Then 9 × 7/10 = 6.3.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 5.3
  - B. 10.3
  - C. 16
  - D. 6.3
- id: model-21
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 1. The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. Correct x to 8 − 2 = 6. Then 6 × 1/10 = 0.6.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 1.6
  - B. 2.6
  - C. 0.8
  - D. 0.6
- id: model-22
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 9. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Weighted outcome. R = x × y/10. Correct x to 3 − 2 = 1. Then 1 × 9/10 = 0.9.
  concept: Weighted outcome
  variant: true
  choices:
  - A. -0.1
  - B. 3.9
  - C. 0.9
  - D. 10
- id: model-23
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 7. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 7/10 = 5.6.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 5.6
  - B. 4.6
  - C. 7
  - D. 8.6
- id: model-24
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 4. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Weighted outcome. R = x × y/10. Correct x to 7 − 2 = 5. Then 5 × 4/10 = 2.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 6
  - B. 3
  - C. 5
  - D. 2
- id: model-25
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 3. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Weighted outcome. R = x × y/10. Correct x to 7 − 2 = 5. Then 5 × 3/10 = 1.5.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 5.5
  - B. 1.5
  - C. 2.1
  - D. 0.5
- id: model-26
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 8. The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. Correct x to 11 − 2 = 9. Then 9 × 8/10 = 7.2.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 7.2
  - B. 9.2
  - C. 72
  - D. 8.2
- id: model-27
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 2. The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Weighted outcome. R = x × y/10. Correct x to 10 − 2 = 8. Then 8 × 2/10 = 1.6.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 5.6
  - B. 0.6
  - C. 1.6
  - D. 4.6
- id: model-28
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 9. The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Weighted outcome. R = x × y/10. Correct x to 4 − 2 = 2. Then 2 × 9/10 = 1.8.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 5.8
  - B. 0.8
  - C. 1.8
  - D. 3.6
- id: model-29
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 1. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Weighted outcome. R = x × y/10. Correct x to 5 − 2 = 3. Then 3 × 1/10 = 0.3.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 0.3
  - B. 4
  - C. 1.3
  - D. 0.5
- id: model-30
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 9. The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Weighted outcome. R = x × y/10. Correct x to 7 − 2 = 5. Then 5 × 9/10 = 4.5.
  concept: Weighted outcome
  variant: true
  choices:
  - A. 5.5
  - B. 4.5
  - C. 6.5
  - D. 14
- id: model-31
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 5. The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1.5'
  explanation: Weighted outcome. R = x × y/10. Correct x to 5 − 2 = 3. Then 3 × 5/10 = 1.5.
  concept: Weighted outcome
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 2. The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.8'
  explanation: Weighted outcome. R = x × y/10. Correct x to 6 − 2 = 4. Then 4 × 2/10 = 0.8.
  concept: Weighted outcome
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 5. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.5'
  explanation: Weighted outcome. R = x × y/10. Correct x to 3 − 2 = 1. Then 1 × 5/10 = 0.5.
  concept: Weighted outcome
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 9. The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6.3'
  explanation: Weighted outcome. R = x × y/10. Correct x to 9 − 2 = 7. Then 7 × 9/10 = 6.3.
  concept: Weighted outcome
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the expected gross payout in pesos per uniform draw with losing payout zero. x = number of winning tickets among ten. y = gross prize in pesos. The recorded
    y is 2. The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '0.2'
  explanation: Weighted outcome. R = x × y/10. Correct x to 3 − 2 = 1. Then 1 × 2/10 = 0.2.
  concept: Weighted outcome
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (1, 3) and B uses (4, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.3'
  explanation: Weighted outcome. R = x × y/10. A gives 1 × 3/10 = 0.3. B gives 4 × 4/10 = 1.6. Subtract using unrounded values to obtain 1.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (9, 4) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.5'
  explanation: Weighted outcome. R = x × y/10. A gives 9 × 4/10 = 3.6. B gives 7 × 3/10 = 2.1. Subtract using unrounded values to obtain -1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (4, 8) and B uses (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.8'
  explanation: Weighted outcome. R = x × y/10. A gives 4 × 8/10 = 3.2. B gives 2 × 2/10 = 0.4. Subtract using unrounded values to obtain -2.8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (6, 6) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.2'
  explanation: Weighted outcome. R = x × y/10. A gives 6 × 6/10 = 3.6. B gives 4 × 6/10 = 2.4. Subtract using unrounded values to obtain -1.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (3, 3) and B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.1'
  explanation: Weighted outcome. R = x × y/10. A gives 3 × 3/10 = 0.9. B gives 8 × 1/10 = 0.8. Subtract using unrounded values to obtain -0.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (6, 3) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.6'
  explanation: Weighted outcome. R = x × y/10. A gives 6 × 3/10 = 1.8. B gives 3 × 4/10 = 1.2. Subtract using unrounded values to obtain -0.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (7, 6) and B uses (5, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3.2'
  explanation: Weighted outcome. R = x × y/10. A gives 7 × 6/10 = 4.2. B gives 5 × 2/10 = 1. Subtract using unrounded values to obtain -3.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (1, 8) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.3'
  explanation: Weighted outcome. R = x × y/10. A gives 1 × 8/10 = 0.8. B gives 3 × 7/10 = 2.1. Subtract using unrounded values to obtain 1.3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (6, 2) and B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.1'
  explanation: Weighted outcome. R = x × y/10. A gives 6 × 2/10 = 1.2. B gives 1 × 1/10 = 0.1. Subtract using unrounded values to obtain -1.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (9, 3) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Weighted outcome. R = x × y/10. A gives 9 × 3/10 = 2.7. B gives 7 × 1/10 = 0.7. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (2, 5) and B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Weighted outcome. R = x × y/10. A gives 2 × 5/10 = 1. B gives 5 × 8/10 = 4. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (7, 7) and B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.5'
  explanation: Weighted outcome. R = x × y/10. A gives 7 × 7/10 = 4.9. B gives 8 × 8/10 = 6.4. Subtract using unrounded values to obtain 1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (5, 1) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-0.1'
  explanation: Weighted outcome. R = x × y/10. A gives 5 × 1/10 = 0.5. B gives 1 × 4/10 = 0.4. Subtract using unrounded values to obtain -0.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (4, 4) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.9'
  explanation: Weighted outcome. R = x × y/10. A gives 4 × 4/10 = 1.6. B gives 5 × 7/10 = 3.5. Subtract using unrounded values to obtain 1.9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (7, 3) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2.7'
  explanation: Weighted outcome. R = x × y/10. A gives 7 × 3/10 = 2.1. B gives 6 × 8/10 = 4.8. Subtract using unrounded values to obtain 2.7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (2, 2) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.8'
  explanation: Weighted outcome. R = x × y/10. A gives 2 × 2/10 = 0.4. B gives 2 × 6/10 = 1.2. Subtract using unrounded values to obtain 0.8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (4, 6) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2.2'
  explanation: Weighted outcome. R = x × y/10. A gives 4 × 6/10 = 2.4. B gives 2 × 1/10 = 0.2. Subtract using unrounded values to obtain -2.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (8, 1) and B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Weighted outcome. R = x × y/10. A gives 8 × 1/10 = 0.8. B gives 7 × 4/10 = 2.8. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (3, 4) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.6'
  explanation: Weighted outcome. R = x × y/10. A gives 3 × 4/10 = 1.2. B gives 9 × 2/10 = 1.8. Subtract using unrounded values to obtain 0.6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (5, 2) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6.2'
  explanation: Weighted outcome. R = x × y/10. A gives 5 × 2/10 = 1. B gives 8 × 9/10 = 7.2. Subtract using unrounded values to obtain 6.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (3, 7) and B uses (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.5'
  explanation: Weighted outcome. R = x × y/10. A gives 3 × 7/10 = 2.1. B gives 1 × 6/10 = 0.6. Subtract using unrounded values to obtain -1.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (1, 1) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.7'
  explanation: Weighted outcome. R = x × y/10. A gives 1 × 1/10 = 0.1. B gives 2 × 4/10 = 0.8. Subtract using unrounded values to obtain 0.7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (7, 1) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3.5'
  explanation: Weighted outcome. R = x × y/10. A gives 7 × 1/10 = 0.7. B gives 6 × 7/10 = 4.2. Subtract using unrounded values to obtain 3.5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (5, 8) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.4'
  explanation: Weighted outcome. R = x × y/10. A gives 5 × 8/10 = 4. B gives 9 × 6/10 = 5.4. Subtract using unrounded values to obtain 1.4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (8, 8) and B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Weighted outcome. R = x × y/10. A gives 8 × 8/10 = 6.4. B gives 6 × 4/10 = 2.4. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (1, 4) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '0.2'
  explanation: Weighted outcome. R = x × y/10. A gives 1 × 4/10 = 0.4. B gives 3 × 2/10 = 0.6. Subtract using unrounded values to obtain 0.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (5, 7) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.1'
  explanation: Weighted outcome. R = x × y/10. A gives 5 × 7/10 = 3.5. B gives 3 × 8/10 = 2.4. Subtract using unrounded values to obtain -1.1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (6, 8) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1.8'
  explanation: Weighted outcome. R = x × y/10. A gives 6 × 8/10 = 4.8. B gives 5 × 6/10 = 3. Subtract using unrounded values to obtain -1.8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (2, 6) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1.2'
  explanation: Weighted outcome. R = x × y/10. A gives 2 × 6/10 = 1.2. B gives 8 × 3/10 = 2.4. Subtract using unrounded values to obtain 1.2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the expected gross payout in pesos per uniform draw with losing payout zero, find the signed change from A to B. x = number of winning tickets among ten. y
    = gross prize in pesos. A uses (2, 1) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5.2'
  explanation: Weighted outcome. R = x × y/10. A gives 2 × 1/10 = 0.2. B gives 6 × 9/10 = 5.4. Subtract using unrounded values to obtain 5.2.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: A quality test checks 5 items from a process with a 10% defect rate. Find the probability that exactly 2 items are defective.
  given: n = 5, p = 0.10, k = 2
  required: P(X = 2)
  steps:
  - 'Confirm binomial conditions: fixed 5 trials, constant defect rate 0.10, independent items.'
  - 'Write the binomial formula: P(X = 2) = 5C2 * (0.10)^2 * (0.90)^3.'
  - 'Compute the combination: 5C2 = 10.'
  - 'Compute powers: (0.10)^2 = 0.01 and (0.90)^3 = 0.729.'
  - 'Multiply: 10 * 0.01 * 0.729 = 0.0729.'
  answer: 0.0729 (7.29%)
  common_mistakes: 'Forgetting the combination factor 5C2, or using (0.10)^5 instead of separating success and failure probabilities.

    '
- id: w2
  problem: Defects on a circuit board follow a Poisson process averaging 1.5 defects per board. What is the probability of 0 defects on a randomly chosen board?
  given: lambda = 1.5, k = 0
  required: P(X = 0)
  steps:
  - 'Identify Poisson setting: fixed board area, constant average rate lambda = 1.5.'
  - 'Apply Poisson formula: P(X = 0) = (1.5^0 * e^-1.5) / 0!.'
  - 'Use 1.5^0 = 1 and 0! = 1: P(X = 0) = e^-1.5.'
  - 'Evaluate: e^-1.5 ≈ 0.2231.'
  answer: 0.2231 (22.31%)
  common_mistakes: 'Treating 0! as 0 instead of 1, or trying to use the binomial formula without a fixed trial count n.

    '
- id: case-1
  problem: Find the expected gross payout in pesos per uniform draw with losing payout zero. Number of winning tickets among ten = 6. Gross prize in pesos = 3.
  given: x = 6, y = 3
  required: expected gross payout in pesos per uniform draw with losing payout zero
  steps:
  - Each of the ten tickets is equally likely. The sum of their prizes divided by ten gives the long-run average payout.
  - x = number of winning tickets among ten. y = gross prize in pesos.
  - Substitute into R = x × y/10.
  - Calculate R = 6 × 3/10 = 1.8.
  answer: '1.8'
  common_mistakes: A fee must be deducted for net gain. Expectation need not be an attainable individual prize.
- id: case-2
  problem: Find the expected gross payout in pesos per uniform draw with losing payout zero. Number of winning tickets among ten = 4. Gross prize in pesos = 5.
  given: x = 4, y = 5
  required: expected gross payout in pesos per uniform draw with losing payout zero
  steps:
  - Each of the ten tickets is equally likely. The sum of their prizes divided by ten gives the long-run average payout.
  - x = number of winning tickets among ten. y = gross prize in pesos.
  - Substitute into R = x × y/10.
  - Calculate R = 4 × 5/10 = 2.
  - Check against the first case. The signed change is 2 − (1.8) = 0.2.
  answer: '2'
  common_mistakes: A fee must be deducted for net gain. Expectation need not be an attainable individual prize.
pillar: academics
order: 8
track: Core
contexts:
- college_broad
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

## Decide what stays fixed

A printing desk can count how many of five orders need correction or how many customers arrive during five minutes. Both results are whole numbers. In the first experiment the number of trials is fixed. In the second, the exposure time is fixed while the number of opportunities can vary. That distinction determines which probability model deserves consideration.

Suppose every order independently needs correction with probability 0.2. Let X count corrections among five orders. A particular sequence with two corrections followed by three clean orders has probability 0.2² × 0.8³ = 0.04 × 0.512 = 0.02048. This describes one placement of the corrections among the five positions.

Choose any two positions for corrections. There are 5 × 4 / 2 = 10 choices. Each produces the same probability because the trials are independent and the success probability is constant. The probability of exactly two corrections is 10 × 0.02048 = 0.2048. This reasoning explains why the binomial coefficient multiplies the probability of a single sequence.

## Budget for at least one correction

A supervisor wants the chance that any extra work will be necessary. The opposite event is five clean orders. Its probability is 0.8⁵ = 0.32768. The chance of at least one correction is therefore 1 − 0.32768 = 0.67232. The chance of at least two also excludes exactly one correction, whose probability is 5 × 0.2 × 0.8⁴ = 0.4096. Subtraction gives 0.26272.

The expected correction count is 5 × 0.2 = 1. One expected correction and a probability above thirty percent of no corrections can coexist. An expectation is an average across repetitions and need not describe a particular batch. If all five jobs share a damaged template, the independence assumption becomes doubtful. Examine batch-level causes before using these figures for staffing.

## Change the clock before evaluating a Poisson probability

Now assume customer arrivals follow a homogeneous Poisson process at twelve per hour. For a five-minute window the expected count is twelve multiplied by 5/60, giving one arrival. The chance of zero arrivals is exp(−1), approximately 0.3679. The chance of exactly one is exp(−1) × 1/1, again approximately 0.3679. The chance of two or more is 1 − 2 exp(−1), about 0.2642.

Writing twelve in the exponential would use the expected count for an entire hour. Time units belong in the setup, before evaluating the expression. A scheduled class dismissal could produce a sharp surge in arrivals. A constant-rate process for the entire hour would then obscure the difference between the five minutes before and after the bell.

## An inspection changes the remaining population

A supervisor knows that exactly two of ten sealed folders contain a correction request. Three folders are chosen uniformly without replacement. The chance of three clean folders is (8/10)(7/9)(6/8) = 7/15. The chance of at least one correction is 8/15, about 0.5333.

Treating those draws as independent with constant probability 0.2 would give 1 − 0.8³ = 0.488. The difference comes from removing clean folders. After two clean selections, two of the remaining eight need correction, raising the conditional chance to one quarter. The known finite composition supplies information that a binomial calculation would discard.

When comparing a count with a proposed model, ask what values are possible. Six corrections among five orders is impossible if each order contributes at most one. Six arrivals in five minutes can occur. This simple support check often eliminates an inappropriate model before any arithmetic begins.
