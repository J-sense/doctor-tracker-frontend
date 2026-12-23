"use server";

import { isAxiosError } from "axios";

import { httpClient } from "@/lib/axios/httpClient";
import {
  createPatientSchema,
  type CreatePatientInput,
  updatePatientSchema,
  type UpdatePatientInput,
} from "@/src/zod/patient.validation";

interface PatientApiError {
  message?: string;
  errorSources?: { message?: string }[];
}

export interface PatientActionResult {
  success: boolean;
  message: string;
}

async function requestPatientChange(
  method: "POST" | "PATCH" | "DELETE",
  endpoint: string,
  payload: unknown,
  successMessage: string,
  failureMessage: string,
): Promise<PatientActionResult> {
  try {
    const response = await httpClient<unknown>(method, endpoint, payload);

    return {
      success: response.success,
      message:
        response.message ||
        (response.success ? successMessage : failureMessage),
    };
  } catch (error) {
    if (isAxiosError<PatientApiError>(error)) {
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

export async function createPatientAction(
  payload: CreatePatientInput,
): Promise<PatientActionResult> {
  const validation = createPatientSchema.safeParse(payload);

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the form.",
    };
  }

  return requestPatientChange(
    "POST",
    "/patient",
    validation.data,
    "Patient added successfully.",
    "Could not add patient.",
  );
}

export async function updatePatientAction(
  patientId: string,
  payload: UpdatePatientInput,
): Promise<PatientActionResult> {
  const validation = updatePatientSchema.safeParse(payload);

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the form.",
    };
  }

  return requestPatientChange(
    "PATCH",
    `/patient/${encodeURIComponent(patientId)}`,
    validation.data,
    "Patient updated successfully.",
    "Could not update patient.",
  );
}

export async function deletePatientAction(
  patientId: string,
): Promise<PatientActionResult> {
  if (!patientId.trim()) {
    return { success: false, message: "Patient ID is required." };
  }

  return requestPatientChange(
    "DELETE",
    `/patient/${encodeURIComponent(patientId)}`,
    undefined,
    "Patient deleted successfully.",
    "Could not delete patient.",
  );
}
