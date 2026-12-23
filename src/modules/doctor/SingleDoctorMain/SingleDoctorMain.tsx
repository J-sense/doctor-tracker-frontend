"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getDoctorById,
  getDoctorPatients,
  removeDoctorPatient,
} from "@/src/services/doctor.service";

import DoctorPatientsTable from "../DoctorPatientsTable";
import { toast } from "sonner";

const SingleDoctorMain = ({ doctorId }: { doctorId: string }) => {
  const queryClient = useQueryClient();

  const {
    data: doctor,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["doctor", doctorId],
    queryFn: () => getDoctorById(doctorId),
    retry: false,
  });

  const { data: patients } = useQuery({
    queryKey: ["doctor-patients", doctorId],
    queryFn: () => getDoctorPatients(doctorId),
    retry: false,
  });
  const {
    mutate: removePatient,
    isPending: isRemovingPatient,
    variables: removingPatientId,
  } = useMutation({
    mutationFn: (patientId: string) => removeDoctorPatient(doctorId, patientId),

    onSuccess: (result) => {
      console.log(result, "result");
      if (result?.success) {
        toast.success("Deleted Successfully");
        return queryClient.invalidateQueries({
          queryKey: ["doctor-patients", doctorId],
        });
      }
    },
  });
  const handleRemovePatient = (patientId: string) => {
    console.log("Remove patient ID:", patientId);
    removePatient(patientId);
  };

  if (isPending) return <p>Loading doctor details...</p>;

  if (isError || !doctor) return <p>Doctor not found.</p>;

  const details = [
    { label: "Specialty", value: doctor.specialty },
    { label: "Qualification", value: doctor.qualification },
    { label: "Hospital", value: doctor.hospitalOrChamber },
    { label: "Phone", value: doctor.phone },
    { label: "Consultation Fee", value: `৳${doctor.consultationFee}` },
    { label: "Schedule", value: doctor.schedule },
    {
      label: "Registered",
      value: new Date(doctor.createdAt).toLocaleDateString(),
    },
    {
      label: "Last Updated",
      value: new Date(doctor.updatedAt).toLocaleDateString(),
    },
  ];

  return (
    <section className="mt-8 space-y-6">
      {/* Doctor Information */}
      <div className="overflow-hidden rounded-xl border bg-card">
        <header className="flex flex-col justify-between gap-4 border-b p-6 sm:flex-row sm:items-center">
          <h2 className="text-2xl font-semibold">
            {doctor.name || "Data not found"}
          </h2>

          <div className="flex gap-2">
            <span className="rounded-full bg-secondary px-3 py-1 text-sm">
              {doctor.isAvailable ? "Available" : "Unavailable"}
            </span>

            <span className="rounded-full bg-secondary px-3 py-1 text-sm">
              {doctor.isActive ? "Active" : "Inactive"}
            </span>
          </div>
        </header>

        <dl className="grid gap-px bg-border sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="bg-card p-5">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>

              <dd className="mt-1 break-words font-medium">
                {item.value || "Data not found"}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Doctor Patients */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold">Doctor Patients</h3>
          <p className="text-sm text-muted-foreground">
            Manage patients associated with this doctor.
          </p>
        </div>

        <DoctorPatientsTable
          patients={patients?.data || []}
          onRemove={handleRemovePatient}
          removingPatientId={
            isRemovingPatient ? removingPatientId : undefined
          }
        />
      </div>
    </section>
  );
};

export default SingleDoctorMain;
