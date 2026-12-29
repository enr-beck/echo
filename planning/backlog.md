# Backlog

Only open ideas, grouped by topic. When a phase picks one up, it is removed here and listed under *Done and discarded* with “→ Phase NNN”.

Format: `- [ ] **Short title** (origin): what and why, in 1–3 sentences; open questions if any.`

## Ideas

- [ ] **Campaign of about 20 rooms** (decision in `plan.md`, first step): more handmade rooms, checked by the solver and tried by people for their difficulty. Open question: which one or two new building blocks, for example switches that stay as they are, or crates to push?
- [ ] **Daily room** (decision in `plan.md`, second step, after the campaign): a generator makes the same room for everyone from the date. Open question: are generated rooms fun?
  First experiment in `scripts/room-generator/` (2026-12-29): of 2000 seeds, 185 gave a room that needs echoes and has no pointless parts, in 20 seconds on 8 cores. It judges by what the echoes have to do: two jobs, helping each other, being bait. Next: play the ten best, and adjust the score to what is fun. Too slow and too uneven for the phone, so the plan is to search good seeds in advance and ship the finished rooms.
- [ ] **Touch controls** (prototype): swiping exists, but has not been tried on a real phone.
- [ ] **Sound** (prototype): footsteps, doors and the rewind.

## Done and discarded

- [x] **Bring the prototype into `src/`** (prototype) → Phase 001
- [x] **Undo an echo** (prototype): the last echo can be taken back and becomes the current attempt again.
