import type { Doctor } from "@/src/types/doctor.types";
import {
  doctorWeekdays,
  type CreateDoctorFormValues,
  type DoctorScheduleFormValue,
  type DoctorWeekday,
} from "@/src/zod/doctor.validation";

export function createEmptyDoctorFormValues(): CreateDoctorFormValues {
  return {
    name: "",
    specialty: "",
    qualification: "",
    hospitalOrChamber: "",
    phone: "",
    consultationFee: 0,
    schedule: {
      weekdays: [],
      startTime: { hour: "", minute: "", period: "AM" },
      endTime: { hour: "", minute: "", period: "PM" },
    },
    isAvailable: true,
    isActive: true,
  };
}

export function formatDoctorSchedule(schedule: DoctorScheduleFormValue) {
  const selectedDays = doctorWeekdays.filter((day) =>
    schedule.weekdays.includes(day),
  );
  const dayRanges: string[] = [];

  for (let index = 0; index < selectedDays.length; ) {
    let rangeEnd = index;

    while (rangeEnd + 1 < selectedDays.length) {
      const currentDay = selectedDays[rangeEnd];
      const nextDay = selectedDays[rangeEnd + 1];

      if (
        !currentDay ||
        !nextDay ||
        doctorWeekdays.indexOf(nextDay) !==
          doctorWeekdays.indexOf(currentDay) + 1
      ) {
        break;
      }

      rangeEnd += 1;
    }

    const firstDay = selectedDays[index];
    const lastDay = selectedDays[rangeEnd];
    if (!firstDay || !lastDay) {
      break;
    }

    dayRanges.push(
      firstDay === lastDay ? firstDay : `${firstDay}-${lastDay}`,
    );
    index = rangeEnd + 1;
  }

  const formatTime = (time: DoctorScheduleFormValue["startTime"]) =>
    `${Number(time.hour)}:${time.minute} ${time.period}`;

  return `${dayRanges.join(", ")}, ${formatTime(schedule.startTime)}-${formatTime(schedule.endTime)}`;
}

function parseWeekdays(value: string): DoctorWeekday[] | null {
  const selectedDays = new Set<DoctorWeekday>();

  for (const range of value.split(",")) {
    const [first, last, extra] = range.trim().split("-");
    if (!first || extra !== undefined) {
      return null;
    }

    const firstIndex = doctorWeekdays.findIndex(
      (day) => day.toLowerCase() === first.toLowerCase(),
    );
    const lastIndex = doctorWeekdays.findIndex(
      (day) => day.toLowerCase() === (last ?? first).toLowerCase(),
    );

    if (firstIndex < 0 || lastIndex < firstIndex) {
      return null;
    }

    for (const day of doctorWeekdays.slice(firstIndex, lastIndex + 1)) {
      selectedDays.add(day);
    }
  }

  return selectedDays.size
    ? doctorWeekdays.filter((day) => selectedDays.has(day))
    : null;
}

function parseTime(
  hourValue: string,
  minute: string,
  periodValue: string,
): DoctorScheduleFormValue["startTime"] | null {
  const hour = Number(hourValue);
  const minuteValue = Number(minute);
  const period = periodValue.toUpperCase();

  if (
    hour < 1 ||
    hour > 12 ||
    minuteValue < 0 ||
    minuteValue > 59 ||
    !Number.isInteger(hour) ||
    !Number.isInteger(minuteValue) ||
    (period !== "AM" && period !== "PM")
  ) {
    return null;
  }

  return { hour: String(hour), minute, period };
}

export function parseDoctorSchedule(
  value: string,
): DoctorScheduleFormValue | null {
  const match = value.match(
    /^(.+?),\s*(\d{1,2}):(\d{2})\s*(AM|PM)\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)$/i,
  );

  if (!match) {
    return null;
  }

  const weekdays = parseWeekdays(match[1] ?? "");
  const startTime = parseTime(match[2] ?? "", match[3] ?? "", match[4] ?? "");
  const endTime = parseTime(match[5] ?? "", match[6] ?? "", match[7] ?? "");

  if (!weekdays || !startTime || !endTime) {
    return null;
  }

  return { weekdays, startTime, endTime };
}

export function getDoctorFormValues(doctor: Doctor) {
  const schedule = parseDoctorSchedule(doctor.schedule);

  return {
    values: {
      name: doctor.name,
      specialty: doctor.specialty,
      qualification: doctor.qualification,
      hospitalOrChamber: doctor.hospitalOrChamber,
      phone: doctor.phone,
      consultationFee: doctor.consultationFee,
      schedule: schedule ?? createEmptyDoctorFormValues().schedule,
      isAvailable: doctor.isAvailable,
      isActive: doctor.isActive,
    } satisfies CreateDoctorFormValues,
    scheduleWarning: schedule
      ? undefined
      : "This schedule format cannot be edited automatically. Select the weekdays and times again.",
  };
}
