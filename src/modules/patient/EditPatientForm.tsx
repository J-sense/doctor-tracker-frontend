"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { updatePatientAction } from "@/src/services/patient.actions";
import { getSinglePatient } from "@/src/services/patient.service";
import type { CreatePatientInput } from "@/src/zod/patient.validation";

import PatientForm from "./PatientForm";

export default function EditPatientForm({
  patientId,
}: {
  patientId: string;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const {
    data: response,
    isPending: isLoadingPatient,
    isError,
  } = useQuery({
    queryKey: ["patient", patientId],
    queryFn: () => getSinglePatient(patientId),
    retry: false,
  });

  const { mutate, isPending: isSaving } = useMutation({
    mutationFn: (payload: CreatePatientInput) =>
      updatePatientAction(patientId, payload),
    retry: false,
    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["patients"] }),
        queryClient.invalidateQueries({ queryKey: ["patient", patientId] }),
      ]);
      router.replace(`/patients/${patientId}`);
    },
    onError: () => toast.error("Could not update patient. Please try again."),
  });

  if (isLoadingPatient) {
    return <p className="text-sm text-muted-foreground">Loading patient...</p>;
  }

  const patient = response?.data;
  if (isError || !patient) {
    return <p className="text-sm text-destructive">Patient could not be loaded.</p>;
  }

  return (
    <PatientForm
      initialValues={{
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        condition: patient.condition,
        doctor: patient.doctor?._id ?? "",
      }}
      currentDoctor={patient.doctor}
      title="Edit patient"
      description={`Update ${patient.name}'s information and assigned doctor.`}
      submitLabel="Save changes"
      cancelHref={`/patients/${patientId}`}
      isPending={isSaving}
      onSubmit={mutate}
    />
  );
}
