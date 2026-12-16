---
id: math-limits-derivatives
subject: Mathematics
title: Limits and Introduction to Derivatives
summary: Evaluate basic limits, recognize indeterminate forms, and compute derivatives using the limit definition and power rule to interpret rates of change. Subtracting f(t)
  from f(t+h) leaves 2th+h²+yh. Division by h and the limit h approaching zero give 2t+y. Use this model to find the derivative of f(t)=t²+yt at t=x.
objectives:
- Evaluate limits of polynomials, rational functions, and factored expressions.
- Resolve 0/0 indeterminate forms using factoring or cancellation.
- Build a tangent approximation from a difference quotient and quantify its error for a nearby input.
prerequisites:
- math-functions
last_verified: '2026-12-16'
verified_by: HALLWENG
license: CC BY-NC-SA 4.0
sources:
- HALLWENG original examples and exercises
formulas:
- name: Limit definition of derivative
  expr: f'(x) = lim_(h->0) (f(x + h) - f(x)) / h
  when: Use to find the instantaneous rate of change or prove derivative rules from first principles.
- name: Power rule
  expr: d/dx [x^n] = n * x^(n - 1)
  when: Use to differentiate any term of the form x raised to a constant power n.
- name: Tangent line slope
  expr: m = f'(a)
  when: Use to find the slope of the tangent line to y = f(x) at x = a.
- name: Power rule
  expr: R = 2 × x+y
  when: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Limit
  definition: The value a function approaches as the input approaches a specified point, even if the function is undefined at that exact point.
- term: Indeterminate form
  definition: An expression such as 0/0 that does not determine a limit directly and requires algebraic simplification.
- term: Derivative
  definition: The instantaneous rate of change of a function with respect to its variable, equal to the slope of the tangent line.
- term: Tangent line
  definition: A straight line touching a curve at a single point with the same slope as the curve at that point.
- term: Linear term
  definition: Term whose variable appears to the first power.
- term: Secant line
  definition: Line through two distinct points of a graph. Its slope measures average change per unit of input over the interval.
- term: Removable discontinuity
  definition: A missing or mismatched point at which a finite two-sided limit exists. Assigning the limiting value there restores continuity.
- term: One-sided derivative
  definition: Limit of the difference quotient as the input increment approaches zero from one sign. At an interior point, unequal finite one-sided slopes prevent an ordinary
    derivative.
quiz:
- id: q1
  difficulty: easy
  question: What is lim_(x -> 2) (3x^2 - 4x + 1)?
  choices:
  - A. 5
  - B. 4
  - C. 9
  - D. 12
  answer: A
  explanation: 'A is correct because polynomials are continuous, so direct substitution gives 3(2)^2 - 4(2) + 1 = 12 - 8 + 1 = 5. B subtracts wrong terms. C squares 3x instead
    of x. D forgets to subtract 4x.

    '
- id: q2
  difficulty: easy
  question: What is the derivative of f(x) = x^4?
  choices:
  - A. 4x^3
  - B. x^3
  - C. 4x^4
  - D. 3x^4
  answer: A
  explanation: 'A is correct by the power rule: bring down 4 and subtract 1 from the exponent to get 4x^3. B drops the coefficient 4. C forgets to reduce the exponent. D reduces
    the coefficient instead of the exponent.

    '
- id: q3
  difficulty: medium
  question: Evaluate lim_(x -> 3) (x^2 - 9) / (x - 3).
  choices:
  - A. 0
  - B. 6
  - C. 3
  - D. Does not exist
  answer: B
  explanation: 'B is correct because direct substitution gives 0/0, so factor the numerator: (x - 3)(x + 3)/(x - 3), cancel (x - 3) for x != 3, and substitute x = 3 into x
    + 3 to get 6. A stops at the 0/0 form. C subtracts 3 from 9 incorrectly. D is wrong because the limit exists even though the function is undefined at x = 3.

    '
- id: q4
  difficulty: medium
  question: What is the slope of the tangent line to y = 2x^2 + 3x at x = 1?
  choices:
  - A. 7
  - B. 5
  - C. 4
  - D. 10
  answer: A
  explanation: 'A is correct because y'' = 4x + 3, and substituting x = 1 gives 4(1) + 3 = 7. B finds the y-value 2(1)^2 + 3(1) = 5 instead of the slope. C differentiates 3x
    as 1x. D multiplies by 2 again after differentiating.

    '
- id: q5
  difficulty: medium
  question: Using the limit definition, what is f'(x) for f(x) = 5x + 2?
  choices:
  - A. 5
  - B. 5x
  - C. 2
  - D. 0
  answer: A
  explanation: 'A is correct because [f(x + h) - f(x)]/h = [5(x + h) + 2 - (5x + 2)]/h = 5h/h = 5, and the limit as h -> 0 is 5. B keeps the variable in the derivative of a
    linear function. C differentiates the constant term instead of the x-term. D treats the whole function as constant.

    '
- id: q6
  difficulty: hard
  question: If the cost of producing x units is C(x) = 0.5x^2 + 10x + 200, what is the marginal cost when x = 20?
  choices:
  - A. 30
  - B. 20
  - C. 10
  - D. 600
  answer: A
  explanation: 'A is correct because marginal cost is C''(x) = x + 10, and at x = 20 this gives 20 + 10 = 30. B forgets to add the +10 from differentiating 10x. C differentiates
    only the 10x term. D computes total cost C(20) = 200 + 200 + 200 = 600 instead of marginal cost.

    '
- id: model-1
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 8 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Power rule. R = 2 × x+y. 2 × 8+2 = 18
  concept: Power rule
  variant: true
  choices:
  - A. 22
  - B. 10
  - C. 16
  - D. 18
- id: model-2
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 5 and y = 8. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Power rule. R = 2 × x+y. 2 × 5+8 = 18
  concept: Power rule
  variant: true
  choices:
  - A. 18
  - B. 20
  - C. 13
  - D. 19
- id: model-3
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 7 and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Power rule. R = 2 × x+y. 2 × 7+3 = 17
  concept: Power rule
  variant: true
  choices:
  - A. 16
  - B. 21
  - C. 13
  - D. 17
- id: model-4
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 8 and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Power rule. R = 2 × x+y. 2 × 8+3 = 19
  concept: Power rule
  variant: true
  choices:
  - A. 21
  - B. 19
  - C. 24
  - D. 20
- id: model-5
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 9 and y = 2. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Power rule. R = 2 × x+y. 2 × 9+2 = 20
  concept: Power rule
  variant: true
  choices:
  - A. 20
  - B. 22
  - C. 13
  - D. 11
- id: model-6
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 5 and y = 6. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. 2 × 5+6 = 16
  concept: Power rule
  variant: true
  choices:
  - A. 11
  - B. 17
  - C. 16
  - D. 30
- id: model-7
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 7 and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. 2 × 7+4 = 18
  concept: Power rule
  variant: true
  choices:
  - A. 15
  - B. 28
  - C. 18
  - D. 22
- id: model-8
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 4 and y = 3. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Power rule. R = 2 × x+y. 2 × 4+3 = 11
  concept: Power rule
  variant: true
  choices:
  - A. 12
  - B. 11
  - C. 14
  - D. 10
- id: model-9
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 4 and y = 7. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. 2 × 4+7 = 15
  concept: Power rule
  variant: true
  choices:
  - A. 17
  - B. 14
  - C. 15
  - D. 16
- id: model-10
  difficulty: easy
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. Use x = 6 and y = 4. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Power rule. R = 2 × x+y. 2 × 6+4 = 16
  concept: Power rule
  variant: true
  choices:
  - A. 24
  - B. 16
  - C. 20
  - D. 17
- id: model-11
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 8. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Power rule. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+8 = 24.
  concept: Power rule
  variant: true
  choices:
  - A. 24
  - B. 25
  - C. 28
  - D. 16
- id: model-12
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 2. The original x of 6 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Power rule. R = 2 × x+y. Correct x to 6 − 2 = 4. Then 2 × 4+2 = 10.
  concept: Power rule
  variant: true
  choices:
  - A. 14
  - B. 6
  - C. 12
  - D. 10
- id: model-13
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 9. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Power rule. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+9 = 11.
  concept: Power rule
  variant: true
  choices:
  - A. 12
  - B. 11
  - C. 10
  - D. 9
- id: model-14
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 8. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+8 = 10.
  concept: Power rule
  variant: true
  choices:
  - A. 8
  - B. 11
  - C. 10
  - D. 12
- id: model-15
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 4. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Power rule. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+4 = 22.
  concept: Power rule
  variant: true
  choices:
  - A. 21
  - B. 26
  - C. 24
  - D. 22
- id: model-16
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 1. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+1 = 11.
  concept: Power rule
  variant: true
  choices:
  - A. 14
  - B. 7
  - C. 11
  - D. 6
- id: model-17
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 9. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Power rule. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+9 = 21.
  concept: Power rule
  variant: true
  choices:
  - A. 24
  - B. 15
  - C. 22
  - D. 21
- id: model-18
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 3. The original x of 7 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 7 − 2 = 5. Then 2 × 5+3 = 13.
  concept: Power rule
  variant: true
  choices:
  - A. 17
  - B. 8
  - C. 13
  - D. 15
- id: model-19
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 2. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Power rule. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+2 = 6.
  concept: Power rule
  variant: true
  choices:
  - A. 6
  - B. 5
  - C. 4
  - D. 7
- id: model-20
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 6. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Power rule. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+6 = 22.
  concept: Power rule
  variant: true
  choices:
  - A. 48
  - B. 22
  - C. 20
  - D. 25
- id: model-21
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 3. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+3 = 7.
  concept: Power rule
  variant: true
  choices:
  - A. 9
  - B. 6
  - C. 7
  - D. 5
- id: model-22
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 6. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Power rule. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+6 = 18.
  concept: Power rule
  variant: true
  choices:
  - A. 21
  - B. 19
  - C. 22
  - D. 18
- id: model-23
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 8. The original x of 4 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Power rule. R = 2 × x+y. Correct x to 4 − 2 = 2. Then 2 × 2+8 = 12.
  concept: Power rule
  variant: true
  choices:
  - A. 12
  - B. 10
  - C. 11
  - D. 15
- id: model-24
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 8. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+8 = 22.
  concept: Power rule
  variant: true
  choices:
  - A. 25
  - B. 26
  - C. 22
  - D. 24
- id: model-25
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 7. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Power rule. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+7 = 13.
  concept: Power rule
  variant: true
  choices:
  - A. 13
  - B. 17
  - C. 21
  - D. 12
- id: model-26
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 8. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+8 = 14.
  concept: Power rule
  variant: true
  choices:
  - A. 16
  - B. 17
  - C. 14
  - D. 18
- id: model-27
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 9. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+9 = 23.
  concept: Power rule
  variant: true
  choices:
  - A. 26
  - B. 63
  - C. 23
  - D. 27
- id: model-28
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 3. The original x of 5 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Power rule. R = 2 × x+y. Correct x to 5 − 2 = 3. Then 2 × 3+3 = 9.
  concept: Power rule
  variant: true
  choices:
  - A. 11
  - B. 13
  - C. 10
  - D. 9
- id: model-29
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 2. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+2 = 14.
  concept: Power rule
  variant: true
  choices:
  - A. 16
  - B. 10
  - C. 14
  - D. 15
- id: model-30
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 3. The original x of 8 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Power rule. R = 2 × x+y. Correct x to 8 − 2 = 6. Then 2 × 6+3 = 15.
  concept: Power rule
  variant: true
  choices:
  - A. 19
  - B. 12
  - C. 15
  - D. 17
- id: model-31
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 2. The original x of 3 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Power rule. R = 2 × x+y. Correct x to 3 − 2 = 1. Then 2 × 1+2 = 4.
  concept: Power rule
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 7. The original x of 10 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '23'
  explanation: Power rule. R = 2 × x+y. Correct x to 10 − 2 = 8. Then 2 × 8+7 = 23.
  concept: Power rule
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 3. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '21'
  explanation: Power rule. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+3 = 21.
  concept: Power rule
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 1. The original x of 11 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Power rule. R = 2 × x+y. Correct x to 11 − 2 = 9. Then 2 × 9+1 = 19.
  concept: Power rule
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the derivative of f(t)=t²+yt at t=x. x = evaluation point. y = coefficient. The recorded y is 1. The original x of 9 was two units too high. Use the corrected
    x. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Power rule. R = 2 × x+y. Correct x to 9 − 2 = 7. Then 2 × 7+1 = 15.
  concept: Power rule
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (5, 7) and B uses (9, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '9'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 5+7 = 17. B gives 2 × 9+8 = 26. Subtract using unrounded values to obtain 9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (4, 5) and B uses (6, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 4+5 = 13. B gives 2 × 6+8 = 20. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (8, 4) and B uses (5, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 8+4 = 20. B gives 2 × 5+4 = 14. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (4, 6) and B uses (5, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 4+6 = 14. B gives 2 × 5+2 = 12. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (9, 6) and B uses (5, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 9+6 = 24. B gives 2 × 5+5 = 15. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (3, 6) and B uses (7, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '7'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 3+6 = 12. B gives 2 × 7+5 = 19. Subtract using unrounded values to obtain 7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (2, 1) and B uses (1, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '1'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 2+1 = 5. B gives 2 × 1+4 = 6. Subtract using unrounded values to obtain 1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (9, 9) and B uses (7, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 9+9 = 27. B gives 2 × 7+6 = 20. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (9, 7) and B uses (4, 8) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 9+7 = 25. B gives 2 × 4+8 = 16. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (6, 1) and B uses (6, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 6+1 = 13. B gives 2 × 6+5 = 17. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (2, 4) and B uses (2, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 2+4 = 8. B gives 2 × 2+6 = 10. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (4, 9) and B uses (1, 3) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 4+9 = 17. B gives 2 × 1+3 = 5. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (8, 9) and B uses (7, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 8+9 = 25. B gives 2 × 7+7 = 21. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (9, 8) and B uses (3, 4) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 9+8 = 26. B gives 2 × 3+4 = 10. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (6, 8) and B uses (5, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-1'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 6+8 = 20. B gives 2 × 5+9 = 19. Subtract using unrounded values to obtain -1.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (5, 4) and B uses (3, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 5+4 = 14. B gives 2 × 3+1 = 7. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (5, 2) and B uses (1, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 5+2 = 12. B gives 2 × 1+5 = 7. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (5, 5) and B uses (3, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-4'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 5+5 = 15. B gives 2 × 3+5 = 11. Subtract using unrounded values to obtain -4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (7, 5) and B uses (1, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-16'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 7+5 = 19. B gives 2 × 1+1 = 3. Subtract using unrounded values to obtain -16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (1, 4) and B uses (2, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 1+4 = 6. B gives 2 × 2+7 = 11. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (7, 6) and B uses (1, 7) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-11'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 7+6 = 20. B gives 2 × 1+7 = 9. Subtract using unrounded values to obtain -11.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (4, 8) and B uses (4, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-7'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 4+8 = 16. B gives 2 × 4+1 = 9. Subtract using unrounded values to obtain -7.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (6, 5) and B uses (2, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 6+5 = 17. B gives 2 × 2+5 = 9. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (2, 6) and B uses (1, 6) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-2'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 2+6 = 10. B gives 2 × 1+6 = 8. Subtract using unrounded values to obtain -2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (1, 3) and B uses (9, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 1+3 = 5. B gives 2 × 9+5 = 23. Subtract using unrounded values to obtain 18.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (7, 7) and B uses (7, 2) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-5'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 7+7 = 21. B gives 2 × 7+2 = 16. Subtract using unrounded values to obtain -5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (3, 4) and B uses (3, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 3+4 = 10. B gives 2 × 3+9 = 15. Subtract using unrounded values to obtain 5.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (5, 9) and B uses (2, 9) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 5+9 = 19. B gives 2 × 2+9 = 13. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (3, 1) and B uses (8, 5) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '14'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 3+1 = 7. B gives 2 × 8+5 = 21. Subtract using unrounded values to obtain 14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the derivative of f(t)=t²+yt at t=x, find the signed change from A to B. x = evaluation point. y = coefficient. A uses (1, 5) and B uses (8, 1) in (x, y) order.
    Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '10'
  explanation: Power rule. R = 2 × x+y. A gives 2 × 1+5 = 7. B gives 2 × 8+1 = 17. Subtract using unrounded values to obtain 10.
  concept: Change across cases
  variant: true
  type: identification
worked_problems:
- id: w1
  problem: Evaluate lim_(x -> 4) (x^2 - 16) / (x - 4).
  given: Rational expression (x^2 - 16) / (x - 4) as x approaches 4
  required: The value of the limit
  steps:
  - 'Try direct substitution: (4^2 - 16) / (4 - 4) = 0/0, an indeterminate form.'
  - 'Factor the numerator as a difference of squares: x^2 - 16 = (x - 4)(x + 4).'
  - Cancel the common factor (x - 4) for x != 4 to get x + 4.
  - 'Substitute x = 4 into the simplified expression: 4 + 4 = 8.'
  answer: '8'
  common_mistakes: 'Concluding the limit does not exist because of 0/0, or cancelling only part of the numerator instead of factoring first.

    '
- id: w2
  problem: Find the derivative of f(x) = 3x^2 - 4x + 7 and evaluate it at x = 2.
  given: f(x) = 3x^2 - 4x + 7, x = 2
  required: f'(x) and f'(2)
  steps:
  - 'Differentiate each term using the power rule: d/dx(3x^2) = 6x, d/dx(-4x) = -4, d/dx(7) = 0.'
  - 'Combine: f''(x) = 6x - 4.'
  - 'Substitute x = 2: f''(2) = 6(2) - 4.'
  - 'Simplify: 12 - 4 = 8.'
  answer: f'(x) = 6x - 4, and f'(2) = 8
  common_mistakes: 'Failing to differentiate the constant 7 to zero, or plugging x = 2 into the original function instead of the derivative.

    '
- id: case-1
  problem: Find the derivative of f(t)=t²+yt at t=x. Evaluation point = 6. Coefficient = 3.
  given: x = 6, y = 3
  required: derivative of f(t)=t²+yt at t=x
  steps:
  - Subtracting f(t) from f(t+h) leaves 2th+h²+yh. Division by h and the limit h approaching zero give 2t+y.
  - x = evaluation point. y = coefficient.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 6+3 = 15.
  answer: '15'
  common_mistakes: A tangent slope and a point on the curve answer different questions.
- id: case-2
  problem: Find the derivative of f(t)=t²+yt at t=x. Evaluation point = 4. Coefficient = 5.
  given: x = 4, y = 5
  required: derivative of f(t)=t²+yt at t=x
  steps:
  - Subtracting f(t) from f(t+h) leaves 2th+h²+yh. Division by h and the limit h approaching zero give 2t+y.
  - x = evaluation point. y = coefficient.
  - Substitute into R = 2 × x+y.
  - Calculate R = 2 × 4+5 = 13.
  - Check against the first case. The signed change is 13 − (15) = -2.
  answer: '13'
  common_mistakes: A tangent slope and a point on the curve answer different questions.
pillar: academics
order: 5
track: Core
contexts:
- college_broad
- review_college
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: HALLWENG independent review
semester: Flexible review
minutes: 17
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
changelog: Extended applications, reasoning and glossary
---

## Overview

Limits and derivatives formalize rates of change and are essential for optimization, cost analysis, and kinematics in Industrial Engineering. Marginal cost, marginal revenue, velocity, and acceleration are all derivatives. Entrance exams test basic limit evaluation, removing 0/0 indeterminate forms, and applying the power rule.

## Key ideas

A {{Limit|the value a function approaches as the input approaches a specified point, even if the function is undefined at that exact point}} describes behavior near a point rather than at the point itself. For continuous functions such as polynomials, direct substitution works immediately. When substitution produces an {{Indeterminate form|an expression such as 0/0 that does not determine a limit directly and requires algebraic simplification}}, factor and cancel, combine fractions, or simplify before substituting.

The {{Derivative|the instantaneous rate of change of a function with respect to its variable, equal to the slope of the tangent line}} is defined by `f'(x) = lim_(h->0) (f(x + h) - f(x)) / h`. For powers of x, the power rule gives `d/dx(x^n) = n * x^(n-1)` directly. Constants differentiate to zero, and constant multiples stay out front.

Geometrically, `f'(a)` is the slope of the {{Tangent line|a straight line touching a curve at a single point with the same slope as the curve at that point}} at `x = a`. In applied problems, this slope translates directly: marginal cost is the derivative of total cost, velocity is the derivative of position, and acceleration is the derivative of velocity.

## Formulas

- **Limit definition of derivative:** `f'(x) = lim_(h->0) (f(x + h) - f(x)) / h` — use to find instantaneous rate of change or prove differentiation rules.
- **Power rule:** `d/dx [x^n] = n * x^(n - 1)` — use to differentiate any term of the form x^n.
- **Tangent line slope:** `m = f'(a)` — use to find the slope of the tangent at x = a.

## Watch an average rate become a local one

A square display panel has side length x centimeters and area A(x) = x² square centimeters. At a side length of ten centimeters the area is 100 square centimeters. A supplier offers to increase the side by a small amount h. The change affects both dimensions, so the extra area is larger than a single strip of width h.

Expand the new area. The square of 10 + h is 100 + 20h + h². Subtract the old area to obtain 20h + h². The two long strips contribute 10h each and the small corner contributes h². Divide by the change in side length while h is nonzero. The average rate becomes (20h + h²)/h = 20 + h square centimeters per centimeter.

For h = 1 the average rate is 21. At h = 0.1 it is 20.1. For h = −0.1 it is 19.9. These observations suggest a limiting value. The simplified expression proves it because 20 + h approaches 20 as h approaches zero from either side. Directly placing zero into the original quotient would have produced 0/0 before revealing any of this structure.

## Use the derivative to prepare a quote

The tangent line at x = 10 has slope 20 and passes through (10, 100). Point-slope form gives L(x) − 100 = 20(x − 10). For a proposed side of 10.3 centimeters the estimated area is 100 + 20(0.3) = 106 square centimeters. The exact calculation gives 10.3² = 106.09 square centimeters.

Subtract the estimate from the exact expression at 10 + h. Everything cancels except h². For an increase of 0.3 the missing corner is 0.09 square centimeters. A decrease of 0.3 produces the same positive error because the square is unchanged. This proof applies to the square model. A tangent approximation to another curve can overestimate instead.

Suppose the client accepts an area error of at most 0.04 square centimeters. Require h² ≤ 0.04. Taking square roots gives |h| ≤ 0.2 centimeters. This is a practical way to decide how local an approximation must be. A small-looking decimal alone gives no accuracy guarantee.

## A hole and a corner demand different diagnoses

Consider f(x) = (x² − 9)/(x − 3). For x different from three, factor the numerator into (x − 3)(x + 3) and cancel. Values near three follow x + 3, so the limit is six. The original expression is undefined at three. Assigning f(3) = 6 would fill the hole. Assigning f(3) = 8 would leave the limit unchanged while breaking continuity at the point.

Now consider g(x) = |x − 3|. Its value at three is zero and its nearby values approach zero from both sides. The graph is continuous. To test its derivative, use the quotient |h|/h. Positive increments give one. Negative increments give negative one. The slopes disagree, so no single tangent slope exists at that corner.

When an exam asks whether a derivative exists, check the actual function value, the limiting function values and finally the difference quotient. The first example fails before a slope can be defined at the missing point. The second passes the continuity check and fails at the final step. A graph that appears connected can still contain a sharp change of direction.
