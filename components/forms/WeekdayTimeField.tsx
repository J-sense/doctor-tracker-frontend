"use client";

import {
  doctorWeekdays,
  type DoctorScheduleFormValue,
  type DoctorWeekday,
} from "@/src/zod/doctor.validation";

interface WeekdayTimeFieldProps {
  value: DoctorScheduleFormValue;
  onChange: (value: DoctorScheduleFormValue) => void;
  onBlur: () => void;
  disabled?: boolean;
  errors?: {
    weekdays?: string;
    startTime?: string;
    endTime?: string;
  };
}

type TimeValue = DoctorScheduleFormValue["startTime"];

const hours = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minutes = Array.from({ length: 60 }, (_, index) =>
  String(index).padStart(2, "0"),
);

function TimePicker({
  label,
  value,
  onChange,
  onBlur,
  disabled,
  error,
}: {
  label: string;
  value: TimeValue;
  onChange: (value: TimeValue) => void;
  onBlur: () => void;
  disabled: boolean;
  error?: string;
}) {
  const selectClassName =
    "h-10 w-full rounded-md border border-input bg-background px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">{label}</legend>
      <div className="grid grid-cols-3 gap-2">
        <select
          aria-label={`${label} hour`}
          aria-invalid={Boolean(error)}
          className={selectClassName}
          value={value.hour}
          disabled={disabled}
          onBlur={onBlur}
          onChange={(event) =>
            onChange({ ...value, hour: event.currentTarget.value })
          }
        >
          <option value="">Hour</option>
          {hours.map((hour) => (
            <option key={hour} value={hour}>
              {hour}
            </option>
          ))}
        </select>

        <select
          aria-label={`${label} minute`}
          aria-invalid={Boolean(error)}
          className={selectClassName}
          value={value.minute}
          disabled={disabled}
          onBlur={onBlur}
          onChange={(event) =>
            onChange({ ...value, minute: event.currentTarget.value })
          }
        >
          <option value="">Minute</option>
          {minutes.map((minute) => (
            <option key={minute} value={minute}>
              {minute}
            </option>
          ))}
        </select>

        <select
          aria-label={`${label} AM or PM`}
          className={selectClassName}
          value={value.period}
          disabled={disabled}
          onBlur={onBlur}
          onChange={(event) =>
            onChange({
              ...value,
              period: event.currentTarget.value === "PM" ? "PM" : "AM",
            })
          }
        >
          <option value="AM">AM</option>
          <option value="PM">PM</option>
        </select>
      </div>
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default function WeekdayTimeField({
  value,
  onChange,
  onBlur,
  disabled = false,
  errors,
}: WeekdayTimeFieldProps) {
  const toggleWeekday = (day: DoctorWeekday) => {
    const weekdays = value.weekdays.includes(day)
      ? value.weekdays.filter((selectedDay) => selectedDay !== day)
      : [...value.weekdays, day];

    onChange({ ...value, weekdays });
  };

  return (
    <fieldset className="space-y-4">
      <legend className="text-sm font-medium text-slate-700">
        Schedule <span className="text-red-500">*</span>
      </legend>

      <fieldset className="space-y-2">
        <legend className="text-sm text-muted-foreground">Weekdays</legend>
        <div className="flex flex-wrap gap-2">
          {doctorWeekdays.map((day) => (
            <label
              key={day}
              className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
            >
              <input
                type="checkbox"
                checked={value.weekdays.includes(day)}
                disabled={disabled}
                onBlur={onBlur}
                onChange={() => toggleWeekday(day)}
                className="size-4 accent-primary"
              />
              {day}
            </label>
          ))}
        </div>
        {errors?.weekdays && (
          <p className="text-xs text-destructive" role="alert">
            {errors.weekdays}
          </p>
        )}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <TimePicker
          label="Start time"
          value={value.startTime}
          onChange={(startTime) => onChange({ ...value, startTime })}
          onBlur={onBlur}
          disabled={disabled}
          error={errors?.startTime}
        />
        <TimePicker
          label="End time"
          value={value.endTime}
          onChange={(endTime) => onChange({ ...value, endTime })}
          onBlur={onBlur}
          disabled={disabled}
          error={errors?.endTime}
        />
      </div>
    </fieldset>
  );
}
