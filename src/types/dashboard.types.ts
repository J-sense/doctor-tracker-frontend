export interface PatientsPerDoctor {
  doctorId: string;
  doctorName: string;
  specialty: string;
  totalPatients: number;
}

export interface DashboardStats {
  totalDoctors: number;
  totalPatients: number;
  availableDoctors: number;
  unavailableDoctors: number;
  activeDoctors: number;
  patientsPerDoctor: PatientsPerDoctor[];
}

export interface DailyPatientStatistics {
  date: string;
  totalPatients: number;
}

export interface PatientDateStats {
  todayPatients: number;
  last7DaysPatients: number;
  last30DaysPatients: number;
  dailyStatistics: DailyPatientStatistics[];
}
