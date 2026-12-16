---
id: physics-newtons-laws-fbd
subject: Physics
title: Newton's Laws and Free-Body Diagrams
summary: Construct free-body diagrams, apply Newton's three laws of motion, and solve for net force, acceleration, normal force, tension, and kinetic friction in one- and two-dimensional
  systems. Mass measures how strongly an object resists acceleration. The net external force produces the change in velocity. Use this model to find the net rightward force
  in N.
objectives:
- Draw accurate free-body diagrams showing all forces acting on an isolated object.
- Apply F_net = m*a in both horizontal and vertical directions.
- Predict whether a crate starts moving before choosing the friction law and calculating acceleration.
prerequisites:
- physics-units-vectors-kinematics
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Newton's second law
  expr: F_net = m * a
  when: Use to relate the vector sum of all forces on an object to its mass and acceleration.
- name: Weight
  expr: W = m * g
  when: Use to find the gravitational force on an object near Earth's surface (g ≈ 9.8 m/s^2).
- name: Kinetic friction force
  expr: f_k = mu_k * N
  when: Use when an object slides across a surface with normal force N and coefficient of kinetic friction mu_k.
- name: Normal force on a horizontal surface with vertical acceleration
  expr: N = m * (g + a_y)
  when: Use for an object in an elevator or lift accelerating vertically (a_y positive upward).
- name: Translational dynamics
  expr: R = x × y
  when: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s².
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Inertia
  definition: The tendency of an object to resist changes in its state of motion, measured by its mass.
- term: Net force
  definition: The vector sum of all individual forces acting on an object.
- term: Normal force
  definition: The perpendicular contact force exerted by a surface supporting an object.
- term: Kinetic friction
  definition: The opposing force that acts when two surfaces slide past one another, proportional to the normal force.
- term: Resultant
  definition: Vector sum of the external forces.
- term: Static friction
  definition: Contact force opposing the tendency to slide while two surfaces remain at rest relative to each other. Its magnitude adjusts up to a limiting value in the elementary
    model.
- term: Free-body diagram
  definition: Sketch of an isolated object with the external forces exerted on it. Forces it exerts on other objects belong on their diagrams.
- term: Limiting friction
  definition: Largest available static friction in the simple dry-contact model. It equals the coefficient of static friction multiplied by the normal force.
quiz:
- id: q1
  difficulty: easy
  question: A 5.0 kg crate experiences a net horizontal force of 20 N. What is its acceleration?
  choices:
  - A. 100 m/s^2
  - B. 4.0 m/s^2
  - C. 0.25 m/s^2
  - D. 25 m/s^2
  answer: B
  explanation: 'B is correct because Newton''s second law gives a = F_net / m = 20 N / 5.0 kg = 4.0 m/s^2. A multiplies force by mass instead of dividing. C inverts the division
    (m / F). D adds force and mass instead of dividing.

    '
- id: q2
  difficulty: easy
  question: A 10 kg box rests on a level horizontal floor. What is the normal force exerted by the floor on the box? (Use g = 9.8 m/s^2.)
  choices:
  - A. 10 N
  - B. 98 N
  - C. 9.8 N
  - D. 0 N
  answer: B
  explanation: 'B is correct because vertical equilibrium gives N = W = mg = 10 * 9.8 = 98 N. A confuses mass with force. C forgets to multiply by 10 kg. D wrongly assumes
    no normal force when the box is at rest.

    '
- id: q3
  difficulty: medium
  question: A worker pulls a 20 kg crate across a horizontal floor at constant velocity with a horizontal force of 50 N. What is the coefficient of kinetic friction? (Use g
    = 10 m/s^2.)
  choices:
  - A. 0.25
  - B. 0.40
  - C. 2.50
  - D. 0.50
  answer: A
  explanation: 'A is correct because constant velocity means F_net = 0, so f_k = 50 N; the normal force is N = mg = 200 N; therefore mu_k = f_k / N = 50 / 200 = 0.25. B divides
    80 by 200 or miscalculates weight. C inverts the ratio (N / f_k = 4, not 2.5). D uses 100 N as weight instead of 200 N.

    '
- id: q4
  difficulty: medium
  question: A 500 kg elevator accelerates upward at 2.0 m/s^2. What is the tension in the supporting cable? (Use g = 10 m/s^2.)
  choices:
  - A. 4000 N
  - B. 5000 N
  - C. 6000 N
  - D. 1000 N
  answer: C
  explanation: 'C is correct because upward acceleration requires T - mg = ma, so T = m(g + a) = 500(10 + 2.0) = 6000 N. A uses g - a = 8 m/s^2, which corresponds to downward
    acceleration. B ignores acceleration and gives static weight only. D computes only the net accelerating force ma = 1000 N.

    '
- id: q5
  difficulty: medium
  question: Which statement best matches Newton's third law of motion?
  choices:
  - A. An object at rest stays at rest unless acted on by a net force.
  - B. Force equals mass times acceleration.
  - C. For every action force, there is an equal and opposite reaction force acting on a different object.
  - D. Friction always opposes motion and reduces acceleration.
  answer: C
  explanation: 'C is correct because action-reaction pairs are equal in magnitude, opposite in direction, and act on two different objects. A is Newton''s first law. B is Newton''s
    second law. D is an application observation, not Newton''s third law.

    '
- id: q6
  difficulty: hard
  question: Two blocks of mass 5 kg and 3 kg are connected by a light string on a frictionless horizontal table. A horizontal force of 16 N pulls the 5 kg block to the right.
    What is the tension in the string between them?
  choices:
  - A. 16 N
  - B. 10 N
  - C. 6 N
  - D. 2 N
  answer: C
  explanation: 'C is correct because the whole system accelerates at a = F / (m1 + m2) = 16 / 8 = 2 m/s^2; the string only accelerates the trailing 3 kg block, so T = m2 *
    a = 3 * 2 = 6 N. A assumes the full pull acts on the string. B multiplies 5 * 2 (the leading block''s force requirement). D divides by total mass incorrectly.

    '
- id: model-1
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 5 and y = 8. Give the number only, rounded to three decimal places
    if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. 5 × 8 = 40
  concept: Translational dynamics
  variant: true
  choices:
  - A. 43
  - B. 56
  - C. 42
  - D. 40
- id: model-2
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 6 and y = 5. Give the number only, rounded to three decimal places
    if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. 6 × 5 = 30
  concept: Translational dynamics
  variant: true
  choices:
  - A. 11
  - B. 29
  - C. 31
  - D. 30
- id: model-3
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 9 and y = 8. Give the number only, rounded to three decimal places
    if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. 9 × 8 = 72
  concept: Translational dynamics
  variant: true
  choices:
  - A. 71
  - B. 75
  - C. 74
  - D. 72
- id: model-4
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 7 and y = 9. Give the number only, rounded to three decimal places
    if needed.
  answer: A
  explanation: Translational dynamics. R = x × y. 7 × 9 = 63
  concept: Translational dynamics
  variant: true
  choices:
  - A. 63
  - B. 62
  - C. 64
  - D. 16
- id: model-5
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 4 and y = 2. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. 4 × 2 = 8
  concept: Translational dynamics
  variant: true
  choices:
  - A. 11
  - B. 12
  - C. 8
  - D. 6
- id: model-6
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 7 and y = 8. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. 7 × 8 = 56
  concept: Translational dynamics
  variant: true
  choices:
  - A. 55
  - B. 57
  - C. 56
  - D. 15
- id: model-7
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 3 and y = 9. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. 3 × 9 = 27
  concept: Translational dynamics
  variant: true
  choices:
  - A. 30
  - B. 28
  - C. 27
  - D. 12
- id: model-8
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 8 and y = 2. Give the number only, rounded to three decimal places
    if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. 8 × 2 = 16
  concept: Translational dynamics
  variant: true
  choices:
  - A. 17
  - B. 20
  - C. 16
  - D. 10
- id: model-9
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 7 and y = 4. Give the number only, rounded to three decimal places
    if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. 7 × 4 = 28
  concept: Translational dynamics
  variant: true
  choices:
  - A. 27
  - B. 32
  - C. 29
  - D. 28
- id: model-10
  difficulty: easy
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². Use x = 4 and y = 3. Give the number only, rounded to three decimal places
    if needed.
  answer: A
  explanation: Translational dynamics. R = x × y. 4 × 3 = 12
  concept: Translational dynamics
  variant: true
  choices:
  - A. 12
  - B. 18
  - C. 16
  - D. 7
- id: model-11
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 3. The original x of 10 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Translational dynamics. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 3 = 24.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 27
  - B. 24
  - C. 28
  - D. 11
- id: model-12
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 9. The original x of 11 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 9 = 81.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 83
  - B. 99
  - C. 81
  - D. 80
- id: model-13
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 3. The original x of 4 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 3 = 6.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 7
  - B. 12
  - C. 6
  - D. 5
- id: model-14
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 6. The original x of 4 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 6 = 12.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 13
  - B. 15
  - C. 12
  - D. 24
- id: model-15
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 5. The original x of 9 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 5 = 35.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 38
  - B. 45
  - C. 34
  - D. 35
- id: model-16
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 2. The original x of 11 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Translational dynamics. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 2 = 18.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 18
  - B. 20
  - C. 22
  - D. 17
- id: model-17
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 4. The original x of 4 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 4 = 8.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 10
  - B. 9
  - C. 8
  - D. 6
- id: model-18
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 1. The original x of 5 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 1 = 3.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 4
  - B. 2
  - C. 5
  - D. 3
- id: model-19
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 4. The original x of 11 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 4 = 36.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 35
  - B. 44
  - C. 36
  - D. 13
- id: model-20
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 3. The original x of 5 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Translational dynamics. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 3 = 9.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 13
  - B. 9
  - C. 11
  - D. 8
- id: model-21
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 6. The original x of 11 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Translational dynamics. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 6 = 54.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 54
  - B. 57
  - C. 53
  - D. 56
- id: model-22
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 1. The original x of 6 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Translational dynamics. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 1 = 4.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 3
  - B. 5
  - C. 4
  - D. 8
- id: model-23
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 7. The original x of 8 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Translational dynamics. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 44
  - B. 42
  - C. 41
  - D. 13
- id: model-24
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 7. The original x of 10 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Translational dynamics. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 7 = 56.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 60
  - B. 56
  - C. 57
  - D. 55
- id: model-25
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 4. The original x of 5 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Translational dynamics. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 4 = 12.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 12
  - B. 20
  - C. 14
  - D. 13
- id: model-26
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 1. The original x of 11 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 1 = 9.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 10
  - D. 9
- id: model-27
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 5. The original x of 6 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Translational dynamics. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 5 = 20.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 19
  - B. 22
  - C. 21
  - D. 20
- id: model-28
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 3. The original x of 7 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Translational dynamics. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 3 = 15.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 19
  - B. 15
  - C. 17
  - D. 16
- id: model-29
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 7. The original x of 9 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Translational dynamics. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 7 = 49.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 49
  - B. 14
  - C. 51
  - D. 53
- id: model-30
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 2. The original x of 7 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Translational dynamics. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Translational dynamics
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 9
  - D. 11
- id: model-31
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 8. The original x of 10 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '64'
  explanation: Translational dynamics. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 8 = 64.
  concept: Translational dynamics
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 7. The original x of 4 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Translational dynamics. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 7 = 14.
  concept: Translational dynamics
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 8. The original x of 4 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Translational dynamics. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 8 = 16.
  concept: Translational dynamics
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 1. The original x of 4 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Translational dynamics. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Translational dynamics
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the net rightward force in N. x = mass in kg. y = rightward acceleration in m/s². The recorded y is 6. The original x of 9 was two units too high. Use the
    corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '42'
  explanation: Translational dynamics. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 6 = 42.
  concept: Translational dynamics
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (9, 3) and B uses (5, 6) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Translational dynamics. R = x × y. A gives 9 × 3 = 27. B gives 5 × 6 = 30. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (6, 2) and B uses (2, 2) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Translational dynamics. R = x × y. A gives 6 × 2 = 12. B gives 2 × 2 = 4. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (5, 4) and B uses (4, 6) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Translational dynamics. R = x × y. A gives 5 × 4 = 20. B gives 4 × 6 = 24. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (3, 6) and B uses (8, 4) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Translational dynamics. R = x × y. A gives 3 × 6 = 18. B gives 8 × 4 = 32. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (7, 2) and B uses (5, 9) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '31'
  explanation: Translational dynamics. R = x × y. A gives 7 × 2 = 14. B gives 5 × 9 = 45. Subtract using unrounded values to obtain 31.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (3, 8) and B uses (8, 5) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Translational dynamics. R = x × y. A gives 3 × 8 = 24. B gives 8 × 5 = 40. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (9, 5) and B uses (1, 4) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-41'
  explanation: Translational dynamics. R = x × y. A gives 9 × 5 = 45. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -41.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (5, 7) and B uses (1, 9) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26'
  explanation: Translational dynamics. R = x × y. A gives 5 × 7 = 35. B gives 1 × 9 = 9. Subtract using unrounded values to obtain -26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (4, 7) and B uses (1, 8) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Translational dynamics. R = x × y. A gives 4 × 7 = 28. B gives 1 × 8 = 8. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (6, 6) and B uses (1, 7) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-29'
  explanation: Translational dynamics. R = x × y. A gives 6 × 6 = 36. B gives 1 × 7 = 7. Subtract using unrounded values to obtain -29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (7, 1) and B uses (5, 5) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Translational dynamics. R = x × y. A gives 7 × 1 = 7. B gives 5 × 5 = 25. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (1, 2) and B uses (1, 1) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Translational dynamics. R = x × y. A gives 1 × 2 = 2. B gives 1 × 1 = 1. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (6, 3) and B uses (3, 7) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Translational dynamics. R = x × y. A gives 6 × 3 = 18. B gives 3 × 7 = 21. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (5, 6) and B uses (8, 1) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22'
  explanation: Translational dynamics. R = x × y. A gives 5 × 6 = 30. B gives 8 × 1 = 8. Subtract using unrounded values to obtain -22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (2, 2) and B uses (6, 8) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44'
  explanation: Translational dynamics. R = x × y. A gives 2 × 2 = 4. B gives 6 × 8 = 48. Subtract using unrounded values to obtain 44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (4, 6) and B uses (4, 8) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '8'
  explanation: Translational dynamics. R = x × y. A gives 4 × 6 = 24. B gives 4 × 8 = 32. Subtract using unrounded values to obtain 8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (8, 4) and B uses (2, 5) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22'
  explanation: Translational dynamics. R = x × y. A gives 8 × 4 = 32. B gives 2 × 5 = 10. Subtract using unrounded values to obtain -22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (5, 9) and B uses (1, 6) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-39'
  explanation: Translational dynamics. R = x × y. A gives 5 × 9 = 45. B gives 1 × 6 = 6. Subtract using unrounded values to obtain -39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (8, 5) and B uses (6, 9) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Translational dynamics. R = x × y. A gives 8 × 5 = 40. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (1, 4) and B uses (1, 5) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Translational dynamics. R = x × y. A gives 1 × 4 = 4. B gives 1 × 5 = 5. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (1, 9) and B uses (8, 6) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '39'
  explanation: Translational dynamics. R = x × y. A gives 1 × 9 = 9. B gives 8 × 6 = 48. Subtract using unrounded values to obtain 39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (1, 8) and B uses (6, 4) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Translational dynamics. R = x × y. A gives 1 × 8 = 8. B gives 6 × 4 = 24. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (1, 7) and B uses (9, 7) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '56'
  explanation: Translational dynamics. R = x × y. A gives 1 × 7 = 7. B gives 9 × 7 = 63. Subtract using unrounded values to obtain 56.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (5, 5) and B uses (1, 3) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22'
  explanation: Translational dynamics. R = x × y. A gives 5 × 5 = 25. B gives 1 × 3 = 3. Subtract using unrounded values to obtain -22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (1, 1) and B uses (8, 9) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '71'
  explanation: Translational dynamics. R = x × y. A gives 1 × 1 = 1. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 71.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (3, 7) and B uses (3, 2) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Translational dynamics. R = x × y. A gives 3 × 7 = 21. B gives 3 × 2 = 6. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (8, 1) and B uses (7, 3) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '13'
  explanation: Translational dynamics. R = x × y. A gives 8 × 1 = 8. B gives 7 × 3 = 21. Subtract using unrounded values to obtain 13.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (6, 8) and B uses (4, 4) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-32'
  explanation: Translational dynamics. R = x × y. A gives 6 × 8 = 48. B gives 4 × 4 = 16. Subtract using unrounded values to obtain -32.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (4, 8) and B uses (5, 1) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-27'
  explanation: Translational dynamics. R = x × y. A gives 4 × 8 = 32. B gives 5 × 1 = 5. Subtract using unrounded values to obtain -27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the net rightward force in N, find the signed change from A to B. x = mass in kg. y = rightward acceleration in m/s². A uses (2, 5) and B uses (3, 5) in (x,
    y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Translational dynamics. R = x × y. A gives 2 × 5 = 10. B gives 3 × 5 = 15. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: A 20 kg crate is pulled horizontally across a factory floor by a 120 N force. If the coefficient of kinetic friction is 0.25, find the acceleration. (Use g = 9.8
    m/s^2.)
  given: m = 20 kg, F_applied = 120 N, mu_k = 0.25, g = 9.8 m/s^2
  required: Acceleration a of the crate
  steps:
  - 'Draw the free-body diagram: weight W = mg downward, normal force N upward, applied force 120 N right, friction f_k left.'
  - Vertical equilibrium gives N = mg = (20)(9.8) = 196 N.
  - 'Compute kinetic friction: f_k = mu_k * N = 0.25 * 196 = 49 N.'
  - 'Compute net horizontal force: F_net = F_applied - f_k = 120 - 49 = 71 N.'
  - 'Apply Newton''s second law: a = F_net / m = 71 / 20 = 3.55 m/s^2.'
  answer: a = 3.55 m/s^2
  common_mistakes: 'Forgetting to subtract friction from the applied force, or setting N = applied force instead of N = mg.

    '
- id: w2
  problem: A 800 kg hoist lowers a load with a downward acceleration of 2.0 m/s^2. What is the cable tension? (Use g = 9.8 m/s^2.)
  given: m = 800 kg, a = 2.0 m/s^2 downward, g = 9.8 m/s^2
  required: Cable tension T
  steps:
  - Choose upward as positive. Downward acceleration means a_y = -2.0 m/s^2.
  - 'Write Newton''s second law vertically: T - mg = m * a_y.'
  - 'Rearrange for tension: T = m(g + a_y) = m(g - 2.0).'
  - 'Substitute values: T = 800(9.8 - 2.0) = 800(7.8).'
  - 'Calculate: T = 6240 N.'
  answer: T = 6240 N
  common_mistakes: 'Adding 2.0 to g instead of subtracting it when acceleration points downward, which would give 9440 N as if the hoist were accelerating upward.

    '
- id: case-1
  problem: Find the net rightward force in N. Mass in kg = 6. Rightward acceleration in m/s² = 3.
  given: x = 6, y = 3
  required: net rightward force in N
  steps:
  - Mass measures how strongly an object resists acceleration. The net external force produces the change in velocity.
  - x = mass in kg. y = rightward acceleration in m/s².
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: A single applied force may differ from the resultant if friction acts.
- id: case-2
  problem: Find the net rightward force in N. Mass in kg = 4. Rightward acceleration in m/s² = 5.
  given: x = 4, y = 5
  required: net rightward force in N
  steps:
  - Mass measures how strongly an object resists acceleration. The net external force produces the change in velocity.
  - x = mass in kg. y = rightward acceleration in m/s².
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: A single applied force may differ from the resultant if friction acts.
pillar: academics
order: 12
track: Core
contexts:
- college_broad
- review_college
- senior_high
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 18
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
changelog: Extended applications, reasoning and glossary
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

## A pull that changes two forces at once

A ten-kilogram crate rests on a horizontal floor. A rope pulls upward and forward at an angle whose cosine is 0.8 and sine is 0.6. For this exercise use gravitational acceleration 9.8 meters per second squared, a static friction coefficient of 0.40 and a kinetic coefficient of 0.30. Treat the rope as light and assume the crate stays in contact with the floor.

Sketch the crate alone. Earth pulls downward with magnitude 10 × 9.8 = 98 newtons. The floor supplies an upward normal force and horizontal friction. The rope exerts a diagonal tension. Its horizontal and vertical components replace the diagonal arrow when resolving forces. Counting the arrow and its components as separate forces would double the pull.

Start with a tension of 30 newtons. The upward component is 0.6 × 30 = 18 newtons. Vertical acceleration is zero, so the normal force is 98 − 18 = 80 newtons. The maximum static friction is 0.40 × 80 = 32 newtons. The horizontal pull is 0.8 × 30 = 24 newtons.

## The difference between available friction and actual friction

The floor can supply the 24 newtons needed to balance the pull. Static friction therefore has magnitude 24 newtons and points backward. Inserting 32 newtons as the actual friction would predict a backward acceleration from a forward pull on a resting crate. The contradiction tells us to reconsider the assumed friction state.

Find the limiting tension T by equating forward pull and maximum static friction. The equation is 0.8T = 0.4(98 − 0.6T). Expand to obtain 0.8T = 39.2 − 0.24T. Add 0.24T to both sides and divide 39.2 by 1.04. The limiting tension is approximately 37.69 newtons. A slightly greater pull would exceed static capacity under the model.

## Recalculate after sliding begins

Raise the tension to 50 newtons. The upward component becomes thirty newtons, so the normal force falls to 68 newtons. The horizontal pull is forty newtons and the static limit would be 27.2 newtons. The crate cannot remain at rest. Once it slides forward, kinetic friction is 0.30 × 68 = 20.4 newtons backward.

The remaining force is 40 − 20.4 = 19.6 newtons forward. Divide by ten kilograms to obtain 1.96 meters per second squared. Verify the vertical balance separately. The normal force and upward rope component add to 98 newtons, matching the weight.

If the calculation ever gives a negative normal force for an ordinary floor, the contact assumption has failed. A floor can push this crate upward but cannot pull it down to maintain contact. Also remember that the downward force exerted by the crate on the floor belongs to a different body. Its equal and opposite partner cannot cancel the upward normal in the crate’s own equation.
