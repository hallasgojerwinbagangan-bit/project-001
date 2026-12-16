---
id: stats-probability-counting
subject: Statistics and Probability
title: Basic Probability Rules and Counting
summary: Apply classical probability, complement, addition, and conditional rules together with permutation and combination counting techniques. For every start, a separate
  branch leads to each onward option. Counting the leaves gives the product. Use this model to find the number of possible two-stage routes.
objectives:
- Compute classical probabilities from sample spaces and apply the complement rule.
- Apply the addition rule for mutually exclusive and overlapping events.
- Compare conditional probabilities under replacement and show how conditioning changes the denominator.
prerequisites:
- stats-descriptive
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Classical probability
  expr: P(E) = n(E) / n(S)
  when: Use when all outcomes in the sample space S are equally likely.
- name: Addition rule
  expr: P(A union B) = P(A) + P(B) - P(A intersection B)
  when: Use to find the probability that at least one of two events occurs.
- name: Conditional probability
  expr: P(A | B) = P(A intersection B) / P(B)
  when: Use when the probability of A is restricted to cases where B has already occurred.
- name: Combinations
  expr: nCr = n! / [r! (n - r)!]
  when: Use when selecting r items from n without regard to order.
- name: Permutations
  expr: nPr = n! / (n - r)!
  when: Use when arranging r items from n and order matters.
- name: Product principle
  expr: R = x × y
  when: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Sample space
  definition: The set of all possible outcomes of an experiment.
- term: Mutually exclusive events
  definition: Two events that cannot happen at the same time, so their intersection is empty.
- term: Independent events
  definition: Two events where the occurrence of one does not change the probability of the other.
- term: Combination
  definition: A selection of items where order does not matter.
- term: Ordered pair
  definition: Two choices distinguished by their positions.
- term: Conditional probability
  definition: Probability assigned to an event after restricting attention to outcomes satisfying another event of positive probability.
- term: Complement
  definition: All outcomes in the sample space outside the event. An event and its complement are disjoint and exhaustive.
- term: Intersection
  definition: Outcomes that satisfy both events simultaneously. In a count table this is the overlap of the selected row and column.
quiz:
- id: q1
  difficulty: easy
  question: A fair die is rolled once. What is the probability of rolling an even number?
  choices:
  - A. 1/6
  - B. 1/3
  - C. 1/2
  - D. 2/3
  answer: C
  explanation: 'C is correct because the even outcomes are 2, 4, and 6 (3 outcomes) out of 6 equally likely outcomes, giving 3/6 = 1/2. A is the probability of one specific
    number. B counts only 2 out of 6 outcomes. D counts 4 outcomes instead of 3.

    '
- id: q2
  difficulty: easy
  question: If P(A) = 0.3, what is P(not A)?
  choices:
  - A. 0.3
  - B. 0.7
  - C. 0.9
  - D. 1.3
  answer: B
  explanation: 'B is correct because by the complement rule P(not A) = 1 - P(A) = 1 - 0.3 = 0.7. A repeats the given probability. C subtracts 0.3 from 1.2 incorrectly. D exceeds
    1, which is impossible for any probability.

    '
- id: q3
  difficulty: medium
  question: Events A and B are mutually exclusive with P(A) = 0.4 and P(B) = 0.35. What is P(A or B)?
  choices:
  - A. 0.14
  - B. 0.65
  - C. 0.75
  - D. 0.05
  answer: C
  explanation: 'C is correct because for mutually exclusive events P(A intersection B) = 0, so P(A union B) = 0.4 + 0.35 = 0.75. A multiplies the probabilities as if they were
    independent. B misses the 0.05 error in addition. D subtracts instead of adds.

    '
- id: q4
  difficulty: medium
  question: In how many ways can a committee of 3 be chosen from 7 students?
  choices:
  - A. 21
  - B. 35
  - C. 210
  - D. 343
  answer: B
  explanation: 'B is correct because committee selection ignores order, so use 7C3 = 7! / (3! * 4!) = 35. A computes 7C2. C computes 7P3 = 210, which wrongly treats the 3 members
    as ordered roles. D cubes 7 instead of combining.

    '
- id: q5
  difficulty: medium
  question: Two cards are drawn without replacement from a standard deck. Given that the first card is a heart, what is the probability the second is also a heart?
  choices:
  - A. 13/52
  - B. 12/51
  - C. 13/51
  - D. 12/52
  answer: B
  explanation: 'B is correct because after drawing one heart without replacement, 12 hearts remain among 51 cards, giving 12/51. A ignores that one card was removed. C forgets
    to remove one heart from the 13. D removes one heart but fails to remove one card from the denominator.

    '
- id: q6
  difficulty: hard
  question: A batch has 4 defective and 6 good items. If 2 items are chosen at random without replacement, what is the probability that both are good?
  choices:
  - A. 1/3
  - B. 1/15
  - C. 2/9
  - D. 4/9
  answer: A
  explanation: 'A is correct because P(both good) = (6/10) * (5/9) = 30/90 = 1/3, or equivalently 6C2 / 10C2 = 15/45 = 1/3. B confuses 1/15 with choosing a specific pair. C
    squares 6/10 and forgets without-replacement reduction. D uses the defective-to-good ratio incorrectly.

    '
- id: model-1
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 1 and y = 3. Give the number only,
    rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. 1 × 3 = 3
  concept: Product principle
  variant: true
  choices:
  - A. 9
  - B. 5
  - C. 4
  - D. 3
- id: model-2
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 7 and y = 7. Give the number only,
    rounded to three decimal places if needed.
  answer: A
  explanation: Product principle. R = x × y. 7 × 7 = 49
  concept: Product principle
  variant: true
  choices:
  - A. 49
  - B. 52
  - C. 63
  - D. 51
- id: model-3
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 6 and y = 5. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Product principle. R = x × y. 6 × 5 = 30
  concept: Product principle
  variant: true
  choices:
  - A. 11
  - B. 30
  - C. 29
  - D. 40
- id: model-4
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 7 and y = 6. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Product principle. R = x × y. 7 × 6 = 42
  concept: Product principle
  variant: true
  choices:
  - A. 44
  - B. 41
  - C. 42
  - D. 13
- id: model-5
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 2 and y = 6. Give the number only,
    rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. 2 × 6 = 12
  concept: Product principle
  variant: true
  choices:
  - A. 11
  - B. 13
  - C. 16
  - D. 12
- id: model-6
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 4 and y = 9. Give the number only,
    rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. 4 × 9 = 36
  concept: Product principle
  variant: true
  choices:
  - A. 39
  - B. 54
  - C. 13
  - D. 36
- id: model-7
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 9 and y = 1. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Product principle. R = x × y. 9 × 1 = 9
  concept: Product principle
  variant: true
  choices:
  - A. 12
  - B. 9
  - C. 11
  - D. 13
- id: model-8
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 3 and y = 3. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Product principle. R = x × y. 3 × 3 = 9
  concept: Product principle
  variant: true
  choices:
  - A. 8
  - B. 15
  - C. 9
  - D. 13
- id: model-9
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 3 and y = 9. Give the number only,
    rounded to three decimal places if needed.
  answer: C
  explanation: Product principle. R = x × y. 3 × 9 = 27
  concept: Product principle
  variant: true
  choices:
  - A. 45
  - B. 29
  - C. 27
  - D. 26
- id: model-10
  difficulty: easy
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. Use x = 1 and y = 6. Give the number only,
    rounded to three decimal places if needed.
  answer: B
  explanation: Product principle. R = x × y. 1 × 6 = 6
  concept: Product principle
  variant: true
  choices:
  - A. 7
  - B. 6
  - C. 9
  - D. 18
- id: model-11
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 6. The original x of
    10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Product principle. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 6 = 48.
  concept: Product principle
  variant: true
  choices:
  - A. 50
  - B. 51
  - C. 48
  - D. 14
- id: model-12
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 1. The original x of
    10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Product principle. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 1 = 8.
  concept: Product principle
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 10
  - D. 7
- id: model-13
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 3. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 3 = 21.
  concept: Product principle
  variant: true
  choices:
  - A. 25
  - B. 22
  - C. 10
  - D. 21
- id: model-14
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 1. The original x of
    8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Product principle. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 1 = 6.
  concept: Product principle
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 5
  - D. 10
- id: model-15
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 5. The original x of
    10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Product principle. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 5 = 40.
  concept: Product principle
  variant: true
  choices:
  - A. 43
  - B. 40
  - C. 50
  - D. 13
- id: model-16
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 1. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 1 = 4.
  concept: Product principle
  variant: true
  choices:
  - A. 8
  - B. 3
  - C. 5
  - D. 4
- id: model-17
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 3. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Product principle. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 3 = 12.
  concept: Product principle
  variant: true
  choices:
  - A. 15
  - B. 13
  - C. 12
  - D. 18
- id: model-18
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 4. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Product principle. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 4 = 16.
  concept: Product principle
  variant: true
  choices:
  - A. 24
  - B. 8
  - C. 16
  - D. 19
- id: model-19
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 7. The original x of
    11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Product principle. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 7 = 63.
  concept: Product principle
  variant: true
  choices:
  - A. 63
  - B. 67
  - C. 16
  - D. 62
- id: model-20
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 4. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Product principle. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 4 = 28.
  concept: Product principle
  variant: true
  choices:
  - A. 29
  - B. 28
  - C. 32
  - D. 36
- id: model-21
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 2. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Product principle. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 2 = 8.
  concept: Product principle
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 11
  - D. 12
- id: model-22
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 8. The original x of
    8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 8 = 48.
  concept: Product principle
  variant: true
  choices:
  - A. 49
  - B. 14
  - C. 52
  - D. 48
- id: model-23
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 2. The original x of
    7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Product principle. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Product principle
  variant: true
  choices:
  - A. 10
  - B. 12
  - C. 11
  - D. 9
- id: model-24
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 5. The original x of
    5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Product principle. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 5 = 15.
  concept: Product principle
  variant: true
  choices:
  - A. 16
  - B. 15
  - C. 25
  - D. 18
- id: model-25
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 5. The original x of
    9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 5 = 35.
  concept: Product principle
  variant: true
  choices:
  - A. 45
  - B. 34
  - C. 38
  - D. 35
- id: model-26
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 6. The original x of
    8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 6 = 36.
  concept: Product principle
  variant: true
  choices:
  - A. 40
  - B. 35
  - C. 37
  - D. 36
- id: model-27
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 1. The original x of
    4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Product principle
  variant: true
  choices:
  - A. 6
  - B. 5
  - C. 4
  - D. 2
- id: model-28
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 1. The original x of
    7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Product principle. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 1 = 5.
  concept: Product principle
  variant: true
  choices:
  - A. 8
  - B. 4
  - C. 7
  - D. 5
- id: model-29
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 9. The original x of
    11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Product principle. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 9 = 81.
  concept: Product principle
  variant: true
  choices:
  - A. 81
  - B. 83
  - C. 99
  - D. 85
- id: model-30
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 8. The original x of
    6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Product principle. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 8 = 32.
  concept: Product principle
  variant: true
  choices:
  - A. 32
  - B. 34
  - C. 36
  - D. 33
- id: model-31
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 8. The original x of
    10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '64'
  explanation: Product principle. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 8 = 64.
  concept: Product principle
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 3. The original x of
    11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Product principle. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 3 = 27.
  concept: Product principle
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 8. The original x of
    7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Product principle. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 8 = 40.
  concept: Product principle
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 6. The original x of
    11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '54'
  explanation: Product principle. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 6 = 54.
  concept: Product principle
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the number of possible two-stage routes. x = number of starting routes. y = number of onward routes for every start. The recorded y is 4. The original x of
    8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Product principle. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 4 = 24.
  concept: Product principle
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (8, 9) and B uses (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Product principle. R = x × y. A gives 8 × 9 = 72. B gives 8 × 4 = 32. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (1, 4) and B uses (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Product principle. R = x × y. A gives 1 × 4 = 4. B gives 2 × 5 = 10. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (9, 8) and B uses (3, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-54'
  explanation: Product principle. R = x × y. A gives 9 × 8 = 72. B gives 3 × 6 = 18. Subtract using unrounded values to obtain -54.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (4, 5) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Product principle. R = x × y. A gives 4 × 5 = 20. B gives 5 × 5 = 25. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (1, 9) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Product principle. R = x × y. A gives 1 × 9 = 9. B gives 1 × 2 = 2. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (7, 2) and B uses (4, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Product principle. R = x × y. A gives 7 × 2 = 14. B gives 4 × 7 = 28. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (2, 7) and B uses (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Product principle. R = x × y. A gives 2 × 7 = 14. B gives 2 × 2 = 4. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (3, 4) and B uses (3, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Product principle. R = x × y. A gives 3 × 4 = 12. B gives 3 × 2 = 6. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (5, 3) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Product principle. R = x × y. A gives 5 × 3 = 15. B gives 9 × 5 = 45. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (8, 2) and B uses (9, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Product principle. R = x × y. A gives 8 × 2 = 16. B gives 9 × 2 = 18. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (2, 4) and B uses (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '48'
  explanation: Product principle. R = x × y. A gives 2 × 4 = 8. B gives 7 × 8 = 56. Subtract using unrounded values to obtain 48.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (6, 2) and B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Product principle. R = x × y. A gives 6 × 2 = 12. B gives 6 × 7 = 42. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (1, 1) and B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Product principle. R = x × y. A gives 1 × 1 = 1. B gives 2 × 3 = 6. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (8, 4) and B uses (5, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Product principle. R = x × y. A gives 8 × 4 = 32. B gives 5 × 7 = 35. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (2, 5) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '35'
  explanation: Product principle. R = x × y. A gives 2 × 5 = 10. B gives 5 × 9 = 45. Subtract using unrounded values to obtain 35.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (3, 6) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Product principle. R = x × y. A gives 3 × 6 = 18. B gives 3 × 7 = 21. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (5, 5) and B uses (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Product principle. R = x × y. A gives 5 × 5 = 25. B gives 3 × 8 = 24. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (1, 2) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Product principle. R = x × y. A gives 1 × 2 = 2. B gives 1 × 5 = 5. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (4, 7) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Product principle. R = x × y. A gives 4 × 7 = 28. B gives 4 × 6 = 24. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (2, 2) and B uses (1, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Product principle. R = x × y. A gives 2 × 2 = 4. B gives 1 × 8 = 8. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (3, 2) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Product principle. R = x × y. A gives 3 × 2 = 6. B gives 8 × 3 = 24. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (9, 5) and B uses (8, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Product principle. R = x × y. A gives 9 × 5 = 45. B gives 8 × 7 = 56. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (9, 2) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '36'
  explanation: Product principle. R = x × y. A gives 9 × 2 = 18. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 36.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (7, 8) and B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-49'
  explanation: Product principle. R = x × y. A gives 7 × 8 = 56. B gives 7 × 1 = 7. Subtract using unrounded values to obtain -49.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (6, 7) and B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Product principle. R = x × y. A gives 6 × 7 = 42. B gives 9 × 4 = 36. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (2, 3) and B uses (1, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Product principle. R = x × y. A gives 2 × 3 = 6. B gives 1 × 7 = 7. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (5, 7) and B uses (2, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17'
  explanation: Product principle. R = x × y. A gives 5 × 7 = 35. B gives 2 × 9 = 18. Subtract using unrounded values to obtain -17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (5, 9) and B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Product principle. R = x × y. A gives 5 × 9 = 45. B gives 7 × 9 = 63. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (3, 7) and B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Product principle. R = x × y. A gives 3 × 7 = 21. B gives 2 × 8 = 16. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the number of possible two-stage routes, find the signed change from A to B. x = number of starting routes. y = number of onward routes for every start. A uses
    (3, 8) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Product principle. R = x × y. A gives 3 × 8 = 24. B gives 5 × 6 = 30. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: In a class of 40 students, 25 play basketball (B), 18 play volleyball (V), and 10 play both. What is the probability that a randomly chosen student plays at least
    one of the two sports?
  given: n(B) = 25, n(V) = 18, n(B intersection V) = 10, total = 40
  required: P(B union V)
  steps:
  - 'Apply the addition rule: n(B union V) = n(B) + n(V) - n(B intersection V).'
  - 'Substitute counts: 25 + 18 - 10 = 33 students play at least one sport.'
  - 'Divide by total students: P(B union V) = 33 / 40.'
  - 'Convert to decimal if needed: 33/40 = 0.825.'
  answer: 33/40 (0.825)
  common_mistakes: 'Adding 25 + 18 = 43 without subtracting the 10 who play both, which double-counts the overlap.

    '
- id: w2
  problem: How many distinct 4-letter codes can be formed from the letters A, B, C, D, E, F if no letter is repeated, and how does this change if order does not matter?
  given: 6 distinct letters, choose 4
  required: Ordered codes (permutations) and unordered selections (combinations)
  steps:
  - 'Since order matters for codes, use permutations: 6P4 = 6! / (6 - 4)! = 6! / 2!.'
  - Compute 6! / 2! = 720 / 2 = 360 ordered codes.
  - 'If order does not matter, use combinations: 6C4 = 6! / [4! (6 - 4)!] = 720 / (24 * 2) = 15.'
  answer: 360 ordered codes; 15 unordered selections
  common_mistakes: 'Using combinations when forming codes (which loses the order distinction), or dividing by (n - r)! instead of r!(n - r)! for combinations.

    '
- id: case-1
  problem: Find the number of possible two-stage routes. Number of starting routes = 6. Number of onward routes for every start = 3.
  given: x = 6, y = 3
  required: number of possible two-stage routes
  steps:
  - For every start, a separate branch leads to each onward option. Counting the leaves gives the product.
  - x = number of starting routes. y = number of onward routes for every start.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: If some combinations are forbidden, first count the valid branches for each start separately.
- id: case-2
  problem: Find the number of possible two-stage routes. Number of starting routes = 4. Number of onward routes for every start = 5.
  given: x = 4, y = 5
  required: number of possible two-stage routes
  steps:
  - For every start, a separate branch leads to each onward option. Counting the leaves gives the product.
  - x = number of starting routes. y = number of onward routes for every start.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: If some combinations are forbidden, first count the valid branches for each start separately.
pillar: academics
order: 7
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

Probability and counting form the basis of reliability analysis, quality sampling, queuing models, and decision-making under uncertainty. In Industrial Engineering, they determine defect probabilities and inspection plans; in entrance exams, they test direct application of union, complement, and combinatorial reasoning.

## Key ideas

Every probability experiment begins with a {{Sample space|the set of all possible outcomes of an experiment}}. When outcomes are equally likely, classical probability is `P(E) = n(E) / n(S)`. The complement rule states `P(not E) = 1 - P(E)` and is especially useful when computing "at least one" outcomes directly is messy.

{{Mutually exclusive events|two events that cannot happen at the same time, so their intersection is empty}} satisfy `P(A intersection B) = 0`. For any two events, the general addition rule is `P(A union B) = P(A) + P(B) - P(A intersection B)`. Always check whether an overlap exists before adding.

{{Independent events|two events where the occurrence of one does not change the probability of the other}} satisfy `P(A intersection B) = P(A) * P(B)`. When sampling without replacement, events are generally not independent, and conditional probability `P(A | B) = P(A intersection B) / P(B)` captures the updated probability after one event is known.

Counting rules decide whether order matters:
- Use permutations `nPr = n! / (n - r)!` when order matters (codes, rankings, schedules).
- Use {{Combination|a selection of items where order does not matter}} `nCr = n! / [r! (n - r)!]` when selecting groups (committees, samples, defect sets).
- Remember `0! = 1`.

## Formulas

- **Classical probability:** `P(E) = n(E) / n(S)` — use when outcomes are equally likely.
- **Addition rule:** `P(A union B) = P(A) + P(B) - P(A intersection B)` — use for "A or B" (at least one).
- **Conditional probability:** `P(A | B) = P(A intersection B) / P(B)` — use when restricting to cases where B has occurred.
- **Combinations:** `nCr = n! / [r! (n - r)!]` — use when order does not matter.
- **Permutations:** `nPr = n! / (n - r)!` — use when order matters.

## Build a table before applying an addition rule

A club records the choices of forty members. Twenty-four request a mathematics reviewer, eighteen request a physics reviewer and ten request both. A member is selected uniformly from the list. Decide which counts overlap before adding anything.

Start with the overlap. Ten belong in the cell representing both subjects. Subtract ten from twenty-four to obtain fourteen who request mathematics alone. Subtract ten from eighteen to obtain eight who request physics alone. The three groups contain 14 + 10 + 8 = 32 members. The remaining eight request neither subject. Check the total by adding all four cells.

The probability of at least one request is 32/40 = 0.80. Adding the original subject counts produces 42 because the ten dual requests each appear twice. Subtract the intersection once. For exactly one request use only the fourteen and eight, giving 22/40 = 0.55. The difference between the two probabilities is 10/40, precisely the overlap.

## Reverse the condition and watch the denominator

Suppose a student has requested physics. The eligible group now contains eighteen students. Ten also requested mathematics, so the conditional probability is 10/18 = 5/9. Reverse the condition. Among the twenty-four requesting mathematics, ten requested physics. The corresponding probability is 10/24 = 5/12.

The joint count stays at ten in both calculations. The changed information determines which total appears below it. Write “among whom?” next to a conditional question. If the stated condition has probability zero, division by its probability is undefined in this elementary rule. Reporting zero would suggest the calculation was possible.

To test independence, compare the mathematics probability among physics applicants with the original mathematics probability. The original value is 24/40 = 3/5. The conditional value is 5/9. Cross multiplication gives 25 versus 27, so these are unequal. The events overlap, yet they are dependent. Mutually exclusive events with positive probabilities also cannot be independent, because learning that one occurred rules out the other.

## Two names from a box

Place the same forty names into a box and select two distinct members without replacement. What is the probability that both requested mathematics? The first chance is 24/40. Given that the first selected student requested mathematics, 23 of the 39 remaining students did. Multiply to obtain 552/1560 = 23/65, approximately 0.354.

With replacement and a fresh uniform draw, the second probability returns to 24/40. The product becomes 0.6 × 0.6 = 0.36. This procedure even allows the same person to be selected twice. If the task requires two distinct representatives, replacing names changes the experiment itself.

Check the first calculation using unordered pairs. There are 40 × 39 / 2 = 780 possible pairs and 24 × 23 / 2 = 276 favorable pairs. The ratio 276/780 reduces to 23/65. Dividing both counts by two cancels the ordering. Dividing only the favorable count by two would halve the answer incorrectly.

## Use the shorter route to at least one

For at least one dual-subject applicant in two draws without replacement, count the opposite event. Thirty people did not request both. Two consecutive selections from that group have probability (30/40)(29/39) = 29/52. Subtract from one to obtain 23/52, about 0.442.

The opposite of at least one is none. It includes neither one success nor two successes. Before reusing the method for a class survey, confirm how names were selected. Equal weighting requires a uniform draw. A volunteer who answers first has entered through a different process.
