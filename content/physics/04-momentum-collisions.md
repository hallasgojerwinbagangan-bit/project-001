---
id: physics-momentum-collisions
subject: Physics
title: Momentum and Collisions
summary: Track signed momentum through a collision, relate impulse to force and contact time, and check when total momentum is conserved.
objectives:
- Compute linear momentum and impulse using vector signs consistently.
- Apply the impulse-momentum theorem to find average impact forces over a collision time.
- Recover the impulse on each cart in a collision and account for the change in kinetic energy.
prerequisites:
- physics-newtons-laws-fbd
- physics-work-energy-power
last_verified: '2026-12-17'
verified_by: KitePorch
license: CC BY-NC-SA 4.0
sources:
- KitePorch original examples and exercises
formulas:
- name: Linear momentum
  expr: p = m * v
  when: Use to find the momentum of an object with mass m moving at velocity v; momentum is a vector.
- name: Impulse-momentum theorem
  expr: J = F_avg * Delta t = Delta p = m * v_f - m * v_i
  when: Use to relate average force and contact time to the change in momentum during an impact.
- name: Conservation of linear momentum
  expr: m1*v1_i + m2*v2_i = m1*v1_f + m2*v2_f
  when: Use for an isolated system where net external force along the collision axis is zero.
- name: Perfectly inelastic collision velocity
  expr: v_f = (m1*v1_i + m2*v2_i) / (m1 + m2)
  when: Use when two objects stick together after colliding and move with a single common final velocity.
- name: Force impulse
  expr: R = x × y
  when: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s.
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
- term: Contact interval
  definition: Duration of the interaction.
- term: External impulse
  definition: Time integral of the net force exerted by objects outside the chosen system. A small external impulse allows an approximate momentum balance during a short interval.
- term: Center-of-mass velocity
  definition: Total momentum divided by total mass. Internal interactions cannot change this velocity when the external impulse vanishes.
- term: Rebound
  definition: Reversal of the velocity component along a specified direction. A sign change makes the magnitude of the momentum change larger than a calculation using the difference
    of speeds.
legacy_item_ids:
  derived-quiz-medium-db9s34: derived-quiz-medium-mnqkr4
  derived-quiz-medium-ibbt2r: derived-quiz-medium-11kbn0z
  derived-quiz-hard-1fpbnye: derived-quiz-hard-hptvmu
  derived-practice-easy-jyeecb: derived-practice-easy-1e53i7v
  derived-practice-medium-jyeecb: derived-practice-medium-1e53i7v
  derived-practice-hard-jyeecb: derived-practice-hard-1e53i7v
  derived-spot-easy-1bf3fxu: derived-spot-easy-mustaq
  derived-spot-medium-wdga5h: derived-spot-medium-5im2it
  derived-spot-hard-yqxfy0: derived-spot-hard-17sq2mw
  derived-quiz-medium-131xl7j: derived-quiz-medium-1lrol33
  derived-quiz-medium-hn2jyf: derived-quiz-medium-g1usmf
  derived-quiz-hard-ko3sph: derived-quiz-hard-2jr5dh
  derived-practice-easy-15yr88v: derived-practice-easy-3e9syn
  derived-practice-medium-15yr88v: derived-practice-medium-3e9syn
  derived-practice-hard-15yr88v: derived-practice-hard-3e9syn
  derived-spot-easy-19g2l52: derived-spot-easy-b75qsm
  derived-spot-medium-f2hlkx: derived-spot-medium-1l0omw1
  derived-spot-hard-1r10mac: derived-spot-hard-g8idys
quiz:
- id: q1
  difficulty: easy
  question: What is the linear momentum of a 4.0 kg cart moving east at 5.0 m/s?
  choices:
  - A. 1.25 kg*m/s east
  - B. 9.0 kg*m/s east
  - C. 20 kg*m/s east
  - D. 0.80 kg*m/s east
  answer: C
  explanation: 'C is correct because p = m * v = 4.0 * 5.0 = 20 kg*m/s east. A divides mass by velocity. B adds mass and velocity. D inverts the division (v / m).

    '
- id: q2
  difficulty: easy
  question: A constant net force of 30 N acts on a 6.0 kg object for 2.0 seconds. What impulse is delivered?
  choices:
  - A. 15 N*s
  - B. 60 N*s
  - C. 180 N*s
  - D. 10 N*s
  answer: B
  explanation: 'B is correct because J = F * Delta t = 30 * 2.0 = 60 N*s. A divides force by time. C multiplies by the 6.0 kg mass unnecessarily. D divides 30 by 3 instead
    of multiplying.

    '
- id: q3
  difficulty: medium
  question: A 2.0 kg block moving at 6.0 m/s east collides with and sticks to a stationary 4.0 kg block. What is their common velocity after the collision?
  choices:
  - A. 1.0 m/s east
  - B. 2.0 m/s east
  - C. 3.0 m/s east
  - D. 4.0 m/s east
  answer: B
  explanation: 'B is correct because momentum conservation gives v_f = (m1*v1_i) / (m1 + m2) = (2.0 * 6.0) / (2.0 + 4.0) = 12 / 6 = 2.0 m/s east. A divides by 6.0 twice or
    uses 1/6. C averages speeds as (6 + 0)/2 = 3 without weighting by mass. D assumes the initial speed stays unchanged.

    '
- id: q4
  difficulty: medium
  question: Which statement correctly compares elastic and inelastic collisions in an isolated two-body system?
  choices:
  - A. Momentum is conserved only in elastic collisions.
  - B. Momentum is conserved in both types. Total kinetic energy is conserved only in elastic collisions.
  - C. Both momentum and kinetic energy are conserved in every collision.
  - D. In a perfectly inelastic collision, some momentum becomes heat.
  answer: B
  explanation: With no net external impulse, total momentum stays constant. An elastic collision also preserves kinetic energy. When the bodies stick, some kinetic energy
    can become internal energy while total momentum remains unchanged.
- id: q5
  difficulty: medium
  question: Why do vehicle airbags reduce injury during a crash if the passenger's change in momentum is fixed by the crash?
  choices:
  - A. They reduce the passenger's total change in momentum.
  - B. They increase the collision duration, lowering the average impact force.
  - C. They cancel momentum by creating negative mass.
  - D. They eliminate all kinetic energy before impact.
  answer: B
  explanation: 'B is correct because Delta p is fixed by stopping the passenger, and F_avg = Delta p / Delta t, so a longer stopping time Delta t produces a smaller average
    force. A is wrong because Delta p is set by the initial speed and final rest state. C is physically impossible. D is false because kinetic energy still must be dissipated;
    the airbag merely spreads the dissipation over more time and area.

    '
- id: q6
  difficulty: hard
  question: A 3.0 kg cart moving east at 4.0 m/s collides and sticks to a 1.0 kg cart moving west at 4.0 m/s. What is the velocity of the combined carts immediately after collision?
  choices:
  - A. 0 m/s
  - B. 2.0 m/s east
  - C. 2.0 m/s west
  - D. 4.0 m/s east
  answer: B
  explanation: 'B is correct because taking east as positive: p_i = (3.0)(+4.0) + (1.0)(-4.0) = 12 - 4 = +8 kg*m/s. Total mass is 4.0 kg, so v_f = +8 / 4.0 = +2.0 m/s (east).
    A wrongly treats the momenta as equal in magnitude and cancelling. C flips the sign of the net momentum. D fails to combine the masses or averages speeds without signs.

    '
- id: model-1
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 6 and y = 5. Choose the best answer. Round to three decimal
    places if needed.
  answer: A
  explanation: Force impulse. R = x × y. 6 × 5 = 30
  concept: Force impulse
  variant: true
  choices:
  - A. 30
  - B. 11
  - C. 31
  - D. 40
- id: model-2
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 1 and y = 7. Choose the best answer. Round to three decimal
    places if needed.
  answer: A
  explanation: Force impulse. R = x × y. 1 × 7 = 7
  concept: Force impulse
  variant: true
  choices:
  - A. 7
  - B. 10
  - C. 9
  - D. 11
- id: model-3
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 6 and y = 1. Choose the best answer. Round to three decimal
    places if needed.
  answer: B
  explanation: Force impulse. R = x × y. 6 × 1 = 6
  concept: Force impulse
  variant: true
  choices:
  - A. 5
  - B. 6
  - C. 10
  - D. 8
- id: model-4
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 1 and y = 2. Choose the best answer. Round to three decimal
    places if needed.
  answer: B
  explanation: Force impulse. R = x × y. 1 × 2 = 2
  concept: Force impulse
  variant: true
  choices:
  - A. 1
  - B. 2
  - C. 3
  - D. 4
- id: model-5
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 4 and y = 4. Choose the best answer. Round to three decimal
    places if needed.
  answer: D
  explanation: Force impulse. R = x × y. 4 × 4 = 16
  concept: Force impulse
  variant: true
  choices:
  - A. 18
  - B. 8
  - C. 15
  - D. 16
- id: model-6
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 8 and y = 9. Choose the best answer. Round to three decimal
    places if needed.
  answer: A
  explanation: Force impulse. R = x × y. 8 × 9 = 72
  concept: Force impulse
  variant: true
  choices:
  - A. 72
  - B. 17
  - C. 90
  - D. 71
- id: model-7
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 3 and y = 2. Choose the best answer. Round to three decimal
    places if needed.
  answer: B
  explanation: Force impulse. R = x × y. 3 × 2 = 6
  concept: Force impulse
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 8
  - D. 7
- id: model-8
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 8 and y = 7. Choose the best answer. Round to three decimal
    places if needed.
  answer: B
  explanation: Force impulse. R = x × y. 8 × 7 = 56
  concept: Force impulse
  variant: true
  choices:
  - A. 57
  - B. 56
  - C. 58
  - D. 55
- id: model-9
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 9 and y = 2. Choose the best answer. Round to three decimal
    places if needed.
  answer: A
  explanation: Force impulse. R = x × y. 9 × 2 = 18
  concept: Force impulse
  variant: true
  choices:
  - A. 18
  - B. 20
  - C. 19
  - D. 11
- id: model-10
  difficulty: easy
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. Use x = 9 and y = 4. Choose the best answer. Round to three decimal
    places if needed.
  answer: B
  explanation: Force impulse. R = x × y. 9 × 4 = 36
  concept: Force impulse
  variant: true
  choices:
  - A. 40
  - B. 36
  - C. 35
  - D. 39
- id: model-11
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 4. The original x of 10 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Force impulse. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 4 = 32.
  concept: Force impulse
  variant: true
  choices:
  - A. 32
  - B. 31
  - C. 12
  - D. 36
- id: model-12
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 8. The original x of 4 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Force impulse. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 8 = 16.
  concept: Force impulse
  variant: true
  choices:
  - A. 16
  - B. 10
  - C. 18
  - D. 17
- id: model-13
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 2. The original x of 4 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Force impulse. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 2 = 4.
  concept: Force impulse
  variant: true
  choices:
  - A. 4
  - B. 8
  - C. 7
  - D. 3
- id: model-14
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 1. The original x of 4 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Force impulse. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Force impulse
  variant: true
  choices:
  - A. 5
  - B. 4
  - C. 3
  - D. 2
- id: model-15
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 3. The original x of 4 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Force impulse. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 3 = 6.
  concept: Force impulse
  variant: true
  choices:
  - A. 10
  - B. 8
  - C. 6
  - D. 9
- id: model-16
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 8. The original x of 9 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Force impulse. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 8 = 56.
  concept: Force impulse
  variant: true
  choices:
  - A. 55
  - B. 60
  - C. 58
  - D. 56
- id: model-17
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 9. The original x of 3 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Force impulse. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 9 = 9.
  concept: Force impulse
  variant: true
  choices:
  - A. 12
  - B. 11
  - C. 9
  - D. 8
- id: model-18
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 2. The original x of 8 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Force impulse. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 2 = 12.
  concept: Force impulse
  variant: true
  choices:
  - A. 16
  - B. 12
  - C. 15
  - D. 11
- id: model-19
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 2. The original x of 7 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Force impulse. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Force impulse
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 13
  - D. 9
- id: model-20
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 5. The original x of 10 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Force impulse. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 5 = 40.
  concept: Force impulse
  variant: true
  choices:
  - A. 50
  - B. 43
  - C. 42
  - D. 40
- id: model-21
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 5. The original x of 11 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Force impulse. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 5 = 45.
  concept: Force impulse
  variant: true
  choices:
  - A. 48
  - B. 55
  - C. 45
  - D. 49
- id: model-22
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 5. The original x of 7 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Force impulse. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 5 = 25.
  concept: Force impulse
  variant: true
  choices:
  - A. 25
  - B. 28
  - C. 27
  - D. 29
- id: model-23
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 6. The original x of 11 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Force impulse. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 6 = 54.
  concept: Force impulse
  variant: true
  choices:
  - A. 15
  - B. 53
  - C. 54
  - D. 58
- id: model-24
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 9. The original x of 9 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Force impulse. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 9 = 63.
  concept: Force impulse
  variant: true
  choices:
  - A. 63
  - B. 62
  - C. 16
  - D. 67
- id: model-25
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 6. The original x of 5 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Force impulse. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 6 = 18.
  concept: Force impulse
  variant: true
  choices:
  - A. 17
  - B. 20
  - C. 21
  - D. 18
- id: model-26
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 7. The original x of 6 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Force impulse. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 7 = 28.
  concept: Force impulse
  variant: true
  choices:
  - A. 27
  - B. 30
  - C. 28
  - D. 31
- id: model-27
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 4. The original x of 4 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Force impulse. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 4 = 8.
  concept: Force impulse
  variant: true
  choices:
  - A. 12
  - B. 16
  - C. 8
  - D. 6
- id: model-28
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 9. The original x of 8 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Force impulse. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 9 = 54.
  concept: Force impulse
  variant: true
  choices:
  - A. 72
  - B. 54
  - C. 58
  - D. 15
- id: model-29
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 7. The original x of 5 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Force impulse. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 7 = 21.
  concept: Force impulse
  variant: true
  choices:
  - A. 21
  - B. 24
  - C. 20
  - D. 10
- id: model-30
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 7. The original x of 11 was two units too high.
    Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Force impulse. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 7 = 63.
  concept: Force impulse
  variant: true
  choices:
  - A. 64
  - B. 16
  - C. 67
  - D. 63
- id: model-31
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 7. The original x of 8 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '42'
  explanation: Force impulse. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Force impulse
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 1. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Force impulse. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 1 = 1.
  concept: Force impulse
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 4. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '28'
  explanation: Force impulse. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 4 = 28.
  concept: Force impulse
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 5. The original x of 9 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '35'
  explanation: Force impulse. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 5 = 35.
  concept: Force impulse
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the eastward impulse in N s. x = constant eastward net force in N. y = contact time in s. The recorded y is 5. The original x of 3 was two units too high.
    Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Force impulse. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 5 = 5.
  concept: Force impulse
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (4, 8) and B uses (8, 3)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Force impulse. R = x × y. A gives 4 × 8 = 32. B gives 8 × 3 = 24. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (9, 3) and B uses (2, 6)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Force impulse. R = x × y. A gives 9 × 3 = 27. B gives 2 × 6 = 12. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (3, 8) and B uses (1, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-20'
  explanation: Force impulse. R = x × y. A gives 3 × 8 = 24. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -20.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (4, 5) and B uses (4, 2)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Force impulse. R = x × y. A gives 4 × 5 = 20. B gives 4 × 2 = 8. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (4, 9) and B uses (3, 9)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Force impulse. R = x × y. A gives 4 × 9 = 36. B gives 3 × 9 = 27. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (6, 6) and B uses (2, 9)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18'
  explanation: Force impulse. R = x × y. A gives 6 × 6 = 36. B gives 2 × 9 = 18. Subtract using unrounded values to obtain -18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (2, 7) and B uses (9, 9)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '67'
  explanation: Force impulse. R = x × y. A gives 2 × 7 = 14. B gives 9 × 9 = 81. Subtract using unrounded values to obtain 67.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (4, 6) and B uses (7, 2)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Force impulse. R = x × y. A gives 4 × 6 = 24. B gives 7 × 2 = 14. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (7, 7) and B uses (3, 3)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Force impulse. R = x × y. A gives 7 × 7 = 49. B gives 3 × 3 = 9. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (3, 4) and B uses (5, 9)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '33'
  explanation: Force impulse. R = x × y. A gives 3 × 4 = 12. B gives 5 × 9 = 45. Subtract using unrounded values to obtain 33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (7, 3) and B uses (1, 3)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18'
  explanation: Force impulse. R = x × y. A gives 7 × 3 = 21. B gives 1 × 3 = 3. Subtract using unrounded values to obtain -18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (8, 6) and B uses (8, 1)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-40'
  explanation: Force impulse. R = x × y. A gives 8 × 6 = 48. B gives 8 × 1 = 8. Subtract using unrounded values to obtain -40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (6, 3) and B uses (6, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Force impulse. R = x × y. A gives 6 × 3 = 18. B gives 6 × 4 = 24. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (8, 3) and B uses (1, 6)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18'
  explanation: Force impulse. R = x × y. A gives 8 × 3 = 24. B gives 1 × 6 = 6. Subtract using unrounded values to obtain -18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (2, 6) and B uses (3, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Force impulse. R = x × y. A gives 2 × 6 = 12. B gives 3 × 5 = 15. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (1, 4) and B uses (7, 1)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Force impulse. R = x × y. A gives 1 × 4 = 4. B gives 7 × 1 = 7. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (4, 2) and B uses (5, 4)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Force impulse. R = x × y. A gives 4 × 2 = 8. B gives 5 × 4 = 20. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (3, 9) and B uses (9, 8)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '45'
  explanation: Force impulse. R = x × y. A gives 3 × 9 = 27. B gives 9 × 8 = 72. Subtract using unrounded values to obtain 45.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (2, 9) and B uses (8, 2)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Force impulse. R = x × y. A gives 2 × 9 = 18. B gives 8 × 2 = 16. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (9, 9) and B uses (5, 1)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-76'
  explanation: Force impulse. R = x × y. A gives 9 × 9 = 81. B gives 5 × 1 = 5. Subtract using unrounded values to obtain -76.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (7, 2) and B uses (2, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Force impulse. R = x × y. A gives 7 × 2 = 14. B gives 2 × 5 = 10. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (3, 3) and B uses (5, 6)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '21'
  explanation: Force impulse. R = x × y. A gives 3 × 3 = 9. B gives 5 × 6 = 30. Subtract using unrounded values to obtain 21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (5, 9) and B uses (6, 8)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Force impulse. R = x × y. A gives 5 × 9 = 45. B gives 6 × 8 = 48. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (1, 3) and B uses (6, 5)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Force impulse. R = x × y. A gives 1 × 3 = 3. B gives 6 × 5 = 30. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (8, 1) and B uses (5, 3)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Force impulse. R = x × y. A gives 8 × 1 = 8. B gives 5 × 3 = 15. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (6, 4) and B uses (8, 8)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Force impulse. R = x × y. A gives 6 × 4 = 24. B gives 8 × 8 = 64. Subtract using unrounded values to obtain 40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (1, 6) and B uses (9, 1)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Force impulse. R = x × y. A gives 1 × 6 = 6. B gives 9 × 1 = 9. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (3, 5) and B uses (7, 6)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '27'
  explanation: Force impulse. R = x × y. A gives 3 × 5 = 15. B gives 7 × 6 = 42. Subtract using unrounded values to obtain 27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (7, 1) and B uses (5, 7)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '28'
  explanation: Force impulse. R = x × y. A gives 7 × 1 = 7. B gives 5 × 7 = 35. Subtract using unrounded values to obtain 28.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the eastward impulse in N s, find the signed change from A to B. x = constant eastward net force in N. y = contact time in s. A uses (5, 4) and B uses (1, 8)
    in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Force impulse. R = x × y. A gives 5 × 4 = 20. B gives 1 × 8 = 8. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: A 0.25 kg ball strikes a wall horizontally at 10 m/s and rebounds straight back at 8.0 m/s. If the contact time is 0.020 s, find the change in momentum and the average
    force exerted by the wall on the ball.
  given: m = 0.25 kg, v_i = +10 m/s toward wall, v_f = -8.0 m/s away from wall, Delta t = 0.020 s
  required: Delta p and F_avg
  steps:
  - 'Choose the direction toward the wall as positive: v_i = +10 m/s, v_f = -8.0 m/s.'
  - 'Compute initial momentum: p_i = m*v_i = (0.25)(10) = +2.5 kg*m/s.'
  - 'Compute final momentum: p_f = m*v_f = (0.25)(-8.0) = -2.0 kg*m/s.'
  - 'Find change in momentum: Delta p = p_f - p_i = -2.0 - 2.5 = -4.5 kg*m/s.'
  - 'Compute average force: F_avg = Delta p / Delta t = -4.5 / 0.020 = -225 N (225 N directed away from the wall).'
  answer: Delta p = -4.5 kg*m/s; F_avg = 225 N away from the wall
  common_mistakes: 'Ignoring the rebound direction and computing Delta p as 2.5 - 2.0 = 0.5 kg*m/s instead of assigning a negative sign to the rebound velocity.

    '
- id: w2
  problem: A 20,000 kg railcar moving at 3.0 m/s east couples with a stationary 10,000 kg railcar. Find the common speed after coupling and the kinetic energy lost during the
    coupling.
  given: m1 = 20,000 kg, v1_i = 3.0 m/s east, m2 = 10,000 kg, v2_i = 0 m/s
  required: Common speed v_f and kinetic energy loss Delta KE
  steps:
  - 'Apply conservation of momentum: m1*v1_i = (m1 + m2)*v_f.'
  - 'Solve for v_f: v_f = (20,000 * 3.0) / (20,000 + 10,000) = 60,000 / 30,000 = 2.0 m/s east.'
  - 'Compute initial kinetic energy: KE_i = (1/2)(20,000)(3.0)^2 = 90,000 J.'
  - 'Compute final kinetic energy: KE_f = (1/2)(30,000)(2.0)^2 = 60,000 J.'
  - 'Find energy loss: Delta KE = 90,000 - 60,000 = 30,000 J lost.'
  answer: v_f = 2.0 m/s east; Delta KE = 30,000 J lost
  common_mistakes: 'Using kinetic energy conservation to solve for v_f in a coupling problem, or forgetting to include m1 + m2 as the combined mass after sticking.

    '
- id: case-1
  problem: Find the eastward impulse in N s. Constant eastward net force in N = 6. Contact time in s = 3.
  given: x = 6, y = 3
  required: eastward impulse in N s
  steps:
  - The area under a force versus time graph measures momentum change. A constant force makes that area rectangular.
  - x = constant eastward net force in N. y = contact time in s.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: An impulse is a change in momentum. Add the initial momentum to find the final value.
- id: case-2
  problem: Find the eastward impulse in N s. Constant eastward net force in N = 4. Contact time in s = 5.
  given: x = 4, y = 5
  required: eastward impulse in N s
  steps:
  - The area under a force versus time graph measures momentum change. A constant force makes that area rectangular.
  - x = constant eastward net force in N. y = contact time in s.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: An impulse is a change in momentum. Add the initial momentum to find the final value.
pillar: academics
order: 14
track: Core
contexts:
- college_broad
- review_college
capabilities:
  assessments: true
version: 2026.12.17-r5
curriculum_code: KitePorch independent review
semester: Flexible review
minutes: 18
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
changelog: Distinguished momentum from kinetic energy and corrected force symbols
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

## Two carts share one velocity

Take east as positive. A two-kilogram cart travels east at five meters per second. A three-kilogram cart travels west at two meters per second. They couple during a brief encounter on a level track. Assume the net external horizontal impulse on the pair is negligible over the contact interval.

The first momentum is 2 × 5 = 10 kilogram meters per second. The second is 3 × (−2) = −6 in the same units. Adding the signed momenta gives four kilogram meters per second east. Because the carts move together afterward, their combined momentum is five kilograms times their shared velocity. Dividing four by five yields 0.8 meter per second east.

A tempting calculation adds both initial momentum magnitudes and divides sixteen by five. That predicts 3.2 meters per second east and requires an extra twelve kilogram meters per second of external impulse. Nothing in this model supplies it. An explicit positive direction makes the inconsistency visible.

## Inspect each cart separately

The first cart ends with momentum 2 × 0.8 = 1.6. Its impulse equals 1.6 − 10 = −8.4 newton seconds. The second cart ends with momentum 3 × 0.8 = 2.4. Its impulse is 2.4 − (−6) = 8.4 newton seconds. The impulses cancel for the pair even though each cart changes motion substantially.

Suppose contact lasts 0.12 second. Divide each impulse by that duration to obtain average forces of −70 and +70 newtons. These values describe the averages during the encounter. The maximum force cannot be recovered from the impulse and time alone because several different force histories can have the same area.

## Account for the kinetic energy

The initial kinetic energies are 0.5 × 2 × 25 = 25 joules and 0.5 × 3 × 4 = 6 joules. The system begins with 31 joules of kinetic energy. The coupled carts have 0.5 × 5 × 0.8² = 1.6 joules afterward. The decrease is 29.4 joules. Internal deformation, vibration and heating can account for a reduction in organized motion.

What remains unchanged is the center-of-mass velocity. Initially the total momentum divided by total mass gives 4/5 meter per second. After coupling, that velocity describes both carts. In a different collision where the carts separate, the same system balance still constrains their final velocities. One equation alone would then leave two unknowns. Seek another physical condition before predicting both results.
