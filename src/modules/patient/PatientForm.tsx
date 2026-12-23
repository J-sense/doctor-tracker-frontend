"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { Controller, type DefaultValues, useForm } from "react-hook-form";

import InputField from "@/components/forms/InputField";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getDoctors } from "@/src/services/doctor.service";
import type { PatientDoctor } from "@/src/types/patient.types";
import {
  patientFormSchema,
  type CreatePatientInput,
  type PatientFormValues,
} from "@/src/zod/patient.validation";

interface PatientFormProps {
  initialValues: DefaultValues<PatientFormValues>;
  currentDoctor?: PatientDoctor | null;
  title: string;
  description: string;
  submitLabel: string;
  cancelHref: string;
  isPending: boolean;
  onSubmit: (payload: CreatePatientInput) => void;
}

export default function PatientForm({
  initialValues,
  currentDoctor,
  title,
  description,
  submitLabel,
  cancelHref,
  isPending,
  onSubmit,
}: PatientFormProps) {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PatientFormValues, unknown, CreatePatientInput>({
    resolver: zodResolver(patientFormSchema),
    defaultValues: initialValues,
  });

  const {
    data: doctorResponse,
    isPending: isLoadingDoctors,
    isError: isDoctorQueryError,
  } = useQuery({
    queryKey: ["doctors", "patient-form-options"],
    queryFn: () => getDoctors({ page: 1, limit: 100 }),
    staleTime: 60_000,
    retry: false,
  });

  const availableDoctors = doctorResponse?.data ?? [];
  const doctors =
    currentDoctor &&
    !availableDoctors.some((doctor) => doctor._id === currentDoctor._id)
      ? [currentDoctor, ...availableDoctors]
      : availableDoctors;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2">
        <Link
          href={cancelHref}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Back
        </Link>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 rounded-xl border bg-card p-5 sm:p-6"
      >
        <InputField
          label="Name"
          placeholder="Patient name"
          registration={register("name")}
          error={errors.name?.message}
          disabled={isPending}
          required
        />

        <InputField
          label="Age"
          type="number"
          min={0}
          step={1}
          placeholder="Age in years"
          registration={register("age", { valueAsNumber: true })}
          error={errors.age?.message}
          disabled={isPending}
          required
        />

        <Controller
          control={control}
          name="gender"
          render={({ field }) => (
            <div className="space-y-2">
              <label
                htmlFor="patient-gender"
                className="block text-sm font-medium text-slate-700"
              >
                Gender <span className="ml-1 text-red-500">*</span>
              </label>
              <Select
                value={field.value || "unselected"}
                onValueChange={(value) =>
                  field.onChange(value === "unselected" ? "" : value)
                }
                disabled={isPending}
              >
                <SelectTrigger
                  id="patient-gender"
                  className="h-12 w-full"
                  aria-invalid={Boolean(errors.gender)}
                  onBlur={field.onBlur}
                >
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unselected">Select gender</SelectItem>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.gender?.message && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.gender.message}
                </p>
              )}
            </div>
          )}
        />

        <InputField
          label="Condition"
          placeholder="Patient condition"
          registration={register("condition")}
          error={errors.condition?.message}
          disabled={isPending}
          required
        />

        <Controller
          control={control}
          name="doctor"
          render={({ field }) => (
            <div className="space-y-2">
              <label
                htmlFor="patient-doctor"
                className="block text-sm font-medium text-slate-700"
              >
                Doctor <span className="ml-1 text-red-500">*</span>
              </label>
              <Select
                value={field.value || "unselected"}
                onValueChange={(value) =>
                  field.onChange(value === "unselected" ? "" : value)
                }
                disabled={
                  isPending || isLoadingDoctors || doctors.length === 0
                }
              >
                <SelectTrigger
                  id="patient-doctor"
                  className="h-12 w-full"
                  aria-invalid={Boolean(errors.doctor)}
                  onBlur={field.onBlur}
                >
                  <SelectValue
                    placeholder={
                      isLoadingDoctors ? "Loading doctors..." : "Select doctor"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unselected">
                    {isLoadingDoctors ? "Loading doctors..." : "Select doctor"}
                  </SelectItem>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor._id} value={doctor._id}>
                      {doctor.name} - {doctor.specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.doctor?.message && (
                <p className="text-xs text-destructive" role="alert">
                  {errors.doctor.message}
                </p>
              )}
              {isDoctorQueryError && (
                <p className="text-xs text-destructive" role="alert">
                  Doctors could not be loaded.
                </p>
              )}
              {!isLoadingDoctors && !isDoctorQueryError && doctors.length === 0 && (
                <p className="text-xs text-muted-foreground">No doctors found.</p>
              )}
            </div>
          )}
        />

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => router.push(cancelHref)}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving patient..." : submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
