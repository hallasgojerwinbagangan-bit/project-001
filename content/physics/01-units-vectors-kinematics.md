---
id: physics-units-vectors-kinematics
subject: Physics
title: Units, Vectors, and Kinematics
summary: Apply SI unit conversion, resolve and combine 2D vectors using trigonometry, and solve constant-acceleration kinematics problems. The area under a horizontal velocity
  graph forms a rectangle. Its signed area measures displacement. Use this model to find the eastward displacement in metres.
objectives:
- Convert between units using factor-label dimensional analysis.
- Resolve 2D vectors into x and y components and find resultant magnitude and direction.
- Reconstruct a complete trip from a velocity graph and locate a reversal without losing distance.
prerequisites:
- math-trigonometry
- math-functions
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Vector components
  expr: V_x = V * cos(theta), V_y = V * sin(theta)
  when: Use to break a 2D vector into perpendicular horizontal and vertical components.
- name: Resultant magnitude
  expr: R = sqrt(R_x^2 + R_y^2)
  when: Use to find the total size of a vector from its summed rectangular components.
- name: First kinematic equation (velocity)
  expr: v = v_0 + a * t
  when: Use when acceleration a is constant and you know or need initial velocity, final velocity, and time.
- name: Second kinematic equation (position)
  expr: x = x_0 + v_0 * t + (1/2) * a * t^2
  when: Use when acceleration is constant and you need displacement without needing final velocity.
- name: Time-independent kinematic equation
  expr: v^2 = v_0^2 + 2 * a * (x - x_0)
  when: Use when time t is unknown or not requested.
- name: Velocity area
  expr: R = x × y
  when: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Scalar
  definition: A physical quantity described by magnitude alone, such as mass, time, or speed.
- term: Vector
  definition: A physical quantity with both magnitude and direction, such as displacement, velocity, or force.
- term: Displacement
  definition: The vector change in position from initial to final point, independent of the path taken.
- term: Constant acceleration
  definition: Motion in which velocity changes at a uniform rate over time, allowing standard kinematic equations to apply.
- term: Uniform motion
  definition: Motion with a constant velocity vector.
- term: Average velocity
  definition: Signed displacement divided by elapsed time. In more than one dimension it has the direction of the net displacement.
- term: Average speed
  definition: Total path length divided by elapsed time. Moving in opposite directions still contributes positive distance.
- term: Turning instant
  definition: An instant at which velocity changes sign in a one-dimensional motion. A zero velocity without a sign change can also occur.
quiz:
- id: q1
  difficulty: easy
  question: Convert 72 km/h into meters per second (m/s).
  choices:
  - A. 10 m/s
  - B. 20 m/s
  - C. 25 m/s
  - D. 72 m/s
  answer: B
  explanation: 'B is correct because 1 km/h = (1000 m)/(3600 s) = 5/18 m/s, so 72 * (5/18) = 20 m/s. A divides by 7.2 instead of 3.6. C misapplies the conversion factor. D
    leaves the numerical value unchanged while swapping units.

    '
- id: q2
  difficulty: easy
  question: Which pair correctly classifies both quantities as scalars?
  choices:
  - A. Displacement and velocity
  - B. Speed and mass
  - C. Force and acceleration
  - D. Velocity and time
  answer: B
  explanation: 'B is correct because speed and mass have magnitude only and no direction. A contains two vectors. C contains two vectors. D mixes a vector (velocity) with a
    scalar (time).

    '
- id: q3
  difficulty: medium
  question: A force vector of 50 N points at 37 degrees above the positive x-axis. Approximate its x- and y-components using cos(37) = 0.8 and sin(37) = 0.6.
  choices:
  - A. Fx = 40 N, Fy = 30 N
  - B. Fx = 30 N, Fy = 40 N
  - C. Fx = 50 N, Fy = 0 N
  - D. Fx = 25 N, Fy = 25 N
  answer: A
  explanation: 'A is correct because Fx = F * cos(theta) = 50(0.8) = 40 N and Fy = F * sin(theta) = 50(0.6) = 30 N. B swaps sine and cosine. C ignores the angle direction.
    D splits the magnitude evenly without trigonometry.

    '
- id: q4
  difficulty: medium
  question: A car moving at 20 m/s brakes uniformly to a stop in 4 seconds. What is its acceleration?
  choices:
  - A. 5 m/s^2
  - B. -5 m/s^2
  - C. -80 m/s^2
  - D. 20 m/s^2
  answer: B
  explanation: 'B is correct because a = (v - v_0) / t = (0 - 20) / 4 = -5 m/s^2. A drops the negative sign, which would mean speeding up in the positive direction. C multiplies
    instead of dividing by time. D confuses initial velocity with acceleration.

    '
- id: q5
  difficulty: medium
  question: An object is dropped from rest near the ground where g = 9.8 m/s^2 downward. What is its speed after 3.0 seconds in free fall (ignoring air resistance)?
  choices:
  - A. 9.8 m/s
  - B. 19.6 m/s
  - C. 29.4 m/s
  - D. 44.1 m/s
  answer: C
  explanation: 'C is correct because v = v_0 + g*t = 0 + (9.8)(3.0) = 29.4 m/s. A uses only 1 second of fall. B uses 2 seconds. D is the distance fallen (0.5 * 9.8 * 3^2 =
    44.1 m), not speed.

    '
- id: q6
  difficulty: hard
  question: A ball is thrown vertically upward with an initial speed of 20 m/s. Using g = 10 m/s^2 downward, what is its maximum height above the release point?
  choices:
  - A. 10 m
  - B. 20 m
  - C. 40 m
  - D. 2 m
  answer: B
  explanation: 'B is correct because at maximum height v = 0, so v^2 = v_0^2 - 2g*d gives 0 = 20^2 - 2(10)d, meaning 20d = 400 and d = 20 m. A halves the height incorrectly.
    C multiplies by 2 instead of dividing. D confuses velocity with height.

    '
- id: model-1
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 4 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. 4 × 2 = 8
  concept: Velocity area
  variant: true
  choices:
  - A. 10
  - B. 12
  - C. 8
  - D. 11
- id: model-2
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 1 and y = 3. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. 1 × 3 = 3
  concept: Velocity area
  variant: true
  choices:
  - A. 4
  - B. 6
  - C. 3
  - D. 5
- id: model-3
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 9 and y = 2. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Velocity area. R = x × y. 9 × 2 = 18
  concept: Velocity area
  variant: true
  choices:
  - A. 19
  - B. 18
  - C. 21
  - D. 17
- id: model-4
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 1 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. 1 × 9 = 9
  concept: Velocity area
  variant: true
  choices:
  - A. 11
  - B. 13
  - C. 8
  - D. 9
- id: model-5
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 2 and y = 1. Give the number only, rounded to three
    decimal places if needed.
  answer: B
  explanation: Velocity area. R = x × y. 2 × 1 = 2
  concept: Velocity area
  variant: true
  choices:
  - A. 4
  - B. 2
  - C. 6
  - D. 1
- id: model-6
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 2 and y = 9. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. 2 × 9 = 18
  concept: Velocity area
  variant: true
  choices:
  - A. 20
  - B. 17
  - C. 21
  - D. 18
- id: model-7
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 7 and y = 7. Give the number only, rounded to three
    decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. 7 × 7 = 49
  concept: Velocity area
  variant: true
  choices:
  - A. 51
  - B. 48
  - C. 49
  - D. 53
- id: model-8
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 2 and y = 8. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. 2 × 8 = 16
  concept: Velocity area
  variant: true
  choices:
  - A. 10
  - B. 15
  - C. 32
  - D. 16
- id: model-9
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 4 and y = 4. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. 4 × 4 = 16
  concept: Velocity area
  variant: true
  choices:
  - A. 15
  - B. 19
  - C. 20
  - D. 16
- id: model-10
  difficulty: easy
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. Use x = 5 and y = 5. Give the number only, rounded to three
    decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. 5 × 5 = 25
  concept: Velocity area
  variant: true
  choices:
  - A. 10
  - B. 28
  - C. 27
  - D. 25
- id: model-11
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 1. The original x of 9 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 1 = 7.
  concept: Velocity area
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 11
  - D. 7
- id: model-12
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 8. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 8 = 8.
  concept: Velocity area
  variant: true
  choices:
  - A. 11
  - B. 9
  - C. 8
  - D. 24
- id: model-13
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 2. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 2 = 16.
  concept: Velocity area
  variant: true
  choices:
  - A. 20
  - B. 15
  - C. 16
  - D. 19
- id: model-14
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 6. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 6 = 12.
  concept: Velocity area
  variant: true
  choices:
  - A. 15
  - B. 24
  - C. 12
  - D. 8
- id: model-15
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 7. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Velocity area. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 7 = 56.
  concept: Velocity area
  variant: true
  choices:
  - A. 56
  - B. 15
  - C. 57
  - D. 58
- id: model-16
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 4. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Velocity area. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 4 = 8.
  concept: Velocity area
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 11
  - D. 7
- id: model-17
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 5. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 5 = 20.
  concept: Velocity area
  variant: true
  choices:
  - A. 30
  - B. 23
  - C. 19
  - D. 20
- id: model-18
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 2. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Velocity area. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 2 = 12.
  concept: Velocity area
  variant: true
  choices:
  - A. 12
  - B. 13
  - C. 8
  - D. 16
- id: model-19
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 3. The original x of 4 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Velocity area. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 3 = 6.
  concept: Velocity area
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 12
  - D. 10
- id: model-20
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 5. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Velocity area. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 5 = 30.
  concept: Velocity area
  variant: true
  choices:
  - A. 31
  - B. 30
  - C. 34
  - D. 11
- id: model-21
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 7. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Velocity area. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 7 = 7.
  concept: Velocity area
  variant: true
  choices:
  - A. 9
  - B. 7
  - C. 8
  - D. 11
- id: model-22
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 2. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 2 = 2.
  concept: Velocity area
  variant: true
  choices:
  - A. 5
  - B. 3
  - C. 2
  - D. 1
- id: model-23
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 3. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Velocity area. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 3 = 15.
  concept: Velocity area
  variant: true
  choices:
  - A. 17
  - B. 15
  - C. 19
  - D. 18
- id: model-24
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 4. The original x of 3 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 4 = 4.
  concept: Velocity area
  variant: true
  choices:
  - A. 8
  - B. 6
  - C. 4
  - D. 5
- id: model-25
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 1. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 1 = 9.
  concept: Velocity area
  variant: true
  choices:
  - A. 8
  - B. 13
  - C. 9
  - D. 11
- id: model-26
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 8. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Velocity area. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 8 = 72.
  concept: Velocity area
  variant: true
  choices:
  - A. 71
  - B. 75
  - C. 72
  - D. 74
- id: model-27
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 7. The original x of 7 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Velocity area. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 7 = 35.
  concept: Velocity area
  variant: true
  choices:
  - A. 38
  - B. 49
  - C. 39
  - D. 35
- id: model-28
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 3. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Velocity area. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 3 = 18.
  concept: Velocity area
  variant: true
  choices:
  - A. 22
  - B. 18
  - C. 21
  - D. 9
- id: model-29
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 7. The original x of 8 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Velocity area. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 7 = 42.
  concept: Velocity area
  variant: true
  choices:
  - A. 42
  - B. 56
  - C. 13
  - D. 43
- id: model-30
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 6. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Velocity area. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 6 = 18.
  concept: Velocity area
  variant: true
  choices:
  - A. 18
  - B. 17
  - C. 9
  - D. 20
- id: model-31
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 7. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '63'
  explanation: Velocity area. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 7 = 63.
  concept: Velocity area
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 7. The original x of 6 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '28'
  explanation: Velocity area. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 7 = 28.
  concept: Velocity area
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 3. The original x of 10 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Velocity area. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 3 = 24.
  concept: Velocity area
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 4. The original x of 5 was two units too
    high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Velocity area. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 4 = 12.
  concept: Velocity area
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the eastward displacement in metres. x = constant eastward velocity in m/s. y = elapsed time in s. The recorded y is 4. The original x of 11 was two units
    too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '36'
  explanation: Velocity area. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 4 = 36.
  concept: Velocity area
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (5, 9) and B uses
    (7, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Velocity area. R = x × y. A gives 5 × 9 = 45. B gives 7 × 6 = 42. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (8, 5) and B uses
    (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Velocity area. R = x × y. A gives 8 × 5 = 40. B gives 6 × 6 = 36. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (4, 1) and B uses
    (6, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Velocity area. R = x × y. A gives 4 × 1 = 4. B gives 6 × 1 = 6. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (5, 2) and B uses
    (1, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Velocity area. R = x × y. A gives 5 × 2 = 10. B gives 1 × 6 = 6. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (6, 8) and B uses
    (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21'
  explanation: Velocity area. R = x × y. A gives 6 × 8 = 48. B gives 3 × 9 = 27. Subtract using unrounded values to obtain -21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (9, 6) and B uses
    (4, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-22'
  explanation: Velocity area. R = x × y. A gives 9 × 6 = 54. B gives 4 × 8 = 32. Subtract using unrounded values to obtain -22.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (3, 7) and B uses
    (3, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Velocity area. R = x × y. A gives 3 × 7 = 21. B gives 3 × 5 = 15. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (4, 3) and B uses
    (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '60'
  explanation: Velocity area. R = x × y. A gives 4 × 3 = 12. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (3, 2) and B uses
    (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Velocity area. R = x × y. A gives 3 × 2 = 6. B gives 4 × 6 = 24. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (2, 7) and B uses
    (7, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '49'
  explanation: Velocity area. R = x × y. A gives 2 × 7 = 14. B gives 7 × 9 = 63. Subtract using unrounded values to obtain 49.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (7, 3) and B uses
    (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Velocity area. R = x × y. A gives 7 × 3 = 21. B gives 1 × 5 = 5. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (9, 9) and B uses
    (3, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-78'
  explanation: Velocity area. R = x × y. A gives 9 × 9 = 81. B gives 3 × 1 = 3. Subtract using unrounded values to obtain -78.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (8, 6) and B uses
    (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-34'
  explanation: Velocity area. R = x × y. A gives 8 × 6 = 48. B gives 7 × 2 = 14. Subtract using unrounded values to obtain -34.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (7, 6) and B uses
    (1, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-41'
  explanation: Velocity area. R = x × y. A gives 7 × 6 = 42. B gives 1 × 1 = 1. Subtract using unrounded values to obtain -41.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (6, 6) and B uses
    (2, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-26'
  explanation: Velocity area. R = x × y. A gives 6 × 6 = 36. B gives 2 × 5 = 10. Subtract using unrounded values to obtain -26.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (6, 1) and B uses
    (5, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '34'
  explanation: Velocity area. R = x × y. A gives 6 × 1 = 6. B gives 5 × 8 = 40. Subtract using unrounded values to obtain 34.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (1, 6) and B uses
    (4, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '30'
  explanation: Velocity area. R = x × y. A gives 1 × 6 = 6. B gives 4 × 9 = 36. Subtract using unrounded values to obtain 30.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (3, 9) and B uses
    (6, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Velocity area. R = x × y. A gives 3 × 9 = 27. B gives 6 × 4 = 24. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (4, 8) and B uses
    (7, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Velocity area. R = x × y. A gives 4 × 8 = 32. B gives 7 × 8 = 56. Subtract using unrounded values to obtain 24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (3, 5) and B uses
    (2, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Velocity area. R = x × y. A gives 3 × 5 = 15. B gives 2 × 2 = 4. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (8, 9) and B uses
    (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-44'
  explanation: Velocity area. R = x × y. A gives 8 × 9 = 72. B gives 7 × 4 = 28. Subtract using unrounded values to obtain -44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (4, 6) and B uses
    (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '11'
  explanation: Velocity area. R = x × y. A gives 4 × 6 = 24. B gives 7 × 5 = 35. Subtract using unrounded values to obtain 11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (7, 9) and B uses
    (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-18'
  explanation: Velocity area. R = x × y. A gives 7 × 9 = 63. B gives 9 × 5 = 45. Subtract using unrounded values to obtain -18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (1, 5) and B uses
    (8, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '59'
  explanation: Velocity area. R = x × y. A gives 1 × 5 = 5. B gives 8 × 8 = 64. Subtract using unrounded values to obtain 59.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (3, 1) and B uses
    (8, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '29'
  explanation: Velocity area. R = x × y. A gives 3 × 1 = 3. B gives 8 × 4 = 32. Subtract using unrounded values to obtain 29.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (7, 2) and B uses
    (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Velocity area. R = x × y. A gives 7 × 2 = 14. B gives 5 × 4 = 20. Subtract using unrounded values to obtain 6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (1, 1) and B uses
    (8, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Velocity area. R = x × y. A gives 1 × 1 = 1. B gives 8 × 1 = 8. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (2, 5) and B uses
    (3, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Velocity area. R = x × y. A gives 2 × 5 = 10. B gives 3 × 8 = 24. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (5, 8) and B uses
    (5, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-35'
  explanation: Velocity area. R = x × y. A gives 5 × 8 = 40. B gives 5 × 1 = 5. Subtract using unrounded values to obtain -35.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the eastward displacement in metres, find the signed change from A to B. x = constant eastward velocity in m/s. y = elapsed time in s. A uses (4, 9) and B uses
    (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Velocity area. R = x × y. A gives 4 × 9 = 36. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: A delivery drone moves 30 m East and then 40 m North. Find the magnitude and direction of its resultant displacement.
  given: d_x = 30 m East, d_y = 40 m North
  required: Resultant magnitude R and angle theta from East
  steps:
  - Treat East as +x and North as +y. The components are R_x = 30 m and R_y = 40 m.
  - 'Compute magnitude: R = sqrt(R_x^2 + R_y^2) = sqrt(30^2 + 40^2) = sqrt(900 + 1600) = sqrt(2500).'
  - 'Simplify: R = 50 m.'
  - 'Find direction: tan(theta) = R_y / R_x = 40 / 30 = 1.333, so theta = arctan(1.333) ≈ 53.1 degrees North of East.'
  answer: 50 m at 53.1 degrees North of East
  common_mistakes: 'Adding 30 + 40 = 70 m linearly as if the vectors pointed the same direction, or inverting the tangent ratio to get 36.9 degrees.

    '
- id: w2
  problem: A conveyor belt accelerates a package from rest at 3.0 m/s^2 for 4.0 seconds. Find the final velocity and the distance traveled.
  given: v_0 = 0 m/s, a = 3.0 m/s^2, t = 4.0 s
  required: Final velocity v and displacement x
  steps:
  - 'Use the first kinematic equation: v = v_0 + a*t = 0 + (3.0)(4.0) = 12 m/s.'
  - 'Use the second kinematic equation with x_0 = 0: x = v_0*t + (1/2)*a*t^2.'
  - 'Substitute: x = 0 + (1/2)(3.0)(4.0)^2 = 1.5 * 16 = 24 m.'
  answer: v = 12 m/s; x = 24 m
  common_mistakes: 'Forgetting the 1/2 factor in the displacement equation (which gives 48 m), or using final velocity instead of initial velocity in x = v*t.

    '
- id: case-1
  problem: Find the eastward displacement in metres. Constant eastward velocity in m/s = 6. Elapsed time in s = 3.
  given: x = 6, y = 3
  required: eastward displacement in metres
  steps:
  - The area under a horizontal velocity graph forms a rectangle. Its signed area measures displacement.
  - x = constant eastward velocity in m/s. y = elapsed time in s.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: A reversal changes the sign of the area for that part of the trip.
- id: case-2
  problem: Find the eastward displacement in metres. Constant eastward velocity in m/s = 4. Elapsed time in s = 5.
  given: x = 4, y = 5
  required: eastward displacement in metres
  steps:
  - The area under a horizontal velocity graph forms a rectangle. Its signed area measures displacement.
  - x = constant eastward velocity in m/s. y = elapsed time in s.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: A reversal changes the sign of the area for that part of the trip.
pillar: academics
order: 11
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

## A delivery cart returns for a missing box

Mark a straight corridor with the storage desk at position zero and east as positive. A cart begins at the desk at rest. It accelerates east at 2 meters per second squared for three seconds, then travels at constant velocity for four seconds. A student notices a missing box and brings the cart smoothly back toward the desk. Model this last interval with a constant acceleration of −3 meters per second squared for four seconds.

For the first interval, the final velocity is 0 + 2(3) = 6 meters per second. The displacement equals the average velocity multiplied by the time because acceleration is constant. The average is (0 + 6)/2 = 3 meters per second. The cart moves 3 × 3 = 9 meters east. Over the next four seconds it adds 6 × 4 = 24 meters. At seven seconds the position is 33 meters.

## Locate the change of direction inside an interval

Let u measure seconds since braking began. The velocity is now 6 − 3u. Set it equal to zero to obtain u = 2 seconds. For the first two seconds the velocity remains positive. The average is three meters per second and the cart adds six meters, reaching position 39. In the last two seconds its velocity changes from zero to −6 meters per second. The average is −3 and the displacement is −6 meters.

The cart ends at position 33 meters after eleven seconds. The final interval has zero net displacement, yet the wheels have traveled twelve meters in that interval. A zero signed area on the velocity graph can conceal two nonzero triangular areas on opposite sides of the time axis.

Calculate the total distance as 9 + 24 + 6 + 6 = 45 meters. Average speed is 45/11, approximately 4.09 meters per second. Average velocity is 33/11 = 3 meters per second east. The magnitude of the average velocity cannot exceed the average speed because the straight displacement is the shortest path between the endpoints.

## Check a second coordinate independently

After the cart stops at the 33-meter marker, a student carries a parcel twelve meters north and five meters west. Take the marker as the new origin for this short trip. The displacement vector has components −5 and 12 meters. Its magnitude is √(25 + 144) = 13 meters. The actual walking distance was seventeen meters along two perpendicular corridors.

Use the compass directions before choosing an inverse trigonometric function. The angle measured west of north has tangent 5/12, so it is about 22.6 degrees. Measuring north of west gives the complementary angle. A reported angle without its reference direction leaves a route ambiguous. Carry the sign convention from the sketch through the answer and restart the time variable explicitly whenever the acceleration changes.
