# Plan

## Goal

A puzzle game for people who like short, exact brain-teasers. Every attempt can be kept as an echo that repeats its steps, so the player works together with earlier selves. The fun is in the moment when a failed attempt turns out to be the missing piece.

## Decisions

- **Turn-based on a grid:** time only passes when the player moves, so every room is exact and can be solved by a program.
- **Few echoes per room:** each room allows as many echoes as the solver needed, so none is left over.
- **Caught attempts count:** an attempt that ends at a guard can also be kept as an echo and then keeps the guard busy.
- **First a campaign, then a daily room:** the seven rooms of the prototype only introduce the building blocks. First the campaign grows to about 20 handmade rooms with one or two new building blocks, which also shows what makes a room good. Then a generator makes a new room every day, so that there is a reason to come back. An editor for players is only worth it once there are enough of them.
- **Name:** the game was called “Echo” until version 0.1.6. Other games already had that name, one of them on Steam.

## Phase index

One file per phase, created with the skill `new-phase`. Small changes need none.

| No. | File | Goal | Status |
|---|---|---|---|
| 001 | [phase-001-prototype-into-src.md](phase-001-prototype-into-src.md) | Echo replaces the example game | done |
| 002 | [phase-002-switches.md](phase-002-switches.md) | Switches, pairs of doors and five new rooms | in progress |
| 003 | [phase-003-new-look.md](phase-003-new-look.md) | New look for the start screen, “What’s new?” and the game | in progress |
