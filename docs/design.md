# home-automation — design

This describes the TypeScript monorepo as it is built. Where a later change
makes a sentence here false, the code is right and this document is the one to
fix.

## What it is

home-automation is a repository of Home Assistant add-ons. Its one add-on so
far is Deep Heating, which heats a home room by room. It reads each room's
temperature from a sensor in the room, rather than from the thermostatic
radiator valve (TRV) on the radiator, and sets each valve's target so that the
room reaches the temperature its schedule asks for. It turns the boiler on when
any room needs heat. A web app shows each room and lets a person nudge a room's
temperature up or down from its schedule.

## Monorepo structure

The repository is a Bun workspaces monorepo, and Turborepo orchestrates its
tasks. Each package lives under `packages/`.

The libraries build to `dist/` and are scoped `@home-automation/`:

| Package                       | What it holds                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `deep-heating-types`          | The domain types and schemas, the `HeatingSystem` interface, the WebSocket message schemas, and an in-memory heating system for tests |
| `deep-heating-home-assistant` | The Home Assistant API client, and the `HeatingSystem` that Home Assistant backs                                                      |
| `deep-heating-rx`             | The heating logic, as RxJS streams from readings to valve and boiler actions                                                          |
| `deep-heating-state`          | The fold of those streams into the one state the web app draws                                                                        |
| `rxx`                         | General RxJS operators and adapters                                                                                                   |

The applications are:

| Package               | What it is                                                                           |
| --------------------- | ------------------------------------------------------------------------------------ |
| `deep-heating-server` | The backend: a Bun WebSocket server that runs the heating logic as an Effect program |
| `deep-heating-web`    | The frontend: a SvelteKit app, served by Bun                                         |

`deep-heating` is the add-on itself. It holds the add-on's `config.yaml`, the
nginx configuration the image serves through, and the Playwright end-to-end
tests. The Docker image is built by the flake.

`dictionary` holds one generic type, and no package depends on it.

## Package dependencies

Each line lists the workspace packages that a package depends on:

```
deep-heating-web            → deep-heating-types
deep-heating-server         → deep-heating-types, deep-heating-home-assistant,
                              deep-heating-rx, deep-heating-state
deep-heating-state          → deep-heating-types, deep-heating-rx
deep-heating-rx             → deep-heating-types, rxx
deep-heating-home-assistant → deep-heating-types, rxx
deep-heating-types          → (none)
rxx                         → (none)
```

The heating logic in `deep-heating-rx` does not depend on
`deep-heating-home-assistant`. It reaches the outside world only through the
streams and action functions it is given, so the same logic runs against Home
Assistant in the add-on and against the in-memory heating system in tests.

## How state flows

The server's `runServer` composes the pieces.

1. **The server loads the home.** It reads the rooms, valves and sensors from
   the file at `HOME_CONFIG_PATH`, and each room's saved adjustment from the
   file at `ROOM_ADJUSTMENTS_PATH`.
2. **Home Assistant feeds the heating system.** The Home Assistant layer polls
   the Home Assistant states API, and turns what comes back into the
   `HeatingSystem`'s streams: valve updates, boiler updates, temperature
   readings and the events that put the house to sleep.
3. **An adapter bridges Effect to RxJS.** The server's heating system adapter
   hands those streams to `deep-heating-rx`. It also takes the valve and boiler
   actions the logic produces, debounces them for five seconds per device, and
   runs them as `HeatingSystem` calls, which set a climate entity's mode and
   target temperature through the Home Assistant services API.
4. **The heating logic decides.** `createDeepHeating` in `deep-heating-rx`
   combines the readings, each room's schedule and adjustment, and the house
   mode into a target for every valve and a demand for the boiler. Its own
   documents describe its layers, starting at
   [DATA-FLOW.md](../packages/deep-heating-rx/DATA-FLOW.md).
5. **The state is folded and broadcast.** `maintainState` in
   `deep-heating-state` folds the logic's streams into one state. The server
   throttles that state to at most one update per 100 milliseconds, broadcasts
   each update to every WebSocket client, and saves every room's adjustment
   back to its file.
6. **The web app adjusts a room.** A client sends a room adjustment over the
   WebSocket, and the server feeds it back into the heating logic as the
   stream of room adjustments.

The messages on the WebSocket are Effect schemas in `deep-heating-types`. The
server sends the whole state, and a client sends one room's adjustment.

## The add-on at runtime

The add-on's image runs three services under s6:

| Service | Listens on | Does                                                                          |
| ------- | ---------- | ----------------------------------------------------------------------------- |
| nginx   | 8099       | Takes requests from Home Assistant's ingress, and refuses every other address |
| web     | 3001       | The SvelteKit app                                                             |
| server  | 3002       | The WebSocket server                                                          |

nginx sends `/ws` to the server and everything else to the web app. The web
app passes the ingress path to the browser, so the browser opens its WebSocket
through the same ingress it loaded the page from. Home Assistant gives the
add-on its
`SUPERVISOR_TOKEN`, and the add-on's `config.yaml` sets the rest of its
environment.

## Patterns

- **Reactive streams.** The heating logic and the state fold are RxJS
  throughout, and `rxx` holds the operators they share.
- **Effect at the edges.** The server, the Home Assistant client and the
  `HeatingSystem` interface are Effect code. Effect layers provide the
  configuration, the HTTP client and the heating system, and Effect schemas
  decode the home's configuration and the WebSocket messages.
- **Immutable data.** ESLint's functional and Effect rules hold production
  code to readonly types and no mutation. The web app and the tests are
  relaxed where Svelte stores or test set-up need it.
- **Strict TypeScript.** Every package but the web app extends
  `tsconfig.base.json`, which turns on `strict` and
  `exactOptionalPropertyTypes`. The web app extends SvelteKit's generated
  configuration and turns on `strict` alone.
- **Real-time over a native WebSocket.** The server pushes the whole state to
  every client on each change.
