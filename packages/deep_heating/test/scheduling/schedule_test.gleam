import deep_heating/scheduling/schedule.{
  Monday, Saturday, ScheduleEntry, Tuesday, WeekSchedule,
  get_scheduled_temperature, hour, minute, time_of_day, time_of_day_compare,
  time_of_day_from_string, time_of_day_to_minutes, time_of_day_to_string,
}
import deep_heating/temperature.{temperature, unwrap}
import gleam/order
import gleeunit/should

// TimeOfDay construction tests

pub fn time_of_day_valid_test() {
  let assert Ok(tod) = time_of_day(9, 30)
  tod |> hour |> should.equal(9)
  tod |> minute |> should.equal(30)
}

pub fn time_of_day_midnight_test() {
  let assert Ok(tod) = time_of_day(0, 0)
  tod |> hour |> should.equal(0)
  tod |> minute |> should.equal(0)
}

pub fn time_of_day_end_of_day_test() {
  let assert Ok(tod) = time_of_day(23, 59)
  tod |> hour |> should.equal(23)
  tod |> minute |> should.equal(59)
}

pub fn time_of_day_invalid_hour_test() {
  time_of_day(24, 0) |> should.be_error
}

pub fn time_of_day_invalid_negative_hour_test() {
  time_of_day(-1, 0) |> should.be_error
}

pub fn time_of_day_invalid_minute_test() {
  time_of_day(12, 60) |> should.be_error
}

pub fn time_of_day_invalid_negative_minute_test() {
  time_of_day(12, -1) |> should.be_error
}

// TimeOfDay string parsing tests

pub fn time_of_day_from_string_valid_test() {
  let assert Ok(tod) = time_of_day_from_string("09:30")
  tod |> hour |> should.equal(9)
  tod |> minute |> should.equal(30)
}

pub fn time_of_day_from_string_midnight_test() {
  let assert Ok(tod) = time_of_day_from_string("00:00")
  tod |> hour |> should.equal(0)
  tod |> minute |> should.equal(0)
}

pub fn time_of_day_from_string_afternoon_test() {
  let assert Ok(tod) = time_of_day_from_string("14:45")
  tod |> hour |> should.equal(14)
  tod |> minute |> should.equal(45)
}

pub fn time_of_day_from_string_invalid_format_test() {
  time_of_day_from_string("9:30") |> should.be_error
}

pub fn time_of_day_from_string_invalid_separator_test() {
  time_of_day_from_string("09-30") |> should.be_error
}

pub fn time_of_day_from_string_invalid_chars_test() {
  time_of_day_from_string("ab:cd") |> should.be_error
}

// TimeOfDay to string tests

pub fn time_of_day_to_string_test() {
  let assert Ok(tod) = time_of_day(9, 30)
  tod |> time_of_day_to_string |> should.equal("09:30")
}

pub fn time_of_day_to_string_midnight_test() {
  let assert Ok(tod) = time_of_day(0, 0)
  tod |> time_of_day_to_string |> should.equal("00:00")
}

pub fn time_of_day_to_string_afternoon_test() {
  let assert Ok(tod) = time_of_day(14, 5)
  tod |> time_of_day_to_string |> should.equal("14:05")
}

// TimeOfDay comparison tests

pub fn time_of_day_compare_equal_test() {
  let assert Ok(a) = time_of_day(9, 30)
  let assert Ok(b) = time_of_day(9, 30)
  time_of_day_compare(a, b) |> should.equal(order.Eq)
}

pub fn time_of_day_compare_less_hour_test() {
  let assert Ok(a) = time_of_day(8, 30)
  let assert Ok(b) = time_of_day(9, 30)
  time_of_day_compare(a, b) |> should.equal(order.Lt)
}

pub fn time_of_day_compare_greater_hour_test() {
  let assert Ok(a) = time_of_day(10, 30)
  let assert Ok(b) = time_of_day(9, 30)
  time_of_day_compare(a, b) |> should.equal(order.Gt)
}

pub fn time_of_day_compare_less_minute_test() {
  let assert Ok(a) = time_of_day(9, 15)
  let assert Ok(b) = time_of_day(9, 30)
  time_of_day_compare(a, b) |> should.equal(order.Lt)
}

pub fn time_of_day_compare_greater_minute_test() {
  let assert Ok(a) = time_of_day(9, 45)
  let assert Ok(b) = time_of_day(9, 30)
  time_of_day_compare(a, b) |> should.equal(order.Gt)
}

// TimeOfDay to minutes tests

pub fn time_of_day_to_minutes_midnight_test() {
  let assert Ok(tod) = time_of_day(0, 0)
  tod |> time_of_day_to_minutes |> should.equal(0)
}

pub fn time_of_day_to_minutes_test() {
  let assert Ok(tod) = time_of_day(9, 30)
  tod |> time_of_day_to_minutes |> should.equal(570)
}

pub fn time_of_day_to_minutes_end_of_day_test() {
  let assert Ok(tod) = time_of_day(23, 59)
  tod |> time_of_day_to_minutes |> should.equal(1439)
}

// ScheduleEntry tests

pub fn schedule_entry_construction_test() {
  let assert Ok(start) = time_of_day(8, 30)
  let entry = ScheduleEntry(start: start, target_temperature: temperature(17.0))
  entry.target_temperature |> unwrap |> should.equal(17.0)
}

// WeekSchedule tests

pub fn week_schedule_construction_test() {
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]

  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert [first, ..] = schedule.monday
  first.target_temperature |> unwrap |> should.equal(17.0)
}

// get_scheduled_temperature tests

pub fn get_scheduled_temperature_single_entry_test() {
  let assert Ok(start) = time_of_day(0, 0)
  let day = [ScheduleEntry(start: start, target_temperature: temperature(17.5))]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(12, 0)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(17.5)
}

pub fn get_scheduled_temperature_morning_entry_test() {
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  // At 10:00, should be in morning slot (17.0)
  let assert Ok(now) = time_of_day(10, 0)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(17.0)
}

pub fn get_scheduled_temperature_evening_entry_test() {
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  // At 19:00, should be in evening slot (18.5)
  let assert Ok(now) = time_of_day(19, 0)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(18.5)
}

pub fn get_scheduled_temperature_night_entry_test() {
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  // At 23:00, should be in night slot (15.0)
  let assert Ok(now) = time_of_day(23, 0)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(15.0)
}

pub fn get_scheduled_temperature_before_first_entry_test() {
  // If current time is before the first entry, the active entry is from previous day
  // but we also ramp towards today's first entry
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  // At 06:30 on Tuesday (before 08:30):
  // - Previous day's night entry (21:30→15°C) is active: effective = 15.0°C
  // - Today's morning entry (08:30→17°C) is 2 hours away: effective = 17 - 1 = 16.0°C
  // - max(15, 16) = 16.0°C (ramping towards morning)
  let assert Ok(now) = time_of_day(6, 30)
  get_scheduled_temperature(schedule, Tuesday, now)
  |> unwrap
  |> should.equal(16.0)
}

pub fn get_scheduled_temperature_exactly_at_entry_test() {
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  // Exactly at 16:30, should be evening temp
  let assert Ok(now) = time_of_day(16, 30)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(18.5)
}

pub fn get_scheduled_temperature_different_weekend_test() {
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(weekend_morning) = time_of_day(9, 30)

  let weekday = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
  ]
  let weekend = [
    ScheduleEntry(start: weekend_morning, target_temperature: temperature(18.5)),
  ]

  let schedule =
    WeekSchedule(
      monday: weekday,
      tuesday: weekday,
      wednesday: weekday,
      thursday: weekday,
      friday: weekday,
      saturday: weekend,
      sunday: weekend,
    )

  let assert Ok(now) = time_of_day(10, 0)

  // Weekday at 10:00
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(17.0)

  // Weekend at 10:00
  get_scheduled_temperature(schedule, Saturday, now)
  |> unwrap
  |> should.equal(18.5)
}

// =============================================================================
// Temperature ramping tests
// =============================================================================
// The ramping algorithm pre-heats before scheduled temperature increases.
// For each entry: effective = target - 0.5 * max(0, hours_until)
// Return the maximum of all effective temperatures.

pub fn ramping_one_hour_before_increase_test() {
  // At 15:30 with schedule 08:30→17°C, 16:30→18.5°C, 21:30→15°C
  // The 16:30 entry is 1 hour away: effective = 18.5 - 0.5 = 18.0°C
  // max(17, 18, 12) = 18.0°C
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(15, 30)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(18.0)
}

pub fn ramping_two_hours_before_increase_test() {
  // At 14:30, the 16:30→18.5°C entry is 2 hours away
  // effective = 18.5 - 1.0 = 17.5°C
  // max(17, 17.5, 11.5) = 17.5°C
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(14, 30)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(17.5)
}

pub fn ramping_30_minutes_before_increase_test() {
  // At 16:00, the 16:30→18.5°C entry is 0.5 hours away
  // effective = 18.5 - 0.25 = 18.25°C
  // max(17, 18.25, 12.25) = 18.25°C (rounded to 18.3°C)
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(16, 0)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(18.3)
}

pub fn ramping_before_first_entry_ramps_towards_morning_test() {
  // At 06:30, before the 08:30 entry
  // 08:30→17°C is 2 hours away: effective = 17 - 1.0 = 16.0°C
  // Previous day's 21:30→15°C is active (0 hours): effective = 15°C
  // max(16, 15) = 16.0°C
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(6, 30)
  get_scheduled_temperature(schedule, Tuesday, now)
  |> unwrap
  |> should.equal(16.0)
}

pub fn ramping_far_future_entry_contributes_less_test() {
  // At 10:00, the 21:30→15°C entry is 11.5 hours away
  // effective = 15 - 5.75 = 9.25°C
  // This is less than the active morning entry (17°C), so it doesn't affect result
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(10, 0)
  // max(17, 9.25) = 17.0°C
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(17.0)
}

pub fn ramping_exactly_at_scheduled_time_test() {
  // At exactly 16:30, hours_until = 0, so effective = 18.5°C
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(16, 30)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(18.5)
}

pub fn ramping_night_entry_does_not_pull_up_past_entries_test() {
  // At 23:00, the night entry (21:30→15°C) is active
  // Past entries for today wrap to tomorrow and contribute less
  // - 08:30 tomorrow: 9.5 hours away, effective = 17 - 4.75 = 12.25°C
  // - 16:30 tomorrow: 17.5 hours away, effective = 18.5 - 8.75 = 9.75°C
  // max(15, 12.25, 9.75) = 15.0°C
  let assert Ok(morning) = time_of_day(8, 30)
  let assert Ok(evening) = time_of_day(16, 30)
  let assert Ok(night) = time_of_day(21, 30)

  let day = [
    ScheduleEntry(start: morning, target_temperature: temperature(17.0)),
    ScheduleEntry(start: evening, target_temperature: temperature(18.5)),
    ScheduleEntry(start: night, target_temperature: temperature(15.0)),
  ]
  let schedule =
    WeekSchedule(
      monday: day,
      tuesday: day,
      wednesday: day,
      thursday: day,
      friday: day,
      saturday: day,
      sunday: day,
    )

  let assert Ok(now) = time_of_day(23, 0)
  get_scheduled_temperature(schedule, Monday, now)
  |> unwrap
  |> should.equal(15.0)
}
