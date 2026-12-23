/* eslint-disable @typescript-eslint/no-explicit-any */
import { httpClient } from "@/lib/axios/httpClient";
import { PatientQuery } from "../types/patient.types";
import type { ApiResponse } from "@/src/types/api.types";
import type { Patient } from "@/src/types/patient.types";

export const getPatients = async (query: PatientQuery) => {
  const response = await httpClient<any>("GET", "/patient", undefined, {
    params: { ...query } as Record<string, unknown>,
  });

  return response;
};
export const getSinglePatient = async (
  patientId: string,
): Promise<ApiResponse<Patient>> => {
  const response = await httpClient<Patient>("GET", `/patient/${patientId}`);

  return response;
};
