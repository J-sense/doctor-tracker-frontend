import PatientPageMain from "@/src/modules/patient/PatientPageMain";
import { initialPatientFilters } from "@/src/modules/patient/patient.constants";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { Suspense } from "react";
import { getPatients } from "@/src/services/patient.service";

async function PatientPageContent() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["patients", initialPatientFilters],
    queryFn: () => getPatients(initialPatientFilters),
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
