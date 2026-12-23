"use client";

import { getSinglePatient } from "@/src/services/patient.service";
import { useQuery } from "@tanstack/react-query";

type Props = {
  patientId: string;
};

export default function SinglePatientPage({ patientId }: Props) {
  const {
    data: response,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["patient", patientId],
    queryFn: () => getSinglePatient(patientId),
    enabled: !!patientId,
    retry: false,
  });

  if (isPending) return <p>Loading patient...</p>;

  if (isError || !response?.data) {
    return <p>Patient not found.</p>;
  }

  const patient = response.data;

  const details = [
    { label: "Age", value: `${patient.age} years` },
    { label: "Gender", value: patient.gender },
    { label: "Condition", value: patient.condition },
    {
      label: "Registered Date",
      value: new Date(patient.createdAt).toLocaleDateString(),
    },
    {
      label: "Last Updated",
      value: new Date(patient.updatedAt).toLocaleDateString(),
    },
  ];

  return (
    <section className="space-y-6">
      {/* Patient Information */}
      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="border-b p-6">
          <h2 className="text-2xl font-semibold">{patient.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Patient ID: {patient._id}
          </p>
        </div>

        <div className="grid gap-px bg-border sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="bg-card p-5">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-1 font-medium">
                {item.value || "Data not found"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Doctor Information */}
      <div className="rounded-xl border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold">Assigned Doctor</h3>

        <div className="space-y-3">
          <div>
            <p className="text-sm text-muted-foreground">Doctor Name</p>
            <p className="font-medium">
              {patient.doctor?.name || "Data not found"}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Specialty</p>
            <p className="font-medium">
              {patient.doctor?.specialty || "Data not found"}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Qualification</p>
            <p className="font-medium">
              {patient.doctor?.qualification || "Data not found"}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Hospital / Chamber</p>
            <p className="font-medium">
              {patient.doctor?.hospitalOrChamber || "Data not found"}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Phone</p>
            <p className="font-medium">
              {patient.doctor?.phone || "Data not found"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
