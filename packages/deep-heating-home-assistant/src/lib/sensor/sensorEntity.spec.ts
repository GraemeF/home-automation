import { describe, expect, it } from '@codeforbreakfast/bun-test-effect';
import { Effect, pipe, Schema } from 'effect';
import { TemperatureSensorEntity } from '@home-automation/deep-heating-types';

const exampleSensorEntity = {
  entity_id: 'sensor.spare_room_temperature',
  state: '21.1',
  attributes: {
    state_class: 'measurement',
    unit_of_measurement: '°C',
    device_class: 'temperature',
    friendly_name: 'Spare Room Temperature',
  },
  last_changed: '2024-01-01T12:00:00.123456+00:00',
  last_updated: '2024-01-01T12:00:00.123456+00:00',
  context: {
    id: 'some_id',
    parent_id: null,
    user_id: null,
  },
};

describe('sensor', () => {
  describe('schema', () => {
    it.effect('decodes a sensor entity', () =>
      pipe(
        exampleSensorEntity,
        Schema.decodeUnknown(TemperatureSensorEntity),
        Effect.map((result) => {
          expect(result).toStrictEqual({
            entity_id: 'sensor.spare_room_temperature',
            state: 21.1,
            attributes: {
              device_class: 'temperature',
              friendly_name: 'Spare Room Temperature',
              state_class: 'measurement',
              unit_of_measurement: '°C',
            },
            last_changed: new Date('2024-01-01T12:00:00.123456Z'),
            last_updated: new Date('2024-01-01T12:00:00.123456Z'),
            context: {
              id: 'some_id',
              parent_id: null,
              user_id: null,
            },
          });
        }),
      ),
    );
  });
});
