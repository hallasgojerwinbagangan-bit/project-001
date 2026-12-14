---
id: physics-newtons-laws-fbd
subject: Physics
title: Newton's Laws and Free-Body Diagrams
summary: Construct free-body diagrams, apply Newton's three laws of motion, and solve for net force, acceleration, normal force, tension, and kinetic friction in one- and two-dimensional systems.
objectives:
  - Draw accurate free-body diagrams showing all forces acting on an isolated object.
  - Apply F_net = m*a in both horizontal and vertical directions.
  - Compute kinetic friction and solve connected-mass and vertical-motion force problems.
prerequisites:
  - physics-units-vectors-kinematics
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Newton's second law
    expr: "F_net = m * a"
    when: Use to relate the vector sum of all forces on an object to its mass and acceleration.
  - name: Weight
    expr: "W = m * g"
    when: Use to find the gravitational force on an object near Earth's surface (g ≈ 9.8 m/s^2).
  - name: Kinetic friction force
    expr: "f_k = mu_k * N"
    when: Use when an object slides across a surface with normal force N and coefficient of kinetic friction mu_k.
  - name: Normal force on a horizontal surface with vertical acceleration
    expr: "N = m * (g + a_y)"
    when: Use for an object in an elevator or lift accelerating vertically (a_y positive upward).
key_terms:
  - term: Inertia
    definition: The tendency of an object to resist changes in its state of motion, measured by its mass.
  - term: Net force
    definition: The vector sum of all individual forces acting on an object.
  - term: Normal force
    definition: The perpendicular contact force exerted by a surface supporting an object.
  - term: Kinetic friction
    definition: The opposing force that acts when two surfaces slide past one another, proportional to the normal force.
quiz:
  - id: q1
    difficulty: easy
    question: A 5.0 kg crate experiences a net horizontal force of 20 N. What is its acceleration?
    choices:
      - "A. 100 m/s^2"
      - "B. 4.0 m/s^2"
      - "C. 0.25 m/s^2"
      - "D. 25 m/s^2"
    answer: B
    explanation: >
      B is correct because Newton's second law gives a = F_net / m = 20 N / 5.0 kg = 4.0 m/s^2.
      A multiplies force by mass instead of dividing. C inverts the division (m / F).
      D adds force and mass instead of dividing.
  - id: q2
    difficulty: easy
    question: A 10 kg box rests on a level horizontal floor. What is the normal force exerted by the floor on the box? (Use g = 9.8 m/s^2.)
    choices:
      - "A. 10 N"
      - "B. 98 N"
      - "C. 9.8 N"
      - "D. 0 N"
    answer: B
    explanation: >
      B is correct because vertical equilibrium gives N = W = mg = 10 * 9.8 = 98 N.
      A confuses mass with force. C forgets to multiply by 10 kg.
      D wrongly assumes no normal force when the box is at rest.
  - id: q3
    difficulty: medium
    question: A worker pulls a 20 kg crate across a horizontal floor at constant velocity with a horizontal force of 50 N. What is the coefficient of kinetic friction? (Use g = 10 m/s^2.)
    choices:
      - "A. 0.25"
      - "B. 0.40"
      - "C. 2.50"
      - "D. 0.50"
    answer: A
    explanation: >
      A is correct because constant velocity means F_net = 0, so f_k = 50 N; the normal force is N = mg = 200 N; therefore mu_k = f_k / N = 50 / 200 = 0.25.
      B divides 80 by 200 or miscalculates weight. C inverts the ratio (N / f_k = 4, not 2.5).
      D uses 100 N as weight instead of 200 N.
  - id: q4
    difficulty: medium
    question: A 500 kg elevator accelerates upward at 2.0 m/s^2. What is the tension in the supporting cable? (Use g = 10 m/s^2.)
    choices:
      - "A. 4000 N"
      - "B. 5000 N"
      - "C. 6000 N"
      - "D. 1000 N"
    answer: C
    explanation: >
      C is correct because upward acceleration requires T - mg = ma, so T = m(g + a) = 500(10 + 2.0) = 6000 N.
      A uses g - a = 8 m/s^2, which corresponds to downward acceleration. B ignores acceleration and gives static weight only.
      D computes only the net accelerating force ma = 1000 N.
  - id: q5
    difficulty: medium
    question: Which statement best matches Newton's third law of motion?
    choices:
      - "A. An object at rest stays at rest unless acted on by a net force."
      - "B. Force equals mass times acceleration."
      - "C. For every action force, there is an equal and opposite reaction force acting on a different object."
      - "D. Friction always opposes motion and reduces acceleration."
    answer: C
    explanation: >
      C is correct because action-reaction pairs are equal in magnitude, opposite in direction, and act on two different objects.
      A is Newton's first law. B is Newton's second law.
      D is an application observation, not Newton's third law.
  - id: q6
    difficulty: hard
    question: Two blocks of mass 5 kg and 3 kg are connected by a light string on a frictionless horizontal table. A horizontal force of 16 N pulls the 5 kg block to the right. What is the tension in the string between them?
    choices:
      - "A. 16 N"
      - "B. 10 N"
      - "C. 6 N"
      - "D. 2 N"
    answer: C
    explanation: >
      C is correct because the whole system accelerates at a = F / (m1 + m2) = 16 / 8 = 2 m/s^2; the string only accelerates the trailing 3 kg block, so T = m2 * a = 3 * 2 = 6 N.
      A assumes the full pull acts on the string. B multiplies 5 * 2 (the leading block's force requirement).
      D divides by total mass incorrectly.
worked_problems:
  - id: w1
    problem: A 20 kg crate is pulled horizontally across a factory floor by a 120 N force. If the coefficient of kinetic friction is 0.25, find the acceleration. (Use g = 9.8 m/s^2.)
    given: "m = 20 kg, F_applied = 120 N, mu_k = 0.25, g = 9.8 m/s^2"
    required: "Acceleration a of the crate"
    steps:
      - "Draw the free-body diagram: weight W = mg downward, normal force N upward, applied force 120 N right, friction f_k left."
      - "Vertical equilibrium gives N = mg = (20)(9.8) = 196 N."
      - "Compute kinetic friction: f_k = mu_k * N = 0.25 * 196 = 49 N."
      - "Compute net horizontal force: F_net = F_applied - f_k = 120 - 49 = 71 N."
      - "Apply Newton's second law: a = F_net / m = 71 / 20 = 3.55 m/s^2."
    answer: "a = 3.55 m/s^2"
    common_mistakes: >
      Forgetting to subtract friction from the applied force, or setting N = applied force instead of N = mg.
  - id: w2
    problem: A 800 kg hoist lowers a load with a downward acceleration of 2.0 m/s^2. What is the cable tension? (Use g = 9.8 m/s^2.)
    given: "m = 800 kg, a = 2.0 m/s^2 downward, g = 9.8 m/s^2"
    required: "Cable tension T"
    steps:
      - "Choose upward as positive. Downward acceleration means a_y = -2.0 m/s^2."
      - "Write Newton's second law vertically: T - mg = m * a_y."
      - "Rearrange for tension: T = m(g + a_y) = m(g - 2.0)."
      - "Substitute values: T = 800(9.8 - 2.0) = 800(7.8)."
      - "Calculate: T = 6240 N."
    answer: "T = 6240 N"
    common_mistakes: >
      Adding 2.0 to g instead of subtracting it when acceleration points downward, which would give 9440 N as if the hoist were accelerating upward.
---

## Overview

Newton's laws and free-body diagrams are the core of statics, dynamics, material handling, and rigging safety in Industrial Engineering. Any time a conveyor accelerates a load, a crane lifts equipment, or a pallet slides across a floor, force balance governs the required motor power, cable rating, or friction limit. Entrance exams test free-body setup, normal force, friction, and action-reaction pairs.

## Key ideas

{{Inertia|the tendency of an object to resist changes in its state of motion, measured by its mass}} defines Newton's first law: an object stays at rest or moves at constant velocity unless acted on by a {{Net force|the vector sum of all individual forces acting on an object}}. Constant velocity means zero net force, not zero applied force—friction or drag may balance the push.

Newton's second law is `F_net = m * a`, and it is a **vector equation**. Apply it separately along each axis:
- Along a level surface with no vertical acceleration: horizontal uses `F_net,x = m * a_x`, vertical uses `F_net,y = 0`.
- Along a vertical lift: upward acceleration adds to apparent weight; downward acceleration reduces tension or normal force.

A {{Normal force|the perpendicular contact force exerted by a surface supporting an object}} is **not automatically equal to weight**. On a level surface with no vertical acceleration, `N = mg`. In an accelerating elevator, `N = m(g + a_y)` where positive `a_y` is upward. On an incline, `N = mg cos(theta)`.

{{Kinetic friction|the opposing force that acts when two surfaces slide past one another, proportional to the normal force}} is `f_k = mu_k * N`. Static friction (`f_s <= mu_s * N`) prevents sliding up to a maximum value; once motion starts, kinetic friction acts.

Newton's third law states that forces come in pairs: if object A pushes object B with force `F`, then B pushes A with `-F`. These paired forces act on **different** objects, so they never cancel out in a single object's free-body diagram.

For connected masses (e.g., two carts linked by a cable), solve in two steps:
1. Treat the entire system as one mass `M_total` to find acceleration `a = F_external / M_total`.
2. Isolate the trailing block to find the internal tension `T = m_trailing * a`.

## Formulas

- **Newton's second law:** `F_net = m * a` — use to relate net force to acceleration along each axis.
- **Weight:** `W = m * g` — use for gravitational force near Earth's surface (`g ≈ 9.8 m/s^2`).
- **Kinetic friction:** `f_k = mu_k * N` — use for sliding friction with normal force `N`.
- **Normal force with vertical acceleration:** `N = m * (g + a_y)` — use for lifts or vertical acceleration (`a_y > 0` upward).

## Worked examples

See `w1` for a horizontal crate pull including kinetic friction, and `w2` for cable tension during downward acceleration of a hoist.

## Quick check

Use the six quiz items to test `F = ma`, static normal force, constant-velocity friction coefficient, elevator tension, Newton's third law pairing, and connected-block tension.
