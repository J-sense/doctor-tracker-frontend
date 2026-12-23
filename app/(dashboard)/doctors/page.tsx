import DoctorMain from "@/src/modules/doctor/DoctorMain";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { Suspense } from "react";
import { getDoctors } from "@/src/services/doctor.service";
import { initialDoctorFilters } from "@/src/modules/doctor/doctor.constants";

export default function DoctorPage() {
  return (
    <Suspense fallback={<p>Loading doctors...</p>}>
      <DoctorData />
    </Suspense>
  );
}

async function DoctorData() {
  const queryClient = new QueryClient();

  await queryClient.query({
    queryKey: ["doctors", initialDoctorFilters],
    queryFn: () => getDoctors(initialDoctorFilters),
    staleTime: 60_000,
    retry: false,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DoctorMain />
    </HydrationBoundary>
  );
}
