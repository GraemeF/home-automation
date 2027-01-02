# @home-automation/deep-heating

## 0.1.5

### Patch Changes

- [#1392](https://github.com/GraemeF/home-automation/pull/1392) [`6de09d4`](https://github.com/GraemeF/home-automation/commit/6de09d49d652388882363c07f8975ac5f6612560) Thanks [@GraemeF](https://github.com/GraemeF)! - Update the image's Bun, nginx, s6 and OpenSSL to current releases, with their security fixes

- [#1350](https://github.com/GraemeF/home-automation/pull/1350) [`c34fd23`](https://github.com/GraemeF/home-automation/commit/c34fd23349799676b8c4f349571952981f0bcf15) Thanks [@GraemeF](https://github.com/GraemeF)! - Update zod and source-map-js to releases that fix their published security advisories

- [#1360](https://github.com/GraemeF/home-automation/pull/1360) [`dfd7ed6`](https://github.com/GraemeF/home-automation/commit/dfd7ed68cb935ce9f450fc1a4c362da8802a8247) Thanks [@GraemeF](https://github.com/GraemeF)! - Update effect, cross-spawn and ws to releases that fix their published security advisories

- [#1436](https://github.com/GraemeF/home-automation/pull/1436) [`0e8cda2`](https://github.com/GraemeF/home-automation/commit/0e8cda2951b646cc2583c27fb89a66adbfeea98d) Thanks [@GraemeF](https://github.com/GraemeF)! - List rooms from coldest to warmest, with rooms that have no temperature reading last.

- [#1362](https://github.com/GraemeF/home-automation/pull/1362) [`9e188fe`](https://github.com/GraemeF/home-automation/commit/9e188feb5f253d03c1b5ed7e2e335ce05767f878) Thanks [@GraemeF](https://github.com/GraemeF)! - Move the web app to SvelteKit 3 and Vite 8, clearing a denial of service advisory against SvelteKit
- Updated dependencies [[`0e8cda2`](https://github.com/GraemeF/home-automation/commit/0e8cda2951b646cc2583c27fb89a66adbfeea98d), [`9e188fe`](https://github.com/GraemeF/home-automation/commit/9e188feb5f253d03c1b5ed7e2e335ce05767f878), [`4004e7c`](https://github.com/GraemeF/home-automation/commit/4004e7cee1374955bb54c2c116f78031a49c773f)]:
  - @home-automation/deep-heating-web@0.2.3
  - deep-heating-server@0.1.5

## 0.1.4

### Internal

- Updated frontend framework dependencies
- Performance and stability improvements

### Dependencies

- @home-automation/deep-heating-web@0.2.2

## 0.1.3

### Improved

- Added a fire icon to the Home Assistant sidebar for easier navigation to Deep Heating
- Added a custom AppArmor security profile that restricts the addon to only the permissions it needs, reducing the potential impact if a vulnerability were ever discovered

### Fixed

- Fixed an issue where scheduled temperature changes wouldn't apply to all rooms. Previously, only one room would receive the scheduled temperature while others were ignored, preventing the heating from activating as expected.
- Fixed an issue where heating actions could be silently dropped during startup, leaving rooms at the wrong temperature until the next schedule change.
- Improved reliability when Home Assistant sends unexpected data, preventing occasional connection errors.

### Dependencies

- deep-heating-server@0.1.4
- @home-automation/deep-heating-web@0.2.1

## 0.1.3-beta.22

### Fixed

- Fixed an issue where nginx failed to start silently due to missing permissions in the AppArmor security profile

## 0.1.3-beta.21

### Fixed

- Fixed an issue where nginx couldn't write configuration files due to missing permissions in the AppArmor security profile

## 0.1.3-beta.20

### Fixed

- Fixed an issue where nginx couldn't start due to missing permissions in the AppArmor security profile

## 0.1.3-beta.19

### Improved

- Re-added AppArmor security profile with a simplified structure for better compatibility

## 0.1.3-beta.18

### Fixed

- Fixed an issue where the addon failed to start on Home Assistant systems without AppArmor kernel support

## 0.1.3-beta.17

### Improved

- Added a fire icon to the Home Assistant sidebar for easier navigation
- Improved security with a custom AppArmor profile that restricts the addon to only the permissions it needs

## 0.1.3-beta.16

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.9

## 0.1.3-beta.15

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.8

## 0.1.3-beta.14

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.7

## 0.1.3-beta.13

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.6

## 0.1.3-beta.12

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.5

## 0.1.3-beta.11

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.4
  - @home-automation/deep-heating-web@0.2.1-beta.3

## 0.1.3-beta.10

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.3

## 0.1.3-beta.9

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.2

## 0.1.3-beta.8

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.1

## 0.1.3-beta.7

### Patch Changes

- Updated dependencies []:
  - deep-heating-server@0.1.4-beta.0

## 0.1.3-beta.6

### Patch Changes

- Updated dependencies [[`93906a7`](https://github.com/GraemeF/home-automation/commit/93906a7b9966932deabae3f0b597484b8202ef8c)]:
  - @home-automation/deep-heating-web@0.2.1-beta.2

## 0.1.3-beta.5

### Patch Changes

- Updated dependencies [[`dfe608e`](https://github.com/GraemeF/home-automation/commit/dfe608e5accc49b2d96e8ed74615fe2754497984)]:
  - @home-automation/deep-heating-web@0.2.1-beta.1

## 0.1.3-beta.4

### Patch Changes

- Updated dependencies [[`209f367`](https://github.com/GraemeF/home-automation/commit/209f3677a5da613a0a49db801267f48905e0f48e)]:
  - @home-automation/deep-heating-web@0.2.1-beta.0

## 0.1.3-beta.3

### Patch Changes

- [#1169](https://github.com/GraemeF/home-automation/pull/1169) [`7b78008`](https://github.com/GraemeF/home-automation/commit/7b780080cfdf6cbf051a3fe7f7f10457ab552d67) Thanks [@GraemeF](https://github.com/GraemeF)! - Add strict type checking with typescript-eslint to catch type errors at lint time

## 0.1.3-beta.2

### Patch Changes

- [#1166](https://github.com/GraemeF/home-automation/pull/1166) [`ccfcefd`](https://github.com/GraemeF/home-automation/commit/ccfcefda86221d606cf46a7093d9758344d8402c) Thanks [@GraemeF](https://github.com/GraemeF)! - Fix nginx WebSocket proxying by routing /ws to backend instead of unused /socket.io path

## 0.1.3-beta.1

### Patch Changes

- [#1163](https://github.com/GraemeF/home-automation/pull/1163) [`f5c792c`](https://github.com/GraemeF/home-automation/commit/f5c792cfb097487964ff1a885e99f5d712b057e0) Thanks [@GraemeF](https://github.com/GraemeF)! - Add smoke test to CI that verifies frontend and backend communicate through nginx before releasing Docker images

## 0.1.3-beta.0

### Patch Changes

- [#1158](https://github.com/GraemeF/home-automation/pull/1158) [`7fdc88d`](https://github.com/GraemeF/home-automation/commit/7fdc88da00172f135589d100cf158d370e492809) Thanks [@GraemeF](https://github.com/GraemeF)! - Reduce Docker image size by ~100MB

## 0.1.2

### Patch Changes

- [#1154](https://github.com/GraemeF/home-automation/pull/1154) [`af83dd4`](https://github.com/GraemeF/home-automation/commit/af83dd4e9af7e86855f7c5b899d2c599d315a1ea) Thanks [@GraemeF](https://github.com/GraemeF)! - Revert patchShebangs change that broke Docker builds

## 0.1.1

### Patch Changes

- Updated dependencies [[`6b93928`](https://github.com/GraemeF/home-automation/commit/6b939286d0c17d4b5f8efa74525a6c03f9da811d)]:
  - @home-automation/deep-heating-web@0.2.0

## 0.1.0

### Minor Changes

- [#1140](https://github.com/GraemeF/home-automation/pull/1140) [`545a2ac`](https://github.com/GraemeF/home-automation/commit/545a2acb0a8ba1b5065df6f25130bf1472330e5f) Thanks [@GraemeF](https://github.com/GraemeF)! - Replace Socket.IO with native WebSocket for real-time communication
  - Server now uses Bun's native WebSocket API with Effect patterns for connection management
  - Client uses browser's native WebSocket with exponential backoff reconnection
  - New WebSocket message schemas for type-safe client-server communication
  - Removes Socket.IO dependency, reducing bundle size and complexity

### Patch Changes

- Updated dependencies [[`545a2ac`](https://github.com/GraemeF/home-automation/commit/545a2acb0a8ba1b5065df6f25130bf1472330e5f)]:
  - @home-automation/deep-heating-web@0.1.0
  - deep-heating-server@0.1.3

## 0.0.10

### Patch Changes

- Updated dependencies [[`b65e00e`](https://github.com/GraemeF/home-automation/commit/b65e00e577d409d6f61173d514dcd6aed3863c7f)]:
  - deep-heating-socketio@0.1.2
  - @home-automation/deep-heating-web@0.0.4

## 0.0.9

### Patch Changes

- Updated dependencies [[`d92bd4e`](https://github.com/GraemeF/home-automation/commit/d92bd4ef37126aeaa16f3e1c63d6796f67919496)]:
  - @home-automation/deep-heating-web@0.0.3

## 0.0.8

### Patch Changes

- [#1128](https://github.com/GraemeF/home-automation/pull/1128) [`a3a54a0`](https://github.com/GraemeF/home-automation/commit/a3a54a0ba6360947a680f9f5186718be9b8b30f0) Thanks [@GraemeF](https://github.com/GraemeF)! - Fix Home Assistant add-on ingress 502 error and follow HA best practices
  - Switch to HA default ingress port 8099 (was using non-standard 8503)
  - Add `init: false` for s6 custom init system
  - Enable `deny all` in nginx to only accept ingress proxy connections

## 0.0.7

### Patch Changes

- Updated dependencies []:
  - deep-heating-socketio@0.1.1

## 0.0.6

### Patch Changes

- [#1122](https://github.com/GraemeF/home-automation/pull/1122) [`682c648`](https://github.com/GraemeF/home-automation/commit/682c64824eff90b155f06f1c13d7ee0fb396e79e) Thanks [@GraemeF](https://github.com/GraemeF)! - Internal improvements: migrate core systems to Effect, upgrade RxJS to v7, modernise TypeScript configuration, and improve build tooling

- Updated dependencies [[`95b76f4`](https://github.com/GraemeF/home-automation/commit/95b76f4daeaca9fab8f252487769b8a344d6e80a), [`682c648`](https://github.com/GraemeF/home-automation/commit/682c64824eff90b155f06f1c13d7ee0fb396e79e)]:
  - deep-heating-socketio@0.1.0
  - @home-automation/deep-heating-web@0.0.2

## 0.0.5

### Patch Changes

- [#1069](https://github.com/GraemeF/home-automation/pull/1069) [`4edf11f`](https://github.com/GraemeF/home-automation/commit/4edf11fe43e50a13b8fff7862fc10b325b05f03f) Thanks [@GraemeF](https://github.com/GraemeF)! - Fix Docker image path in Home Assistant addon config

## 0.0.4

### Patch Changes

- [#1061](https://github.com/GraemeF/home-automation/pull/1061) [`cca2604`](https://github.com/GraemeF/home-automation/commit/cca2604d1dfb2df3b64088a0182a3ddda853cfdd) Thanks [@GraemeF](https://github.com/GraemeF)! - Add GitHub releases to release workflow with changelog and Docker image links

## 0.0.3

### Patch Changes

- [#1053](https://github.com/GraemeF/home-automation/pull/1053) [`734ea94`](https://github.com/GraemeF/home-automation/commit/734ea946f4702785d3b4fa8af17db93669ea6c53) Thanks [@GraemeF](https://github.com/GraemeF)! - Remove unsupported armhf and armv7 architectures from config.yaml - we only build for amd64 and aarch64

## 0.0.2

### Patch Changes

- [#1045](https://github.com/GraemeF/home-automation/pull/1045) [`1be0a97`](https://github.com/GraemeF/home-automation/commit/1be0a97dac631a1f043f8ef7b2ef4e427a3bcc37) Thanks [@GraemeF](https://github.com/GraemeF)! - Test Docker build integration with release workflow
