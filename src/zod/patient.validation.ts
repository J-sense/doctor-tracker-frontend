import { z } from "zod";

export const patientGenders = ["MALE", "FEMALE", "OTHER"] as const;

export const createPatientSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  age: z.number().int().min(0, "Age cannot be negative"),
  gender: z.enum(patientGenders),
  condition: z.string().trim().min(1, "Condition is required"),
  doctor: z.string().trim().min(1, "Select a doctor"),
});

export const patientFormSchema = createPatientSchema.extend({
  gender: z
    .string()
    .min(1, "Select a gender")
    .pipe(z.enum(patientGenders)),
});

export const updatePatientSchema = createPatientSchema
  .partial()
  .refine((values) => Object.keys(values).length > 0, {
    message: "At least one patient field is required",
  });

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
export type PatientFormValues = z.input<typeof patientFormSchema>;
