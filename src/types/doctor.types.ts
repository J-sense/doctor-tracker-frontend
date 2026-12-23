export interface Doctor {
  _id: string;
  name: string;
  specialty: string;
  qualification: string;
  hospitalOrChamber: string;
  phone: string;
  consultationFee: number;
  schedule: string;
  isAvailable: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface DoctorQuery {
  search?: string;
  specialty?: string;
  isActive?: boolean;
  isAvailable?: boolean;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}
