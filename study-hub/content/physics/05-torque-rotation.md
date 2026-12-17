---
id: physics-torque-rotation
subject: Physics
title: Torque and Basic Rotational Motion
summary: Locate the perpendicular moment arm, apply force and torque balance to static problems, and connect angular speed to tangential speed.
objectives:
- Calculate torque using lever arm and perpendicular force component.
- Apply the condition for rotational equilibrium to solve seesaw, lever, and beam problems.
- Choose a pivot for an asymmetric shelf and check the support reactions using a different pivot.
prerequisites:
- physics-newtons-laws-fbd
- physics-work-energy-power
- math-trigonometry
last_verified: '2026-12-17'
verified_by: KitePorch
license: CC BY-NC-SA 4.0
sources:
- KitePorch original examples and exercises
formulas:
- name: Torque magnitude
  expr: tau = r * F * sin(theta)
  when: Use when a force F acts at distance r from a pivot at angle theta to the radius.
- name: Rotational equilibrium
  expr: sum of torques = 0
  when: Use when a rigid body is at rest or rotating at constant angular velocity and net torque must balance.
- name: Linear-angular speed relation
  expr: v = r * omega
  when: Use to convert angular speed omega (rad/s) into tangential linear speed v at radius r.
- name: Newton's second law for rotation
  expr: tau_net = I * alpha
  when: Use to relate net torque to angular acceleration alpha and moment of inertia I.
- name: Moment arm
  expr: R = x × y
  when: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m.
key_terms:
- term: Torque
  definition: The rotational effect of a force, equal to the product of the lever arm and perpendicular force component.
- term: Lever arm
  definition: The perpendicular distance from the pivot axis to the line of action of the force.
- term: Moment of inertia
  definition: The rotational equivalent of mass, measuring resistance to changes in angular motion and depending on mass distribution.
- term: Angular velocity
  definition: The rate of change of angular position, measured in radians per second (rad/s).
- term: Force line
  definition: Infinite line along the force vector.
- term: Moment arm
  definition: Perpendicular distance from a chosen pivot to a force’s line of action. A large distance to the contact point can still give a small moment arm.
- term: Support reaction
  definition: Force exerted by a support to constrain motion. Its value follows from equilibrium and the type of contact assumed.
- term: Static equilibrium
  definition: State in which a body remains at rest with zero resultant force and zero resultant torque. A zero torque alone permits translation.
legacy_item_ids:
  derived-quiz-medium-1165fbq: derived-quiz-medium-qzw6
  derived-quiz-medium-j49se7: derived-quiz-medium-1vfefa7
  derived-quiz-hard-1c96tnt: derived-quiz-hard-16erzk9
  derived-practice-easy-1vouf8t: derived-practice-easy-1tuhqbx
  derived-practice-medium-1vouf8t: derived-practice-medium-1tuhqbx
  derived-practice-hard-1vouf8t: derived-practice-hard-1tuhqbx
  derived-spot-easy-8em598: derived-spot-easy-1t83th8
  derived-spot-medium-pzcz63: derived-spot-medium-9vxywb
  derived-spot-hard-yy878y: derived-spot-hard-io3ogi
  derived-quiz-medium-s4qyxp: derived-quiz-medium-1irv22l
  derived-quiz-medium-18nsijz: derived-quiz-medium-j5azbj
  derived-quiz-hard-54v7qa: derived-quiz-hard-vg69z6
  derived-practice-easy-6gouhp: derived-practice-easy-1l4pwe5
  derived-practice-medium-6gouhp: derived-practice-medium-1l4pwe5
  derived-practice-hard-6gouhp: derived-practice-hard-1l4pwe5
  derived-spot-easy-14b88lo: derived-spot-easy-1c9itf0
  derived-spot-medium-j59ssb: derived-spot-medium-1gy32sb
  derived-spot-hard-t748ea: derived-spot-hard-mhriaq
quiz:
- id: q1
  difficulty: easy
  question: A force of 50 N is applied perpendicularly to a 0.20 m wrench handle. What is the torque about the pivot?
  choices:
  - A. 2.5 N*m
  - B. 10 N*m
  - C. 250 N*m
  - D. 0 N*m
  answer: B
  explanation: 'B is correct because tau = r * F * sin(90) = 0.20 * 50 * 1 = 10 N*m. A divides force by distance. C multiplies 50 by 5 or misplaces the decimal. D assumes perpendicular
    force produces zero torque, which is false.

    '
- id: q2
  difficulty: easy
  question: A force of 20 N acts at the end of a 0.50 m lever at an angle of 30 degrees to the lever. What is the torque about the pivot? (Use sin(30) = 0.5.)
  choices:
  - A. 10 N*m
  - B. 5.0 N*m
  - C. 8.66 N*m
  - D. 20 N*m
  answer: B
  explanation: 'B is correct because tau = r * F * sin(theta) = 0.50 * 20 * 0.5 = 5.0 N*m. A ignores the sine factor and computes 0.50 * 20 = 10 N*m. C uses cos(30) ≈ 0.866
    instead of sin(30). D drops the lever arm entirely.

    '
- id: q3
  difficulty: medium
  question: A 40 kg child sits 1.5 m from the pivot on one side of a balanced seesaw. How far from the pivot must a 60 kg child sit on the opposite side to balance it?
  choices:
  - A. 0.50 m
  - B. 1.0 m
  - C. 1.5 m
  - D. 2.25 m
  answer: B
  explanation: 'B is correct because rotational equilibrium gives m1*g*r1 = m2*g*r2, so 40 * 1.5 = 60 * r2, meaning r2 = 60 / 60 = 1.0 m. A swaps the mass ratio incorrectly.
    C assumes equal distances regardless of mass. D multiplies 1.5 by 1.5 instead of dividing by the mass ratio.

    '
- id: q4
  difficulty: medium
  question: A wheel of radius 0.50 m rotates at an angular speed of 12 rad/s. What is the tangential speed of a point on its rim?
  choices:
  - A. 24 m/s
  - B. 6.0 m/s
  - C. 0.042 m/s
  - D. 12 m/s
  answer: B
  explanation: 'B is correct because v = r * omega = 0.50 * 12 = 6.0 m/s. A divides radius instead of multiplying or misplaces the factor. C computes r / omega instead of r
    * omega. D ignores the radius factor.

    '
- id: q5
  difficulty: medium
  question: A flywheel with moment of inertia 2.0 kg*m^2 experiences a net torque of 8.0 N*m. What is its angular acceleration?
  choices:
  - A. 16 rad/s^2
  - B. 4.0 rad/s^2
  - C. 0.25 rad/s^2
  - D. 6.0 rad/s^2
  answer: B
  explanation: 'B is correct because tau_net = I * alpha gives alpha = 8.0 / 2.0 = 4.0 rad/s^2. A multiplies I by tau. C inverts the ratio (I / tau). D subtracts instead of
    dividing.

    '
- id: q6
  difficulty: hard
  question: A uniform horizontal 4.0 m boom is pivoted at its left end. It weighs 200 N acting at its center (2.0 m from pivot) and supports a 400 N load at 3.0 m from the
    pivot. A vertical cable supports the boom at the far right end (4.0 m). What is the cable tension needed for rotational equilibrium?
  choices:
  - A. 200 N
  - B. 300 N
  - C. 400 N
  - D. 600 N
  answer: C
  explanation: 'C is correct because summing torques about the pivot: T(4.0) = 200(2.0) + 400(3.0) = 400 + 1200 = 1600, so T = 1600 / 4.0 = 400 N. A considers only the boom
    weight divided by the cable lever arm. B averages the two loads without weighting by distance. D adds 200 + 400 without accounting for the different lever arms.

    '
- id: model-1
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 7 and y = 6. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. 7 × 6 = 42
  concept: Moment arm
  variant: true
  choices:
  - A. 41
  - B. 42
  - C. 43
  - D. 44
- id: model-2
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 5 and y = 1. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Moment arm. R = x × y. 5 × 1 = 5
  concept: Moment arm
  variant: true
  choices:
  - A. 4
  - B. 8
  - C. 5
  - D. 7
- id: model-3
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 4 and y = 4. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Moment arm. R = x × y. 4 × 4 = 16
  concept: Moment arm
  variant: true
  choices:
  - A. 19
  - B. 15
  - C. 16
  - D. 18
- id: model-4
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 5 and y = 6. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Moment arm. R = x × y. 5 × 6 = 30
  concept: Moment arm
  variant: true
  choices:
  - A. 32
  - B. 34
  - C. 33
  - D. 30
- id: model-5
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 4 and y = 7. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. 4 × 7 = 28
  concept: Moment arm
  variant: true
  choices:
  - A. 28
  - B. 32
  - C. 11
  - D. 42
- id: model-6
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 9 and y = 4. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. 9 × 4 = 36
  concept: Moment arm
  variant: true
  choices:
  - A. 38
  - B. 36
  - C. 39
  - D. 35
- id: model-7
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 7 and y = 4. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. 7 × 4 = 28
  concept: Moment arm
  variant: true
  choices:
  - A. 28
  - B. 27
  - C. 31
  - D. 32
- id: model-8
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 3 and y = 7. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. 3 × 7 = 21
  concept: Moment arm
  variant: true
  choices:
  - A. 21
  - B. 23
  - C. 22
  - D. 25
- id: model-9
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 3 and y = 6. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. 3 × 6 = 18
  concept: Moment arm
  variant: true
  choices:
  - A. 21
  - B. 18
  - C. 20
  - D. 17
- id: model-10
  difficulty: easy
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. Use x = 5 and y = 5. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Moment arm. R = x × y. 5 × 5 = 25
  concept: Moment arm
  variant: true
  choices:
  - A. 35
  - B. 27
  - C. 24
  - D. 25
- id: model-11
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 1. The original x of 4 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Moment arm
  variant: true
  choices:
  - A. 1
  - B. 2
  - C. 3
  - D. 5
- id: model-12
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 8. The original x of 4 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 8 = 16.
  concept: Moment arm
  variant: true
  choices:
  - A. 16
  - B. 18
  - C. 17
  - D. 10
- id: model-13
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 9. The original x of 11 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 9 = 81.
  concept: Moment arm
  variant: true
  choices:
  - A. 81
  - B. 85
  - C. 80
  - D. 18
- id: model-14
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 1. The original x of 9 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 1 = 7.
  concept: Moment arm
  variant: true
  choices:
  - A. 10
  - B. 7
  - C. 11
  - D. 8
- id: model-15
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 5. The original x of 10 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Moment arm. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 5 = 40.
  concept: Moment arm
  variant: true
  choices:
  - A. 13
  - B. 41
  - C. 40
  - D. 43
- id: model-16
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 8. The original x of 8 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 8 = 48.
  concept: Moment arm
  variant: true
  choices:
  - A. 48
  - B. 49
  - C. 14
  - D. 50
- id: model-17
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 9. The original x of 4 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 9 = 18.
  concept: Moment arm
  variant: true
  choices:
  - A. 11
  - B. 18
  - C. 22
  - D. 20
- id: model-18
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 7. The original x of 9 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Moment arm. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 7 = 49.
  concept: Moment arm
  variant: true
  choices:
  - A. 51
  - B. 50
  - C. 49
  - D. 14
- id: model-19
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 2. The original x of 6 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 2 = 8.
  concept: Moment arm
  variant: true
  choices:
  - A. 8
  - B. 7
  - C. 11
  - D. 10
- id: model-20
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 5. The original x of 5 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 5 = 15.
  concept: Moment arm
  variant: true
  choices:
  - A. 14
  - B. 15
  - C. 18
  - D. 25
- id: model-21
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 1. The original x of 8 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Moment arm. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 1 = 6.
  concept: Moment arm
  variant: true
  choices:
  - A. 8
  - B. 10
  - C. 6
  - D. 5
- id: model-22
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 9. The original x of 5 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 9 = 27.
  concept: Moment arm
  variant: true
  choices:
  - A. 27
  - B. 45
  - C. 26
  - D. 31
- id: model-23
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 3. The original x of 5 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Moment arm. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 3 = 9.
  concept: Moment arm
  variant: true
  choices:
  - A. 15
  - B. 6
  - C. 9
  - D. 8
- id: model-24
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 2. The original x of 7 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Moment arm
  variant: true
  choices:
  - A. 10
  - B. 13
  - C. 7
  - D. 14
- id: model-25
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 9. The original x of 9 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 9 = 63.
  concept: Moment arm
  variant: true
  choices:
  - A. 63
  - B. 67
  - C. 16
  - D. 65
- id: model-26
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 6. The original x of 3 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 6 = 6.
  concept: Moment arm
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 7
  - D. 5
- id: model-27
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 6. The original x of 6 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 6 = 24.
  concept: Moment arm
  variant: true
  choices:
  - A. 28
  - B. 24
  - C. 23
  - D. 27
- id: model-28
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 1. The original x of 11 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Moment arm. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 1 = 9.
  concept: Moment arm
  variant: true
  choices:
  - A. 9
  - B. 11
  - C. 13
  - D. 12
- id: model-29
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 2. The original x of 9 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Moment arm. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 2 = 14.
  concept: Moment arm
  variant: true
  choices:
  - A. 9
  - B. 17
  - C. 14
  - D. 18
- id: model-30
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 1. The original x of 6 was two units too high. Use the corrected
    x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Moment arm. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 1 = 4.
  concept: Moment arm
  variant: true
  choices:
  - A. 7
  - B. 4
  - C. 3
  - D. 6
- id: model-31
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 4. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Moment arm. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 4 = 24.
  concept: Moment arm
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 7. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '42'
  explanation: Moment arm. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Moment arm
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 7. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Moment arm. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 7 = 14.
  concept: Moment arm
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 8. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '56'
  explanation: Moment arm. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 8 = 56.
  concept: Moment arm
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the magnitude of torque in N m. x = force in N. y = perpendicular arm in m. The recorded y is 2. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Moment arm. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 2 = 4.
  concept: Moment arm
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (9, 8) and B uses (2, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-64'
  explanation: Moment arm. R = x × y. A gives 9 × 8 = 72. B gives 2 × 4 = 8. Subtract using unrounded values to obtain -64.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (3, 2) and B uses (3, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Moment arm. R = x × y. A gives 3 × 2 = 6. B gives 3 × 1 = 3. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (8, 3) and B uses (8, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Moment arm. R = x × y. A gives 8 × 3 = 24. B gives 8 × 6 = 48. Subtract using unrounded values to obtain 24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (8, 9) and B uses (6, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-54'
  explanation: Moment arm. R = x × y. A gives 8 × 9 = 72. B gives 6 × 3 = 18. Subtract using unrounded values to obtain -54.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (7, 3) and B uses (4, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Moment arm. R = x × y. A gives 7 × 3 = 21. B gives 4 × 8 = 32. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (9, 6) and B uses (5, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Moment arm. R = x × y. A gives 9 × 6 = 54. B gives 5 × 9 = 45. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (1, 5) and B uses (8, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Moment arm. R = x × y. A gives 1 × 5 = 5. B gives 8 × 2 = 16. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (6, 2) and B uses (1, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Moment arm. R = x × y. A gives 6 × 2 = 12. B gives 1 × 9 = 9. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (4, 3) and B uses (5, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Moment arm. R = x × y. A gives 4 × 3 = 12. B gives 5 × 3 = 15. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (4, 5) and B uses (1, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Moment arm. R = x × y. A gives 4 × 5 = 20. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (5, 8) and B uses (2, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-28'
  explanation: Moment arm. R = x × y. A gives 5 × 8 = 40. B gives 2 × 6 = 12. Subtract using unrounded values to obtain -28.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (9, 5) and B uses (3, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21'
  explanation: Moment arm. R = x × y. A gives 9 × 5 = 45. B gives 3 × 8 = 24. Subtract using unrounded values to obtain -21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (9, 7) and B uses (1, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-61'
  explanation: Moment arm. R = x × y. A gives 9 × 7 = 63. B gives 1 × 2 = 2. Subtract using unrounded values to obtain -61.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (2, 4) and B uses (9, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Moment arm. R = x × y. A gives 2 × 4 = 8. B gives 9 × 3 = 27. Subtract using unrounded values to obtain 19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (3, 1) and B uses (7, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '39'
  explanation: Moment arm. R = x × y. A gives 3 × 1 = 3. B gives 7 × 6 = 42. Subtract using unrounded values to obtain 39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (8, 6) and B uses (1, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Moment arm. R = x × y. A gives 8 × 6 = 48. B gives 1 × 8 = 8. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (6, 3) and B uses (6, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Moment arm. R = x × y. A gives 6 × 3 = 18. B gives 6 × 6 = 36. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (4, 8) and B uses (6, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Moment arm. R = x × y. A gives 4 × 8 = 32. B gives 6 × 5 = 30. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (5, 9) and B uses (1, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-44'
  explanation: Moment arm. R = x × y. A gives 5 × 9 = 45. B gives 1 × 1 = 1. Subtract using unrounded values to obtain -44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (8, 2) and B uses (2, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Moment arm. R = x × y. A gives 8 × 2 = 16. B gives 2 × 3 = 6. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (1, 9) and B uses (4, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Moment arm. R = x × y. A gives 1 × 9 = 9. B gives 4 × 9 = 36. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (5, 3) and B uses (5, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Moment arm. R = x × y. A gives 5 × 3 = 15. B gives 5 × 4 = 20. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (1, 4) and B uses (8, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Moment arm. R = x × y. A gives 1 × 4 = 4. B gives 8 × 1 = 8. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (2, 6) and B uses (2, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Moment arm. R = x × y. A gives 2 × 6 = 12. B gives 2 × 5 = 10. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (3, 8) and B uses (6, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Moment arm. R = x × y. A gives 3 × 8 = 24. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (1, 2) and B uses (3, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Moment arm. R = x × y. A gives 1 × 2 = 2. B gives 3 × 4 = 12. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (9, 3) and B uses (1, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Moment arm. R = x × y. A gives 9 × 3 = 27. B gives 1 × 7 = 7. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (1, 3) and B uses (8, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Moment arm. R = x × y. A gives 1 × 3 = 3. B gives 8 × 4 = 32. Subtract using unrounded values to obtain 29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (1, 8) and B uses (9, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Moment arm. R = x × y. A gives 1 × 8 = 8. B gives 9 × 2 = 18. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the magnitude of torque in N m, find the signed change from A to B. x = force in N. y = perpendicular arm in m. A uses (6, 6) and B uses (7, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Moment arm. R = x × y. A gives 6 × 6 = 36. B gives 7 × 5 = 35. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: A worker applies a force of 100 N to a 0.50 m wrench at an angle of 60 degrees to the handle. Find the torque exerted on the bolt. (Use sin(60) ≈ 0.866.)
  given: r = 0.50 m, F = 100 N, theta = 60 degrees
  required: Torque tau about the bolt
  steps:
  - 'Use the torque formula: tau = r * F * sin(theta).'
  - 'Substitute values: tau = 0.50 * 100 * sin(60).'
  - 'Evaluate sine: sin(60) ≈ 0.866.'
  - 'Multiply: tau = 50 * 0.866 ≈ 43.3 N*m.'
  answer: tau ≈ 43.3 N*m
  common_mistakes: 'Using cos(60) instead of sin(60), which gives the parallel force component and underestimates torque, or forgetting to convert cm to m.

    '
- id: w2
  problem: A uniform beam 6.0 m long is pivoted at its left end and weighs 300 N at its midpoint (3.0 m from pivot). A crate weighing 500 N rests at 4.0 m from the pivot. Find
    the upward support force at the right end (6.0 m) required for rotational equilibrium.
  given: Beam weight = 300 N at 3.0 m; load = 500 N at 4.0 m; support at 6.0 m
  required: Upward support force F_support at right end
  steps:
  - Set the pivot at the left end so the pivot reaction exerts zero torque.
  - 'Sum clockwise torques from the weights: tau_weights = 300(3.0) + 500(4.0) = 900 + 2000 = 2900 N*m.'
  - 'The right-end support supplies counterclockwise torque: tau_support = F_support * 6.0.'
  - 'Apply rotational equilibrium: F_support * 6.0 = 2900.'
  - 'Solve: F_support = 2900 / 6.0 ≈ 483.3 N.'
  answer: F_support ≈ 483.3 N
  common_mistakes: 'Placing the beam''s 300 N weight at the far end instead of its center of mass (midpoint), which doubles the beam''s contribution and gives the wrong tension.

    '
- id: case-1
  problem: Find the magnitude of torque in N m. Force in N = 6. Perpendicular arm in m = 3.
  given: x = 6, y = 3
  required: magnitude of torque in N m
  steps:
  - The turning effect depends on the shortest distance from the pivot to the force line. Sliding the point of application along that line preserves torque.
  - x = force in N. y = perpendicular arm in m.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: The full radial distance works only when the force is perpendicular to the radius.
- id: case-2
  problem: Find the magnitude of torque in N m. Force in N = 4. Perpendicular arm in m = 5.
  given: x = 4, y = 5
  required: magnitude of torque in N m
  steps:
  - The turning effect depends on the shortest distance from the pivot to the force line. Sliding the point of application along that line preserves torque.
  - x = force in N. y = perpendicular arm in m.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: The full radial distance works only when the force is perpendicular to the radius.
pillar: academics
order: 15
track: Core
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: KitePorch independent review
semester: Flexible review
minutes: 18
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
changelog: Corrected case-sensitive notation in two worked examples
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

## Two supports do not always share the load equally

Consider a uniform horizontal shelf two meters long supported at both ends. Its own weight is forty newtons acting at the midpoint. A box weighing sixty newtons rests half a meter from the left end. Model each support as providing only an upward force and neglect the dimensions of the box. Find the two reactions without assuming they are equal.

Draw the shelf and the box together as one system. Mark the upward reactions L and R. The downward forces total one hundred newtons. Vertical force balance therefore gives L + R = 100. This single equation admits many proposed splits. Rotational balance selects the split consistent with the positions of the loads.

Take moments about the left support. A force acting through the pivot has zero perpendicular distance from it. The unknown L therefore contributes zero torque to this equation. Count counterclockwise rotation as positive. The right support contributes 2R, the shelf weight contributes −40(1) and the box contributes −60(0.5), all in newton meters.

Add the torques and set their sum equal to zero. The result is 2R − 40 − 30 = 0. Divide seventy by two to obtain R = 35 newtons. The force equation gives L = 100 − 35 = 65 newtons. The nearer support carries more of the load, matching the sketch.

## Change the pivot without changing the object

Take moments about the right end. The shelf weight now gives a positive forty newton meters. The box is one and a half meters from the new pivot, contributing another ninety. The left reaction gives negative 2L. The balance is 40 + 90 − 2L = 0, yielding 65 newtons independently.

If a solution changes when the pivot changes, inspect the moment arms and signs. A frequent mistake is retaining the old box distance after moving the pivot. Another is assigning every downward force a negative torque. A downward force to the left of the pivot turns the shelf in the opposite sense to one on the right.

## Track the box as it moves

Replace the box position by x meters from the left. The first torque equation gives R = (40 + 60x)/2 = 20 + 30x newtons when x is entered in meters. Moving the box half a meter right increases R by fifteen newtons. Since the total load stays constant, L decreases by fifteen.

At x = 1 both reactions equal fifty newtons. At x = 2 the right reaction becomes eighty and the left still carries twenty because the shelf has its own weight. This endpoint check detects the mistake of silently dropping that weight. A model extending beyond the supports would also require checking whether the contacts can provide the calculated reaction directions.
