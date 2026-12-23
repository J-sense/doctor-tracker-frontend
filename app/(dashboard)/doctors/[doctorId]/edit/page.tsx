import { Suspense } from "react";

import EditDoctorForm from "@/src/modules/doctor/EditDoctorForm";

type Props = {
  params: Promise<{ doctorId: string }>;
};

async function DoctorEditContent({ params }: Props) {
  const { doctorId } = await params;

  return <EditDoctorForm doctorId={doctorId} />;
}

function DoctorEditFallback() {
  return (
    <div
      role="status"
      aria-label="Loading doctor form"
      className="animate-pulse space-y-5"
    >
      <span className="sr-only">Loading doctor form...</span>
      <div className="h-8 w-48 rounded bg-slate-200" />
      <div className="space-y-5 rounded-xl border bg-card p-6">
        <div className="h-10 rounded bg-slate-100" />
        <div className="h-10 rounded bg-slate-100" />
        <div className="h-10 rounded bg-slate-100" />
      </div>
    </div>
  );
}

export default function EditDoctorPage({ params }: Props) {
  return (
    <Suspense fallback={<DoctorEditFallback />}>
      <DoctorEditContent params={params} />
    </Suspense>
  );
}
