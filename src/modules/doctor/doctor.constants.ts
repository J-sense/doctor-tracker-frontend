import type { DoctorQuery } from "@/src/types/doctor.types";

export const initialDoctorFilters = {
  search: "",
  specialty: "",
  isActive: undefined,
  isAvailable: undefined,
  startDate: "",
  endDate: "",
  page: 1,
  limit: 10,
} satisfies DoctorQuery;
