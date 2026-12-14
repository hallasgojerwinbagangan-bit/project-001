---
id: physics-torque-rotation
subject: Physics
title: Torque and Basic Rotational Motion
summary: Compute torque from force, lever arm, and angle, apply static rotational equilibrium to levers and beams, and relate angular to linear motion.
objectives:
  - Calculate torque using lever arm and perpendicular force component.
  - Apply the condition for rotational equilibrium to solve seesaw, lever, and beam problems.
  - Relate angular velocity and angular acceleration to linear speed and tangential acceleration, and apply Newton's second law for rotation.
prerequisites:
  - physics-newtons-laws-fbd
  - physics-work-energy-power
  - math-trigonometry
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Torque magnitude
    expr: "tau = r * F * sin(theta)"
    when: Use when a force F acts at distance r from a pivot at angle theta to the radius.
  - name: Rotational equilibrium
    expr: "sum of torques = 0"
    when: Use when a rigid body is at rest or rotating at constant angular velocity and net torque must balance.
  - name: Linear-angular speed relation
    expr: "v = r * omega"
    when: Use to convert angular speed omega (rad/s) into tangential linear speed v at radius r.
  - name: Newton's second law for rotation
    expr: "tau_net = I * alpha"
    when: Use to relate net torque to angular acceleration alpha and moment of inertia I.
key_terms:
  - term: Torque
    definition: The rotational effect of a force, equal to the product of the lever arm and perpendicular force component.
  - term: Lever arm
    definition: The perpendicular distance from the pivot axis to the line of action of the force.
  - term: Moment of inertia
    definition: The rotational equivalent of mass, measuring resistance to changes in angular motion and depending on mass distribution.
  - term: Angular velocity
    definition: The rate of change of angular position, measured in radians per second (rad/s).
quiz:
  - id: q1
    difficulty: easy
    question: A force of 50 N is applied perpendicularly to a 0.20 m wrench handle. What is the torque about the pivot?
    choices:
      - "A. 2.5 N*m"
      - "B. 10 N*m"
      - "C. 250 N*m"
      - "D. 0 N*m"
    answer: B
    explanation: >
      B is correct because tau = r * F * sin(90) = 0.20 * 50 * 1 = 10 N*m.
      A divides force by distance. C multiplies 50 by 5 or misplaces the decimal.
      D assumes perpendicular force produces zero torque, which is false.
  - id: q2
    difficulty: easy
    question: A force of 20 N acts at the end of a 0.50 m lever at an angle of 30 degrees to the lever. What is the torque about the pivot? (Use sin(30) = 0.5.)
    choices:
      - "A. 10 N*m"
      - "B. 5.0 N*m"
      - "C. 8.66 N*m"
      - "D. 20 N*m"
    answer: B
    explanation: >
      B is correct because tau = r * F * sin(theta) = 0.50 * 20 * 0.5 = 5.0 N*m.
      A ignores the sine factor and computes 0.50 * 20 = 10 N*m. C uses cos(30) ≈ 0.866 instead of sin(30).
      D drops the lever arm entirely.
  - id: q3
    difficulty: medium
    question: A 40 kg child sits 1.5 m from the pivot on one side of a balanced seesaw. How far from the pivot must a 60 kg child sit on the opposite side to balance it?
    choices:
      - "A. 0.50 m"
      - "B. 1.0 m"
      - "C. 1.5 m"
      - "D. 2.25 m"
    answer: B
    explanation: >
      B is correct because rotational equilibrium gives m1*g*r1 = m2*g*r2, so 40 * 1.5 = 60 * r2, meaning r2 = 60 / 60 = 1.0 m.
      A swaps the mass ratio incorrectly. C assumes equal distances regardless of mass.
      D multiplies 1.5 by 1.5 instead of dividing by the mass ratio.
  - id: q4
    difficulty: medium
    question: A wheel of radius 0.50 m rotates at an angular speed of 12 rad/s. What is the tangential speed of a point on its rim?
    choices:
      - "A. 24 m/s"
      - "B. 6.0 m/s"
      - "C. 0.042 m/s"
      - "D. 12 m/s"
    answer: B
    explanation: >
      B is correct because v = r * omega = 0.50 * 12 = 6.0 m/s.
      A divides radius instead of multiplying or misplaces the factor. C computes r / omega instead of r * omega.
      D ignores the radius factor.
  - id: q5
    difficulty: medium
    question: A flywheel with moment of inertia 2.0 kg*m^2 experiences a net torque of 8.0 N*m. What is its angular acceleration?
    choices:
      - "A. 16 rad/s^2"
      - "B. 4.0 rad/s^2"
      - "C. 0.25 rad/s^2"
      - "D. 6.0 rad/s^2"
    answer: B
    explanation: >
      B is correct because tau_net = I * alpha gives alpha = 8.0 / 2.0 = 4.0 rad/s^2.
      A multiplies I by tau. C inverts the ratio (I / tau). D subtracts instead of dividing.
  - id: q6
    difficulty: hard
    question: A uniform horizontal 4.0 m boom is pivoted at its left end. It weighs 200 N acting at its center (2.0 m from pivot) and supports a 400 N load at 3.0 m from the pivot. A vertical cable supports the boom at the far right end (4.0 m). What is the cable tension needed for rotational equilibrium?
    choices:
      - "A. 200 N"
      - "B. 300 N"
      - "C. 400 N"
      - "D. 600 N"
    answer: C
    explanation: >
      C is correct because summing torques about the pivot: T(4.0) = 200(2.0) + 400(3.0) = 400 + 1200 = 1600, so T = 1600 / 4.0 = 400 N.
      A considers only the boom weight divided by the cable lever arm. B averages the two loads without weighting by distance.
      D adds 200 + 400 without accounting for the different lever arms.
worked_problems:
  - id: w1
    problem: A worker applies a force of 100 N to a 0.50 m wrench at an angle of 60 degrees to the handle. Find the torque exerted on the bolt. (Use sin(60) ≈ 0.866.)
    given: "r = 0.50 m, F = 100 N, theta = 60 degrees"
    required: "Torque tau about the bolt"
    steps:
      - "Use the torque formula: tau = r * F * sin(theta)."
      - "Substitute values: tau = 0.50 * 100 * sin(60)."
      - "Evaluate sine: sin(60) ≈ 0.866."
      - "Multiply: tau = 50 * 0.866 ≈ 43.3 N*m."
    answer: "tau ≈ 43.3 N*m"
    common_mistakes: >
      Using cos(60) instead of sin(60), which gives the parallel force component and underestimates torque, or forgetting to convert cm to m.
  - id: w2
    problem: A uniform beam 6.0 m long is pivoted at its left end and weighs 300 N at its midpoint (3.0 m from pivot). A crate weighing 500 N rests at 4.0 m from the pivot. Find the upward support force at the right end (6.0 m) required for rotational equilibrium.
    given: "Beam weight = 300 N at 3.0 m; load = 500 N at 4.0 m; support at 6.0 m"
    required: "Upward support force F_support at right end"
    steps:
      - "Set the pivot at the left end so the pivot reaction exerts zero torque."
      - "Sum clockwise torques from the weights: tau_weights = 300(3.0) + 500(4.0) = 900 + 2000 = 2900 N*m."
      - "The right-end support supplies counterclockwise torque: tau_support = F_support * 6.0."
      - "Apply rotational equilibrium: F_support * 6.0 = 2900."
      - "Solve: F_support = 2900 / 6.0 ≈ 483.3 N."
    answer: "F_support ≈ 483.3 N"
    common_mistakes: >
      Placing the beam's 300 N weight at the far end instead of its center of mass (midpoint), which doubles the beam's contribution and gives the wrong tension.
---

## Overview

Torque and rotational equilibrium explain levers, cranes, lifting booms, wrenches, pulleys, and rotating machinery. In Industrial Engineering, torque determines fastener specifications, crane capacity, motor sizing, and tipping stability for forklifts and material handling equipment. Entrance exams test torque with angles, seesaw balance, beam equilibrium, and angular-to-linear conversions.

## Key ideas

{{Torque|the rotational effect of a force, equal to the product of the lever arm and perpendicular force component}} is `tau = r * F * sin(theta)`, where `r` is the distance from pivot to application point and `theta` is the angle between the position vector and the force. Only the component of force perpendicular to the lever arm produces rotation. The {{Lever arm|the perpendicular distance from the pivot axis to the line of action of the force}} is `r_perp = r * sin(theta)`, and the maximum torque occurs when the force is applied at 90 degrees (`sin(90) = 1`).

A rigid body is in {{Rotational equilibrium|a state where the net torque is zero, either at rest or rotating at constant angular velocity}} when the sum of clockwise torques equals the sum of counterclockwise torques:
- Clockwise torques: `tau_cw = tau_ccw` for static balance.
- Choose the pivot point at an unknown force (like a support reaction or hinge) so its torque is zero and the equation simplifies immediately.
- Treat a uniform beam or rod's weight as acting at its geometric center (midpoint).

For rotating objects, angular quantities parallel linear ones:
- Angular speed `omega` (rad/s) relates to tangential speed by `v = r * omega`.
- Angular acceleration `alpha` (rad/s^2) relates to tangential acceleration by `a_t = r * alpha`.
- {{Moment of inertia|the rotational equivalent of mass, measuring resistance to changes in angular motion and depending on mass distribution}} plays the role of mass: `tau_net = I * alpha`.
- {{Angular velocity|the rate of change of angular position, measured in radians per second (rad/s)}} increases when net torque is nonzero.

Stability and tipping problems use the same torque balance: an object tips when the line of action of gravity falls outside its base, creating a net torque about the edge pivot.

## Formulas

- **Torque magnitude:** `tau = r * F * sin(theta)` — use when force acts at angle theta to the radius.
- **Rotational equilibrium:** `sum of torques = 0` — use for seesaws, beams, levers, and static structures.
- **Linear-angular speed relation:** `v = r * omega` — use to convert angular speed to tangential speed at radius r.
- **Newton's second law for rotation:** `tau_net = I * alpha` — use to relate net torque to angular acceleration.

## Worked examples

See `w1` for a wrench torque with a 60-degree angle, and `w2` for a uniform boom equilibrium problem with beam weight at midpoint and a load offset from center.

## Quick check

Use the six quiz items to test perpendicular torque, angled torque with sine, seesaw mass-distance balance, rim speed from angular speed, rotational acceleration from torque and moment of inertia, and beam cable tension via torque equilibrium.
