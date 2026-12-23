import { Suspense } from "react";

import SinglePatientPage from "@/src/modules/patient/singlePatient/SinglePatientPage";

type Props = {
  params: Promise<{
    patientId: string;
  }>;
};

async function PatientDetails({ params }: Props) {
  const { patientId } = await params;

  return <SinglePatientPage patientId={patientId} />;
}

function PatientDetailsFallback() {
  return (
    <div
      role="status"
      aria-label="Loading patient details"
      className="animate-pulse space-y-5"
    >
      <span className="sr-only">Loading patient details...</span>
      <div className="h-8 w-56 rounded bg-slate-200" />
      <div className="rounded-xl border bg-card p-6">
        <div className="h-7 w-48 rounded bg-slate-200" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="h-12 rounded bg-slate-100" />
          <div className="h-12 rounded bg-slate-100" />
          <div className="h-12 rounded bg-slate-100" />
          <div className="h-12 rounded bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export default function SinglePatient({ params }: Props) {
  return (
    <Suspense fallback={<PatientDetailsFallback />}>
      <PatientDetails params={params} />
    </Suspense>
  );
}
