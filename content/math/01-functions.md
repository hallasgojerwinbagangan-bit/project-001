---
id: math-functions
subject: Mathematics
title: Functions and Their Graphs
summary: Define functions, identify domain and range, compose functions, and interpret common graph shapes.
objectives:
  - Determine the domain and range of algebraic functions.
  - Evaluate and compose functions using inside-out substitution.
  - Recognize key graph shapes including linear, quadratic, and absolute value functions.
prerequisites: []
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Function composition
    expr: "(f o g)(x) = f(g(x))"
    when: Use when the output of one function becomes the input of another.
  - name: Difference quotient
    expr: "(f(x + h) - f(x)) / h"
    when: Use to find the average rate of change or as the first step in computing a derivative.
key_terms:
  - term: Function
    definition: A relation that assigns exactly one output value to each valid input value.
  - term: Domain
    definition: The set of all valid input values for which a function is defined.
  - term: Range
    definition: The set of all resulting output values of a function.
  - term: Vertical line test
    definition: A graphical check stating that a curve represents a function if no vertical line intersects it more than once.
quiz:
  - id: q1
    difficulty: easy
    question: What is the domain of f(x) = 1 / (x - 3)?
    choices:
      - "A. All real numbers"
      - "B. All real numbers except 3"
      - "C. All real numbers greater than 3"
      - "D. All real numbers except 0"
    answer: B
    explanation: >
      B is correct because division by zero is undefined, so x - 3 cannot equal 0, meaning x != 3.
      A ignores the denominator restriction. C confuses domain with an inequality condition.
      D excludes 0 instead of 3.
  - id: q2
    difficulty: easy
    question: If f(x) = 2x + 1 and g(x) = x^2, what is (f o g)(3)?
    choices:
      - "A. 19"
      - "B. 49"
      - "C. 7"
      - "D. 10"
    answer: A
    explanation: >
      A is correct because g(3) = 3^2 = 9, then f(9) = 2(9) + 1 = 19.
      B squares the whole sum instead of applying g first. C computes f(3) = 7 and stops.
      D computes 3^2 + 1 = 10 by dropping the factor of 2.
  - id: q3
    difficulty: medium
    question: Which statement about the vertical line test is correct?
    choices:
      - "A. A graph is a function if any vertical line crosses it at least once."
      - "B. A graph is a function if no vertical line crosses it more than once."
      - "C. A graph is a function if no horizontal line crosses it more than once."
      - "D. The vertical line test only applies to linear equations."
    answer: B
    explanation: >
      B is correct because a single input x must correspond to at most one output y.
      A reverses the condition and would allow multiple outputs for one input.
      C describes the horizontal line test for one-to-one functions, not functions in general.
      D is false because the test applies to all functions.
  - id: q4
    difficulty: medium
    question: What are the domain and range of f(x) = sqrt(x - 4)?
    choices:
      - "A. Domain: x >= 4; Range: y >= 0"
      - "B. Domain: x >= 0; Range: y >= 4"
      - "C. Domain: x > 4; Range: y > 0"
      - "D. Domain: all real numbers; Range: y >= 0"
    answer: A
    explanation: >
      A is correct because the radicand x - 4 must be nonnegative, so x >= 4, and a principal square root is always nonnegative, so y >= 0.
      B swaps domain and range concepts. C wrongly excludes the boundary x = 4 and y = 0.
      D ignores the restriction inside the square root.
  - id: q5
    difficulty: medium
    question: If f(x) = 3x - 2, what is f(a + 1)?
    choices:
      - "A. 3a - 2"
      - "B. 3a + 1"
      - "C. 3a + 3"
      - "D. 3a - 1"
    answer: B
    explanation: >
      B is correct because f(a + 1) = 3(a + 1) - 2 = 3a + 3 - 2 = 3a + 1.
      A ignores the +1 argument. C forgets to subtract 2. D distributes 3 only to a and mishandles the constants.
  - id: q6
    difficulty: hard
    question: The graph of y = f(x) is shifted 2 units left and 3 units up. Which equation represents the new graph?
    choices:
      - "A. y = f(x - 2) + 3"
      - "B. y = f(x + 2) + 3"
      - "C. y = f(x + 2) - 3"
      - "D. y = f(x - 2) - 3"
    answer: B
    explanation: >
      B is correct because shifting left by 2 replaces x with (x + 2), and shifting up by 3 adds 3 outside the function.
      A shifts right instead of left. C shifts left but down instead of up.
      D shifts right and down.
worked_problems:
  - id: w1
    problem: If f(x) = 2x + 1 and g(x) = x^2, find (f o g)(3) step by step.
    given: "f(x) = 2x + 1, g(x) = x^2"
    required: "(f o g)(3)"
    steps:
      - "Write the composition definition: (f o g)(3) = f(g(3))."
      - "Evaluate the inner function first: g(3) = 3^2 = 9."
      - "Substitute 9 into f: f(9) = 2(9) + 1."
      - "Simplify: 18 + 1 = 19."
    answer: "19"
    common_mistakes: >
      Computing f(3) first and then applying g reverses the order. Composition always works inside-out.
  - id: w2
    problem: Find the domain of f(x) = (x + 2) / (x^2 - 9).
    given: "f(x) = (x + 2) / (x^2 - 9)"
    required: "The set of all real x for which f(x) is defined"
    steps:
      - "A rational function is undefined where its denominator equals zero."
      - "Set the denominator to zero: x^2 - 9 = 0."
      - "Factor: (x - 3)(x + 3) = 0."
      - "Solve: x = 3 or x = -3."
      - "Exclude these values from the real numbers."
    answer: "All real numbers except x = 3 and x = -3"
    common_mistakes: >
      Setting only the numerator to zero or excluding x = 9 instead of taking the square roots of 9.
---

## Overview

Functions are the central language of college algebra, calculus, engineering economy, and operations research. Every model you build later—cost as a function of units produced, demand as a function of price, or probability as a function of time—depends on understanding what a function is, where it is valid, and how it behaves when plotted. Both Industrial Engineering coursework and college entrance exams rely heavily on function notation, domain restrictions, and graph transformations.

## Key ideas

A {{Function|a relation that assigns exactly one output value to each valid input value}} is like a machine: you feed in an input from the domain, and it produces exactly one output in the range. The notation `f(x)` does not mean `f` multiplied by `x`; it means "the rule named `f` applied to the input `x`."

The {{Domain|the set of all valid input values for which a function is defined}} comes from physical and algebraic restrictions. Two common restrictions appear constantly in exams:
- **Division by zero:** the denominator of any fraction cannot equal zero.
- **Even roots of negative numbers:** inside a square root, the expression must be zero or positive.

The {{Range|the set of all resulting output values of a function}} is found by asking what outputs the rule can actually produce. For `f(x) = x^2` on all real numbers, the output can never be negative, so the range is `y >= 0`.

Graphically, the {{Vertical line test|a graphical check stating that a curve represents a function if no vertical line intersects it more than once}} verifies whether a relation is a function. If a vertical line hits a graph twice, one input produces two outputs—so the relation is not a function.

Function composition applies one rule inside another. In `(f o g)(x) = f(g(x))`, always evaluate `g` first, then feed its output into `f`. This inside-out order is one of the most frequently tested traps on entrance exams and appears directly in engineering calculations such as compound interest and unit conversions.

Graph transformations follow simple rules. Adding or subtracting inside the argument shifts horizontally in the **opposite** direction of the sign; adding or subtracting outside shifts vertically in the **same** direction. Multiplying outside stretches or compresses vertically and reflects across the x-axis when negative.

## Formulas

- **Function composition:** `(f o g)(x) = f(g(x))` — use when the output of one function becomes the input of another.
- **Difference quotient:** `(f(x + h) - f(x)) / h` — use to find the average rate of change or as the first step in computing a derivative.

## Worked examples

See `w1` in the front matter for inside-out composition and `w2` for determining the domain of a rational function by factoring the denominator.

## Quick check

Use the six quiz items above to test domain restrictions, composition order, square-root ranges, function evaluation, and graph shifts. If you miss an item, retake only the missed questions to isolate the exact concept you need to review.
