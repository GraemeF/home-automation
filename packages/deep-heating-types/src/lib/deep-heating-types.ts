import { Schema } from 'effect';
import { ClimateEntityId, GoodnightEntityId, SensorEntityId } from './entities';
import { ClimateMode, OperationalClimateMode } from './home-assistant';
import { WeekSchedule } from './schedule-types';
import { Temperature } from './temperature';

export const ClimateTargetTemperature = Schema.Struct({
  climateEntityId: ClimateEntityId,
  targetTemperature: Temperature,
});
export type ClimateTargetTemperature = typeof ClimateTargetTemperature.Type;

export const RoomClimateTargetTemperatures = Schema.Struct({
  roomName: Schema.String,
  climateTargetTemperatures: Schema.Array(ClimateTargetTemperature),
});
export type RoomClimateTargetTemperatures =
  typeof RoomClimateTargetTemperatures.Type;

const TemperatureReading = Schema.Struct({
  temperature: Temperature,
  time: Schema.Date,
});
export type TemperatureReading = typeof TemperatureReading.Type;

const ClimateTemperatureReading = Schema.Struct({
  climateEntityId: ClimateEntityId,
  temperatureReading: TemperatureReading,
});
export type ClimateTemperatureReading = typeof ClimateTemperatureReading.Type;

const RoomDefinition = Schema.Struct({
  name: Schema.String,
  temperatureSensorEntityId: Schema.OptionFromNullOr(SensorEntityId),
  climateEntityIds: Schema.Array(ClimateEntityId),
  schedule: Schema.OptionFromNullOr(WeekSchedule),
});
export type RoomDefinition = typeof RoomDefinition.Type;

export interface RoomClimateEntities {
  readonly roomName: string;
  readonly climateEntityIds: ReadonlyArray<ClimateEntityId>;
}

export interface ClimateEntityStatus {
  readonly climateEntityId: ClimateEntityId;
  readonly isHeating: boolean;
}

export interface HeatingStatus {
  readonly heatingId: ClimateEntityId;
  readonly isHeating: boolean;
  readonly source: string;
}

export interface HeatingScheduleEntry {
  readonly start: Date;
  readonly targetTemperature: Temperature;
}

export type HeatingSchedule = ReadonlyArray<HeatingScheduleEntry>;

export interface RoomSchedule {
  readonly roomName: string;
  readonly schedule: HeatingSchedule;
}

export interface RoomTargetTemperature {
  readonly roomName: string;
  readonly targetTemperature: Temperature;
}

export const TrvMode = Schema.Struct({
  climateEntityId: ClimateEntityId,
  mode: ClimateMode,
  source: Schema.String,
});
export type TrvMode = typeof TrvMode.Type;

export const ClimateAction = Schema.Struct({
  climateEntityId: ClimateEntityId,
  mode: OperationalClimateMode,
  targetTemperature: Temperature,
});
export type ClimateAction = typeof ClimateAction.Type;

export interface RoomTrvModes {
  readonly roomName: string;
  readonly trvModes: ReadonlyArray<TrvMode>;
}

export interface RoomTrvStatuses {
  readonly roomName: string;
  readonly trvStatuses: ReadonlyArray<ClimateEntityStatus>;
}

export interface RoomStatus {
  readonly roomName: string;
  readonly isHeating: boolean;
}

export const HouseModeValue = Schema.Literal('Auto', 'Sleeping');
export type HouseModeValue = typeof HouseModeValue.Type;

export const RoomModeValue = Schema.Literal('Off', 'Auto', 'Sleeping');
export type RoomModeValue = typeof RoomModeValue.Type;

export interface RoomMode {
  readonly roomName: string;
  readonly mode: RoomModeValue;
}

export interface RoomTrvTemperatures {
  readonly roomName: string;
  readonly trvTemperatures: ReadonlyArray<ClimateTemperatureReading>;
}

const RadiatorState = Schema.Struct({
  isHeating: Schema.Option(Schema.Boolean),
  name: Schema.String,
  temperature: Schema.OptionFromNullOr(TemperatureReading),
  targetTemperature: Schema.Option(TemperatureReading),
  desiredTargetTemperature: Schema.Option(TemperatureReading),
});
export type RadiatorState = typeof RadiatorState.Type;

export const RoomState = Schema.Struct({
  name: Schema.String,
  temperature: Schema.Option(TemperatureReading),
  targetTemperature: Schema.Option(Temperature),
  radiators: Schema.Array(RadiatorState),
  mode: Schema.Option(RoomModeValue),
  isHeating: Schema.Option(Schema.Boolean),
  adjustment: Schema.Number,
});
export type RoomState = typeof RoomState.Type;

export interface RoomTemperature {
  readonly roomName: string;
  readonly temperatureReading: TemperatureReading;
}

export interface RoomSensors {
  readonly roomName: string;
  readonly temperatureSensorIds: ReadonlyArray<SensorEntityId>;
}

export const RoomDecisionPoint = Schema.Struct({
  roomName: Schema.String,
  targetTemperature: Temperature,
  temperature: Temperature,
  trvTargetTemperatures: Schema.Array(ClimateTargetTemperature),
  trvTemperatures: Schema.Array(ClimateTemperatureReading),
  trvModes: Schema.Array(TrvMode),
});
export type RoomDecisionPoint = typeof RoomDecisionPoint.Type;

export interface RoomAdjustment {
  readonly roomName: string;
  readonly adjustment: number;
}

export const DeepHeatingState = Schema.Struct({
  rooms: Schema.Array(RoomState),
  isHeating: Schema.Option(Schema.Boolean),
});
export type DeepHeatingState = typeof DeepHeatingState.Type;
export type DeepHeatingStateEncoded = typeof DeepHeatingState.Encoded;

export const Home = Schema.Struct({
  rooms: Schema.Array(RoomDefinition),
  sleepSwitchId: GoodnightEntityId,
  heatingId: ClimateEntityId,
});
export type Home = typeof Home.Type;

export interface TrvScheduledTargetTemperature {
  readonly climateEntityId: ClimateEntityId;
  readonly scheduledTargetTemperature: Temperature;
}

export const UpdateSource = Schema.Literal('Device', 'Synthesised');
export type UpdateSource = typeof UpdateSource.Type;

export const TrvControlState = Schema.Struct({
  climateEntityId: ClimateEntityId,
  targetTemperature: Temperature,
  mode: OperationalClimateMode,
  source: UpdateSource,
});
export type TrvControlState = typeof TrvControlState.Type;

export const TrvUpdate = Schema.Struct({
  state: Schema.Struct({
    temperature: TemperatureReading,
    target: Temperature,
    mode: OperationalClimateMode,
    isHeating: Schema.Boolean,
    schedule: WeekSchedule,
  }),
  climateEntityId: ClimateEntityId,
  deviceType: Schema.String,
  name: Schema.String,
});
export type TrvUpdate = typeof TrvUpdate.Type;

export const HeatingUpdate = Schema.Struct({
  state: Schema.Struct({
    temperature: TemperatureReading,
    target: Temperature,
    mode: OperationalClimateMode,
    isHeating: Schema.Boolean,
  }),
  heatingId: ClimateEntityId,
  name: Schema.String,
});
export type HeatingUpdate = typeof HeatingUpdate.Type;
