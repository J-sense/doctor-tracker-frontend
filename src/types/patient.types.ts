export type PatientGender = "MALE" | "FEMALE" | "OTHER";

export interface PatientDoctor {
  _id: string;
  name: string;
  specialty: string;
  qualification?: string;
  hospitalOrChamber?: string;
  phone?: string;
}

export interface Patient {
  _id: string;
  name: string;
  age: number;
  gender: PatientGender;
  condition: string;
  doctor: PatientDoctor | null;
  createdAt: string;
  updatedAt: string;
}
export interface PatientQuery {
  search?: string;
  doctor?: string;
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  gender?: string;
  condition?: string;
}
