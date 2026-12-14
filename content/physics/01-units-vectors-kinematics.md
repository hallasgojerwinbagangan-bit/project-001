---
id: physics-units-vectors-kinematics
subject: Physics
title: Units, Vectors, and Kinematics
summary: Apply SI unit conversion, resolve and combine 2D vectors using trigonometry, and solve constant-acceleration kinematics problems.
objectives:
  - Convert between units using factor-label dimensional analysis.
  - Resolve 2D vectors into x and y components and find resultant magnitude and direction.
  - Solve constant-acceleration motion problems using the kinematic equations.
prerequisites:
  - math-trigonometry
  - math-functions
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Vector components
    expr: "V_x = V * cos(theta), V_y = V * sin(theta)"
    when: Use to break a 2D vector into perpendicular horizontal and vertical components.
  - name: Resultant magnitude
    expr: "R = sqrt(R_x^2 + R_y^2)"
    when: Use to find the total size of a vector from its summed rectangular components.
  - name: First kinematic equation (velocity)
    expr: "v = v_0 + a * t"
    when: Use when acceleration a is constant and you know or need initial velocity, final velocity, and time.
  - name: Second kinematic equation (position)
    expr: "x = x_0 + v_0 * t + (1/2) * a * t^2"
    when: Use when acceleration is constant and you need displacement without needing final velocity.
  - name: Time-independent kinematic equation
    expr: "v^2 = v_0^2 + 2 * a * (x - x_0)"
    when: Use when time t is unknown or not requested.
key_terms:
  - term: Scalar
    definition: A physical quantity described by magnitude alone, such as mass, time, or speed.
  - term: Vector
    definition: A physical quantity with both magnitude and direction, such as displacement, velocity, or force.
  - term: Displacement
    definition: The vector change in position from initial to final point, independent of the path taken.
  - term: Constant acceleration
    definition: Motion in which velocity changes at a uniform rate over time, allowing standard kinematic equations to apply.
quiz:
  - id: q1
    difficulty: easy
    question: Convert 72 km/h into meters per second (m/s).
    choices:
      - "A. 10 m/s"
      - "B. 20 m/s"
      - "C. 25 m/s"
      - "D. 72 m/s"
    answer: B
    explanation: >
      B is correct because 1 km/h = (1000 m)/(3600 s) = 5/18 m/s, so 72 * (5/18) = 20 m/s.
      A divides by 7.2 instead of 3.6. C misapplies the conversion factor.
      D leaves the numerical value unchanged while swapping units.
  - id: q2
    difficulty: easy
    question: Which pair correctly classifies both quantities as scalars?
    choices:
      - "A. Displacement and velocity"
      - "B. Speed and mass"
      - "C. Force and acceleration"
      - "D. Velocity and time"
    answer: B
    explanation: >
      B is correct because speed and mass have magnitude only and no direction.
      A contains two vectors. C contains two vectors.
      D mixes a vector (velocity) with a scalar (time).
  - id: q3
    difficulty: medium
    question: A force vector of 50 N points at 37 degrees above the positive x-axis. Approximate its x- and y-components using cos(37) = 0.8 and sin(37) = 0.6.
    choices:
      - "A. Fx = 40 N, Fy = 30 N"
      - "B. Fx = 30 N, Fy = 40 N"
      - "C. Fx = 50 N, Fy = 0 N"
      - "D. Fx = 25 N, Fy = 25 N"
    answer: A
    explanation: >
      A is correct because Fx = F * cos(theta) = 50(0.8) = 40 N and Fy = F * sin(theta) = 50(0.6) = 30 N.
      B swaps sine and cosine. C ignores the angle direction.
      D splits the magnitude evenly without trigonometry.
  - id: q4
    difficulty: medium
    question: A car moving at 20 m/s brakes uniformly to a stop in 4 seconds. What is its acceleration?
    choices:
      - "A. 5 m/s^2"
      - "B. -5 m/s^2"
      - "C. -80 m/s^2"
      - "D. 20 m/s^2"
    answer: B
    explanation: >
      B is correct because a = (v - v_0) / t = (0 - 20) / 4 = -5 m/s^2.
      A drops the negative sign, which would mean speeding up in the positive direction.
      C multiplies instead of dividing by time. D confuses initial velocity with acceleration.
  - id: q5
    difficulty: medium
    question: An object is dropped from rest near the ground where g = 9.8 m/s^2 downward. What is its speed after 3.0 seconds in free fall (ignoring air resistance)?
    choices:
      - "A. 9.8 m/s"
      - "B. 19.6 m/s"
      - "C. 29.4 m/s"
      - "D. 44.1 m/s"
    answer: C
    explanation: >
      C is correct because v = v_0 + g*t = 0 + (9.8)(3.0) = 29.4 m/s.
      A uses only 1 second of fall. B uses 2 seconds. D is the distance fallen (0.5 * 9.8 * 3^2 = 44.1 m), not speed.
  - id: q6
    difficulty: hard
    question: A ball is thrown vertically upward with an initial speed of 20 m/s. Using g = 10 m/s^2 downward, what is its maximum height above the release point?
    choices:
      - "A. 10 m"
      - "B. 20 m"
      - "C. 40 m"
      - "D. 2 m"
    answer: B
    explanation: >
      B is correct because at maximum height v = 0, so v^2 = v_0^2 - 2g*d gives 0 = 20^2 - 2(10)d, meaning 20d = 400 and d = 20 m.
      A halves the height incorrectly. C multiplies by 2 instead of dividing.
      D confuses velocity with height.
worked_problems:
  - id: w1
    problem: A delivery drone moves 30 m East and then 40 m North. Find the magnitude and direction of its resultant displacement.
    given: "d_x = 30 m East, d_y = 40 m North"
    required: "Resultant magnitude R and angle theta from East"
    steps:
      - "Treat East as +x and North as +y. The components are R_x = 30 m and R_y = 40 m."
      - "Compute magnitude: R = sqrt(R_x^2 + R_y^2) = sqrt(30^2 + 40^2) = sqrt(900 + 1600) = sqrt(2500)."
      - "Simplify: R = 50 m."
      - "Find direction: tan(theta) = R_y / R_x = 40 / 30 = 1.333, so theta = arctan(1.333) ≈ 53.1 degrees North of East."
    answer: "50 m at 53.1 degrees North of East"
    common_mistakes: >
      Adding 30 + 40 = 70 m linearly as if the vectors pointed the same direction, or inverting the tangent ratio to get 36.9 degrees.
  - id: w2
    problem: A conveyor belt accelerates a package from rest at 3.0 m/s^2 for 4.0 seconds. Find the final velocity and the distance traveled.
    given: "v_0 = 0 m/s, a = 3.0 m/s^2, t = 4.0 s"
    required: "Final velocity v and displacement x"
    steps:
      - "Use the first kinematic equation: v = v_0 + a*t = 0 + (3.0)(4.0) = 12 m/s."
      - "Use the second kinematic equation with x_0 = 0: x = v_0*t + (1/2)*a*t^2."
      - "Substitute: x = 0 + (1/2)(3.0)(4.0)^2 = 1.5 * 16 = 24 m."
    answer: "v = 12 m/s; x = 24 m"
    common_mistakes: >
      Forgetting the 1/2 factor in the displacement equation (which gives 48 m), or using final velocity instead of initial velocity in x = v*t.
---

## Overview

Units, vectors, and kinematics establish the mathematical foundation for statics, dynamics, materials handling, and manufacturing motion studies. In Industrial Engineering, conveyor speeds, robotic arm trajectories, and facility movement analysis all rely on vector resolution and constant-acceleration equations. Entrance exams test unit conversion, component decomposition, and vertical/horizontal motion reasoning.

## Key ideas

Every physical quantity has a unit, and equations only make sense when units match. A {{Scalar|a physical quantity described by magnitude alone, such as mass, time, or speed}} requires only a number and unit. A {{Vector|a physical quantity with both magnitude and direction, such as displacement, velocity, or force}} requires magnitude plus direction. Converting units uses factor-label multiplication so unwanted units cancel; remember `1 km/h = 5/18 m/s` and `1 m/s = 3.6 km/h`.

In two dimensions, vectors are added by resolving them into perpendicular components:
- `V_x = V * cos(theta)`
- `V_y = V * sin(theta)`
Then add x-components separately from y-components, and reconstruct the resultant with `R = sqrt(R_x^2 + R_y^2)` and `theta = arctan(R_y / R_x)`. Never add magnitudes directly unless the vectors point along the exact same line.

{{Displacement|the vector change in position from initial to final point, independent of the path taken}} differs from distance traveled. Distance is a scalar path length; displacement points from start to finish.

When acceleration is {{Constant acceleration|motion in which velocity changes at a uniform rate over time, allowing standard kinematic equations to apply}}, use the five-variable set `(x, x_0, v_0, v, a, t)`:
- Omit `x`: `v = v_0 + a*t`
- Omit `v`: `x = x_0 + v_0*t + (1/2)*a*t^2`
- Omit `t`: `v^2 = v_0^2 + 2*a*(x - x_0)`

In free fall near Earth's surface, acceleration is `g = 9.8 m/s^2` downward (often approximated as `10 m/s^2` on entrance exams). Choose a sign convention first (usually upward positive), then stick to it consistently.

## Formulas

- **Vector components:** `V_x = V * cos(theta)`, `V_y = V * sin(theta)` — use to break a 2D vector into horizontal and vertical parts.
- **Resultant magnitude:** `R = sqrt(R_x^2 + R_y^2)` — use to combine perpendicular components into a single magnitude.
- **First kinematic equation:** `v = v_0 + a * t` — use when `a` is constant and `x` is not needed.
- **Second kinematic equation:** `x = x_0 + v_0 * t + (1/2) * a * t^2` — use when `v` is not needed.
- **Time-independent equation:** `v^2 = v_0^2 + 2 * a * (x - x_0)` — use when time `t` is unknown.

## Worked examples

See `w1` for a 2D right-triangle displacement using components, and `w2` for a two-step constant-acceleration conveyor problem.

## Quick check

Use the six quiz items to test km/h conversion, scalar vs. vector classification, 3-4-5 component resolution, braking deceleration, free-fall speed, and maximum-height calculation.
