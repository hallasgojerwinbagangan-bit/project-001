---
id: physics-momentum-collisions
subject: Physics
title: Momentum and Collisions
summary: Calculate linear momentum and impulse, apply conservation of momentum to isolated systems, and distinguish elastic from inelastic collisions.
objectives:
  - Compute linear momentum and impulse using vector signs consistently.
  - Apply the impulse-momentum theorem to find average impact forces over a collision time.
  - Solve one-dimensional collision and recoil problems using conservation of linear momentum and identify whether kinetic energy is conserved.
prerequisites:
  - physics-newtons-laws-fbd
  - physics-work-energy-power
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Linear momentum
    expr: "p = m * v"
    when: Use to find the momentum of an object with mass m moving at velocity v; momentum is a vector.
  - name: Impulse-momentum theorem
    expr: "J = F_avg * Delta t = Delta p = m * v_f - m * v_i"
    when: Use to relate average force and contact time to the change in momentum during an impact.
  - name: Conservation of linear momentum
    expr: "m1*v1_i + m2*v2_i = m1*v1_f + m2*v2_f"
    when: Use for an isolated system where net external force along the collision axis is zero.
  - name: Perfectly inelastic collision velocity
    expr: "v_f = (m1*v1_i + m2*v2_i) / (m1 + m2)"
    when: Use when two objects stick together after colliding and move with a single common final velocity.
key_terms:
  - term: Linear momentum
    definition: The product of an object's mass and velocity, measuring how hard it is to stop in a given time.
  - term: Impulse
    definition: The product of average force and contact time; equals the change in momentum of an object.
  - term: Isolated system
    definition: A system where the net external force along the relevant axis is zero, so total momentum remains constant.
  - term: Elastic collision
    definition: A collision in which both linear momentum and total kinetic energy are conserved.
  - term: Perfectly inelastic collision
    definition: A collision in which objects stick together after impact, conserving momentum but maximizing kinetic energy loss.
quiz:
  - id: q1
    difficulty: easy
    question: What is the linear momentum of a 4.0 kg cart moving east at 5.0 m/s?
    choices:
      - "A. 1.25 kg*m/s east"
      - "B. 9.0 kg*m/s east"
      - "C. 20 kg*m/s east"
      - "D. 0.80 kg*m/s east"
    answer: C
    explanation: >
      C is correct because p = m * v = 4.0 * 5.0 = 20 kg*m/s east.
      A divides mass by velocity. B adds mass and velocity.
      D inverts the division (v / m).
  - id: q2
    difficulty: easy
    question: A constant net force of 30 N acts on a 6.0 kg object for 2.0 seconds. What impulse is delivered?
    choices:
      - "A. 15 N*s"
      - "B. 60 N*s"
      - "C. 180 N*s"
      - "D. 10 N*s"
    answer: B
    explanation: >
      B is correct because J = F * Delta t = 30 * 2.0 = 60 N*s.
      A divides force by time. C multiplies by the 6.0 kg mass unnecessarily.
      D divides 30 by 3 instead of multiplying.
  - id: q3
    difficulty: medium
    question: A 2.0 kg block moving at 6.0 m/s east collides with and sticks to a stationary 4.0 kg block. What is their common velocity after the collision?
    choices:
      - "A. 1.0 m/s east"
      - "B. 2.0 m/s east"
      - "C. 3.0 m/s east"
      - "D. 4.0 m/s east"
    answer: B
    explanation: >
      B is correct because momentum conservation gives v_f = (m1*v1_i) / (m1 + m2) = (2.0 * 6.0) / (2.0 + 4.0) = 12 / 6 = 2.0 m/s east.
      A divides by 6.0 twice or uses 1/6. C averages speeds as (6 + 0)/2 = 3 without weighting by mass.
      D assumes the initial speed stays unchanged.
  - id: q4
    difficulty: medium
    question: Which statement correctly distinguishes elastic from inelastic collisions?
    choices:
      - "A. Linear momentum is conserved only in elastic collisions."
      - "B. Kinetic energy is conserved in elastic collisions, while both momentum and kinetic energy are conserved in elastic collisions and only momentum is conserved in perfectly inelastic collisions."
      - "C. Both momentum and kinetic energy are conserved in all collisions."
      - "D. Momentum is lost as heat in perfectly inelastic collisions."
    answer: B
    explanation: >
      B is correct because linear momentum is conserved in any isolated collision, whereas kinetic energy is conserved only in elastic collisions and lost in inelastic ones.
      A is false because momentum is conserved in both elastic and inelastic isolated collisions.
      C ignores kinetic energy loss during sticking or deformation. D confuses momentum with kinetic energy; momentum is never destroyed, only redistributed.
  - id: q5
    difficulty: medium
    question: Why do vehicle airbags reduce injury during a crash if the passenger's change in momentum is fixed by the crash?
    choices:
      - "A. They reduce the passenger's total change in momentum."
      - "B. They increase the collision duration, lowering the average impact force."
      - "C. They cancel momentum by creating negative mass."
      - "D. They eliminate all kinetic energy before impact."
    answer: B
    explanation: >
      B is correct because Delta p is fixed by stopping the passenger, and F_avg = Delta p / Delta t, so a longer stopping time Delta t produces a smaller average force.
      A is wrong because Delta p is set by the initial speed and final rest state. C is physically impossible.
      D is false because kinetic energy still must be dissipated; the airbag merely spreads the dissipation over more time and area.
  - id: q6
    difficulty: hard
    question: A 3.0 kg cart moving east at 4.0 m/s collides and sticks to a 1.0 kg cart moving west at 4.0 m/s. What is the velocity of the combined carts immediately after collision?
    choices:
      - "A. 0 m/s"
      - "B. 2.0 m/s east"
      - "C. 2.0 m/s west"
      - "D. 4.0 m/s east"
    answer: B
    explanation: >
      B is correct because taking east as positive: p_i = (3.0)(+4.0) + (1.0)(-4.0) = 12 - 4 = +8 kg*m/s. Total mass is 4.0 kg, so v_f = +8 / 4.0 = +2.0 m/s (east).
      A wrongly treats the momenta as equal in magnitude and cancelling. C flips the sign of the net momentum.
      D fails to combine the masses or averages speeds without signs.
worked_problems:
  - id: w1
    problem: A 0.25 kg ball strikes a wall horizontally at 10 m/s and rebounds straight back at 8.0 m/s. If the contact time is 0.020 s, find the change in momentum and the average force exerted by the wall on the ball.
    given: "m = 0.25 kg, v_i = +10 m/s toward wall, v_f = -8.0 m/s away from wall, Delta t = 0.020 s"
    required: "Delta p and F_avg"
    steps:
      - "Choose the direction toward the wall as positive: v_i = +10 m/s, v_f = -8.0 m/s."
      - "Compute initial momentum: p_i = m*v_i = (0.25)(10) = +2.5 kg*m/s."
      - "Compute final momentum: p_f = m*v_f = (0.25)(-8.0) = -2.0 kg*m/s."
      - "Find change in momentum: Delta p = p_f - p_i = -2.0 - 2.5 = -4.5 kg*m/s."
      - "Compute average force: F_avg = Delta p / Delta t = -4.5 / 0.020 = -225 N (225 N directed away from the wall)."
    answer: "Delta p = -4.5 kg*m/s; F_avg = 225 N away from the wall"
    common_mistakes: >
      Ignoring the rebound direction and computing Delta p as 2.5 - 2.0 = 0.5 kg*m/s instead of assigning a negative sign to the rebound velocity.
  - id: w2
    problem: A 20,000 kg railcar moving at 3.0 m/s east couples with a stationary 10,000 kg railcar. Find the common speed after coupling and the kinetic energy lost during the coupling.
    given: "m1 = 20,000 kg, v1_i = 3.0 m/s east, m2 = 10,000 kg, v2_i = 0 m/s"
    required: "Common speed v_f and kinetic energy loss Delta KE"
    steps:
      - "Apply conservation of momentum: m1*v1_i = (m1 + m2)*v_f."
      - "Solve for v_f: v_f = (20,000 * 3.0) / (20,000 + 10,000) = 60,000 / 30,000 = 2.0 m/s east."
      - "Compute initial kinetic energy: KE_i = (1/2)(20,000)(3.0)^2 = 90,000 J."
      - "Compute final kinetic energy: KE_f = (1/2)(30,000)(2.0)^2 = 60,000 J."
      - "Find energy loss: Delta KE = 90,000 - 60,000 = 30,000 J lost."
    answer: "v_f = 2.0 m/s east; Delta KE = 30,000 J lost"
    common_mistakes: >
      Using kinetic energy conservation to solve for v_f in a coupling problem, or forgetting to include m1 + m2 as the combined mass after sticking.
---

## Overview

Momentum and impulse govern impact forces, material handling stops, vehicle safety design, and industrial sorting or conveyor transfers. In Industrial Engineering, understanding impulse explains why cushioning extends stopping time to reduce peak stress on fragile goods and packaging lines. Entrance exams test momentum sign conventions, impulse calculations, and 1D collision conservation.

## Key ideas

{{Linear momentum|the product of an object's mass and velocity, measuring how hard it is to stop in a given time}} is the vector `p = m * v`. Direction matters: always assign one direction positive and the opposite negative before adding momenta.

{{Impulse|the product of average force and contact time; equals the change in momentum of an object}} connects force to momentum change through the impulse-momentum theorem: `J = F_avg * Delta t = Delta p`. The same momentum change `Delta p` can produce a huge force over a tiny time (rigid impact) or a smaller force over a longer time (padded stop). Airbags, conveyor cushioning, and packaging foam all use this principle.

An {{Isolated system|a system where the net external force along the relevant axis is zero, so total momentum remains constant}} conserves total linear momentum: `m1*v1_i + m2*v2_i = m1*v1_f + m2*v2_f`. External forces like friction or floor bolts can violate isolation; during very brief collisions, impulsive internal forces dominate so momentum is approximately conserved along the collision line.

Collisions are classified by kinetic energy behavior:
- **{{Elastic collision|a collision in which both linear momentum and total kinetic energy are conserved}}**: both `p` and `KE` are conserved. Idealized model for hard spheres or atomic collisions.
- **Inelastic collision**: momentum is conserved, but some kinetic energy converts to heat, sound, or deformation.
- **{{Perfectly inelastic collision|a collision in which objects stick together after impact, conserving momentum but maximizing kinetic energy loss}}**: the bodies move together at `v_f = (m1*v1_i + m2*v2_i) / (m1 + m2)`.

Special 1D elastic case: if equal masses collide elastically in one dimension, they swap velocities (assuming the second is initially at rest, the first stops and the second moves away).

## Formulas

- **Linear momentum:** `p = m * v` — use to compute momentum as a vector.
- **Impulse-momentum theorem:** `J = F_avg * Delta t = Delta p = m * v_f - m * v_i` — use for impacts and stopping forces.
- **Conservation of linear momentum:** `m1*v1_i + m2*v2_i = m1*v1_f + m2*v2_f` — use along an isolated collision axis.
- **Perfectly inelastic common velocity:** `v_f = (m1*v1_i + m2*v2_i) / (m1 + m2)` — use when objects stick together.

## Worked examples

See `w1` for a rebound impulse calculation where opposite directions produce a large momentum change, and `w2` for a railcar coupling showing momentum conservation and kinetic energy loss.

## Quick check

Use the six quiz items to test direct momentum calculation, impulse from force and time, sticking collision velocity, elastic vs. inelastic properties, airbag impulse reasoning, and opposing-direction momentum with signs.
