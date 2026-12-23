import PatientPageMain from "@/src/modules/patient/PatientPageMain";
import { httpClient } from "@/lib/axios/httpClient";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { Suspense } from "react";
import { getPatients } from "@/src/services/patient.service";

async function PatientPageContent() {
  const queryClient = new QueryClient();

  await queryClient.query({
    queryKey: ["patient"],
    queryFn: getPatients,
    staleTime: 60_000,
    retry: false,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PatientPageMain />
    </HydrationBoundary>
  );
}

export default function PatientPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-muted-foreground" role="status">
          Loading patients...
        </p>
      }
    >
      <PatientPageContent />
    </Suspense>
  );
}
