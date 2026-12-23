import DashboardState from "@/src/modules/dashboard/dashboardState";
import DashboardLoading from "@/src/modules/dashboard/DashboardLoading";
import PatientDateStats from "@/src/modules/dashboard/PatientDateStats";
import type {
  DashboardStats as DashboardStatsData,
  PatientDateStats as PatientDateStatsData,
} from "@/src/types/dashboard.types";
import { httpClient } from "@/lib/axios/httpClient";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { Suspense } from "react";

async function DashboardStats() {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.query({
      queryKey: ["dashboard-stats"],
      queryFn: () => httpClient<DashboardStatsData>("GET", "/dashboard/stats"),
      staleTime: 60_000,
      retry: false,
    }),
    queryClient.query({
      queryKey: ["patient-date-stats"],
      queryFn: () =>
        httpClient<PatientDateStatsData>(
          "GET",
          "/dashboard/patient-date-stats",
        ),
      staleTime: 60_000,
      retry: false,
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DashboardState />
      <PatientDateStats />
    </HydrationBoundary>
  );
}

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>

      <p className="mt-2 text-slate-500">
        Welcome to your healthcare administration dashboard.
      </p>

      <Suspense fallback={<DashboardLoading />}>
        <DashboardStats />
      </Suspense>
    </>
  );
}
