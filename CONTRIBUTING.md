# Contributing to Deep Heating

Thanks for looking. [README.md](README.md) says what Deep Heating is for. This
page says how to work on the Gleam port in `packages/deep_heating`.

## Reporting a bug, or proposing a change

Open a [GitHub issue](https://github.com/GraemeF/home-automation/issues).

## Branches

The Gleam port is developed on `beta`, and every change to it reaches `beta`
through a pull request. `main` holds the earlier TypeScript version.

A push to `beta` publishes the add-on's image at the version in
`packages/deep_heating/config.yaml`. Home Assistant installs that build from
the repository URL `https://github.com/GraemeF/home-automation#beta`.

## Getting a toolchain

The flake supplies all of it:

```console
$ nix develop
```

That gives you Gleam, Erlang/OTP 28 and rebar3, plus `pre-commit` and the
`setup-css` and `build-css` commands. Entering the shell installs the
pre-commit hooks, which format the Gleam code and build it with warnings as
errors before each commit.

## Building and testing

Run everything from the package:

```console
$ cd packages/deep_heating
$ gleam build
$ gleam test
$ gleam format
```

Tests use [gleeunit](https://hexdocs.pm/gleeunit/) and sit under `test/`, in
the same layout as the `src/` modules they cover. `test/e2e/` wires the whole
application against a fake Home Assistant server, so no test needs a real
one.

The UI components have snapshot tests written with
[birdie](https://hexdocs.pm/birdie/). The accepted snapshots live in
`birdie_snapshots/`. When a change alters one, `gleam test` fails, and you
review the new snapshot with:

```console
$ gleam run -m birdie
```

## Running locally

The web interface needs its stylesheet, which is built rather than committed.
Fetch the Tailwind and DaisyUI tools once, then build the CSS from the
repository root:

```console
$ setup-css
$ build-css
```

`build-css --watch` rebuilds it as you edit. Then start the server:

```console
$ cd packages/deep_heating
$ gleam run
```

It reads its settings from the environment:

| Variable | Meaning | Default |
|---|---|---|
| `SUPERVISOR_URL` | Base URL of the Home Assistant API, such as `http://homeassistant.local:8123` | required |
| `SUPERVISOR_TOKEN` | A Home Assistant long-lived access token | required |
| `HOME_CONFIG_PATH` | Path to the home configuration file | required |
| `ROOM_ADJUSTMENTS_PATH` | Path where room adjustments are saved | `/data/room_adjustments.json` |
| `PORT` | Port the web interface listens on | `8085` |
| `LOG_LEVEL` | `debug`, `info`, `notice`, `warning`, `error`, `critical` or `alert` | `info` |
| `DRY_RUN` | `true` logs each command instead of sending it to Home Assistant | off |

**Set `DRY_RUN=true` while you work against a real home.** Without it, the
server you started takes control of the valves and the boiler.

The home configuration names the rooms, their valves and sensors, and their
schedules. A minimal one looks like this:

```json
{
  "rooms": [
    {
      "name": "Kitchen",
      "temperatureSensorEntityId": "sensor.kitchen_temp",
      "climateEntityIds": ["climate.kitchen_radiator"],
      "schedule": {
        "monday": { "07:00": 20.0, "22:00": 16.0 },
        "tuesday": { "07:00": 20.0 },
        "wednesday": { "07:00": 20.0 },
        "thursday": { "07:00": 20.0 },
        "friday": { "07:00": 20.0 },
        "saturday": { "08:00": 19.0 },
        "sunday": { "08:00": 19.0 }
      }
    }
  ],
  "sleepSwitchId": "input_button.goodnight",
  "heatingId": "climate.boiler"
}
```

A room whose `schedule` is `null` is a sensor-only room. Deep Heating reads its
sensor and controls none of its valves.

## Building the Docker image

The add-on's image is built with Nix, from the repository root:

```console
$ nix build .#dockerImage
$ docker load < result
```

## Before you push

CI builds the package, runs the tests and checks the formatting. Run the same
three checks first, from `packages/deep_heating`:

```console
$ gleam build --warnings-as-errors
$ gleam test
$ gleam format --check src test
```

## Opening a pull request

Open your pull request against `beta`. Give it a
[conventional commit](https://www.conventionalcommits.org/) title, such as
`fix(rooms): clamp a TRV target to its safe range`. Say what changed and why
in the body, because the diff already says how.

## Where things are

[docs/design.md](docs/design.md) describes the architecture: the slices under
`src/deep_heating/`, the actors and their supervision, the message flow, and
the rules a change should keep. Read it before you add an actor or move code
between slices.

## Licence

Deep Heating is [MIT licensed](LICENSE.md).
