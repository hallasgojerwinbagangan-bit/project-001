# Project 001

A free, login-free, distraction-free academic reviewer for
Industrial Engineering students and college entrance examinees.

Built as an online website first. Optional Progressive Web App
install and Android package are convenience layers, not the
product.

## Subjects (Release 1)

- Mathematics
- Statistics and Probability
- Physics (basic mechanics)

## Folder structure

    content/       All topic files (Markdown + YAML front matter)
      math/        5 topics
      stats/       5 topics
      physics/     5 topics
      _TEMPLATE.md  The template every topic must follow
    LICENSING.md   Content licensing policy
    README.md      This file

## How to read a topic file

Each file starts with YAML front matter describing the topic
(title, objectives, formulas, quiz items, worked problems).
Everything below the second `---` is the reader body.

## Status

Phase 0 — Pre-work. No application code yet.
