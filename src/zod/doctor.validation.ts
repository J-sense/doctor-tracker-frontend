import { z } from "zod";

export const doctorWeekdays = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
] as const;

export const createDoctorSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  specialty: z.string().trim().min(1, "Specialty is required"),
  qualification: z.string().trim().min(1, "Qualification is required"),
  hospitalOrChamber: z
    .string()
    .trim()
    .min(1, "Hospital or chamber is required"),
  phone: z.string().trim().min(1, "Phone is required"),
  consultationFee: z.number().min(0, "Consultation fee cannot be negative"),
  schedule: z.string().trim().min(1, "Schedule is required"),
  isAvailable: z.boolean(),
  isActive: z.boolean(),
});

export const updateDoctorSchema = createDoctorSchema
  .partial()
  .refine((values) => Object.keys(values).length > 0, {
    message: "At least one doctor field is required",
  });

const timeSelectionSchema = z.object({
  hour: z.string().regex(/^(?:[1-9]|1[0-2])$/, "Choose an hour"),
  minute: z.string().regex(/^(?:[0-5]\d)$/, "Choose minutes"),
  period: z.enum(["AM", "PM"]),
});

export const doctorScheduleFormSchema = z.object({
  weekdays: z
    .array(z.enum(doctorWeekdays))
    .min(1, "Select at least one weekday"),
  startTime: timeSelectionSchema,
  endTime: timeSelectionSchema,
});

export const createDoctorFormSchema = createDoctorSchema
  .omit({ schedule: true })
  .extend({ schedule: doctorScheduleFormSchema });

export type CreateDoctorInput = z.infer<typeof createDoctorSchema>;
export type UpdateDoctorInput = z.infer<typeof updateDoctorSchema>;
export type CreateDoctorFormValues = z.infer<typeof createDoctorFormSchema>;
export type DoctorScheduleFormValue = z.infer<typeof doctorScheduleFormSchema>;
export type DoctorWeekday = (typeof doctorWeekdays)[number];
