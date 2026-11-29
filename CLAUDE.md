# home-automation — working notes

home-automation is a repository of Home Assistant add-ons. Its one add-on,
Deep Heating, combines thermostatic radiator valves (TRVs) with separate room
temperature sensors to heat a home more efficiently, and serves a web
interface for adjusting each room's target. This branch, `beta`, holds the
Gleam port in `packages/deep_heating`.

## What home-automation owns

- The Deep Heating add-on: its Gleam source, its tests and its web interface.
- The add-on's manifest, `packages/deep_heating/config.yaml`, and the
  `repository.yaml` that lets Home Assistant install add-ons from this
  repository.
- The formats of the files the add-on reads: the home configuration that names
  rooms, valves, sensors and schedules, and the room adjustments it saves.
- The Docker image the flake builds, and the releases a push to `beta`
  publishes.
- The TypeScript version of Deep Heating on `main`.

## What it does not own

- **Home Assistant.** The platform, its API, its supervisor and its add-on
  store belong to the Home Assistant project. Deep Heating reads entity states
  and calls services through the API.
- **The devices.** The valves, sensors and boiler, and the integrations that
  expose them as entities, belong to their makers and to Home Assistant.
- **The libraries.** Gleam, OTP, Lustre, Mist and the other dependencies in
  `gleam.toml` belong to their projects, and a change to one is asked of it.
- **A user's deployment.** Their home configuration, entity ids, schedules,
  adjustments and installed add-on live with whoever runs Deep Heating.

## Building and testing

`CONTRIBUTING.md` covers the toolchain, the tests, running the server locally
and what CI checks. Run these from `packages/deep_heating`:

```bash
gleam build --warnings-as-errors   # the build the pre-commit hook runs
gleam test                         # all tests
gleam format                       # CI runs gleam format --check src test
nix build .#dockerImage            # from the repository root
```

These are the traps it does not cover.

**Review a changed snapshot without the interactive reviewer.**
`gleam run -m birdie` waits for a keypress on each snapshot. Read the new
snapshot under `birdie_snapshots/` instead, and accept it with
`gleam run -m birdie accept` once it is right.

**Changing a dependency changes a hash in `flake.nix`.** `gleamHexCache` is a
fixed-output derivation over the hex packages that `manifest.toml` locks. After
a dependency change, `nix build .#gleamHexCache` fails and reports the new
hash, which replaces `outputHash`.

**`nix flake check` only checks formatting.** Building the package under Nix
needs the network for its dependencies, so the flake's check stops at
`gleam format --check`. CI runs the build and the tests outside Nix.

## PR policy

Changes reach `beta` through a pull request, squash-merged, so the title
becomes the commit subject and the body the commit message. Give the title a
conventional-commit form. Say what changed in the subject and why in the body,
in a sentence or two.

## Where things are

`packages/deep_heating/src/deep_heating/` is organised into vertical slices:

- `rooms/` holds the room, TRV and decision actors, and per-room supervision.
- `home_assistant/` polls the Home Assistant API and sends it commands.
- `house_mode/` tracks whether the house is awake or asleep.
- `heating/` turns room demand into boiler commands.
- `state/` gathers state for the web interface, and `ui/` draws it with Lustre.
- `config/` and `scheduling/` parse the home configuration and its schedules.
- The root holds the supervisor, the server, the event router and the shared
  types.

`test/` mirrors `src/`, and `test/e2e/` runs the whole application against a
fake Home Assistant server. `flake.nix` gives the dev shell, the Docker image
and the format check.

`docs/design.md` is the spec, and a starting point rather than gospel. Where
the code disagrees with it, the code is right and the document is the one to
fix. `docs/plans/` holds implementation plans written against it.

## Rules this project was designed under

**Ports and adapters.** Domain actors speak in domain message types. Adapters
translate those to and from Home Assistant, and infrastructure lives only in
adapters.

**Slices share types, never actors.** A slice imports another slice's types
and never its actors. The supervisor wires slices together by injecting
Subjects and names.

**Domain logic runs without infrastructure.** Time, timers and dependencies
are injected, so a domain actor's test needs no HTTP and no real clock.

**Find an actor by its name, not a stored Subject.** A restarted actor has a
new Subject, so an actor that another may need after a restart registers a
name, and its callers look it up at each send. A Subject can only be received
by the process that created it. `docs/design.md` gives the patterns.
