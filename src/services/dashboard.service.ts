import { httpClient } from "@/lib/axios/httpClient";
import type {
  DashboardStats,
  PatientDateStats,
} from "@/src/types/dashboard.types";

export const getDashboardStats = async () => {
  return httpClient<DashboardStats>("GET", "/dashboard/stats");
};

export const getPatientDateStats = async () => {
  return httpClient<PatientDateStats>("GET", "/dashboard/patient-date-stats");
};
