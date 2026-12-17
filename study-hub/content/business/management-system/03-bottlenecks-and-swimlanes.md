---
id: business-management-system-bottlenecks-and-swimlanes
pillar: business
subject: Management System
title: Bottlenecks and swimlanes
summary: Overall throughput is constrained by the system's limiting step, not the fastest worker. A print service produces pages rapidly but binding accumulates a queue.
objectives:
- Calculate the hourly capacity of a serial print line.
- Place the waiting queue in the correct swimlane.
prerequisites:
- business-management-system-pdca-and-quality-improvement
license: CC BY-NC-SA 4.0
sources:
- KitePorch original examples and exercises
order: 3
capabilities:
  assessments: false
formulas: []
key_terms:
- term: Bottleneck
  definition: A resource or process limiting overall flow.
- term: Swimlane
  definition: Part of a process map assigned to one role.
- term: Capacity
  definition: Maximum achievable output over a specified period and conditions.
- term: Constraint
  definition: Factor currently limiting total performance.
- term: Starvation
  definition: Idle time caused by missing upstream work.
- term: Blocking
  definition: Inability to release finished work downstream.
quiz: []
worked_problems: []
track: Business
contexts: []
version: 2026.12.16-r4
curriculum_code: KitePorch independent review
semester: Flexible review
minutes: 3
verified_by: KitePorch
last_verified: '2026-12-16'
verification_scope: KitePorch editorial and automated structural checks. Independent study material.
changelog: Revised objectives, worked case and glossary
---

## Why a faster printer grows the queue

Printing can supply 60 packets an hour, binding handles 35 and inspection handles 50. With enough work and no losses, sustained output cannot exceed 35 packets per hour. Running the printer at 60 adds 25 packets per hour before binding. Trial shorter binding setup and watch whether inspection then becomes limiting.

{{Bottleneck|A resource or process limiting overall flow.}}

Map tasks by responsible role. Measure capacity and queue at each stage. Test improvements at binding before increasing printing. Avoid producing extra upstream work that only increases inventory.
