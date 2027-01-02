import { decodeTemperature } from '@home-automation/deep-heating-types';
import { describe, expect, it } from 'bun:test';
import { Option } from 'effect';
import { compareByRoomTemperature } from './temperature.ts';

const roomAt = (temperature: number) => ({
  temperature: Option.some({ temperature: decodeTemperature(temperature) }),
});

const roomWithNoReading = { temperature: Option.none() };

describe('compareByRoomTemperature', () => {
  it('puts a colder room before a warmer one', () => {
    expect(compareByRoomTemperature(roomAt(18), roomAt(21))).toBe(-1);
    expect(compareByRoomTemperature(roomAt(21), roomAt(18))).toBe(1);
  });

  it('treats rooms at the same temperature as equal', () => {
    expect(compareByRoomTemperature(roomAt(20), roomAt(20))).toBe(0);
  });

  it('puts a room with no reading last', () => {
    expect(compareByRoomTemperature(roomWithNoReading, roomAt(21))).toBe(1);
    expect(compareByRoomTemperature(roomAt(21), roomWithNoReading)).toBe(-1);
  });
});
