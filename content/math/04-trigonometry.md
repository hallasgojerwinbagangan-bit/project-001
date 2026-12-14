---
id: math-trigonometry
subject: Mathematics
title: Trigonometry - Right Triangles and Identities
summary: Apply right-triangle trigonometric ratios, special triangle values, and core Pythagorean and co-function identities to solve geometric and physical problems.
objectives:
  - Use SOH-CAH-TOA ratios to find missing sides and angles in right triangles.
  - Recall exact trigonometric values for 30, 45, and 60 degrees.
  - Apply the Pythagorean identity and complementary-angle identities to simplify expressions.
prerequisites:
  - math-functions
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Tangent ratio
    expr: "tan(theta) = opposite / adjacent = sin(theta) / cos(theta)"
    when: Use to relate opposite and adjacent legs or to compute slope angles.
  - name: Pythagorean identity
    expr: "sin^2(theta) + cos^2(theta) = 1"
    when: Use to find cosine from sine (or vice versa) and to simplify trigonometric expressions.
  - name: Complementary angle identity
    expr: "sin(90 - theta) = cos(theta)"
    when: Use in right triangles or whenever angles are complementary.
key_terms:
  - term: Hypotenuse
    definition: The longest side of a right triangle, located opposite the 90-degree angle.
  - term: SOH-CAH-TOA
    definition: "The mnemonic for right-triangle ratios: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent."
  - term: Pythagorean identity
    definition: The fundamental equation sin^2(theta) + cos^2(theta) = 1 that holds for every angle theta.
  - term: Angle of elevation
    definition: The angle measured upward from the horizontal line of sight to an object above.
quiz:
  - id: q1
    difficulty: easy
    question: In a right triangle, the side opposite angle theta is 3 and the adjacent side is 4. What is sin(theta) if the hypotenuse is 5?
    choices:
      - "A. 3/5"
      - "B. 4/5"
      - "C. 3/4"
      - "D. 5/3"
    answer: A
    explanation: >
      A is correct because sin(theta) = opposite / hypotenuse = 3/5.
      B is cos(theta) = adjacent / hypotenuse. C is tan(theta) = opposite / adjacent.
      D is the reciprocal of sin(theta), which is cosecant, not sine.
  - id: q2
    difficulty: easy
    question: What is the exact value of sin(30 degrees)?
    choices:
      - "A. 1/2"
      - "B. sqrt(2)/2"
      - "C. sqrt(3)/2"
      - "D. 1"
    answer: A
    explanation: >
      A is correct because sin(30) = 1/2 in a 30-60-90 triangle.
      B is sin(45). C is sin(60). D is sin(90).
  - id: q3
    difficulty: medium
    question: If sin(theta) = 3/5 and theta is acute, what is cos(theta)?
    choices:
      - "A. 4/5"
      - "B. 3/4"
      - "C. 2/5"
      - "D. 5/4"
    answer: A
    explanation: >
      A is correct because sin^2(theta) + cos^2(theta) = 1 gives (9/25) + cos^2(theta) = 1, so cos^2(theta) = 16/25 and cos(theta) = 4/5 since theta is acute.
      B computes tan(theta) = (3/5)/(4/5) = 3/4. C subtracts 3/5 from 1 linearly instead of using squares.
      D exceeds 1, which is impossible for cosine.
  - id: q4
    difficulty: medium
    question: Simplify (1 - cos^2(theta)) / sin(theta) for sin(theta) != 0.
    choices:
      - "A. sin(theta)"
      - "B. cos(theta)"
      - "C. tan(theta)"
      - "D. 1"
    answer: A
    explanation: >
      A is correct because 1 - cos^2(theta) = sin^2(theta) by the Pythagorean identity, and sin^2(theta)/sin(theta) = sin(theta).
      B confuses the rearrangement of the identity. C forgets to divide by sin(theta).
      D assumes the numerator and denominator are identical.
  - id: q5
    difficulty: medium
    question: A 30-60-90 right triangle has a hypotenuse of 10. What is the length of the side opposite the 30-degree angle?
    choices:
      - "A. 5"
      - "B. 5*sqrt(3)"
      - "C. 10*sqrt(3)"
      - "D. 10"
    answer: A
    explanation: >
      A is correct because in a 30-60-90 triangle, the side opposite 30 degrees is half the hypotenuse: 10/2 = 5.
      B is the side opposite 60 degrees (5*sqrt(3)). C wrongly multiplies by sqrt(3).
      D is the hypotenuse itself.
  - id: q6
    difficulty: hard
    question: From a point 20 meters from the base of a vertical pole, the angle of elevation to the top of the pole is 45 degrees. How tall is the pole?
    choices:
      - "A. 20 meters"
      - "B. 10 meters"
      - "C. 20*sqrt(2) meters"
      - "D. 20*sqrt(3) meters"
    answer: A
    explanation: >
      A is correct because tan(45) = opposite / adjacent = height / 20, and tan(45) = 1, so height = 20 meters.
      B wrongly halves the distance. C multiplies by sqrt(2) as if it were a 45-45-90 hypotenuse relation.
      D confuses tan(45) with tan(60).
worked_problems:
  - id: w1
    problem: Given sin(theta) = 5/13 and theta is in Quadrant I, find cos(theta) and tan(theta).
    given: "sin(theta) = 5/13, theta in Quadrant I"
    required: "cos(theta) and tan(theta)"
    steps:
      - "Apply the Pythagorean identity: sin^2(theta) + cos^2(theta) = 1."
      - "Substitute sin(theta): (5/13)^2 + cos^2(theta) = 1, so 25/169 + cos^2(theta) = 1."
      - "Subtract: cos^2(theta) = 144/169."
      - "Take the positive square root because theta is in Quadrant I: cos(theta) = 12/13."
      - "Compute tan(theta) = sin(theta) / cos(theta) = (5/13) / (12/13) = 5/12."
    answer: "cos(theta) = 12/13, tan(theta) = 5/12"
    common_mistakes: >
      Forgetting the sign restriction from the quadrant, or taking the square root of the denominator incorrectly (e.g., writing 12/13 as 144/169).
  - id: w2
    problem: A 12-meter ladder leans against a vertical wall, making a 60-degree angle with the ground. How high up the wall does the ladder reach?
    given: "Ladder length = 12 m, angle with ground = 60 degrees"
    required: "Height reached on the wall"
    steps:
      - "The ladder is the hypotenuse and the wall height is opposite the 60-degree angle."
      - "Use sine: sin(60) = opposite / hypotenuse = h / 12."
      - "Substitute the exact value sin(60) = sqrt(3)/2: sqrt(3)/2 = h / 12."
      - "Multiply both sides by 12: h = 12*sqrt(3)/2 = 6*sqrt(3) meters."
    answer: "6*sqrt(3) meters (approximately 10.39 m)"
    common_mistakes: >
      Using cosine instead of sine, which gives the distance from the wall rather than the height, or using sin(60) = 1/2 (which is sin(30)).
---

## Overview

Trigonometry connects angles to side lengths and is heavily used in statics, kinematics, surveying, and college entrance exams. Right-triangle ratios solve most practical elevation and force-component problems, while exact values for 30, 45, and 60 degrees allow fast calculation without a calculator. The Pythagorean identity is the main algebraic bridge between sine, cosine, and tangent.

## Key ideas

Every right triangle has one {{Hypotenuse|the longest side of a right triangle, located opposite the 90-degree angle}}. Relative to a chosen acute angle `theta`, the other two sides are the **opposite** side and the **adjacent** side. The ratios are summarized by {{SOH-CAH-TOA|the mnemonic for right-triangle ratios: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent}}:
- `sin(theta) = opposite / hypotenuse`
- `cos(theta) = adjacent / hypotenuse`
- `tan(theta) = opposite / adjacent`

When a problem mentions an {{Angle of elevation|the angle measured upward from the horizontal line of sight to an object above}}, sketch the right triangle with the horizontal distance as the adjacent side and the vertical height as the opposite side.

The {{Pythagorean identity|the fundamental equation sin^2(theta) + cos^2(theta) = 1 that holds for every angle theta}} comes directly from the Pythagorean theorem on a unit circle. It allows you to find `cos(theta)` from `sin(theta)` or simplify expressions like `1 - cos^2(theta) = sin^2(theta)`. Remember to check the quadrant when taking a square root, since trigonometric values can be positive or negative outside Quadrant I.

Exact values you should memorize:
- `sin(30) = cos(60) = 1/2`
- `sin(45) = cos(45) = sqrt(2)/2`
- `sin(60) = cos(30) = sqrt(3)/2`
- `tan(45) = 1`

Complementary angles in a right triangle satisfy `sin(90 - theta) = cos(theta)`. This is why the side opposite 30 degrees equals the side adjacent to 60 degrees in the same triangle.

## Formulas

- **Tangent ratio:** `tan(theta) = opposite / adjacent = sin(theta) / cos(theta)` — use to relate opposite and adjacent legs or to compute slope angles.
- **Pythagorean identity:** `sin^2(theta) + cos^2(theta) = 1` — use to find cosine from sine (or vice versa) and to simplify trigonometric expressions.
- **Complementary angle identity:** `sin(90 - theta) = cos(theta)` — use in right triangles or whenever angles are complementary.

## Worked examples

See `w1` for recovering cosine and tangent from a known sine using the Pythagorean identity, and `w2` for a ladder elevation problem using exact 60-degree values.

## Quick check

Use the six quiz items to test SOH-CAH-TOA selection, exact special-angle values, Pythagorean identity simplification, 30-60-90 ratios, and angle-of-elevation setup.
