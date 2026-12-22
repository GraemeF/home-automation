# Contributing to home-automation

Thanks for looking. [README.md](README.md) says what the add-ons are for; this
says how to work on them.

## Reporting a bug, or proposing a change

Open a [GitHub issue](https://github.com/GraemeF/home-automation/issues).

## Getting a toolchain

The flake supplies it:

```console
$ nix develop
```

That gives you `bun`, `git`, `docker` and `bun2nix`. Everything else, Turborepo
included, comes from the workspace's own dependencies:

```console
$ bun install
```

The install also sets up a Husky pre-commit hook that runs Prettier over the
files you stage. The hook runs `bunx`, so commit from inside the dev shell.
`turbo` is not on your `PATH`, so run it as `bunx turbo`, or
through the root `package.json` scripts.

## Building and testing

```console
$ bun run build     # build every package
$ bun run lint      # typecheck and lint every package
$ bun run test      # lint, then run every package's tests
$ bun run ci        # the checks CI runs on the tree
```

`bun run ci` is the build, lint and tests, plus `knip` for unused dependencies
and a Prettier check. CI also runs the end-to-end tests and the lockfile check
described below. Turborepo builds each package's dependencies first, and
caches what has not changed.

To work on one package, give Turborepo its name from that package's
`package.json`:

```console
$ bunx turbo test --filter=@home-automation/deep-heating-rx
```

Inside a package's directory, `bun test` runs its tests alone, and
`bun test -t '<pattern>'` runs the tests whose names match.

Tests use Bun's own runner. Tests of Effect code use
[`@codeforbreakfast/bun-test-effect`](https://www.npmjs.com/package/@codeforbreakfast/bun-test-effect)
rather than running effects by hand, and the lint rules hold them to that.

### End-to-end tests

The end-to-end tests live in `packages/deep-heating`. They drive the built web
app in Chromium with Playwright, against a server reading a fixture home and a
Home Assistant that is not there:

```console
$ (cd packages/deep-heating && bunx playwright install chromium)
$ bunx turbo e2e --filter=@home-automation/deep-heating
```

The visual tests compare screenshots against `e2e/snapshots/`. Labelling a pull
request `update-snapshots` makes CI regenerate them and commit the result to
the branch.

## Running it locally

```console
$ API_URL=http://localhost:5123 bun run serve
```

That starts the backend's WebSocket server on port 5123 and the SvelteKit dev
server on port 5173.

The web app, in `packages/deep-heating-web`, reads `API_URL` from its
environment. It is where the browser finds the backend, and the web app adds
the `/ws` path itself. Without it, the browser looks for the backend on the web
app's own host, which is how the add-on runs.

The backend, in `packages/deep-heating-server`, reads its environment and a
`.env.local` in its own directory, which git ignores:

| Variable                | Default                             | Meaning                                   |
| ----------------------- | ----------------------------------- | ----------------------------------------- |
| `SUPERVISOR_TOKEN`      | none, so it must be set             | A token for the Home Assistant API        |
| `SUPERVISOR_URL`        | `http://supervisor`                 | Where the Home Assistant API is           |
| `HOME_CONFIG_PATH`      | `./home.json`                       | The rooms, valves and sensors of the home |
| `ROOM_ADJUSTMENTS_PATH` | a file in the system temp directory | Where each room's adjustment is saved     |
| `PORT`                  | `5123`                              | The WebSocket server's port               |
| `WEBSOCKET_PATH`        | `/ws`                               | The WebSocket server's path               |

Outside the add-on, `SUPERVISOR_URL` is your Home Assistant's address, such as
`http://homeassistant.local:8123`, and `SUPERVISOR_TOKEN` is a long-lived
access token from your Home Assistant profile.

To run only the backend:

```console
$ bunx turbo serve --filter=deep-heating-server
```

## Building the add-on image

The add-on ships as one Docker image, built by Nix:

```console
$ nix build .#dockerImage
$ docker load < result
```

The image's build installs dependencies from `bun-deep-heating.nix`, which is
generated from a pruned copy of `bun.lock`. CI fails a pull request that
changes `bun.lock` or a package's `package.json` without regenerating it:

```console
$ nix develop --command bash -c 'bunx turbo prune deep-heating-server @home-automation/deep-heating-web --docker --out-dir=pruned && bun2nix --lock-file pruned/bun.lock --output-file bun-deep-heating.nix'
```

## Keeping real homes out of the repository

Never put a value from a real home in the repository. That covers room layouts,
entity ids, addresses, schedules and tokens, in files, tests, fixtures and
commit messages. Use invented ones instead, such as
`climate.living_room_trv`.

## Opening a pull request

Everything reaches `main` through a pull request, squash-merged, so the title
becomes the commit subject. Write it as a conventional commit, such as
`fix(deep-heating-rx): keep a room's adjustment across restarts`, and say what
changed and why in the body.

A change that should reach a release needs a changeset, which gives the release
its version bump and changelog entry. `bun run changeset` asks which packages
changed and by how much. A change to a library bumps the add-on through its
dependencies.

## Where things are

[docs/design.md](docs/design.md) describes the architecture: the packages, what
each one may depend on, and how state flows from Home Assistant to the web app
and back. `docs/plans/` holds design notes for changes.

## Licence

home-automation is [MIT](LICENSE.md), and a contribution you submit is under the
same terms.
