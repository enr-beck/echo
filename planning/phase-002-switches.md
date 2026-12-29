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

Rough ideas, in this order. The solver decides on the number of echoes, and the maps may change.

1. **Switch:** one switch, a pair of doors, one echo that comes back to the switch in time
2. **Plate and switch:** a plate holds the way to the switch open
3. **Both switches:** two switches whose doors get in each other’s way
4. **Locked out:** a switch shuts a door in front of a guard
5. **Everything together:** switches, plates and a guard

## Work packages

- [ ] Rules in `src/rules.ts`: state of the switches, both kinds of doors, checked in `tests/check.ts`
- [ ] Solver: the switches belong to the state, and echoes that step on a switch, wait and step on it again are useful too
- [ ] Rooms in `src/rooms.ts` with their chapter. The ids of the first seven stay, so that solved rooms stay solved
- [ ] View: switch in both positions, both kinds of doors. Which door belongs to which switch has to be clear without colours
- [ ] Chapters in the list of rooms, texts and help in all files of `src/lang/`
- [ ] Browser test in `tests/browser/`, all twelve rooms are played through
- [ ] Both changelogs
- [ ] `README.md` still right
- [ ] Enrico plays the new rooms before more are made

## Status log

- 2026-12-29: Phase created. The rule was tried in a throwaway copy: the solver handles switches, the seven existing rooms keep their solutions, and a sketch with switch, plate and guard took about 2.5 seconds.

## Open items

- `npm test` solves every room twice, so the last room must not get much larger than that sketch.
- What Enrico notices in rooms 4 to 7 (too easy, too hard, tedious) should go into the new rooms.
