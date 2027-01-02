# @home-automation/deep-heating-home-assistant

## 0.2.0

### Minor Changes

- [#1308](https://github.com/GraemeF/home-automation/pull/1308) [`3a223f2`](https://github.com/GraemeF/home-automation/commit/3a223f23e9d321fc2fcfbd68114914164401136f) Thanks [@GraemeF](https://github.com/GraemeF)! - Add HomeAssistantHeatingSystemLive Layer for Home Assistant integration

  New exports:

  - `HomeAssistantHeatingSystemLive` - Effect Layer that provides HeatingSystem service using Home Assistant as the backend
  - Manages entity polling lifecycle with proper resource cleanup
  - Wires TRV updates, heating updates, temperature readings, and sleep mode events from Home Assistant

### Patch Changes

- Updated dependencies [[`6579ec2`](https://github.com/GraemeF/home-automation/commit/6579ec2ef9a557ff81b4d8dcb9479c89e3101dce), [`8a025cd`](https://github.com/GraemeF/home-automation/commit/8a025cd3adba716771d37ae40cf09c1939edf539)]:
  - @home-automation/deep-heating-types@0.3.0

## 0.1.3

### Patch Changes

- [#1216](https://github.com/GraemeF/home-automation/pull/1216) [`3ef3e41`](https://github.com/GraemeF/home-automation/commit/3ef3e4166267dddf8e6df190332749094f579035) Thanks [@GraemeF](https://github.com/GraemeF)! - Add debug logging for TRV and room data pipelines to help diagnose issues with TRV command delivery

- [#1206](https://github.com/GraemeF/home-automation/pull/1206) [`41dedfc`](https://github.com/GraemeF/home-automation/commit/41dedfcd6ab348c6d2fe50bc65a37eba597bd253) Thanks [@GraemeF](https://github.com/GraemeF)! - Improve resilience of Home Assistant entity parsing by using Effect-based decoding instead of synchronous decoding, enabling proper error handling and retry logic when malformed entity data is received

- Updated dependencies []:
  - @home-automation/deep-heating-types@0.2.1

## 0.1.3-beta.2

### Patch Changes

- [#1216](https://github.com/GraemeF/home-automation/pull/1216) [`3ef3e41`](https://github.com/GraemeF/home-automation/commit/3ef3e4166267dddf8e6df190332749094f579035) Thanks [@GraemeF](https://github.com/GraemeF)! - Add debug logging for TRV and room data pipelines to help diagnose issues with TRV command delivery

## 0.1.3-beta.1

### Patch Changes

- [#1206](https://github.com/GraemeF/home-automation/pull/1206) [`41dedfc`](https://github.com/GraemeF/home-automation/commit/41dedfcd6ab348c6d2fe50bc65a37eba597bd253) Thanks [@GraemeF](https://github.com/GraemeF)! - Improve resilience of Home Assistant entity parsing by using Effect-based decoding instead of synchronous decoding, enabling proper error handling and retry logic when malformed entity data is received

## 0.1.3-beta.0

### Patch Changes

- Updated dependencies [[`c8db588`](https://github.com/GraemeF/home-automation/commit/c8db588e1ebd50f43e83b39039028bc02c40ff06)]:
  - @home-automation/deep-heating-types@0.2.1-beta.0

## 0.1.2

### Patch Changes

- Updated dependencies [[`545a2ac`](https://github.com/GraemeF/home-automation/commit/545a2acb0a8ba1b5065df6f25130bf1472330e5f)]:
  - @home-automation/deep-heating-types@0.2.0

## 0.1.1

### Patch Changes

- Updated dependencies [[`b65e00e`](https://github.com/GraemeF/home-automation/commit/b65e00e577d409d6f61173d514dcd6aed3863c7f)]:
  - @home-automation/deep-heating-types@0.1.1

## 0.1.0

### Minor Changes

- [#1122](https://github.com/GraemeF/home-automation/pull/1122) [`682c648`](https://github.com/GraemeF/home-automation/commit/682c64824eff90b155f06f1c13d7ee0fb396e79e) Thanks [@GraemeF](https://github.com/GraemeF)! - Internal improvements: migrate core systems to Effect, upgrade RxJS to v7, modernise TypeScript configuration, and improve build tooling

### Patch Changes

- [#1112](https://github.com/GraemeF/home-automation/pull/1112) [`d7e0cca`](https://github.com/GraemeF/home-automation/commit/d7e0cca9c9d0bc6009a926382d43b4cbb4082d12) Thanks [@GraemeF](https://github.com/GraemeF)! - Improve error messages for Home Assistant API operations. Connection failures, temperature changes, and HVAC mode changes now report specific error types with detailed context for easier troubleshooting.

- Updated dependencies [[`682c648`](https://github.com/GraemeF/home-automation/commit/682c64824eff90b155f06f1c13d7ee0fb396e79e)]:
  - @home-automation/deep-heating-types@0.1.0
  - @home-automation/rxx@0.1.0
