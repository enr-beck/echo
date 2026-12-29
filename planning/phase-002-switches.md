# Phase 002 – Switches and the first new rooms

## Scope

The seven rooms only introduce doors, plates and guards. The campaign (see `plan.md`) needs a new building block and rooms that make use of it.

- **Switches:** stay as they are until someone steps on them again, unlike plates
- **Two kinds of doors for them:** one starts closed, the other starts open. The same switch changes both.
- **Five new rooms** as chapter 2, twelve in total
- **Chapters** in the list of rooms

Out of scope: crates, the remaining rooms of the campaign, the daily room, sound.

## Decisions

- **Stepping on it flips a switch:** for the player and for echoes. No new key, and it works with swiping. Crossing it by accident counts too, so the way becomes part of the puzzle. Standing or waiting on it does nothing.
- **Two at once cancel each other out:** every step onto the switch counts, so the result does not depend on an order.
- **Guards do not flip switches:** just as they do not press plates.
- **Pairs of doors are the heart of it:** tried with the solver on 2026-12-29. With only a door that starts closed, nobody needs an echo: flip the switch, walk through. With a second door that starts open on the same way, the switch has to be flipped again while the player is between the two, and that takes an echo.
- **Signs in the map:** switches `1` and `2`. Their doors are `D` and `E` if they start closed, `O` and `P` if they start open (`D` and `O` belong to `1`).
- **A door never closes on someone:** whoever stands in it can stay and leave, as with plates.
- **Chapter 2 is open from the start:** as in phase 001, nobody gets stuck at one room.

## Rooms

In this order. The solver finds none of them with fewer echoes.

1. **Back and forth** (`swap`, 1 echo): one switch, a pair of doors, an echo flips it a second time
2. **The detour** (`errand`, 2 echoes): a plate holds the way to the switch open
3. **Crossed over** (`cross`, 2 echoes): two switches whose doors get in each other’s way
4. **Locked out** (`lockout`, 1 echo): a switch shuts a door in front of a guard
5. **Relay race** (`relay`, 2 echoes): switch, plate and guard together

## Work packages

- [x] Rules in `src/rules.ts`: state of the switches, both kinds of doors, checked in `tests/check.ts`
- [x] Solver: the switches belong to the state, and echoes that step on a switch, wait and step on it again are useful too
- [x] Rooms in `src/rooms.ts` with their chapter. The ids of the first seven stay, so that solved rooms stay solved
- [x] View: switch in both positions, both kinds of doors. Which door belongs to which switch has to be clear without colours
- [x] Chapters in the list of rooms, texts and help in all files of `src/lang/`
- [x] Browser test in `tests/browser/`, all twelve rooms are played through
- [x] Both changelogs
- [x] `README.md` still right
- [ ] Enrico plays the new rooms before more are made

## Status log

- 2026-12-29: Phase created. The rule was tried in a throwaway copy: the solver handles switches, the seven existing rooms keep their solutions, and a sketch with switch, plate and guard took about 2.5 seconds.
- 2026-12-29: Switches, chapters and five rooms built. All checks pass, with 38 browser tests that play all twelve rooms. Only the solver has played the rooms so far.
- 2026-12-29: Room `shift` added to chapter 1 after `timing`, thirteen in total. It shows the idea of the generated room `seed-1433`, which Enrico found unclear, with plates far apart and a hint.

## Open items

- `npm test` solves every room twice, so the last room must not get much larger than that sketch.
- What Enrico notices in rooms 4 to 7 (too easy, too hard, tedious) should go into the new rooms.
