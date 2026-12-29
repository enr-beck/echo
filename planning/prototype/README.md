# Prototype

The first playable version: 7 rooms with plates, doors and guards. It is one page without a build, open `index.html` in a browser. It was made to try the idea, so it does not follow the rules in `CLAUDE.md` and is not part of the build, the linting or the formatting.

`check.cjs` searches a solution for every room, with as few echoes as possible. It does not try every possible echo, so “needs at least” is not proven:

```bash
node planning/prototype/check.cjs planning/prototype/index.html
```
