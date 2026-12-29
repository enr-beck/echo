# Phase 001 – Echo replaces the example game

## Scope

`src/` still contains the example game of the template, and Echo only exists as a prototype on a single page. After this phase, the app is Echo.

- **Rules and rooms:** the seven rooms of the prototype with the same rules
- **View:** list of rooms, board, controls, in German and English, for light and dark
- **Tests:** a solver for all rooms, and a browser test that plays them

Out of scope: new rooms, taking back an echo, sound, tests on real phones.

## Decisions

- **SVG instead of canvas:** all colours stay in `src/style.css`, and the browser does the animation.
- **Rooms have a name in the code (`id`):** solved rooms are saved under it, so rooms can be added or moved later.
- **All rooms are open from the start:** nobody gets stuck at one room. “Play” leads to the first unsolved one.
- **Messages below the board:** on a phone, the board is too flat for text and buttons on top of it.
- **The solver is a test:** `tests/solver.ts` finds a solution with the allowed echoes, and none with fewer. It only tries useful echoes, so the second part is strong evidence but no proof.

## Work packages

- [x] Rules in `src/rules.ts`, rooms in `src/rooms.ts`, checked in `tests/check.ts`
- [x] View, texts in all files of `src/lang/`
- [x] Browser test in `tests/browser/`
- [x] Both changelogs
- [x] `README.md` still right

## Status log

- 2026-12-29: Phase created.
- 2026-12-29: All work packages done. `npm test` solves all seven rooms, 32 browser tests pass on desktop and phone size.

## Open items

- Swiping is only tested with a simulated pointer, see the backlog.
