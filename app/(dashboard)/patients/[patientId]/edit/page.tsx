import { Suspense } from "react";

import EditPatientForm from "@/src/modules/patient/EditPatientForm";

type Props = {
  params: Promise<{ patientId: string }>;
};

async function PatientEditContent({ params }: Props) {
  const { patientId } = await params;

  return <EditPatientForm patientId={patientId} />;
}

function PatientEditFallback() {
  return (
    <div
      role="status"
      aria-label="Loading patient form"
      className="animate-pulse space-y-5"
    >
      <span className="sr-only">Loading patient form...</span>
      <div className="h-8 w-48 rounded bg-slate-200" />
      <div className="space-y-5 rounded-xl border bg-card p-6">
        <div className="h-10 rounded bg-slate-100" />
        <div className="h-10 rounded bg-slate-100" />
        <div className="h-10 rounded bg-slate-100" />
      </div>
    </div>
  );
}

export default function EditPatientPage({ params }: Props) {
  return (
    <Suspense fallback={<PatientEditFallback />}>
      <PatientEditContent params={params} />
    </Suspense>
  );
}
