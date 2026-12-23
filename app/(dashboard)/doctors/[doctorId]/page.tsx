import { Suspense } from "react";

import SingleDoctorMain from "@/src/modules/doctor/SingleDoctorMain/SingleDoctorMain";

type Props = {
  params: Promise<{
    doctorId: string;
  }>;
};

async function DoctorDetails({ params }: Props) {
  const { doctorId } = await params;

  return <SingleDoctorMain doctorId={doctorId} />;
}

function DoctorDetailsFallback() {
  return (
    <div
      role="status"
      aria-label="Loading doctor details"
      className="mt-8 animate-pulse space-y-6"
    >
      <span className="sr-only">Loading doctor details...</span>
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

export default function SingleDoctor({ params }: Props) {
  return (
    <Suspense fallback={<DoctorDetailsFallback />}>
      <DoctorDetails params={params} />
    </Suspense>
  );
}
