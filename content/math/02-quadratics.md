---
id: math-quadratics
subject: Mathematics
title: Quadratic Equations and Inequalities
summary: Solve quadratic equations by factoring, completing the square, and the quadratic formula, and analyze the discriminant and quadratic inequalities.
objectives:
  - Solve quadratic equations using factoring, square roots, and the quadratic formula.
  - Use the discriminant to determine the number and type of real roots.
  - Solve quadratic inequalities and express solutions in interval notation.
prerequisites:
  - math-functions
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Quadratic formula
    expr: "x = (-b +/- sqrt(b^2 - 4ac)) / (2a)"
    when: Use when solving any quadratic equation ax^2 + bx + c = 0 with a != 0.
  - name: Discriminant
    expr: "D = b^2 - 4ac"
    when: Use to determine how many real roots a quadratic has before solving.
  - name: Vertex x-coordinate
    expr: "x = -b / (2a)"
    when: Use to find the line of symmetry or minimum/maximum point of a parabola.
key_terms:
  - term: Quadratic equation
    definition: An equation of the form ax^2 + bx + c = 0 where a is not zero.
  - term: Discriminant
    definition: The value b^2 - 4ac, which tells whether a quadratic has two real roots, one repeated root, or no real roots.
  - term: Parabola
    definition: The U-shaped graph of a quadratic function, opening upward when a > 0 and downward when a < 0.
  - term: Interval notation
    definition: A compact way of writing solution ranges using brackets and parentheses, such as [2, 5).
quiz:
  - id: q1
    difficulty: easy
    question: What are the roots of x^2 - 5x + 6 = 0?
    choices:
      - "A. x = 2 and x = 3"
      - "B. x = -2 and x = -3"
      - "C. x = 1 and x = 6"
      - "D. x = -1 and x = -6"
    answer: A
    explanation: >
      A is correct because x^2 - 5x + 6 factors as (x - 2)(x - 3) = 0, giving x = 2 and x = 3.
      B reverses the signs to get a middle term of +5x. C gives a middle term of -7x.
      D gives a middle term of +7x.
  - id: q2
    difficulty: easy
    question: For 2x^2 - 4x + 5 = 0, what is the value of the discriminant?
    choices:
      - "A. -24"
      - "B. 24"
      - "C. 56"
      - "D. -56"
    answer: A
    explanation: >
      A is correct because D = b^2 - 4ac = (-4)^2 - 4(2)(5) = 16 - 40 = -24.
      B drops the negative sign on the final value. C incorrectly adds 16 + 40.
      D forgets that b^2 is positive when b is negative.
  - id: q3
    difficulty: medium
    question: If the discriminant of a quadratic is zero, how many distinct real roots does it have?
    choices:
      - "A. Zero real roots"
      - "B. One repeated real root"
      - "C. Two distinct real roots"
      - "D. Infinitely many real roots"
    answer: B
    explanation: >
      B is correct because D = 0 makes the square-root term zero, leaving exactly one repeated root x = -b/(2a).
      A corresponds to D < 0. C corresponds to D > 0. D is only possible if every coefficient is zero, which is not a quadratic.
  - id: q4
    difficulty: medium
    question: What is the solution set of x^2 - 4 < 0?
    choices:
      - "A. (-2, 2)"
      - "B. [-2, 2]"
      - "C. (-infinity, -2) union (2, infinity)"
      - "D. (-infinity, 2)"
    answer: A
    explanation: >
      A is correct because x^2 - 4 < 0 means (x - 2)(x + 2) < 0, which holds strictly between the roots -2 and 2, using open intervals.
      B includes the endpoints where the expression equals 0, violating the strict inequality.
      C is the region where x^2 - 4 > 0. D includes values like -3, where (-3)^2 - 4 = 5 > 0.
  - id: q5
    difficulty: medium
    question: What is the vertex of the parabola y = x^2 - 6x + 5?
    choices:
      - "A. (3, -4)"
      - "B. (-3, -4)"
      - "C. (3, 4)"
      - "D. (6, 5)"
    answer: A
    explanation: >
      A is correct because x = -b/(2a) = 6/2 = 3, and substituting gives y = 9 - 18 + 5 = -4.
      B uses the wrong sign for the x-coordinate. C adds instead of subtracting when evaluating y.
      D uses -b/a instead of -b/(2a).
  - id: q6
    difficulty: hard
    question: Solve 2x^2 + x - 6 = 0.
    choices:
      - "A. x = 3/2 and x = -2"
      - "B. x = -3/2 and x = 2"
      - "C. x = 3 and x = -1"
      - "D. x = 2/3 and x = -2"
    answer: A
    explanation: >
      A is correct because factoring gives (2x - 3)(x + 2) = 0, so x = 3/2 or x = -2.
      B swaps signs in both factors. C satisfies neither product check.
      D puts 2 in the numerator instead of the denominator of the 3/2 root.
worked_problems:
  - id: w1
    problem: Solve 2x^2 - 3x - 5 = 0 using the quadratic formula.
    given: "a = 2, b = -3, c = -5"
    required: "The real roots of the equation"
    steps:
      - "Write the quadratic formula: x = (-b +/- sqrt(b^2 - 4ac)) / (2a)."
      - "Substitute coefficients: x = (3 +/- sqrt((-3)^2 - 4(2)(-5))) / (2*2)."
      - "Simplify the discriminant: 9 + 40 = 49, so sqrt(49) = 7."
      - "Compute both roots: x = (3 + 7)/4 = 10/4 = 5/2, and x = (3 - 7)/4 = -4/4 = -1."
    answer: "x = 5/2 and x = -1"
    common_mistakes: >
      Dropping the negative sign in -b or mishandling double negatives inside the discriminant, especially with c < 0.
  - id: w2
    problem: Solve x^2 - x - 6 >= 0 and write the answer in interval notation.
    given: "x^2 - x - 6 >= 0"
    required: "Solution set in interval notation"
    steps:
      - "Factor the quadratic: (x - 3)(x + 2) >= 0."
      - "Identify critical points: x = 3 and x = -2."
      - "Test intervals: for x < -2, product is positive; between -2 and 3, product is negative; for x > 3, product is positive."
      - "Include the endpoints because the inequality is greater than or equal to zero."
    answer: "(-infinity, -2] union [3, infinity)"
    common_mistakes: >
      Using open intervals when the inequality is non-strict (>= or <=), or reversing the sign rule without testing intervals.
---

## Overview

Quadratic equations appear throughout engineering economy, optimization, kinematics, and entrance-exam algebra. Recognizing the discriminant saves time by revealing root behavior before full calculation, while factoring and the quadratic formula cover nearly every algebraic case. Quadratic inequalities connect the same algebra to interval reasoning and parabolic sign analysis.

## Key ideas

A {{Quadratic equation|an equation of the form ax^2 + bx + c = 0 where a is not zero}} has degree two and at most two real roots. Factoring works fastest when integer factors are easy to spot. Completing the square rewrites the expression into vertex form and reveals the maximum or minimum directly.

The {{Discriminant|the value b^2 - 4ac, which tells whether a quadratic has two real roots, one repeated root, or no real roots}} determines the root type immediately:
- `D > 0`: two distinct real roots
- `D = 0`: one repeated real root
- `D < 0`: no real roots (two complex conjugate roots)

The graph of a quadratic is a {{Parabola|the U-shaped graph of a quadratic function, opening upward when a > 0 and downward when a < 0}}. Its vertex sits at `x = -b / (2a)`. When `a > 0`, the vertex is the minimum; when `a < 0`, the vertex is the maximum.

For quadratic inequalities, factor to get critical points, split the number line into intervals, test one value per interval, and write the result in {{Interval notation|a compact way of writing solution ranges using brackets and parentheses, such as [2, 5)}}. Use square brackets when the inequality is non-strict (`>=` or `<=`) and parentheses when it is strict (`>` or `<`).

## Formulas

- **Quadratic formula:** `x = (-b +/- sqrt(b^2 - 4ac)) / (2a)` — use for any quadratic equation.
- **Discriminant:** `D = b^2 - 4ac` — use to classify roots without fully solving.
- **Vertex x-coordinate:** `x = -b / (2a)` — use to locate the axis of symmetry and extreme value of a parabola.

## Worked examples

See `w1` in the front matter for solving with the quadratic formula when `c < 0`, and `w2` for solving a non-strict quadratic inequality with interval testing.

## Quick check

Complete the six quiz items to test factoring, discriminant classification, vertex computation, strict inequalities, and signed quadratic solving. Retake only missed items if any concept is shaky.
