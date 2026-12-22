import { describe, expect, it } from '@codeforbreakfast/bun-test-effect';
import { Effect, pipe, Schema } from 'effect';
import { ClimateEntity } from './entity';

const exampleClimateEntity = {
  entity_id: 'climate.spare_room_trv',
  state: 'off',
  attributes: {
    hvac_modes: ['auto', 'heat', 'off'],
    min_temp: 5,
    max_temp: 32,
    preset_modes: ['boost', 'none'],
    current_temperature: 21.9,
    temperature: 7.0,
    hvac_action: 'idle',
    preset_mode: 'none',
    friendly_name: 'Spare Room TRV',
    supported_features: 17,
  },
  last_changed: '2024-01-01T12:00:00.123456+00:00',
  last_updated: '2024-01-01T12:00:00.123456+00:00',
  context: {
    id: 'some-id',
    parent_id: null,
    user_id: null,
  },
};

describe('climate', () => {
  describe('schema', () => {
    it.effect('decodes a climate entity', () =>
      pipe(
        exampleClimateEntity,
        Schema.decodeUnknown(ClimateEntity),
        Effect.map((result) => {
          expect(result).toStrictEqual({
            ...exampleClimateEntity,
            last_changed: new Date('2024-01-01T12:00:00.123Z'),
            last_updated: new Date('2024-01-01T12:00:00.123Z'),
          });
        }),
      ),
    );
  });
});
