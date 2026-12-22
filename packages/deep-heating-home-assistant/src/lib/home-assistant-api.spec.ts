import { describe, expect, layer } from '@codeforbreakfast/bun-test-effect';
import {
  ButtonPressEventEntity,
  ClimateEntity,
  InputButtonEntity,
  OtherEntity,
  SensorEntity,
  TemperatureSensorEntity,
  isSchema,
} from '@home-automation/deep-heating-types';
import { Effect, pipe } from 'effect';
import { HomeAssistantConnectionError } from './errors';
import { HomeAssistantApiTest, getEntities } from './home-assistant-api';

const exampleStates = [
  {
    entity_id: 'sensor.sun_next_dawn',
    state: '2024-01-01T12:00:00+00:00',
    attributes: {
      device_class: 'timestamp',
      icon: 'mdi:sun-clock',
      friendly_name: 'Sun Next dawn',
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'some-id',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'event.wall_switch_button_3',
    state: 'unknown',
    attributes: {
      event_types: [
        'initial_press',
        'repeat',
        'short_release',
        'long_press',
        'long_release',
      ],
      event_type: null,
      device_class: 'button',
      friendly_name: 'Wall Switch Button 3',
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'another-id',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'light.desk_lamp',
    state: 'off',
    attributes: {
      min_color_temp_kelvin: 2000,
      max_color_temp_kelvin: 6535,
      min_mireds: 153,
      max_mireds: 500,
      effect_list: ['None', 'candle', 'fire', 'unknown'],
      supported_color_modes: ['color_temp', 'xy'],
      mode: 'normal',
      dynamics: 'none',
      friendly_name: 'Desk lamp',
      supported_features: 44,
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-3',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'climate.living_room',
    state: 'off',
    attributes: {
      hvac_modes: ['auto', 'heat', 'off'],
      min_temp: 5,
      max_temp: 32,
      preset_modes: ['boost', 'none'],
      current_temperature: 17.5,
      temperature: 7.0,
      hvac_action: 'idle',
      preset_mode: 'none',
      friendly_name: 'Living Room',
      supported_features: 17,
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-2',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'climate.electric_heater',
    state: 'off',
    attributes: {
      hvac_modes: ['off', 'heat'],
      min_temp: 5.0,
      max_temp: 40.0,
      target_temp_step: 1.0,
      current_temperature: 14.0,
      temperature: 11.0,
      friendly_name: 'Electric heater',
      supported_features: 1,
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-4',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'event.bedside_button_button_1',
    state: '2024-01-01T12:00:00.123+00:00',
    attributes: {
      event_types: [
        'initial_press',
        'repeat',
        'short_release',
        'long_press',
        'long_release',
      ],
      event_type: 'short_release',
      device_class: 'button',
      friendly_name: 'Bedside Button Button 1',
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-8',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'input_button.bedtime',
    state: '2024-01-01T12:00:00.123456+00:00',
    attributes: {
      editable: true,
      icon: 'mdi:sleep',
      friendly_name: 'Bedtime',
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-9',
      parent_id: null,
      user_id: 'some-user-id',
    },
  },
  {
    entity_id: 'climate.main',
    state: 'off',
    attributes: {
      hvac_modes: ['auto', 'heat', 'off'],
      min_temp: 5,
      max_temp: 32,
      preset_modes: ['boost', 'none'],
      current_temperature: 18.5,
      temperature: 7.0,
      hvac_action: 'idle',
      preset_mode: 'none',
      friendly_name: 'Heating thermostat',
      supported_features: 17,
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-5',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'sensor.study_temperature',
    state: '18.7',
    attributes: {
      state_class: 'measurement',
      temperature_valid: true,
      unit_of_measurement: '°C',
      device_class: 'temperature',
      friendly_name: 'Study Temperature',
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-6',
      parent_id: null,
      user_id: null,
    },
  },
  {
    entity_id: 'sensor.outdoor_temperature',
    state: '9.0',
    attributes: {
      state_class: 'measurement',
      min_entity_id: 'sensor.north_wall_temperature',
      unit_of_measurement: '°C',
      icon: 'mdi:thermometer',
      friendly_name: 'Outdoor temperature',
    },
    last_changed: '2024-01-01T12:00:00.123456+00:00',
    last_updated: '2024-01-01T12:00:00.123456+00:00',
    context: {
      id: 'id-7',
      parent_id: null,
      user_id: null,
    },
  },
];

const withTestApi = layer(HomeAssistantApiTest(Effect.succeed(exampleStates)));

describe('home-assistant-api', () => {
  withTestApi('getEntities', ({ effect }) => {
    effect('parses all entities', () =>
      pipe(
        getEntities,
        Effect.map((entities) => {
          expect(entities).toHaveLength(10);
        }),
      ),
    );

    effect('parses climate entities', () =>
      pipe(
        getEntities,
        Effect.map((entities) => {
          expect(entities.filter(isSchema(ClimateEntity))).toHaveLength(3);
        }),
      ),
    );

    effect('parses sensor entities', () =>
      pipe(
        getEntities,
        Effect.map((entities) => {
          expect(entities.filter(isSchema(SensorEntity))).toHaveLength(3);
        }),
      ),
    );

    effect('parses temperature sensor entities', () =>
      pipe(
        getEntities,
        Effect.map((entities) => {
          expect(
            entities.filter(isSchema(TemperatureSensorEntity)),
          ).toHaveLength(2);
        }),
      ),
    );

    effect('parses button press event entities', () =>
      pipe(
        getEntities,
        Effect.map((entities) => {
          expect(
            entities.filter(isSchema(ButtonPressEventEntity)),
          ).toHaveLength(2);
        }),
      ),
    );

    effect('parses input button entities', () =>
      pipe(
        getEntities,
        Effect.map((entities) => {
          expect(entities.filter(isSchema(InputButtonEntity))).toHaveLength(1);
        }),
      ),
    );

    effect('parses other entities', () =>
      pipe(
        getEntities,
        Effect.map((entities) => {
          expect(entities.filter(isSchema(OtherEntity))).toHaveLength(5);
        }),
      ),
    );
  });

  const withFailingApi = layer(
    HomeAssistantApiTest(
      Effect.fail(
        new HomeAssistantConnectionError({
          message: 'Connection failed',
          cause: new Error('Network error'),
        }),
      ),
    ),
  );

  withFailingApi('error handling', ({ effect }) => {
    effect('returns HomeAssistantConnectionError on connection failure', () =>
      pipe(
        getEntities,
        Effect.catchTag('HomeAssistantConnectionError', Effect.succeed),
        Effect.map((result) => {
          expect(result).toBeInstanceOf(HomeAssistantConnectionError);
          expect(result.message).toBe('Connection failed');
          expect(result).toMatchObject({
            _tag: 'HomeAssistantConnectionError',
          });
        }),
      ),
    );
  });
});
