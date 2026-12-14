---
id: math-systems-linear
subject: Mathematics
title: Systems of Linear Equations
summary: Solve systems of two and three linear equations using substitution, elimination, and matrix methods, and interpret consistency and dependence.
objectives:
  - Solve 2x2 systems using substitution and elimination.
  - Classify a system as consistent, inconsistent, or dependent using determinant and row behavior.
  - Translate word problems into systems and interpret the solution graphically.
prerequisites:
  - math-functions
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Determinant of a 2x2 system
    expr: "D = a1*b2 - a2*b1"
    when: Use to classify a 2x2 system quickly; D = 0 means the lines are parallel or coincident.
  - name: Cramer's rule for x
    expr: "x = (c1*b2 - c2*b1) / D"
    when: Use to solve a 2x2 system when the determinant D is nonzero.
  - name: Cramer's rule for y
    expr: "y = (a1*c2 - a2*c1) / D"
    when: Use to solve a 2x2 system after confirming D is nonzero.
key_terms:
  - term: System of linear equations
    definition: A set of two or more linear equations involving the same variables.
  - term: Consistent system
    definition: A system that has at least one solution.
  - term: Inconsistent system
    definition: A system with no solution, usually represented by parallel lines.
  - term: Dependent system
    definition: A consistent system with infinitely many solutions, where equations represent the same line.
quiz:
  - id: q1
    difficulty: easy
    question: Solve the system x + y = 7 and x - y = 1.
    choices:
      - "A. x = 4, y = 3"
      - "B. x = 3, y = 4"
      - "C. x = 5, y = 2"
      - "D. x = 6, y = 1"
    answer: A
    explanation: >
      A is correct because adding the equations gives 2x = 8, so x = 4, and substituting gives y = 3.
      B swaps x and y and fails the second equation. C gives x - y = 3 instead of 1.
      D gives x - y = 5 instead of 1.
  - id: q2
    difficulty: easy
    question: What does it mean if the determinant D of a 2x2 linear system equals zero?
    choices:
      - "A. The system has exactly one unique solution."
      - "B. The system has no solution or infinitely many solutions."
      - "C. The system always has infinitely many solutions."
      - "D. The system cannot be written in matrix form."
    answer: B
    explanation: >
      B is correct because D = 0 means the coefficient rows are proportional, so the lines are either parallel (inconsistent) or identical (dependent).
      A requires D != 0. C is wrong because D = 0 can also mean parallel distinct lines with no solution.
      D is false because matrix form still exists.
  - id: q3
    difficulty: medium
    question: Solve 2x + 3y = 12 and x - y = 1.
    choices:
      - "A. x = 3, y = 2"
      - "B. x = 2, y = 3"
      - "C. x = 4, y = 4/3"
      - "D. x = 3, y = 3"
    answer: A
    explanation: >
      A is correct because from the second equation x = y + 1; substituting gives 2(y + 1) + 3y = 12, so 5y = 10, y = 2, x = 3.
      B fails the second equation. C fails the first equation. D gives 2(3) + 3(3) = 15, not 12.
  - id: q4
    difficulty: medium
    question: Classify the system y = 2x + 1 and y = 2x - 3.
    choices:
      - "A. Consistent and independent"
      - "B. Consistent and dependent"
      - "C. Inconsistent"
      - "D. Quadratic"
    answer: C
    explanation: >
      C is correct because both lines have the same slope (2) but different y-intercepts, so they are parallel and never intersect.
      A requires a unique intersection. B requires identical lines. D misclassifies the system.
  - id: q5
    difficulty: medium
    question: A system has infinitely many solutions. Which statement must be true?
    choices:
      - "A. The equations represent distinct parallel lines."
      - "B. The equations represent the same line (or planes that coincide)."
      - "C. The determinant must be nonzero."
      - "D. The system has exactly one point of intersection."
    answer: B
    explanation: >
      B is correct because infinitely many solutions occur when the equations are dependent and describe the same geometric set.
      A describes an inconsistent system. C contradicts dependence. D describes an independent consistent system.
  - id: q6
    difficulty: hard
    question: Tickets cost 50 pesos for students and 80 pesos for adults. A group of 10 people pays 620 pesos. How many students and adults are there?
    choices:
      - "A. 6 students, 4 adults"
      - "B. 4 students, 6 adults"
      - "C. 5 students, 5 adults"
      - "D. 7 students, 3 adults"
    answer: A
    explanation: >
      A is correct because s + a = 10 and 50s + 80a = 620; substituting s = 10 - a gives 500 - 50a + 80a = 620, so 30a = 120, a = 4, s = 6.
      B gives 4(50) + 6(80) = 680. C gives 650. D gives 590.
worked_problems:
  - id: w1
    problem: Solve the system 3x + 2y = 16 and 2x - y = 6 by elimination.
    given: "3x + 2y = 16; 2x - y = 6"
    required: "Values of x and y"
    steps:
      - "Multiply the second equation by 2 so the y-coefficients are opposites: 4x - 2y = 12."
      - "Add to the first equation: (3x + 4x) + (2y - 2y) = 16 + 12, giving 7x = 28."
      - "Solve for x: x = 4."
      - "Substitute into 2x - y = 6: 8 - y = 6, so y = 2."
    answer: "x = 4, y = 2"
    common_mistakes: >
      Forgetting to multiply the right-hand side as well, or subtracting instead of adding when aligning opposite coefficients.
  - id: w2
    problem: Determine whether x + 2y = 4 and 3x + 6y = 12 has one, zero, or infinitely many solutions.
    given: "x + 2y = 4; 3x + 6y = 12"
    required: "Classification and solution behavior"
    steps:
      - "Notice the second equation is 3 times the first: 3(x + 2y) = 3(4) gives 3x + 6y = 12."
      - "Compute the determinant: D = (1)(6) - (3)(2) = 6 - 6 = 0."
      - "Because the equations are proportional, they represent the same line."
      - "A single line contains infinitely many points."
    answer: "Infinitely many solutions (dependent system)"
    common_mistakes: >
      Stopping at D = 0 and immediately declaring 'no solution' without checking whether the equations are proportional or parallel distinct lines.
---

## Overview

Systems of linear equations are the foundation of operations research, engineering economy break-even analysis, circuit equations, and mixture problems. In Industrial Engineering, most linear programming models begin as systems of linear constraints, and solving them accurately is a prerequisite for optimization. Entrance exams test both direct solving and word-problem translation.

## Key ideas

A {{System of linear equations|a set of two or more linear equations involving the same variables}} can be solved by substitution, elimination, or matrix methods. Substitution works well when one variable is already isolated or easy to isolate. Elimination works well when coefficients can be aligned quickly.

A {{Consistent system|a system that has at least one solution}} has either exactly one solution (independent lines intersecting at a single point) or infinitely many solutions (dependent lines that coincide). An {{Inconsistent system|a system with no solution, usually represented by parallel lines}} has parallel distinct lines.

The discriminant equivalent for a 2x2 system is the determinant `D = a1*b2 - a2*b1`. If `D != 0`, the system has exactly one solution. If `D = 0`, the lines are proportional in slope and you must check whether the full equations are proportional:
- If both coefficients and constants are proportional, the system is dependent (infinitely many solutions).
- If slopes match but constants do not, the system is inconsistent (no solution).

Cramer's rule provides a systematic formula once `D != 0`, and generalizes cleanly to larger systems in operations research. Always verify the final pair in **both** original equations to catch sign errors early.

## Formulas

- **Determinant:** `D = a1*b2 - a2*b1` — use to classify a 2x2 system before solving.
- **Cramer's rule for x:** `x = (c1*b2 - c2*b1) / D` — use when `D != 0`.
- **Cramer's rule for y:** `y = (a1*c2 - a2*c1) / D` — use when `D != 0`.

## Worked examples

See `w1` for solving with elimination and `w2` for classifying a dependent system without stopping early at `D = 0`.

## Quick check

Use the six quiz items to test elimination, determinant interpretation, word-problem translation, and parallel vs. coincident classification.
