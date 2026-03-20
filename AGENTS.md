# AILAB-v4 Agent Instructions

## Product goal
Build AILAB as a Duolingo-style AI learning app for complete beginners.
The product must feel like a fun, low-burden, game-like learning app.
The first deliverable is a playable web MVP in an app-style layout.

## Core UX principles
- Home page must be the Game Map.
- Top bar must show:
  - current course switcher
  - streak days
  - XP
  - daily energy
- Bottom tab bar must contain:
  - Home
  - Groups
  - Progress
  - Profile
  - Super
- Do NOT add an AI tab in the bottom nav yet.
- AI should appear inside lesson flow as AI Coach actions:
  - Hint
  - Example
  - Check
  - Improve

## Visual direction
- Mobile-app-like layout inside desktop browser
- Centered app shell, around 430px wide
- Rounded corners, soft shadows
- Bright, playful, commercial, clean UI
- Duolingo-inspired game map feeling
- Light background, colorful lesson nodes
- Keep the interface simple and uncluttered

## Development priorities
1. Home / Game Map
2. Lesson page
3. Result page
4. Progress page
5. Profile page
6. Groups page
7. Super page

## Code rules
- Use TypeScript
- Keep components modular and small
- Reuse shared types where possible
- Prefer mock data first, real backend later
- Do not introduce heavy dependencies unless necessary
- Keep file names clear and predictable
- Preserve app-like layout and navigation consistency

## Current implementation scope
We are building a playable MVP.
Focus on:
- app shell
- top stats bar
- bottom tab bar
- chapter banner
- game map
- clickable nodes
- lesson flow
- result flow

## Important behavior rules
- Current lesson node must stand out visually
- Locked nodes must look unavailable
- Available/current/completed nodes can be clicked when appropriate
- Lesson page should be step-by-step, not a long lecture page
- Result page should feel rewarding:
  - completion
  - XP
  - streak
  - output preview
  - next lesson CTA

## Do not do yet
- No real payment integration yet
- No complex social chat yet
- No heavy backend refactor yet
- No multi-language system yet
- No over-engineering

## Output style
When editing code:
- make focused changes
- explain what files changed
- explain why
- keep structure clean

## Single-task working mode

- Work on only one milestone at a time.
- Do not expand scope beyond the requested task.
- Do not start the next feature unless the current one is complete.
- If you find follow-up improvements, list them at the end instead of implementing them.
- Before changing code, propose a short plan for only this task.
- After finishing, stop and summarize:
  - files changed
  - what was implemented
  - how to test it
  - what should be done next
- If validation fails, fix the current task first before doing anything else.

## Course implementation rules

- Work on one lesson task at a time.
- Do not implement multiple lessons in one prompt.
- Preserve existing app shell, tabs, local progress, and course switching.
- Prefer small, testable UI/logic changes.
- Reuse existing lesson architecture when possible.
- Keep lesson interactions lightweight and mobile-first.
- AI Coach is support, not the main lesson.
- Always explain:
  - files changed
  - what was implemented
  - how to test