# Backlog

Only open ideas, grouped by topic. When a phase picks one up, it is removed here and listed under *Done and discarded* with “→ Phase NNN”.

Format: `- [ ] **Short title** (origin): what and why, in 1–3 sentences; open questions if any.`

## Ideas

- [ ] **Rest of the campaign** (decision in `plan.md`, first step): about eight more handmade rooms after phase 002, tried by people for their difficulty. Open question: are crates to push the next building block? They can lead into dead ends and make it much harder for the solver.
- [ ] **Daily room** (decision in `plan.md`, second step, after the campaign): a generator makes the same room for everyone from the date. Open question: are generated rooms fun?
  First experiment in `scripts/room-generator/` (2026-12-29): of 2000 seeds, 185 gave a room that needs echoes and has no pointless parts, in 20 seconds on 8 cores. It judges by what the echoes have to do: two jobs, helping each other, being bait. Next: play the ten best, and adjust the score to what is fun. Too slow and too uneven for the phone, so the plan is to search good seeds in advance and ship the finished rooms.
  First room played by Enrico (2026-12-29): `seed-1433` was simply unclear, not a nice surprise. An echo has to do two jobs there, which the score rewards most, but nothing in the room shows it. Likely reasons, still to be checked with the other nine: the plates lie next to each other, and the way to one door crosses the plate of the other. The idea itself went into the campaign as the handmade room `shift`.
- [ ] **Touch controls** (prototype): swiping works in all rooms with emulated touch input at phone size (2026-12-29), but has not been tried on a real phone. Long ways take one swipe per step, up to 49 in room 8. Open question: should holding the finger repeat the step?
- [ ] **Sound** (prototype): footsteps, doors and the rewind.
- [ ] **Look “Night at the museum”** (phase 003, proposal B, not chosen for now): always dark, with doors as a tunnel of light and echoes that glow. Needs a new app icon. [Drafts of all three](https://claude.ai/artifact/BfHz7TwdyrrFFzNK2u78Sb), only visible to Enrico. Open question: should B and C become looks to choose from, or replace the current one?
- [ ] **Look “Double print”** (phase 003, proposal C, not chosen for now): bright flat colours like a screen print, with echoes as overlapping prints of the player. Needs two new fonts and a new app icon. Same drafts.

## Done and discarded

- [x] **Campaign, first part** (decision in `plan.md`): switches and five new rooms → Phase 002
- [x] **Bring the prototype into `src/`** (prototype) → Phase 001
- [x] **Undo an echo** (prototype): the last echo can be taken back and becomes the current attempt again.
