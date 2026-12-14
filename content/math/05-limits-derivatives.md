---
id: math-limits-derivatives
subject: Mathematics
title: Limits and Introduction to Derivatives
summary: Evaluate basic limits, recognize indeterminate forms, and compute derivatives using the limit definition and power rule to interpret rates of change.
objectives:
  - Evaluate limits of polynomials, rational functions, and factored expressions.
  - Resolve 0/0 indeterminate forms using factoring or cancellation.
  - Compute basic derivatives using the limit definition and power rule and interpret them as instantaneous rate of change.
prerequisites:
  - math-functions
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Limit definition of derivative
    expr: "f'(x) = lim_(h->0) (f(x + h) - f(x)) / h"
    when: Use to find the instantaneous rate of change or prove derivative rules from first principles.
  - name: Power rule
    expr: "d/dx [x^n] = n * x^(n - 1)"
    when: Use to differentiate any term of the form x raised to a constant power n.
  - name: Tangent line slope
    expr: "m = f'(a)"
    when: Use to find the slope of the tangent line to y = f(x) at x = a.
key_terms:
  - term: Limit
    definition: The value a function approaches as the input approaches a specified point, even if the function is undefined at that exact point.
  - term: Indeterminate form
    definition: An expression such as 0/0 that does not determine a limit directly and requires algebraic simplification.
  - term: Derivative
    definition: The instantaneous rate of change of a function with respect to its variable, equal to the slope of the tangent line.
  - term: Tangent line
    definition: A straight line touching a curve at a single point with the same slope as the curve at that point.
quiz:
  - id: q1
    difficulty: easy
    question: What is lim_(x -> 2) (3x^2 - 4x + 1)?
    choices:
      - "A. 5"
      - "B. 4"
      - "C. 9"
      - "D. 12"
    answer: A
    explanation: >
      A is correct because polynomials are continuous, so direct substitution gives 3(2)^2 - 4(2) + 1 = 12 - 8 + 1 = 5.
      B subtracts wrong terms. C squares 3x instead of x. D forgets to subtract 4x.
  - id: q2
    difficulty: easy
    question: What is the derivative of f(x) = x^4?
    choices:
      - "A. 4x^3"
      - "B. x^3"
      - "C. 4x^4"
      - "D. 3x^4"
    answer: A
    explanation: >
      A is correct by the power rule: bring down 4 and subtract 1 from the exponent to get 4x^3.
      B drops the coefficient 4. C forgets to reduce the exponent. D reduces the coefficient instead of the exponent.
  - id: q3
    difficulty: medium
    question: Evaluate lim_(x -> 3) (x^2 - 9) / (x - 3).
    choices:
      - "A. 0"
      - "B. 6"
      - "C. 3"
      - "D. Does not exist"
    answer: B
    explanation: >
      B is correct because direct substitution gives 0/0, so factor the numerator: (x - 3)(x + 3)/(x - 3), cancel (x - 3) for x != 3, and substitute x = 3 into x + 3 to get 6.
      A stops at the 0/0 form. C subtracts 3 from 9 incorrectly.
      D is wrong because the limit exists even though the function is undefined at x = 3.
  - id: q4
    difficulty: medium
    question: What is the slope of the tangent line to y = 2x^2 + 3x at x = 1?
    choices:
      - "A. 7"
      - "B. 5"
      - "C. 4"
      - "D. 10"
    answer: A
    explanation: >
      A is correct because y' = 4x + 3, and substituting x = 1 gives 4(1) + 3 = 7.
      B finds the y-value 2(1)^2 + 3(1) = 5 instead of the slope. C differentiates 3x as 1x.
      D multiplies by 2 again after differentiating.
  - id: q5
    difficulty: medium
    question: Using the limit definition, what is f'(x) for f(x) = 5x + 2?
    choices:
      - "A. 5"
      - "B. 5x"
      - "C. 2"
      - "D. 0"
    answer: A
    explanation: >
      A is correct because [f(x + h) - f(x)]/h = [5(x + h) + 2 - (5x + 2)]/h = 5h/h = 5, and the limit as h -> 0 is 5.
      B keeps the variable in the derivative of a linear function. C differentiates the constant term instead of the x-term.
      D treats the whole function as constant.
  - id: q6
    difficulty: hard
    question: If the cost of producing x units is C(x) = 0.5x^2 + 10x + 200, what is the marginal cost when x = 20?
    choices:
      - "A. 30"
      - "B. 20"
      - "C. 10"
      - "D. 600"
    answer: A
    explanation: >
      A is correct because marginal cost is C'(x) = x + 10, and at x = 20 this gives 20 + 10 = 30.
      B forgets to add the +10 from differentiating 10x. C differentiates only the 10x term.
      D computes total cost C(20) = 200 + 200 + 200 = 600 instead of marginal cost.
worked_problems:
  - id: w1
    problem: Evaluate lim_(x -> 4) (x^2 - 16) / (x - 4).
    given: "Rational expression (x^2 - 16) / (x - 4) as x approaches 4"
    required: "The value of the limit"
    steps:
      - "Try direct substitution: (4^2 - 16) / (4 - 4) = 0/0, an indeterminate form."
      - "Factor the numerator as a difference of squares: x^2 - 16 = (x - 4)(x + 4)."
      - "Cancel the common factor (x - 4) for x != 4 to get x + 4."
      - "Substitute x = 4 into the simplified expression: 4 + 4 = 8."
    answer: "8"
    common_mistakes: >
      Concluding the limit does not exist because of 0/0, or cancelling only part of the numerator instead of factoring first.
  - id: w2
    problem: Find the derivative of f(x) = 3x^2 - 4x + 7 and evaluate it at x = 2.
    given: "f(x) = 3x^2 - 4x + 7, x = 2"
    required: "f'(x) and f'(2)"
    steps:
      - "Differentiate each term using the power rule: d/dx(3x^2) = 6x, d/dx(-4x) = -4, d/dx(7) = 0."
      - "Combine: f'(x) = 6x - 4."
      - "Substitute x = 2: f'(2) = 6(2) - 4."
      - "Simplify: 12 - 4 = 8."
    answer: "f'(x) = 6x - 4, and f'(2) = 8"
    common_mistakes: >
      Failing to differentiate the constant 7 to zero, or plugging x = 2 into the original function instead of the derivative.
---

## Overview

Limits and derivatives formalize rates of change and are essential for optimization, cost analysis, and kinematics in Industrial Engineering. Marginal cost, marginal revenue, velocity, and acceleration are all derivatives. Entrance exams test basic limit evaluation, removing 0/0 indeterminate forms, and applying the power rule.

## Key ideas

A {{Limit|the value a function approaches as the input approaches a specified point, even if the function is undefined at that exact point}} describes behavior near a point rather than at the point itself. For continuous functions such as polynomials, direct substitution works immediately. When substitution produces an {{Indeterminate form|an expression such as 0/0 that does not determine a limit directly and requires algebraic simplification}}, factor and cancel, combine fractions, or simplify before substituting.

The {{Derivative|the instantaneous rate of change of a function with respect to its variable, equal to the slope of the tangent line}} is defined by `f'(x) = lim_(h->0) (f(x + h) - f(x)) / h`. For powers of x, the power rule gives `d/dx(x^n) = n * x^(n-1)` directly. Constants differentiate to zero, and constant multiples stay out front.

Geometrically, `f'(a)` is the slope of the {{Tangent line|a straight line touching a curve at a single point with the same slope as the curve at that point}} at `x = a`. In applied problems, this slope translates directly: marginal cost is the derivative of total cost, velocity is the derivative of position, and acceleration is the derivative of velocity.

## Formulas

- **Limit definition of derivative:** `f'(x) = lim_(h->0) (f(x + h) - f(x)) / h` — use to find instantaneous rate of change or prove differentiation rules.
- **Power rule:** `d/dx [x^n] = n * x^(n - 1)` — use to differentiate any term of the form x^n.
- **Tangent line slope:** `m = f'(a)` — use to find the slope of the tangent at x = a.

## Worked examples

See `w1` for resolving a 0/0 indeterminate limit by factoring and cancelling, and `w2` for differentiating a polynomial and evaluating its slope at a point.

## Quick check

Use the six quiz items to test direct-substitution limits, power-rule differentiation, factoring out 0/0, tangent slopes, limit-definition reasoning, and marginal cost interpretation.
