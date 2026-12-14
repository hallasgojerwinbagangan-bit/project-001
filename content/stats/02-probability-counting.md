---
id: stats-probability-counting
subject: Statistics and Probability
title: Basic Probability Rules and Counting
summary: Apply classical probability, complement, addition, and conditional rules together with permutation and combination counting techniques.
objectives:
  - Compute classical probabilities from sample spaces and apply the complement rule.
  - Apply the addition rule for mutually exclusive and overlapping events.
  - Distinguish permutations from combinations and compute conditional probability.
prerequisites:
  - stats-descriptive
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Classical probability
    expr: "P(E) = n(E) / n(S)"
    when: Use when all outcomes in the sample space S are equally likely.
  - name: Addition rule
    expr: "P(A union B) = P(A) + P(B) - P(A intersection B)"
    when: Use to find the probability that at least one of two events occurs.
  - name: Conditional probability
    expr: "P(A | B) = P(A intersection B) / P(B)"
    when: Use when the probability of A is restricted to cases where B has already occurred.
  - name: Combinations
    expr: "nCr = n! / [r! (n - r)!]"
    when: Use when selecting r items from n without regard to order.
  - name: Permutations
    expr: "nPr = n! / (n - r)!"
    when: Use when arranging r items from n and order matters.
key_terms:
  - term: Sample space
    definition: The set of all possible outcomes of an experiment.
  - term: Mutually exclusive events
    definition: Two events that cannot happen at the same time, so their intersection is empty.
  - term: Independent events
    definition: Two events where the occurrence of one does not change the probability of the other.
  - term: Combination
    definition: A selection of items where order does not matter.
quiz:
  - id: q1
    difficulty: easy
    question: A fair die is rolled once. What is the probability of rolling an even number?
    choices:
      - "A. 1/6"
      - "B. 1/3"
      - "C. 1/2"
      - "D. 2/3"
    answer: C
    explanation: >
      C is correct because the even outcomes are 2, 4, and 6 (3 outcomes) out of 6 equally likely outcomes, giving 3/6 = 1/2.
      A is the probability of one specific number. B counts only 2 out of 6 outcomes.
      D counts 4 outcomes instead of 3.
  - id: q2
    difficulty: easy
    question: If P(A) = 0.3, what is P(not A)?
    choices:
      - "A. 0.3"
      - "B. 0.7"
      - "C. 0.9"
      - "D. 1.3"
    answer: B
    explanation: >
      B is correct because by the complement rule P(not A) = 1 - P(A) = 1 - 0.3 = 0.7.
      A repeats the given probability. C subtracts 0.3 from 1.2 incorrectly.
      D exceeds 1, which is impossible for any probability.
  - id: q3
    difficulty: medium
    question: Events A and B are mutually exclusive with P(A) = 0.4 and P(B) = 0.35. What is P(A or B)?
    choices:
      - "A. 0.14"
      - "B. 0.65"
      - "C. 0.75"
      - "D. 0.05"
    answer: C
    explanation: >
      C is correct because for mutually exclusive events P(A intersection B) = 0, so P(A union B) = 0.4 + 0.35 = 0.75.
      A multiplies the probabilities as if they were independent. B misses the 0.05 error in addition.
      D subtracts instead of adds.
  - id: q4
    difficulty: medium
    question: In how many ways can a committee of 3 be chosen from 7 students?
    choices:
      - "A. 21"
      - "B. 35"
      - "C. 210"
      - "D. 343"
    answer: B
    explanation: >
      B is correct because committee selection ignores order, so use 7C3 = 7! / (3! * 4!) = 35.
      A computes 7C2. C computes 7P3 = 210, which wrongly treats the 3 members as ordered roles.
      D cubes 7 instead of combining.
  - id: q5
    difficulty: medium
    question: Two cards are drawn without replacement from a standard deck. Given that the first card is a heart, what is the probability the second is also a heart?
    choices:
      - "A. 13/52"
      - "B. 12/51"
      - "C. 13/51"
      - "D. 12/52"
    answer: B
    explanation: >
      B is correct because after drawing one heart without replacement, 12 hearts remain among 51 cards, giving 12/51.
      A ignores that one card was removed. C forgets to remove one heart from the 13.
      D removes one heart but fails to remove one card from the denominator.
  - id: q6
    difficulty: hard
    question: A batch has 4 defective and 6 good items. If 2 items are chosen at random without replacement, what is the probability that both are good?
    choices:
      - "A. 1/3"
      - "B. 1/15"
      - "C. 2/9"
      - "D. 4/9"
    answer: A
    explanation: >
      A is correct because P(both good) = (6/10) * (5/9) = 30/90 = 1/3, or equivalently 6C2 / 10C2 = 15/45 = 1/3.
      B confuses 1/15 with choosing a specific pair. C squares 6/10 and forgets without-replacement reduction.
      D uses the defective-to-good ratio incorrectly.
worked_problems:
  - id: w1
    problem: In a class of 40 students, 25 play basketball (B), 18 play volleyball (V), and 10 play both. What is the probability that a randomly chosen student plays at least one of the two sports?
    given: "n(B) = 25, n(V) = 18, n(B intersection V) = 10, total = 40"
    required: "P(B union V)"
    steps:
      - "Apply the addition rule: n(B union V) = n(B) + n(V) - n(B intersection V)."
      - "Substitute counts: 25 + 18 - 10 = 33 students play at least one sport."
      - "Divide by total students: P(B union V) = 33 / 40."
      - "Convert to decimal if needed: 33/40 = 0.825."
    answer: "33/40 (0.825)"
    common_mistakes: >
      Adding 25 + 18 = 43 without subtracting the 10 who play both, which double-counts the overlap.
  - id: w2
    problem: How many distinct 4-letter codes can be formed from the letters A, B, C, D, E, F if no letter is repeated, and how does this change if order does not matter?
    given: "6 distinct letters, choose 4"
    required: "Ordered codes (permutations) and unordered selections (combinations)"
    steps:
      - "Since order matters for codes, use permutations: 6P4 = 6! / (6 - 4)! = 6! / 2!."
      - "Compute 6! / 2! = 720 / 2 = 360 ordered codes."
      - "If order does not matter, use combinations: 6C4 = 6! / [4! (6 - 4)!] = 720 / (24 * 2) = 15."
    answer: "360 ordered codes; 15 unordered selections"
    common_mistakes: >
      Using combinations when forming codes (which loses the order distinction), or dividing by (n - r)! instead of r!(n - r)! for combinations.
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

## Worked examples

See `w1` for applying the addition rule to overlapping groups, and `w2` for contrasting permutations with combinations on a 4-letter selection from 6 letters.

## Quick check

Complete the six quiz items to test classical probability, complements, mutually exclusive addition, combination vs. permutation selection, without-replacement conditionals, and two-stage batch probability.
