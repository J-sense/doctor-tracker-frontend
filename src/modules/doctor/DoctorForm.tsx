"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import InputField from "@/components/forms/InputField";
import WeekdayTimeField from "@/components/forms/WeekdayTimeField";
import { Button } from "@/components/ui/button";
import {
  createDoctorFormSchema,
  type CreateDoctorFormValues,
  type CreateDoctorInput,
} from "@/src/zod/doctor.validation";
import { formatDoctorSchedule } from "./doctor-form.utils";

interface DoctorFormProps {
  initialValues: CreateDoctorFormValues;
  title: string;
  description: string;
  submitLabel: string;
  cancelHref: string;
  isPending: boolean;
  scheduleWarning?: string;
  onSubmit: (payload: CreateDoctorInput) => void;
}

export default function DoctorForm({
  initialValues,
  title,
  description,
  submitLabel,
  cancelHref,
  isPending,
  scheduleWarning,
  onSubmit,
}: DoctorFormProps) {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateDoctorFormValues>({
    resolver: zodResolver(createDoctorFormSchema),
    defaultValues: initialValues,
  });

  const handleFormSubmit = (values: CreateDoctorFormValues) => {
    onSubmit({
      ...values,
      schedule: formatDoctorSchedule(values.schedule),
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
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
        onSubmit={handleSubmit(handleFormSubmit)}
        className="space-y-6 rounded-xl border bg-card p-5 sm:p-6"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <InputField
            label="Name"
            placeholder="Dr. Iftxy"
            registration={register("name")}
            error={errors.name?.message}
            disabled={isPending}
            required
          />
          <InputField
            label="Specialty"
            placeholder="Heart"
            registration={register("specialty")}
            error={errors.specialty?.message}
            disabled={isPending}
            required
          />
          <InputField
            label="Qualification"
            placeholder="MBBS, MD"
            registration={register("qualification")}
            error={errors.qualification?.message}
            disabled={isPending}
            required
          />
          <InputField
            label="Hospital or chamber"
            placeholder="City Care Hospital"
            registration={register("hospitalOrChamber")}
            error={errors.hospitalOrChamber?.message}
            disabled={isPending}
            required
          />
          <InputField
            label="Phone"
            type="tel"
            placeholder="+1-555-0100"
            registration={register("phone")}
            error={errors.phone?.message}
            disabled={isPending}
            required
          />
          <InputField
            label="Consultation fee"
            type="number"
            min={0}
            step={0.01}
            placeholder="100"
            registration={register("consultationFee", {
              valueAsNumber: true,
            })}
            error={errors.consultationFee?.message}
            disabled={isPending}
            required
          />
          <div className="space-y-2 sm:col-span-2">
            {scheduleWarning && (
              <p className="text-sm text-amber-700">{scheduleWarning}</p>
            )}
            <Controller
              control={control}
              name="schedule"
              render={({ field }) => (
                <WeekdayTimeField
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  disabled={isPending}
                  errors={{
                    weekdays: errors.schedule?.weekdays?.message,
                    startTime:
                      errors.schedule?.startTime?.hour?.message ??
                      errors.schedule?.startTime?.minute?.message,
                    endTime:
                      errors.schedule?.endTime?.hour?.message ??
                      errors.schedule?.endTime?.minute?.message,
                  }}
                />
              )}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              disabled={isPending}
              {...register("isAvailable")}
              className="size-4 accent-primary"
            />
            Available for appointments
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              disabled={isPending}
              {...register("isActive")}
              className="size-4 accent-primary"
            />
            Active
          </label>
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            type="button"
            disabled={isPending}
            onClick={() => router.push(cancelHref)}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving doctor..." : submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}
