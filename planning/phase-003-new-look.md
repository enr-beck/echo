# Phase 003 – New look

## Scope

The game works, but looks like a form with a board in it. Testers should see at the first glance that it is a game.

- **Start screen:** a picture with the player and the echoes, a button that continues with the next room, rooms as doors
- **What’s new?:** a header with the figures, unread versions stand out
- **Game:** a board with depth and light, one figure per echo instead of numbers, buttons with symbols, and a trail of the current attempt
- **softcapgames.com:** pictures and texts that fit the new look

Out of scope: new rooms, sound, a new app icon.

## Decisions

- **“Ray of light” (A):** Enrico chose it on 2026-12-31 from [three drafts](https://claude.ai/artifact/BfHz7TwdyrrFFzNK2u78Sb). It keeps the colours, the font and the app icon, and works in light and dark. The other two were added later on the same day, to choose from.
- **Light comes from the exit:** shadows fall to the left, and the exit lights the floor next to it. This also shows where to go.
- **The board looks the same in light and dark**, as before.
- **Three looks to choose from:** “Night at the museum” (B) and “Double print” (C) are on the start screen since version 0.1.10, A stays the default. They differ in colours, shapes and fonts, but not in the drawings of the figures or the position of anything, so there is only one page and one board. B is always dark and C always light. The app icon is the same for all.
- **On a phone, the buttons are at the bottom**, where the thumbs are. Labels have to be short, because five buttons share a row.

## Work packages

- [x] Start screen, “What’s new?” and game, texts in all files of `src/lang/`
- [x] Browser tests in `tests/browser/`
- [x] Pictures and texts for softcapgames.com
- [x] Both changelogs
- [x] `README.md` still right
- [x] Choice of three looks
- [ ] Enrico tries it on a real phone

## Status log

- 2026-12-31: Phase created, three drafts, A chosen and built. All checks pass, with 53 browser tests. The page on softcapgames.com was tried with a local build of the website.
- 2026-12-31: Looks B and C added as a choice, on Enrico’s request. All checks pass, with 55 browser tests.

## Open items

- None
