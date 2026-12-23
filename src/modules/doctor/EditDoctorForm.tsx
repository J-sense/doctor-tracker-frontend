"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getDoctorById } from "@/src/services/doctor.service";
import { updateDoctorAction } from "@/src/services/doctor.actions";
import type { CreateDoctorInput } from "@/src/zod/doctor.validation";

import DoctorForm from "./DoctorForm";
import { getDoctorFormValues } from "./doctor-form.utils";

export default function EditDoctorForm({
  doctorId,
}: {
  doctorId: string;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const {
    data: doctor,
    isPending: isLoadingDoctor,
    isError,
  } = useQuery({
    queryKey: ["doctor", doctorId],
    queryFn: () => getDoctorById(doctorId),
    retry: false,
  });

  const { mutate, isPending: isSaving } = useMutation({
    mutationFn: (payload: CreateDoctorInput) =>
      updateDoctorAction(doctorId, payload),
    retry: false,
    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["doctors"] }),
        queryClient.invalidateQueries({ queryKey: ["doctor", doctorId] }),
      ]);
      router.replace(`/doctors/${doctorId}`);
    },
    onError: () => {
      toast.error("Could not update doctor. Please try again.");
    },
  });

  if (isLoadingDoctor) {
    return <p className="text-sm text-muted-foreground">Loading doctor...</p>;
  }

  if (isError || !doctor) {
    return <p className="text-sm text-destructive">Doctor could not be loaded.</p>;
  }

  const { values, scheduleWarning } = getDoctorFormValues(doctor);

  return (
    <DoctorForm
      initialValues={values}
      title="Edit doctor"
      description={`Update ${doctor.name}'s profile and schedule details.`}
      submitLabel="Save changes"
      cancelHref={`/doctors/${doctorId}`}
      isPending={isSaving}
      scheduleWarning={scheduleWarning}
      onSubmit={mutate}
    />
  );
}
