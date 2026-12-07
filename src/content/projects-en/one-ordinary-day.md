---
title: One Ordinary Day
slug: one-ordinary-day
year: '2026'
status: released
tagline: One ordinary school day. You answer the group chat, sit a maths exam, walk home. Then you simply fall asleep.
summary: An interactive piece about narcolepsy. You type into the class chat and the words rot as they leave you; you write an exam answer and the screen goes black without warning. A single Three.js file.
tags: ['Chinese']
thumbnail:
  image: /thumbnails/one-ordinary-day.jpg
  accent: '#5a7fb8'
  pattern: waves
links:
  - label: Live
    href: 'https://rockeyld.github.io/One-Ordinary-Day/'
  - label: Source
    href: 'https://github.com/RockeyLD/One-Ordinary-Day'
order: 1
draft: false
---

## What it is

Five acts, walked in order: a desk and a class group chat before morning reading, a corridor, a maths exam, packing a bag, a street crossing at dusk. You type, you write by hand, you hold WASD and walk.

It never explains what narcolepsy is. It only interrupts you, once, in the middle of an ordinary morning — then carries on.

## The wrong text is computed

By the second message in the group chat, half of what you sent is no longer language. That is not random noise; it is four documented error families taking turns:

- **Perseveration** — characters you just produced get written again, the tail repeating two to five times
- **Item intrusion** — task-irrelevant words shoved into the middle of a sentence (going home, sleep, homework)
- **Sequencing error** — two adjacent characters swapped, and only after the second episode
- **Key-string** — adjacent keys on a QWERTY row strung into something fluent and completely meaningless

Every family widens as episodes accumulate. That is deliberate. Do not balance it.

## The blackout writes nothing

The screen goes fully black — no caption, no explanation, no countdown. An earlier build printed "these seconds you were not here"; it was removed, because explaining turns an experience into a manual.

The blackout is a mutex, and it is not re-entrant. Trigger it while one is running and the second call is silently dropped, so anything that must continue afterwards has to poll and retry. That exact bug used to hard-lock the exam.

