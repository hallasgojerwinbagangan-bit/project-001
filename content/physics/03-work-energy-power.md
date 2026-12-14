---
id: physics-work-energy-power
subject: Physics
title: Work, Energy, and Power
summary: Compute work done by constant forces, apply kinetic and potential energy to conservation-of-energy problems, and calculate mechanical power and efficiency.
objectives:
  - Calculate work done by a force using force, displacement, and the angle between them.
  - Apply the work-energy theorem and conservation of mechanical energy to solve motion problems.
  - Compute average power and mechanical efficiency in practical engineering settings.
prerequisites:
  - physics-newtons-laws-fbd
  - physics-units-vectors-kinematics
last_verified: 2026-12-14
verified_by: Jerwin B. Hallasgo
license: CC BY-NC-SA 4.0
sources: []
formulas:
  - name: Work done by a constant force
    expr: "W = F * d * cos(theta)"
    when: Use when a constant force F acts over displacement d at angle theta to the motion.
  - name: Kinetic energy
    expr: "KE = (1/2) * m * v^2"
    when: Use to find the energy of motion for an object of mass m moving at speed v.
  - name: Gravitational potential energy
    expr: "PE = m * g * h"
    when: Use to find stored energy relative to a reference height h near Earth's surface.
  - name: Average power
    expr: "P = W / t = F * v_avg"
    when: Use to find the rate of doing work or energy transfer over time.
  - name: Mechanical efficiency
    expr: "efficiency = (useful output energy / total input energy) * 100%"
    when: Use to express how much input energy becomes useful work rather than losses such as heat or friction.
key_terms:
  - term: Work
    definition: The energy transferred when a force acts through a displacement; measured in joules (J).
  - term: Kinetic energy
    definition: The energy an object possesses due to its motion, equal to one-half mass times speed squared.
  - term: Potential energy
    definition: Stored energy an object has due to its position or configuration, such as height above a reference level.
  - term: Conservative force
    definition: A force such as gravity or an ideal spring force whose work depends only on endpoints, not path.
  - term: Power
    definition: The rate at which work is done or energy is transferred, measured in watts (W = J/s).
quiz:
  - id: q1
    difficulty: easy
    question: A worker pushes a crate with a constant horizontal force of 50 N through a distance of 4 m. How much work is done?
    choices:
      - "A. 12.5 J"
      - "B. 54 J"
      - "C. 200 J"
      - "D. 0 J"
    answer: C
    explanation: >
      C is correct because the force is along the displacement (theta = 0), so W = F * d * cos(0) = 50 * 4 * 1 = 200 J.
      A divides force by distance instead of multiplying. B adds the numbers.
      D is wrong because the force has a non-zero component along the motion.
  - id: q2
    difficulty: easy
    question: A 2.0 kg ball moves at 3.0 m/s. What is its kinetic energy?
    choices:
      - "A. 3.0 J"
      - "B. 6.0 J"
      - "C. 9.0 J"
      - "D. 18.0 J"
    answer: C
    explanation: >
      C is correct because KE = (1/2) * m * v^2 = 0.5 * 2.0 * (3.0)^2 = 1.0 * 9.0 = 9.0 J.
      A forgets to square the speed (0.5 * 2 * 3 = 3). B treats speed as velocity without squaring and drops 1/2.
      D omits the 1/2 factor entirely (2 * 9 = 18).
  - id: q3
    difficulty: medium
    question: A forklift lifts a 100 kg load vertically upward by 5.0 m at constant speed. What is the change in gravitational potential energy? (Use g = 9.8 m/s^2.)
    choices:
      - "A. 490 J"
      - "B. 4900 J"
      - "C. 980 J"
      - "D. 50 J"
    answer: B
    explanation: >
      B is correct because Delta PE = m * g * h = 100 * 9.8 * 5.0 = 4900 J.
      A misses the height factor of 5. C uses g = 2 or divides by 5. D multiplies mass by height and ignores g.
  - id: q4
    difficulty: medium
    question: A force of 40 N pulls a cart at an angle of 60 degrees above the horizontal over a displacement of 10 m. How much work does the force do? (Use cos(60) = 0.5.)
    choices:
      - "A. 200 J"
      - "B. 400 J"
      - "C. 346 J"
      - "D. 0 J"
    answer: A
    explanation: >
      A is correct because W = F * d * cos(theta) = 40 * 10 * 0.5 = 200 J.
      B ignores the angle and computes 40 * 10 = 400 J. C uses sin(60) ≈ 0.866 instead of cos(60).
      D assumes perpendicular force (cos(90) = 0).
  - id: q5
    difficulty: medium
    question: A motor does 6000 J of useful work in 20 seconds. What is its average useful output power?
    choices:
      - "A. 120,000 W"
      - "B. 300 W"
      - "C. 120 W"
      - "D. 30 W"
    answer: B
    explanation: >
      B is correct because P = W / t = 6000 / 20 = 300 W.
      A multiplies work and time instead of dividing. C divides by 50 or miscalculates 600/5.
      D drops a factor of 10.
  - id: q6
    difficulty: hard
    question: An electric hoist has an input power of 2000 W and an efficiency of 75%. What useful lifting power does it deliver?
    choices:
      - "A. 1500 W"
      - "B. 2670 W"
      - "C. 500 W"
      - "D. 2000 W"
    answer: A
    explanation: >
      A is correct because useful output power = efficiency * input power = 0.75 * 2000 = 1500 W.
      B divides by 0.75 instead of multiplying. C subtracts 75% of 2000 incorrectly as the loss only (loss = 500 W).
      D ignores losses altogether.
worked_problems:
  - id: w1
    problem: A 5.0 kg package slides down a frictionless ramp from a vertical height of 4.0 m and reaches the bottom moving horizontally. Find its speed at the bottom. (Use g = 9.8 m/s^2.)
    given: "m = 5.0 kg, h = 4.0 m, v_0 = 0 m/s, frictionless ramp, g = 9.8 m/s^2"
    required: "Speed v at the bottom of the ramp"
    steps:
      - "Identify mechanical energy conservation: initial gravitational PE converts entirely into KE at the bottom."
      - "Write the balance: m*g*h = (1/2)*m*v^2."
      - "Cancel mass m from both sides: g*h = (1/2)*v^2."
      - "Solve for v: v = sqrt(2*g*h) = sqrt(2 * 9.8 * 4.0)."
      - "Calculate: v = sqrt(78.4) ≈ 8.85 m/s."
    answer: "v ≈ 8.85 m/s"
    common_mistakes: >
      Forgetting the square root or dropping the factor of 2 in 2gh, or keeping mass in the equation and making arithmetic errors when it should cancel.
  - id: w2
    problem: A conveyor motor lifts 20 boxes per minute, each of mass 15 kg, to a height of 3.0 m. If the motor draws 300 W of electrical power, what is its efficiency? (Use g = 10 m/s^2.)
    given: "20 boxes/min, mass per box = 15 kg, height = 3.0 m, input power = 300 W, g = 10 m/s^2"
    required: "Mechanical efficiency"
    steps:
      - "Compute useful work per box: W_box = m*g*h = 15 * 10 * 3.0 = 450 J."
      - "Compute total useful work per minute: 20 boxes * 450 J = 9000 J."
      - "Compute useful output power: P_out = 9000 J / 60 s = 150 W."
      - "Compute efficiency: efficiency = (P_out / P_in) * 100% = (150 / 300) * 100% = 50%."
    answer: "50%"
    common_mistakes: >
      Forgetting to convert per-minute rate to per-second power (leaving 9000 W and getting 3000% efficiency), or dividing input power by output power instead of output over input.
---

## Overview

Work, energy, and power connect forces to practical engineering cost and performance metrics. In Industrial Engineering, energy conservation governs material handling, packaging drops, and conveyor design, while power and efficiency determine motor sizing, utility cost, and line capacity. Entrance exams test work with angles, kinetic/potential energy formulas, conservation of energy, and power calculations.

## Key ideas

{{Work|the energy transferred when a force acts through a displacement; measured in joules (J)}} is `W = F * d * cos(theta)`. Only the force component along displacement does work. A force perpendicular to motion (theta = 90 degrees) does zero work—this is why the normal force on a level floor transfers no energy to a sliding box.

{{Kinetic energy|the energy an object possesses due to its motion, equal to one-half mass times speed squared}} is `KE = (1/2) * m * v^2`. It is always nonnegative and scales with the square of speed, so doubling speed quadruples kinetic energy.

{{Potential energy|stored energy an object has due to its position or configuration, such as height above a reference level}} in a uniform gravitational field near Earth is `PE = m * g * h`, where `h` is measured from any chosen reference level. {{Conservative force|a force such as gravity or an ideal spring force whose work depends only on endpoints, not path}} allows total mechanical energy `E = KE + PE` to stay constant when no external non-conservative forces (like friction or applied motors) act.

The work-energy theorem says the net work done on an object equals its change in kinetic energy: `W_net = Delta KE`. When friction is present, it removes mechanical energy as heat: `KE_initial + PE_initial - W_friction = KE_final + PE_final`.

{{Power|the rate at which work is done or energy is transferred, measured in watts (W = J/s)}} is `P = W / t`. For a constant force pushing at speed `v`, `P = F * v`. In engineering systems, efficiency compares useful output to total input: `efficiency = (useful output / total input) * 100%`. Always convert mixed time units (per minute to per second) before computing power.

## Formulas

- **Work:** `W = F * d * cos(theta)` — use for constant force over displacement at angle theta.
- **Kinetic energy:** `KE = (1/2) * m * v^2` — use for energy of motion.
- **Gravitational potential energy:** `PE = m * g * h` — use for height-based stored energy near Earth.
- **Average power:** `P = W / t = F * v_avg` — use for work rate or constant-force moving power.
- **Efficiency:** `efficiency = (useful output energy / total input energy) * 100%` — use to quantify losses in motors and machines.

## Worked examples

See `w1` for a frictionless ramp using conservation of mechanical energy, and `w2` for computing motor efficiency from a box-lifting rate.

## Quick check

Use the six quiz items to test direct work calculation, kinetic energy squaring, lifting potential energy, angled work with cosine, power from work and time, and efficiency of an electric hoist.
