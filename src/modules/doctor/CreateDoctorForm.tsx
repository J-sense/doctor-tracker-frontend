"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { createDoctorAction } from "@/src/services/doctor.actions";
import type { CreateDoctorInput } from "@/src/zod/doctor.validation";

import DoctorForm from "./DoctorForm";
import { createEmptyDoctorFormValues } from "./doctor-form.utils";

export default function CreateDoctorForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: createDoctorAction,
    retry: false,
    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      await queryClient.invalidateQueries({ queryKey: ["doctors"] });
      router.replace("/doctors");
    },
    onError: () => {
      toast.error("Could not add doctor. Please try again.");
    },
  });

  return (
    <DoctorForm
      initialValues={createEmptyDoctorFormValues()}
      title="Add doctor"
      description="Enter the doctor's profile and schedule details."
      submitLabel="Add doctor"
      cancelHref="/doctors"
      isPending={isPending}
      onSubmit={mutate}
    />
  );
}
