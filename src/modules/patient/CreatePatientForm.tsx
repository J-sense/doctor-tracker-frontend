"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { DefaultValues } from "react-hook-form";

import { createPatientAction } from "@/src/services/patient.actions";
import type { PatientFormValues } from "@/src/zod/patient.validation";

import PatientForm from "./PatientForm";

const initialValues: DefaultValues<PatientFormValues> = {
  name: "",
  gender: "",
  condition: "",
  doctor: "",
};

export default function CreatePatientForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: createPatientAction,
    retry: false,
    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      await queryClient.invalidateQueries({ queryKey: ["patients"] });
      router.replace("/patients");
    },
    onError: () => toast.error("Could not add patient. Please try again."),
  });

  return (
    <PatientForm
      initialValues={initialValues}
      title="Add patient"
      description="Enter the patient's information and assigned doctor."
      submitLabel="Add patient"
      cancelHref="/patients"
      isPending={isPending}
      onSubmit={mutate}
    />
  );
}
