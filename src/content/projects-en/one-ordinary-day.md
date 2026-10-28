---
title: One Ordinary Day
slug: one-ordinary-day
year: '2026'
status: released
tagline: One ordinary school day. You answer the group chat, sit a maths exam, walk home. Then you simply fall asleep.
summary: An interactive piece about narcolepsy. You type into the class chat and the words rot as they leave you; you write an exam answer and the screen goes black without warning. A single Three.js file.
tags: ['Chinese', 'Interactive', 'Three.js']
thumbnail:
  image: /thumbnails/one-ordinary-day.jpg
  accent: '#5a7fb8'
  pattern: waves
links:
  - label: Live
    href: 'https://rockeyld.github.io/One-Ordinary-Day/'
  - label: Source
    href: 'https://github.com/RockeyLD/One-Ordinary-Day'
order: 0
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

## Worth mentioning technically

- **Single file.** A 270 KB `index.html` with CSS, JS, icons and textures inlined. The only external request is Three.js 0.149.0 from jsDelivr.
- **Colour grade layer.** `#grade` sits between the 3D canvas and every UI layer, stacking a tint veil, a vignette and `feTurbulence` film grain from three CSS variables. Five acts, five presets: dawn cold blue, afternoon warm grey, neutral-cool exam, amber dusk, and darker still after the blackout.
- **All sound is synthesised.** Hum, keys, footsteps, brakes, horns built live in WebAudio. Zero audio files.
- **Input is real DOM.** The chat runs in an actual input; exam answers are editable text rather than painted glyphs. IME composition gets its own state machine and a 350 ms watchdog.
- **Worlds are hot-swapped.** One shared `WebGLRenderer`; each act is a `{scene, cam, update}` object and the loop just swaps them.
- **The intro** replays the Dragon Studio opening. Any click skips it, as does `?skip=1`.
- Jump straight to a moment with `?shot=desk|corridor|classroom|exam|street&still=1`.

## Deliberately not built

- No teaching. No statistics, no symptom list, no closing appeal to "be more understanding".
- No save state. A fifteen-minute walk is meant to be walked again from the start.
