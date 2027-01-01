# I Was Here Before Me

[![CI](https://github.com/enr-beck/i-was-here-before-me/actions/workflows/ci.yml/badge.svg)](https://github.com/enr-beck/i-was-here-before-me/actions/workflows/ci.yml)

A turn-based puzzle game on a grid. Every attempt can stay behind as an echo that repeats all its steps: echoes hold doors open, flip switches and distract guards, so you solve each room together with your earlier selves. The German title is *Ich war schon hier*.

It is available in English and German and starts in the preferred language of your browser. It can be installed as an app and then also runs without a network.

## Development

You need Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Builds the game into `dist`, and the way there from the old address into `dist-move` |
| `npm run lint` | Checks the code with ESLint |
| `npm run typecheck` | Checks the types, also of the tests and of the service worker |
| `npm test` | Checks rules and texts, both changelogs, and names that have to match in several files |
| `npm run test:browser` | Builds the game and plays it in a browser, on desktop and phone size (once before: `npx playwright install chromium`) |
| `npm run test:deploy` | Checks publishing on the server, also with Caddy if `CADDY` is the path to it. Needs Linux |
| `npm run icons` | Draws the app icons again from `scripts/icon.svg` |
| `npm run rooms:generate -- 2000` | Experiment: makes rooms from 2000 seeds and keeps the ten best |
| `npm run rooms:play` | Plays these ten in the game, at <http://localhost:5180/> |
| `npm run website` | Puts texts and pictures for softcapgames.com into `dist`, after `npm run build` |
| `npm run format` | Formats the code |

Every push is checked, and every pull request also for whether the texts for the website were thought of. On `main`, the checked build is then published, see [Publishing](#publishing). The page of the run on GitHub shows the results of the browser tests, with the errors of failed ones, and what was published. The conventions for branches, names and the changelog are in [CLAUDE.md](CLAUDE.md).

| File | Content |
|---|---|
| `src/index.html`, `src/style.css` | The page, its shapes, and the colours of the first look, for light and dark |
| `src/look.ts`, `src/looks.css` | The choice of a look, and the colours and shapes of the others |
| `src/main.ts` | Start screen with the list of rooms, and entry point |
| `src/rooms.ts`, `src/rules.ts` | The rooms as maps, and the rules |
| `src/game.ts`, `src/board.ts` | The game on the page with all input, and the drawing of a room |
| `src/pictures.ts` | The pictures on the start screen and in “What’s new?” |
| `src/tips.ts`, `src/result.ts` | The tips of a room, and the result to share |
| `tests/solver.ts` | Solves the rooms, for `npm test` |
| `src/lang/`, `src/i18n.ts` | All texts, one file per language, and the choice of language |
| `src/store.ts` | What the browser remembers |
| `src/changelog.ts`, `src/whats-new.ts` | Reads the changelog, and shows it under “What’s new?” |
| `src/pwa.ts`, `src/service-worker.ts` | Installable app, offline copy and notice about new versions |
| `src/address.ts` | Address of the game, imprint and privacy notice |
| `src/move/`, `src/transfer.ts` | What the old address shows, and how the progress gets to the new one |
| `public/softcap-splash.js` | The intro of Soft Cap Games, an unchanged copy from [soft-cap-brand](https://github.com/enr-beck/soft-cap-brand) |
| `scripts/room-generator/` | Experiment: makes rooms from a seed, judges them, and shows the best ones. Not part of the game |
| `scripts/website.ts`, `scripts/website-texts.ts`, `scripts/website-drawings.ts` | Pictures, texts and drawings for the page about the game on softcapgames.com |
| `scripts/website-reminder.ts` | Reminds of these texts when a pull request adds something to the changelog |
| `deploy/` | Setup of the server, and publishing there |
| `planning/` | Goal and phases, backlog, known problems of the environment |
| `planning/prototype/` | The first playable version, a single page in German, and the check of its levels |

**Adding a room:** add its map, chapter and solution in `src/rooms.ts`, and its name, hint and tip in all files of `src/lang/`. `npm test` then reports if it cannot be solved with its echoes, or if the solver needs fewer.

**Adding a language:** copy `src/lang/en.ts`, translate it, add a manifest in `public`, and add the language in `src/lang/index.ts`. The type check and `npm test` report anything missing. “What’s new?” then shows the English changelog.

**Adding a look:** add its id in `src/look.ts`, its colours and shapes in `src/looks.css`, its picture in `src/pictures.ts`, and its name in all files of `src/lang/`. The type check reports a missing picture or name.

**TypeScript twice:** `tsc` is TypeScript 7 (`@typescript/native`). ESLint cannot use it yet, so the package `typescript` is version 6. Once typescript-eslint supports version 7, one of them is enough.

## Publishing

Along with the game, CI publishes `website/`: texts, pictures and highlights for the page about the game on [softcapgames.com](https://www.softcapgames.com/), which fetches them every night. With the secret `WEBSITE_TOKEN`, CI also starts that right after publishing, see [there](https://github.com/enr-beck/softcapgames-website#pages-of-the-games).

**GitHub Pages:** switch it on once, under Settings → Pages → Source: GitHub Actions, or with

```bash
gh api -X POST repos/enr-beck/i-was-here-before-me/pages -f build_type=workflow
```

From the next push to `main` on, the game is at <https://enr-beck.github.io/i-was-here-before-me/>. A private repository needs a paid plan for this.

**Own server:** the game runs at <https://i-was-here-before-me.softcapgames.com/>, behind the Caddy of [quadrant-reign](https://github.com/enr-beck/quadrant-reign). With `MOVED`, the old address <https://enr-beck.github.io/i-was-here-before-me/> forwards browsers there and takes the progress along. The installed app of the old address explains the move instead. Setting it up, once:

1. **DNS:** `i-was-here-before-me.softcapgames.com` gets an A record with the address of the server.
2. **Server:** the key belongs only to GitHub Actions and may only publish this game.

   ```bash
   ssh-keygen -t ed25519 -N "" -C i-was-here-before-me-deploy -f deploy_key
   scp deploy/setup.sh root@<server>:/root/i-was-here-before-me-setup.sh
   scp deploy_key.pub root@<server>:/root/i-was-here-before-me_deploy_key.pub
   ssh root@<server> bash /root/i-was-here-before-me-setup.sh /root/i-was-here-before-me_deploy_key.pub
   ```

3. **GitHub**, under Settings → Secrets and variables → Actions:

   | Name | Kind | Content |
   |---|---|---|
   | `GAME_HOST` | variable | address of the server |
   | `GAME_SSH_KEY` | secret | content of `deploy_key`, delete the file afterwards |
   | `GAME_KNOWN_HOSTS` | secret | output of `ssh-keyscan -t ed25519 <server>`; compare the fingerprint with the known one first |
   | `MOVED` | variable | `true` as soon as the game works at the new address and softcapgames.com links to it. Until then, the game also stays at the old address |

4. Actions → CI → Run workflow, after each change to these settings.

After a change to `deploy/setup.sh`, copy it to the server and run it there again with the same public key.
