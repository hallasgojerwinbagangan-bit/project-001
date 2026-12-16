---
id: supply-chain
title: Supply Chain Management · Reorder signals
subject: Industrial Engineering
pillar: academics
summary: A replenishment order must cover the demand that occurs before it arrives. Compare the trigger with inventory position after accounting for on-order units and backorders.
objectives:
- Evaluate a reorder signal using stock already ordered and demand still owed.
- Calculate the reorder point in units with constant demand and no safety stock.
formulas:
- name: Lead time demand
  expr: R = x × y
  when: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days.
- name: Change across cases
  expr: ΔR = R₂ − R₁
  when: Compare a second result R₂ with a first result R₁ in identical units. Keep the sign.
key_terms:
- term: Inventory position
  definition: Stock on hand plus orders in transit minus backorders.
- term: Lead time
  definition: Delay between ordering and receipt.
- term: Safety stock
  definition: Extra inventory held against uncertainty.
- term: Reorder point
  definition: Inventory position triggering a replenishment decision.
- term: Backorder
  definition: Demand accepted but still awaiting fulfillment.
- term: Pipeline inventory
  definition: Units committed to an incoming supply flow.
worked_problems:
- id: case-1
  problem: Find the reorder point in units with constant demand and no safety stock. Demand in units per day = 6. Replenishment lead time in days = 3.
  given: x = 6, y = 3
  required: reorder point in units with constant demand and no safety stock
  steps:
  - A replenishment order must cover the demand that occurs before it arrives. Compare the trigger with inventory position after accounting for on-order units and backorders.
  - x = demand in units per day. y = replenishment lead time in days.
  - Substitute into R = x × y.
  - Calculate R = 6 × 3 = 18.
  answer: '18'
  common_mistakes: Uncertain demand or delivery time may require a buffer. Reorder quantity is a separate decision.
- id: case-2
  problem: Find the reorder point in units with constant demand and no safety stock. Demand in units per day = 4. Replenishment lead time in days = 5.
  given: x = 4, y = 5
  required: reorder point in units with constant demand and no safety stock
  steps:
  - A replenishment order must cover the demand that occurs before it arrives. Compare the trigger with inventory position after accounting for on-order units and backorders.
  - x = demand in units per day. y = replenishment lead time in days.
  - Substitute into R = x × y.
  - Calculate R = 4 × 5 = 20.
  - Check against the first case. The signed change is 20 − (18) = 2.
  answer: '20'
  common_mistakes: Uncertain demand or delivery time may require a buffer. Reorder quantity is a separate decision.
- id: case-9
  problem: Daily demand is 20 units, lead time 4 days and safety stock 15. On hand is 65, on order 40 and backorders 12. How far below the reorder point is inventory position?
  given: Use the conditions in the question.
  required: Final result with a supporting argument
  steps:
  - The reorder point is 20 × 4 + 15 = 95.
  - Inventory position is 65 + 40 − 12 = 93.
  - Compute 95 − 93.
  answer: '2'
  common_mistakes: The distance to the trigger is not necessarily the order quantity.
quiz:
- id: challenge-1
  type: identification
  difficulty: hard
  question: Daily demand is 20 units, lead time 4 days and safety stock 15. On hand is 65, on order 40 and backorders 12. How far below the reorder point is inventory position?
    Give a number only.
  answer: '2'
  explanation: The reorder point is 20 × 4 + 15 = 95. Inventory position is 65 + 40 − 12 = 93. Compute 95 − 93. The distance to the trigger is not necessarily the order quantity.
  variant: true
  concept: Supply Chain Management
- id: model-1
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 5 and y = 7.
    Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. 5 × 7 = 35
  concept: Lead time demand
  variant: true
  choices:
  - A. 39
  - B. 36
  - C. 35
  - D. 34
- id: model-2
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 6 and y = 2.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Lead time demand. R = x × y. 6 × 2 = 12
  concept: Lead time demand
  variant: true
  choices:
  - A. 12
  - B. 13
  - C. 14
  - D. 11
- id: model-3
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 2 and y = 2.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Lead time demand. R = x × y. 2 × 2 = 4
  concept: Lead time demand
  variant: true
  choices:
  - A. 4
  - B. 3
  - C. 6
  - D. 5
- id: model-4
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 4 and y = 7.
    Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. 4 × 7 = 28
  concept: Lead time demand
  variant: true
  choices:
  - A. 42
  - B. 28
  - C. 11
  - D. 32
- id: model-5
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 3 and y = 3.
    Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. 3 × 3 = 9
  concept: Lead time demand
  variant: true
  choices:
  - A. 8
  - B. 13
  - C. 9
  - D. 15
- id: model-6
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 1 and y = 7.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Lead time demand. R = x × y. 1 × 7 = 7
  concept: Lead time demand
  variant: true
  choices:
  - A. 6
  - B. 8
  - C. 11
  - D. 7
- id: model-7
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 5 and y = 3.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Lead time demand. R = x × y. 5 × 3 = 15
  concept: Lead time demand
  variant: true
  choices:
  - A. 18
  - B. 19
  - C. 8
  - D. 15
- id: model-8
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 8 and y = 2.
    Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. 8 × 2 = 16
  concept: Lead time demand
  variant: true
  choices:
  - A. 15
  - B. 10
  - C. 16
  - D. 18
- id: model-9
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 2 and y = 5.
    Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Lead time demand. R = x × y. 2 × 5 = 10
  concept: Lead time demand
  variant: true
  choices:
  - A. 7
  - B. 13
  - C. 12
  - D. 10
- id: model-10
  difficulty: easy
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. Use x = 6 and y = 5.
    Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Lead time demand. R = x × y. 6 × 5 = 30
  concept: Lead time demand
  variant: true
  choices:
  - A. 30
  - B. 34
  - C. 11
  - D. 33
- id: model-11
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 9.
    The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Lead time demand. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 9 = 36.
  concept: Lead time demand
  variant: true
  choices:
  - A. 36
  - B. 37
  - C. 39
  - D. 54
- id: model-12
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 3.
    The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 3 = 27.
  concept: Lead time demand
  variant: true
  choices:
  - A. 28
  - B. 27
  - C. 12
  - D. 29
- id: model-13
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 8.
    The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Lead time demand. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 8 = 24.
  concept: Lead time demand
  variant: true
  choices:
  - A. 24
  - B. 25
  - C. 11
  - D. 28
- id: model-14
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 9.
    The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 9 = 9.
  concept: Lead time demand
  variant: true
  choices:
  - A. 12
  - B. 9
  - C. 13
  - D. 10
- id: model-15
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 5.
    The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 5 = 15.
  concept: Lead time demand
  variant: true
  choices:
  - A. 16
  - B. 15
  - C. 18
  - D. 25
- id: model-16
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 8.
    The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Lead time demand. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 8 = 40.
  concept: Lead time demand
  variant: true
  choices:
  - A. 40
  - B. 44
  - C. 41
  - D. 13
- id: model-17
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 3.
    The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Lead time demand. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 3 = 12.
  concept: Lead time demand
  variant: true
  choices:
  - A. 18
  - B. 14
  - C. 7
  - D. 12
- id: model-18
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 2.
    The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 2 = 10.
  concept: Lead time demand
  variant: true
  choices:
  - A. 13
  - B. 10
  - C. 11
  - D. 12
- id: model-19
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 4.
    The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 4 = 36.
  concept: Lead time demand
  variant: true
  choices:
  - A. 39
  - B. 38
  - C. 36
  - D. 44
- id: model-20
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 6.
    The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 6 = 42.
  concept: Lead time demand
  variant: true
  choices:
  - A. 54
  - B. 42
  - C. 41
  - D. 46
- id: model-21
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 1.
    The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 1 = 1.
  concept: Lead time demand
  variant: true
  choices:
  - A. 0
  - B. 3
  - C. 1
  - D. 4
- id: model-22
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 3.
    The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Lead time demand. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 3 = 18.
  concept: Lead time demand
  variant: true
  choices:
  - A. 22
  - B. 17
  - C. 19
  - D. 18
- id: model-23
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 6.
    The original x of 5 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: D
  explanation: Lead time demand. R = x × y. Correct x to 5 − 2 = 3. Then 3 × 6 = 18.
  concept: Lead time demand
  variant: true
  choices:
  - A. 19
  - B. 20
  - C. 30
  - D. 18
- id: model-24
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 4.
    The original x of 8 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. Correct x to 8 − 2 = 6. Then 6 × 4 = 24.
  concept: Lead time demand
  variant: true
  choices:
  - A. 27
  - B. 10
  - C. 24
  - D. 32
- id: model-25
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 2.
    The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 2 = 8.
  concept: Lead time demand
  variant: true
  choices:
  - A. 10
  - B. 12
  - C. 8
  - D. 6
- id: model-26
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 8.
    The original x of 9 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. Correct x to 9 − 2 = 7. Then 7 × 8 = 56.
  concept: Lead time demand
  variant: true
  choices:
  - A. 15
  - B. 56
  - C. 58
  - D. 72
- id: model-27
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 7.
    The original x of 10 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: A
  explanation: Lead time demand. R = x × y. Correct x to 10 − 2 = 8. Then 8 × 7 = 56.
  concept: Lead time demand
  variant: true
  choices:
  - A. 56
  - B. 60
  - C. 15
  - D. 55
- id: model-28
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 8.
    The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: B
  explanation: Lead time demand. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 8 = 8.
  concept: Lead time demand
  variant: true
  choices:
  - A. 10
  - B. 8
  - C. 9
  - D. 7
- id: model-29
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 8.
    The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 8 = 32.
  concept: Lead time demand
  variant: true
  choices:
  - A. 33
  - B. 12
  - C. 32
  - D. 31
- id: model-30
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 4.
    The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: C
  explanation: Lead time demand. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 4 = 16.
  concept: Lead time demand
  variant: true
  choices:
  - A. 20
  - B. 24
  - C. 16
  - D. 15
- id: model-31
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 2.
    The original x of 11 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '18'
  explanation: Lead time demand. R = x × y. Correct x to 11 − 2 = 9. Then 9 × 2 = 18.
  concept: Lead time demand
  variant: true
  type: identification
- id: model-32
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 5.
    The original x of 6 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '20'
  explanation: Lead time demand. R = x × y. Correct x to 6 − 2 = 4. Then 4 × 5 = 20.
  concept: Lead time demand
  variant: true
  type: identification
- id: model-33
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 3.
    The original x of 4 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '6'
  explanation: Lead time demand. R = x × y. Correct x to 4 − 2 = 2. Then 2 × 3 = 6.
  concept: Lead time demand
  variant: true
  type: identification
- id: model-34
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 1.
    The original x of 7 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '5'
  explanation: Lead time demand. R = x × y. Correct x to 7 − 2 = 5. Then 5 × 1 = 5.
  concept: Lead time demand
  variant: true
  type: identification
- id: model-35
  difficulty: medium
  question: Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days. The recorded y is 3.
    The original x of 3 was two units too high. Use the corrected x. Give the number only, rounded to three decimal places if needed.
  answer: '3'
  explanation: Lead time demand. R = x × y. Correct x to 3 − 2 = 1. Then 1 × 3 = 3.
  concept: Lead time demand
  variant: true
  type: identification
- id: model-36
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (2, 8) and B uses (7, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '12'
  explanation: Lead time demand. R = x × y. A gives 2 × 8 = 16. B gives 7 × 4 = 28. Subtract using unrounded values to obtain 12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-37
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (6, 7) and B uses (5, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-12'
  explanation: Lead time demand. R = x × y. A gives 6 × 7 = 42. B gives 5 × 6 = 30. Subtract using unrounded values to obtain -12.
  concept: Change across cases
  variant: true
  type: identification
- id: model-38
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (6, 1) and B uses (5, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '19'
  explanation: Lead time demand. R = x × y. A gives 6 × 1 = 6. B gives 5 × 5 = 25. Subtract using unrounded values to obtain 19.
  concept: Change across cases
  variant: true
  type: identification
- id: model-39
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (9, 8) and B uses (7, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-23'
  explanation: Lead time demand. R = x × y. A gives 9 × 8 = 72. B gives 7 × 7 = 49. Subtract using unrounded values to obtain -23.
  concept: Change across cases
  variant: true
  type: identification
- id: model-40
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (8, 8) and B uses (2, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-52'
  explanation: Lead time demand. R = x × y. A gives 8 × 8 = 64. B gives 2 × 6 = 12. Subtract using unrounded values to obtain -52.
  concept: Change across cases
  variant: true
  type: identification
- id: model-41
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (9, 9) and B uses (3, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-60'
  explanation: Lead time demand. R = x × y. A gives 9 × 9 = 81. B gives 3 × 7 = 21. Subtract using unrounded values to obtain -60.
  concept: Change across cases
  variant: true
  type: identification
- id: model-42
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (8, 1) and B uses (2, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-6'
  explanation: Lead time demand. R = x × y. A gives 8 × 1 = 8. B gives 2 × 1 = 2. Subtract using unrounded values to obtain -6.
  concept: Change across cases
  variant: true
  type: identification
- id: model-43
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (2, 7) and B uses (6, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '40'
  explanation: Lead time demand. R = x × y. A gives 2 × 7 = 14. B gives 6 × 9 = 54. Subtract using unrounded values to obtain 40.
  concept: Change across cases
  variant: true
  type: identification
- id: model-44
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (8, 4) and B uses (8, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-8'
  explanation: Lead time demand. R = x × y. A gives 8 × 4 = 32. B gives 8 × 3 = 24. Subtract using unrounded values to obtain -8.
  concept: Change across cases
  variant: true
  type: identification
- id: model-45
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (7, 9) and B uses (7, 3) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-42'
  explanation: Lead time demand. R = x × y. A gives 7 × 9 = 63. B gives 7 × 3 = 21. Subtract using unrounded values to obtain -42.
  concept: Change across cases
  variant: true
  type: identification
- id: model-46
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (3, 2) and B uses (6, 8) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '42'
  explanation: Lead time demand. R = x × y. A gives 3 × 2 = 6. B gives 6 × 8 = 48. Subtract using unrounded values to obtain 42.
  concept: Change across cases
  variant: true
  type: identification
- id: model-47
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (7, 1) and B uses (4, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-3'
  explanation: Lead time demand. R = x × y. A gives 7 × 1 = 7. B gives 4 × 1 = 4. Subtract using unrounded values to obtain -3.
  concept: Change across cases
  variant: true
  type: identification
- id: model-48
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (3, 1) and B uses (1, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '2'
  explanation: Lead time demand. R = x × y. A gives 3 × 1 = 3. B gives 1 × 5 = 5. Subtract using unrounded values to obtain 2.
  concept: Change across cases
  variant: true
  type: identification
- id: model-49
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (7, 4) and B uses (8, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '44'
  explanation: Lead time demand. R = x × y. A gives 7 × 4 = 28. B gives 8 × 9 = 72. Subtract using unrounded values to obtain 44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-50
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (5, 6) and B uses (5, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '15'
  explanation: Lead time demand. R = x × y. A gives 5 × 6 = 30. B gives 5 × 9 = 45. Subtract using unrounded values to obtain 15.
  concept: Change across cases
  variant: true
  type: identification
- id: model-51
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (5, 5) and B uses (2, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-17'
  explanation: Lead time demand. R = x × y. A gives 5 × 5 = 25. B gives 2 × 4 = 8. Subtract using unrounded values to obtain -17.
  concept: Change across cases
  variant: true
  type: identification
- id: model-52
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (7, 7) and B uses (7, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-14'
  explanation: Lead time demand. R = x × y. A gives 7 × 7 = 49. B gives 7 × 5 = 35. Subtract using unrounded values to obtain -14.
  concept: Change across cases
  variant: true
  type: identification
- id: model-53
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (2, 6) and B uses (6, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '24'
  explanation: Lead time demand. R = x × y. A gives 2 × 6 = 12. B gives 6 × 6 = 36. Subtract using unrounded values to obtain 24.
  concept: Change across cases
  variant: true
  type: identification
- id: model-54
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (3, 7) and B uses (3, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-9'
  explanation: Lead time demand. R = x × y. A gives 3 × 7 = 21. B gives 3 × 4 = 12. Subtract using unrounded values to obtain -9.
  concept: Change across cases
  variant: true
  type: identification
- id: model-55
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (2, 1) and B uses (9, 7) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '61'
  explanation: Lead time demand. R = x × y. A gives 2 × 1 = 2. B gives 9 × 7 = 63. Subtract using unrounded values to obtain 61.
  concept: Change across cases
  variant: true
  type: identification
- id: model-56
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (6, 9) and B uses (3, 9) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-27'
  explanation: Lead time demand. R = x × y. A gives 6 × 9 = 54. B gives 3 × 9 = 27. Subtract using unrounded values to obtain -27.
  concept: Change across cases
  variant: true
  type: identification
- id: model-57
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (8, 3) and B uses (8, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Lead time demand. R = x × y. A gives 8 × 3 = 24. B gives 8 × 5 = 40. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-58
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (7, 3) and B uses (9, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '33'
  explanation: Lead time demand. R = x × y. A gives 7 × 3 = 21. B gives 9 × 6 = 54. Subtract using unrounded values to obtain 33.
  concept: Change across cases
  variant: true
  type: identification
- id: model-59
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (6, 8) and B uses (1, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-44'
  explanation: Lead time demand. R = x × y. A gives 6 × 8 = 48. B gives 1 × 4 = 4. Subtract using unrounded values to obtain -44.
  concept: Change across cases
  variant: true
  type: identification
- id: model-60
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (4, 1) and B uses (5, 4) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '16'
  explanation: Lead time demand. R = x × y. A gives 4 × 1 = 4. B gives 5 × 4 = 20. Subtract using unrounded values to obtain 16.
  concept: Change across cases
  variant: true
  type: identification
- id: model-61
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (1, 5) and B uses (9, 1) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '4'
  explanation: Lead time demand. R = x × y. A gives 1 × 5 = 5. B gives 9 × 1 = 9. Subtract using unrounded values to obtain 4.
  concept: Change across cases
  variant: true
  type: identification
- id: model-62
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (8, 9) and B uses (1, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-70'
  explanation: Lead time demand. R = x × y. A gives 8 × 9 = 72. B gives 1 × 2 = 2. Subtract using unrounded values to obtain -70.
  concept: Change across cases
  variant: true
  type: identification
- id: model-63
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (5, 9) and B uses (4, 6) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21'
  explanation: Lead time demand. R = x × y. A gives 5 × 9 = 45. B gives 4 × 6 = 24. Subtract using unrounded values to obtain -21.
  concept: Change across cases
  variant: true
  type: identification
- id: model-64
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (2, 4) and B uses (9, 5) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '37'
  explanation: Lead time demand. R = x × y. A gives 2 × 4 = 8. B gives 9 × 5 = 45. Subtract using unrounded values to obtain 37.
  concept: Change across cases
  variant: true
  type: identification
- id: model-65
  difficulty: hard
  question: For the reorder point in units with constant demand and no safety stock, find the signed change from A to B. x = demand in units per day. y = replenishment lead
    time in days. A uses (7, 5) and B uses (7, 2) in (x, y) order. Subtract A from B. Give the number only, rounded to three decimal places if needed.
  answer: '-21'
  explanation: Lead time demand. R = x × y. A gives 7 × 5 = 35. B gives 7 × 2 = 14. Subtract using unrounded values to obtain -21.
  concept: Change across cases
  variant: true
  type: identification
order: 14
track: BSIE
contexts:
- college_broad
capabilities:
  assessments: true
version: 2026.12.16-r4
curriculum_code: CHED CMO 96 s. 2017
semester: Flexible review
minutes: 13
prerequisites:
- production-planning
verified_by: HALLWENG
last_verified: '2026-12-16'
verification_scope: HALLWENG editorial and automated structural checks. Independent study material.
sources:
- https://ched.gov.ph/wp-content/uploads/2018/04/CMO-96-s.-2017-BS-Industrial-Engineering.pdf
- https://qcu.edu.ph/academics/colleges-and-courses-offered/college-of-engineering/
- HALLWENG original examples and exercises
license: CC BY-NC-SA 4.0
changelog: New worked analysis and transfer examples
---

## Two stores with equal shelf counts place different orders

A store uses twelve packs per day. Replenishment takes four days and the chosen buffer is ten packs. The reorder point is 12 × 4 + 10 = 58 packs. The shelf holds fifty, a supplier has confirmed twenty more and six packs are already backordered. Inventory position is 50 + 20 − 6 = 64.

Under a continuous review rule that orders when position falls to 58 or less, the store can wait. A second store with identical shelves and backorders but no incoming shipment has position 44 and triggers an order. Check confirmed delivery dates too. A shipment arriving after the projected shortage may require a separate response.

With constant daily demand d, lead time L in days and a specified buffer B, the reorder point is dL+B. A service level target needs a separate model of uncertainty.

## Lead time demand · inventory position

{{Inventory position|Stock on hand plus orders in transit minus backorders}}. Find the reorder point in units with constant demand and no safety stock. x = demand in units per day. y = replenishment lead time in days.

With x = 6 and y = 3, the calculation gives `6 × 3 = 18`. Hold y at 3 and raise x to 7. The result becomes `7 × 3 = 21`. The change attributable to this one input under the stated model is **3**.

Uncertain demand or delivery time may require a buffer. Reorder quantity is a separate decision.

Daily demand is 20 units, lead time 4 days and safety stock 15. On hand is 65, on order 40 and backorders 12. How far below the reorder point is inventory position?

The reorder point is 20 × 4 + 15 = 95. Inventory position is 65 + 40 − 12 = 93. Compute 95 − 93. The distance to the trigger is not necessarily the order quantity.
