/* eslint-disable @typescript-eslint/no-explicit-any */
// services/doctor.service.ts

import { httpClient } from "@/lib/axios/httpClient";
import type { ApiResponse } from "@/src/types/api.types";
import type { Doctor, DoctorQuery } from "../types/doctor.types";

export const getDoctors = async (
  query: DoctorQuery,
): Promise<ApiResponse<Doctor[]>> => {
  const params = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => value !== undefined && value !== "",
    ),
  );
  const response = await httpClient<Doctor[]>("GET", "/doctors", undefined, {
    params,
  });

  return response;
};
export const getDoctorById = async (doctorId: string): Promise<Doctor> => {
  const response = await httpClient<Doctor>("GET", `/doctors/${doctorId}`);

  return response.data;
};

export const getDoctorPatients = async (doctorId: string) => {
  const response = await httpClient<any>(
    "GET",
    `/doctors/${doctorId}/patients`,
  );

  return response;
};

export const removeDoctorPatient = async (
  doctorId: string,
  patientId: string,
) => {
  try {
    const response = await httpClient<unknown>(
      "DELETE",
      `/doctors/${doctorId}/patients/${patientId}`,
    );

    return response;
  } catch (error: any) {
    return {
      success: false,
      error: error.response,
    };
  }
};
