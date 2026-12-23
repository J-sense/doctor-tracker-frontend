"use server";

import { isAxiosError } from "axios";

import { httpClient } from "@/lib/axios/httpClient";
import {
  createDoctorSchema,
  type CreateDoctorInput,
  updateDoctorSchema,
  type UpdateDoctorInput,
} from "@/src/zod/doctor.validation";

interface DoctorApiError {
  message?: string;
  errorSources?: { message?: string }[];
}

export interface DoctorActionResult {
  success: boolean;
  message: string;
}

async function requestDoctorChange(
  method: "POST" | "PATCH" | "DELETE",
  endpoint: string,
  payload: unknown,
  successMessage: string,
  failureMessage: string,
): Promise<DoctorActionResult> {
  try {
    const response = await httpClient<unknown>(method, endpoint, payload);

    return {
      success: response.success,
      message:
        response.message ||
        (response.success ? successMessage : failureMessage),
    };
  } catch (error) {
    if (isAxiosError<DoctorApiError>(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ??
          error.response?.data?.errorSources?.[0]?.message ??
          failureMessage,
      };
    }

    throw error;
  }
}

export async function createDoctorAction(
  payload: CreateDoctorInput,
): Promise<DoctorActionResult> {
  const validation = createDoctorSchema.safeParse(payload);

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the form.",
    };
  }

  return requestDoctorChange(
    "POST",
    "/doctors",
    validation.data,
    "Doctor added successfully.",
    "Could not add doctor.",
  );
}

export async function updateDoctorAction(
  doctorId: string,
  payload: UpdateDoctorInput,
): Promise<DoctorActionResult> {
  const validation = updateDoctorSchema.safeParse(payload);

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the form.",
    };
  }

  return requestDoctorChange(
    "PATCH",
    `/doctors/${encodeURIComponent(doctorId)}`,
    validation.data,
    "Doctor updated successfully.",
    "Could not update doctor.",
  );
}

export async function deleteDoctorAction(
  doctorId: string,
): Promise<DoctorActionResult> {
  if (!doctorId.trim()) {
    return { success: false, message: "Doctor ID is required." };
  }

  return requestDoctorChange(
    "DELETE",
    `/doctors/${encodeURIComponent(doctorId)}`,
    undefined,
    "Doctor deleted successfully.",
    "Could not delete doctor.",
  );
}
