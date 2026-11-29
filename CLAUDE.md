# home-automation — working notes

home-automation is a repository of Home Assistant add-ons. Its one add-on so
far is Deep Heating, which combines thermostatic radiator valves (TRVs) with a
temperature sensor in each room to heat a home room by room. A web app shows
each room and lets a person adjust a room's target temperature from its
schedule.

## What home-automation owns

- The Deep Heating add-on: its manifest in `packages/deep-heating/config.yaml`,
  the Docker image the flake builds, and the releases published to the GitHub
  Container Registry and Docker Hub.
- `repository.yaml`, which makes this repository an add-on repository that Home
  Assistant can install from.
- The heating logic: how readings, schedules and adjustments become a target
  for each valve and a demand for the boiler.
- The backend's WebSocket server and the messages it exchanges with the web app.
- The web app.
- The format of the home configuration file and the room adjustments file.

## What it does not own

- **Home Assistant.** Its APIs, its ingress and its supervisor belong to the
  Home Assistant project. The add-on reads entity states and calls climate
  services through the API.
- **The devices.** The valves, the sensors and the boiler reach Home Assistant
  through its own integrations. The add-on sees only the entities those
  integrations create.
- **A user's deployment.** Their Home Assistant host, their home configuration
  and their saved adjustments live with whoever runs the add-on.

## Building and testing

`CONTRIBUTING.md` covers the toolchain, running the stack locally, the
end-to-end tests and building the image. These are the commands a change
needs, and the traps it does not cover.

```bash
bun run build                 # build every package
bun run lint                  # typecheck and lint every package
bun run test                  # lint, then run every package's tests
bun run ci                    # build, lint, test, knip and the Prettier check
bun run format                # format with Prettier

bunx turbo test --filter=@home-automation/deep-heating-rx   # one package
(cd packages/deep-heating-rx && bun test -t '<pattern>')     # tests by name

bunx turbo e2e --filter=@home-automation/deep-heating       # end-to-end tests
nix build .#dockerImage                                     # the add-on image
```

Run them inside `nix develop`. `turbo` is not on the dev shell's `PATH`, so a
bare `turbo` fails. Run it as `bunx turbo`.

`bun run test` runs lint first, because the test task depends on it. A lint or
type error stops the tests from starting at all.

The server's tests start real WebSocket servers on random ports. Where the
environment forbids listening on a socket, they fail with `EADDRINUSE`, which
does not mean the port is taken.

The web app reads `API_URL` only from the environment it starts in. A
`.env.local` in its package directory does not reach it, although the
backend's does.

A change to `bun.lock` or to a package's `package.json` changes the pruned lock
that `bun-deep-heating.nix` is generated from. CI fails until it is
regenerated, and `CONTRIBUTING.md` gives the command.

`bun run changeset` is interactive. To add a changeset without it, write a
markdown file in `.changeset/`, such as `fix-temperature-rounding.md`:

```markdown
---
'@home-automation/deep-heating-rx': patch
---

Brief description of what changed
```

The frontmatter lists each package the change affects and its bump: `patch`,
`minor` or `major`. A bump to a library bumps `@home-automation/deep-heating`
through its dependencies.

## PR policy

`main` is protected, so changes reach it through a pull request, squash-merged.
The title becomes the commit subject, so write it as a conventional commit.
Say what changed in the subject and why in the body. A change that should
reach a release carries a changeset.

## Where things are

`packages/` holds every package:

- `deep-heating-types` holds the domain types, the `HeatingSystem` interface
  and the WebSocket messages.
- `deep-heating-home-assistant` is the Home Assistant client and the heating
  system it backs.
- `deep-heating-rx` is the heating logic, as RxJS streams. Its `DATA-FLOW.md`
  and `docs/` describe the streams layer by layer.
- `deep-heating-state` folds those streams into the state the web app draws.
- `rxx` holds general RxJS operators.
- `deep-heating-server` is the backend, and `deep-heating-web` the frontend.
- `deep-heating` is the add-on, with its manifest and end-to-end tests.

`docs/design.md` describes the architecture: the packages, their dependencies,
and how state flows from Home Assistant to the web app and back. `docs/plans/`
holds design notes for changes.

## Rules this project was designed under

**The heating logic knows nothing of Home Assistant.** `deep-heating-rx` does
not depend on `deep-heating-home-assistant`. It reaches the outside world only
through the streams and actions the `HeatingSystem` interface gives it, so the
in-memory heating system can stand in for Home Assistant in tests.

**RxJS for the logic, Effect at the edges.** The heating logic and the state
fold are RxJS streams. The server, the Home Assistant client and their
configuration are Effect code, and Effect schemas decode what comes in from a
file or the WebSocket. Tests of Effect code use `@codeforbreakfast/bun-test-effect`.

**Data is immutable.** The ESLint configuration holds production code to
readonly types and no mutation. Each place it relaxes a rule, such as the web
app's Svelte stores, says why.

**Strict TypeScript.** `tsconfig.base.json` turns on `strict` and
`exactOptionalPropertyTypes`. An optional property is absent, never present
with the value `undefined`.
