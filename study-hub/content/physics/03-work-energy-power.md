---
id: physics-work-energy-power
subject: Physics
title: Work, Energy, and Power
summary: Use work and energy to solve motion problems. Distinguish average power from instantaneous power and identify what limits mechanical efficiency.
objectives:
- Calculate work done by a force using force, displacement, and the angle between them.
- Apply the work-energy theorem and conservation of mechanical energy to solve motion problems.
- Reconcile a cart’s kinetic-energy change with separate work contributions and two definitions of average power.
prerequisites:
- physics-newtons-laws-fbd
- physics-units-vectors-kinematics
last_verified: '2026-12-17'
verified_by: KitePorch
license: CC BY-NC-SA 4.0
sources:
- KitePorch original examples and exercises
formulas:
- name: Work done by a constant force
  expr: W = F * d * cos(theta)
  when: Use when a constant force F acts over displacement d at angle theta to the motion.
- name: Kinetic energy
  expr: KE = (1/2) * m * v^2
  when: Use to find the energy of motion for an object of mass m moving at speed v.
- name: Gravitational potential energy
  expr: PE = m * g * h
  when: Use to find stored energy relative to a reference height h near Earth's surface.
- name: Average power
  expr: P_avg = W / Δt
  when: Divide work by elapsed time. For a constant force parallel to the motion, multiply force by average velocity along the force.
- name: Mechanical efficiency
  expr: efficiency = (useful output energy / total input energy) * 100%
  when: Use to express how much input energy becomes useful work rather than losses such as heat or friction.
- name: Parallel work
  expr: R = x × y
  when: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m.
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
- term: Parallel component
  definition: Projection onto the displacement direction.
- term: Work–energy theorem
  definition: The net work of all forces acting on a particle equals its change in kinetic energy. Each contribution uses the displacement of the point to which the force applies
    in the chosen model.
- term: Dissipation
  definition: Transfer of organized mechanical energy into internal energy through processes such as sliding friction. The mechanical subtotal can fall while total energy is
    conserved.
- term: Average power
  definition: Energy transferred or work done over a specified interval divided by its duration. Name the source of the work to avoid confusing input and net power.
legacy_item_ids:
  derived-quiz-medium-nkvwre: derived-quiz-medium-1fb0xtm
  derived-quiz-medium-1mubm3z: derived-quiz-medium-1kq14b3
  derived-quiz-hard-x2lpb4: derived-quiz-hard-1o7g3r4
  derived-practice-easy-1bxn7dl: derived-practice-easy-1b44um1
  derived-practice-medium-1bxn7dl: derived-practice-medium-1b44um1
  derived-practice-hard-1bxn7dl: derived-practice-hard-1b44um1
  derived-spot-easy-twtyl4: derived-spot-easy-u0jy9k
  derived-spot-medium-1yfrlr3: derived-spot-medium-166j933
  derived-spot-hard-5ena9i: derived-spot-hard-fbv992
  derived-quiz-medium-1wob6ax: derived-quiz-medium-1aukfd5
  derived-quiz-medium-1mh9kg7: derived-quiz-medium-le6o4n
  derived-quiz-hard-v8n8hb: derived-quiz-hard-1ygn9sf
  derived-practice-easy-1jay5hd: derived-practice-easy-lfcrz5
  derived-practice-medium-1jay5hd: derived-practice-medium-lfcrz5
  derived-practice-hard-1jay5hd: derived-practice-hard-lfcrz5
  derived-spot-easy-ezl69c: derived-spot-easy-1h7ci8g
  derived-spot-medium-c0ktp3: derived-spot-medium-1r6jrnb
  derived-spot-hard-1nlfbha: derived-spot-hard-1gjbzge
quiz:
- id: q1
  difficulty: easy
  question: A worker pushes a crate with a constant horizontal force of 50 N through a distance of 4 m. How much work is done?
  choices:
  - A. 12.5 J
  - B. 54 J
  - C. 200 J
  - D. 0 J
  answer: C
  explanation: 'C is correct because the force is along the displacement (theta = 0), so W = F * d * cos(0) = 50 * 4 * 1 = 200 J. A divides force by distance instead of multiplying.
    B adds the numbers. D is wrong because the force has a non-zero component along the motion.

    '
- id: q2
  difficulty: easy
  question: A 2.0 kg ball moves at 3.0 m/s. What is its kinetic energy?
  choices:
  - A. 3.0 J
  - B. 6.0 J
  - C. 9.0 J
  - D. 18.0 J
  answer: C
  explanation: 'C is correct because KE = (1/2) * m * v^2 = 0.5 * 2.0 * (3.0)^2 = 1.0 * 9.0 = 9.0 J. A forgets to square the speed (0.5 * 2 * 3 = 3). B treats speed as velocity
    without squaring and drops 1/2. D omits the 1/2 factor entirely (2 * 9 = 18).

    '
- id: q3
  difficulty: medium
  question: A forklift lifts a 100 kg load vertically upward by 5.0 m at constant speed. What is the change in gravitational potential energy? (Use g = 9.8 m/s^2.)
  choices:
  - A. 490 J
  - B. 4900 J
  - C. 980 J
  - D. 50 J
  answer: B
  explanation: 'B is correct because Delta PE = m * g * h = 100 * 9.8 * 5.0 = 4900 J. A misses the height factor of 5. C uses g = 2 or divides by 5. D multiplies mass by height
    and ignores g.

    '
- id: q4
  difficulty: medium
  question: A force of 40 N pulls a cart at an angle of 60 degrees above the horizontal over a displacement of 10 m. How much work does the force do? (Use cos(60) = 0.5.)
  choices:
  - A. 200 J
  - B. 400 J
  - C. 346 J
  - D. 0 J
  answer: A
  explanation: 'A is correct because W = F * d * cos(theta) = 40 * 10 * 0.5 = 200 J. B ignores the angle and computes 40 * 10 = 400 J. C uses sin(60) ≈ 0.866 instead of cos(60).
    D assumes perpendicular force (cos(90) = 0).

    '
- id: q5
  difficulty: medium
  question: A motor does 6000 J of useful work in 20 seconds. What is its average useful output power?
  choices:
  - A. 120,000 W
  - B. 300 W
  - C. 120 W
  - D. 30 W
  answer: B
  explanation: 'B is correct because P = W / t = 6000 / 20 = 300 W. A multiplies work and time instead of dividing. C divides by 50 or miscalculates 600/5. D drops a factor
    of 10.

    '
- id: q6
  difficulty: hard
  question: An electric hoist has an input power of 2000 W and an efficiency of 75%. What useful lifting power does it deliver?
  choices:
  - A. 1500 W
  - B. 2670 W
  - C. 500 W
  - D. 2000 W
  answer: A
  explanation: 'A is correct because useful output power = efficiency * input power = 0.75 * 2000 = 1500 W. B divides by 0.75 instead of multiplying. C subtracts 75% of 2000
    incorrectly as the loss only (loss = 500 W). D ignores losses altogether.

    '
- id: model-1
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 2 and y = 2. Choose the best answer. Round to
    three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. 2 × 2 = 4
  concept: Parallel work
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 4
  - D. 7
- id: model-2
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 2 and y = 6. Choose the best answer. Round to
    three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. 2 × 6 = 12
  concept: Parallel work
  variant: true
  choices:
  - A. 12
  - B. 16
  - C. 11
  - D. 24
- id: model-3
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 4 and y = 9. Choose the best answer. Round to
    three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. 4 × 9 = 36
  concept: Parallel work
  variant: true
  choices:
  - A. 36
  - B. 13
  - C. 37
  - D. 38
- id: model-4
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 5 and y = 7. Choose the best answer. Round to
    three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. 5 × 7 = 35
  concept: Parallel work
  variant: true
  choices:
  - A. 34
  - B. 37
  - C. 35
  - D. 39
- id: model-5
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 9 and y = 2. Choose the best answer. Round to
    three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. 9 × 2 = 18
  concept: Parallel work
  variant: true
  choices:
  - A. 17
  - B. 11
  - C. 18
  - D. 19
- id: model-6
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 9 and y = 8. Choose the best answer. Round to
    three decimal places if needed.
  answer: D
  explanation: Parallel work. R = x × y. 9 × 8 = 72
  concept: Parallel work
  variant: true
  choices:
  - A. 75
  - B. 74
  - C. 88
  - D. 72
- id: model-7
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 3 and y = 7. Choose the best answer. Round to
    three decimal places if needed.
  answer: D
  explanation: Parallel work. R = x × y. 3 × 7 = 21
  concept: Parallel work
  variant: true
  choices:
  - A. 24
  - B. 25
  - C. 23
  - D. 21
- id: model-8
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 2 and y = 9. Choose the best answer. Round to
    three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. 2 × 9 = 18
  concept: Parallel work
  variant: true
  choices:
  - A. 22
  - B. 20
  - C. 18
  - D. 21
- id: model-9
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 9 and y = 9. Choose the best answer. Round to
    three decimal places if needed.
  answer: B
  explanation: Parallel work. R = x × y. 9 × 9 = 81
  concept: Parallel work
  variant: true
  choices:
  - A. 83
  - B. 81
  - C. 99
  - D. 18
- id: model-10
  difficulty: easy
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. Use x = 5 and y = 2. Choose the best answer. Round to
    three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. 5 × 2 = 10
  concept: Parallel work
  variant: true
  choices:
  - A. 14
  - B. 11
  - C. 10
  - D. 9
- id: model-11
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 7. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 7 = 14.
  concept: Parallel work
  variant: true
  choices:
  - A. 14
  - B. 18
  - C. 16
  - D. 13
- id: model-12
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 8. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 8 = 48.
  concept: Parallel work
  variant: true
  choices:
  - A. 64
  - B. 49
  - C. 48
  - D. 47
- id: model-13
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 6. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Parallel work. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 6 = 6.
  concept: Parallel work
  variant: true
  choices:
  - A. 7
  - B. 6
  - C. 18
  - D. 10
- id: model-14
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 8. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Parallel work. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 8 = 8.
  concept: Parallel work
  variant: true
  choices:
  - A. 24
  - B. 8
  - C. 12
  - D. 7
- id: model-15
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 6. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 6 = 24.
  concept: Parallel work
  variant: true
  choices:
  - A. 24
  - B. 23
  - C. 28
  - D. 10
- id: model-16
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 1. The original x of 7 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Parallel work. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 1 = 5.
  concept: Parallel work
  variant: true
  choices:
  - A. 4
  - B. 5
  - C. 9
  - D. 7
- id: model-17
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 7. The original x of 10 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 7 = 56.
  concept: Parallel work
  variant: true
  choices:
  - A. 56
  - B. 55
  - C. 58
  - D. 15
- id: model-18
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 6. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Parallel work. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 6 = 18.
  concept: Parallel work
  variant: true
  choices:
  - A. 22
  - B. 30
  - C. 19
  - D. 18
- id: model-19
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 1. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Parallel work. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 1 = 4.
  concept: Parallel work
  variant: true
  choices:
  - A. 3
  - B. 7
  - C. 6
  - D. 4
- id: model-20
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 2. The original x of 3 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Parallel work. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 2 = 2.
  concept: Parallel work
  variant: true
  choices:
  - A. 3
  - B. 2
  - C. 4
  - D. 6
- id: model-21
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 2. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Parallel work. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 2 = 8.
  concept: Parallel work
  variant: true
  choices:
  - A. 12
  - B. 6
  - C. 10
  - D. 8
- id: model-22
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 4. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 4 = 12.
  concept: Parallel work
  variant: true
  choices:
  - A. 12
  - B. 11
  - C. 13
  - D. 7
- id: model-23
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 3. The original x of 6 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Parallel work. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 3 = 12.
  concept: Parallel work
  variant: true
  choices:
  - A. 18
  - B. 14
  - C. 16
  - D. 12
- id: model-24
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 9. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 9 = 54.
  concept: Parallel work
  variant: true
  choices:
  - A. 54
  - B. 57
  - C. 58
  - D. 72
- id: model-25
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 7. The original x of 11 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 7 = 63.
  concept: Parallel work
  variant: true
  choices:
  - A. 65
  - B. 16
  - C. 63
  - D. 77
- id: model-26
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 3. The original x of 5 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: A
  explanation: Parallel work. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 3 = 9.
  concept: Parallel work
  variant: true
  choices:
  - A. 9
  - B. 8
  - C. 11
  - D. 15
- id: model-27
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 8. The original x of 9 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: B
  explanation: Parallel work. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 8 = 56.
  concept: Parallel work
  variant: true
  choices:
  - A. 58
  - B. 56
  - C. 57
  - D. 15
- id: model-28
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 2. The original x of 8 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 2 = 12.
  concept: Parallel work
  variant: true
  choices:
  - A. 11
  - B. 16
  - C. 12
  - D. 14
- id: model-29
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 1. The original x of 4 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: C
  explanation: Parallel work. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 1 = 2.
  concept: Parallel work
  variant: true
  choices:
  - A. 5
  - B. 6
  - C. 2
  - D. 4
- id: model-30
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 6. The original x of 10 was two units
    too high. Use the corrected x. Choose the best answer. Round to three decimal places if needed.
  answer: D
  explanation: Parallel work. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 6 = 48.
  concept: Parallel work
  variant: true
  choices:
  - A. 49
  - B. 51
  - C. 60
  - D. 48
- id: model-31
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 5. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '45'
  explanation: Parallel work. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 5 = 45.
  concept: Parallel work
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 2. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Parallel work. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 2 = 16.
  concept: Parallel work
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 9. The original x of 3 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Parallel work. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 9 = 9.
  concept: Parallel work
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 5. The original x of 9 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '35'
  explanation: Parallel work. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 5 = 35.
  concept: Parallel work
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the work by that parallel force in J. x = constant forward force in N. y = forward displacement in m. The recorded y is 8. The original x of 6 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '32'
  explanation: Parallel work. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 8 = 32.
  concept: Parallel work
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (3, 2) and
    B uses (5, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Parallel work. R = x × y. A gives 3 × 2 = 6. B gives 5 × 3 = 15. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (2, 5) and
    B uses (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Parallel work. R = x × y. A gives 2 × 5 = 10. B gives 8 × 1 = 8. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (5, 6) and
    B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Parallel work. R = x × y. A gives 5 × 6 = 30. B gives 6 × 6 = 36. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (6, 5) and
    B uses (4, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-10'
  explanation: Parallel work. R = x × y. A gives 6 × 5 = 30. B gives 4 × 5 = 20. Subtract using unrounded values to obtain -10.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (8, 5) and
    B uses (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Parallel work. R = x × y. A gives 8 × 5 = 40. B gives 6 × 4 = 24. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (4, 4) and
    B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Parallel work. R = x × y. A gives 4 × 4 = 16. B gives 9 × 1 = 9. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (6, 3) and
    B uses (7, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Parallel work. R = x × y. A gives 6 × 3 = 18. B gives 7 × 1 = 7. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (1, 5) and
    B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '23'
  explanation: Parallel work. R = x × y. A gives 1 × 5 = 5. B gives 7 × 4 = 28. Subtract using unrounded values to obtain 23.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (3, 5) and
    B uses (2, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Parallel work. R = x × y. A gives 3 × 5 = 15. B gives 2 × 8 = 16. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (1, 7) and
    B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Parallel work. R = x × y. A gives 1 × 7 = 7. B gives 2 × 4 = 8. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (8, 3) and
    B uses (9, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Parallel work. R = x × y. A gives 8 × 3 = 24. B gives 9 × 3 = 27. Subtract using unrounded values to obtain 3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (4, 7) and
    B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-24'
  explanation: Parallel work. R = x × y. A gives 4 × 7 = 28. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (7, 6) and
    B uses (1, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-39'
  explanation: Parallel work. R = x × y. A gives 7 × 6 = 42. B gives 1 × 3 = 3. Subtract using unrounded values to obtain -39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (5, 3) and
    B uses (2, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Parallel work. R = x × y. A gives 5 × 3 = 15. B gives 2 × 3 = 6. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (8, 1) and
    B uses (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Parallel work. R = x × y. A gives 8 × 1 = 8. B gives 3 × 1 = 3. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (6, 6) and
    B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-15'
  explanation: Parallel work. R = x × y. A gives 6 × 6 = 36. B gives 7 × 3 = 21. Subtract using unrounded values to obtain -15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (4, 5) and
    B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '52'
  explanation: Parallel work. R = x × y. A gives 4 × 5 = 20. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 52.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (6, 4) and
    B uses (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '39'
  explanation: Parallel work. R = x × y. A gives 6 × 4 = 24. B gives 7 × 9 = 63. Subtract using unrounded values to obtain 39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (9, 1) and
    B uses (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '31'
  explanation: Parallel work. R = x × y. A gives 9 × 1 = 9. B gives 5 × 8 = 40. Subtract using unrounded values to obtain 31.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (7, 1) and
    B uses (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Parallel work. R = x × y. A gives 7 × 1 = 7. B gives 6 × 1 = 6. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (7, 4) and
    B uses (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '36'
  explanation: Parallel work. R = x × y. A gives 7 × 4 = 28. B gives 8 × 8 = 64. Subtract using unrounded values to obtain 36.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (2, 8) and
    B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Parallel work. R = x × y. A gives 2 × 8 = 16. B gives 5 × 4 = 20. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (2, 4) and
    B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Parallel work. R = x × y. A gives 2 × 4 = 8. B gives 7 × 2 = 14. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (9, 3) and
    B uses (9, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Parallel work. R = x × y. A gives 9 × 3 = 27. B gives 9 × 4 = 36. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (1, 4) and
    B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '50'
  explanation: Parallel work. R = x × y. A gives 1 × 4 = 4. B gives 9 × 6 = 54. Subtract using unrounded values to obtain 50.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (1, 3) and
    B uses (6, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '39'
  explanation: Parallel work. R = x × y. A gives 1 × 3 = 3. B gives 6 × 7 = 42. Subtract using unrounded values to obtain 39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (2, 3) and
    B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '39'
  explanation: Parallel work. R = x × y. A gives 2 × 3 = 6. B gives 5 × 9 = 45. Subtract using unrounded values to obtain 39.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (3, 1) and
    B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Parallel work. R = x × y. A gives 3 × 1 = 3. B gives 3 × 9 = 27. Subtract using unrounded values to obtain 24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (7, 3) and
    B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Parallel work. R = x × y. A gives 7 × 3 = 21. B gives 5 × 5 = 25. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the work by that parallel force in J, find the signed change from A to B. x = constant forward force in N. y = forward displacement in m. A uses (8, 9) and
    B uses (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-71'
  explanation: Parallel work. R = x × y. A gives 8 × 9 = 72. B gives 1 × 1 = 1. Subtract using unrounded values to obtain -71.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: A 5.0 kg package slides down a frictionless ramp from a vertical height of 4.0 m and reaches the bottom moving horizontally. Find its speed at the bottom. (Use g
    = 9.8 m/s^2.)
  given: m = 5.0 kg, h = 4.0 m, v_0 = 0 m/s, frictionless ramp, g = 9.8 m/s^2
  required: Speed v at the bottom of the ramp
  steps:
  - 'Identify mechanical energy conservation: initial gravitational PE converts entirely into KE at the bottom.'
  - 'Write the balance: m*g*h = (1/2)*m*v^2.'
  - 'Cancel mass m from both sides: g*h = (1/2)*v^2.'
  - 'Solve for v: v = sqrt(2*g*h) = sqrt(2 * 9.8 * 4.0).'
  - 'Calculate: v = sqrt(78.4) ≈ 8.85 m/s.'
  answer: v ≈ 8.85 m/s
  common_mistakes: 'Forgetting the square root or dropping the factor of 2 in 2gh, or keeping mass in the equation and making arithmetic errors when it should cancel.

    '
- id: w2
  problem: A conveyor motor lifts 20 boxes per minute, each of mass 15 kg, to a height of 3.0 m. If the motor draws 300 W of electrical power, what is its efficiency? (Use
    g = 10 m/s^2.)
  given: 20 boxes/min, mass per box = 15 kg, height = 3.0 m, input power = 300 W, g = 10 m/s^2
  required: Mechanical efficiency
  steps:
  - 'Compute useful work per box: W_box = m*g*h = 15 * 10 * 3.0 = 450 J.'
  - 'Compute total useful work per minute: 20 boxes * 450 J = 9000 J.'
  - 'Compute useful output power: P_out = 9000 J / 60 s = 150 W.'
  - 'Compute efficiency: efficiency = (P_out / P_in) * 100% = (150 / 300) * 100% = 50%.'
  answer: 50%
  common_mistakes: 'Forgetting to convert per-minute rate to per-second power (leaving 9000 W and getting 3000% efficiency), or dividing input power by output power instead
    of output over input.

    '
- id: case-1
  problem: Find the work by that parallel force in J. Constant forward force in N = 6. Forward displacement in m = 3.
  given: x = 6, y = 3
  required: work by that parallel force in J
  steps:
  - Only the component along displacement transfers energy by translation. For an aligned force the component is the whole magnitude.
  - x = constant forward force in N. y = forward displacement in m.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: A perpendicular force contributes zero translational work even if it is large.
- id: case-2
  problem: Find the work by that parallel force in J. Constant forward force in N = 4. Forward displacement in m = 5.
  given: x = 4, y = 5
  required: work by that parallel force in J
  steps:
  - Only the component along displacement transfers energy by translation. For an aligned force the component is the whole magnitude.
  - x = constant forward force in N. y = forward displacement in m.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: A perpendicular force contributes zero translational work even if it is large.
pillar: academics
order: 13
track: Core
contexts:
- college_broad
- review_college
- senior_high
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

Work, energy, and power connect forces to practical engineering cost and performance metrics. In Industrial Engineering, energy conservation governs material handling, packaging drops, and conveyor design, while power and efficiency determine motor sizing, utility cost, and line capacity. Entrance exams test work with angles, kinetic/potential energy formulas, conservation of energy, and power calculations.

## Key ideas

{{Work|the energy transferred when a force acts through a displacement; measured in joules (J)}} is `W = F * d * cos(theta)`. Only the force component along displacement does work. A force perpendicular to motion (theta = 90 degrees) does zero work—this is why the normal force on a level floor transfers no energy to a sliding box.

{{Kinetic energy|the energy an object possesses due to its motion, equal to one-half mass times speed squared}} is `KE = (1/2) * m * v^2`. It is always nonnegative and scales with the square of speed, so doubling speed quadruples kinetic energy.

{{Potential energy|stored energy an object has due to its position or configuration, such as height above a reference level}} in a uniform gravitational field near Earth is `PE = m * g * h`, where `h` is measured from any chosen reference level. {{Conservative force|a force such as gravity or an ideal spring force whose work depends only on endpoints, not path}} allows total mechanical energy `E = KE + PE` to stay constant when no external non-conservative forces (like friction or applied motors) act.

The work-energy theorem says the net work done on an object equals its change in kinetic energy: `W_net = Delta KE`. For friction doing negative work, use its signed work: `KE_initial + PE_initial + W_friction = KE_final + PE_final`.

{{Power|the rate at which work is done or energy is transferred, measured in watts (W = J/s)}} is `P = W / t`. For a constant force pushing at speed `v`, `P = F * v`. In engineering systems, efficiency compares useful output to total input: `efficiency = (useful output / total input) * 100%`. Always convert mixed time units (per minute to per second) before computing power.

## Formulas

- **Work:** `W = F * d * cos(theta)` — use for constant force over displacement at angle theta.
- **Kinetic energy:** `KE = (1/2) * m * v^2` — use for energy of motion.
- **Gravitational potential energy:** `PE = m * g * h` — use for height-based stored energy near Earth.
- **Average power:** `P_avg = W / Δt` — divide work by elapsed time. Instantaneous power is the dot product of force and velocity.
- **Efficiency:** `efficiency = (useful output energy / total input energy) * 100%` — use to quantify losses in motors and machines.

## Follow the energy through a horizontal transfer

An eight-kilogram cart moves at two meters per second across a level floor. A worker applies a constant thirty-newton force at an angle with cosine 0.8 relative to the displacement. The cart travels six meters while a constant resistance of eight newtons acts backward. Model the cart as a particle and ignore changes in the rotation of its wheels.

Only the forward component of the applied force contributes to work along the horizontal displacement. That component is 30 × 0.8 = 24 newtons. Multiply by six meters to obtain 144 joules supplied by the worker. The resistance points opposite the displacement and does −8 × 6 = −48 joules of work. Weight and the normal force are perpendicular to the displacement, so each contributes zero work.

The net work is 144 − 48 = 96 joules. Initial kinetic energy is one half times eight times two squared, or sixteen joules. Add the net work to obtain 112 joules at the end. Setting 4v² = 112 gives v² = 28. The final speed is √28, about 5.29 meters per second. Taking a square root gives a speed. The direction comes from the motion described.

## Check with a force calculation

The net horizontal force is 24 − 8 = 16 newtons. Dividing by eight kilograms gives acceleration of two meters per second squared. Use the constant-acceleration relation v² = u² + 2as. Substitution gives 4 + 2(2)(6) = 28 square meters per second squared. The independent calculation reaches the same speed.

The elapsed time follows from the velocity change divided by acceleration. It is (√28 − 2)/2, about 1.646 seconds. The worker’s average mechanical power is 144 divided by this time, about 87.5 watts. The net average power is about 58.3 watts because the cart gained only 96 joules. The difference represents the average rate at which resistance removed mechanical energy.

## Choose the boundary before calling energy lost

A worksheet may ask where the missing 48 joules went. When the system is the cart’s motion alone, resistance removes mechanical energy. If the system includes the relevant surfaces and surroundings, internal energy can increase. A careful energy account identifies the chosen boundary before balancing the terms.

On a ramp the displacement has a vertical component, so gravity now contributes work. If you represent gravity through a change in potential energy, avoid also adding the same gravitational work to the other side of the balance. Draw one row per energy transfer and tick off each force exactly once. This catches double counting even when every individual multiplication is correct.
