"use client";

import { useQuery } from "@tanstack/react-query";

import DailyPatientChart from "@/src/modules/dashboard/DailyPatientChart";
import PatientDateStatsLoading from "@/src/modules/dashboard/PatientDateStatsLoading";
import { getPatientDateStats } from "@/src/services/dashboard.service";

const numberFormat = new Intl.NumberFormat("en-US");

function formatCount(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? numberFormat.format(value)
    : "Data not found";
}

export default function PatientDateStats() {
  const query = useQuery({
    queryKey: ["patient-date-stats"],
    queryFn: getPatientDateStats,
    retry: false,
  });

  if (query.isPending) {
    return <PatientDateStatsLoading />;
  }

  if (query.isError) {
    return (
      <p
        className="mt-8 rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600"
        role="alert"
      >
        Patient activity data could not be loaded.
      </p>
    );
  }

  const response = query.data;

  if (!response?.success || !response.data) {
    return (
      <p
        className="mt-8 rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600"
        role="status"
      >
        Data not found
      </p>
    );
  }

  const stats = response.data;

  return (
    <section
      aria-labelledby="patient-activity-heading"
      className="mt-8 space-y-5"
    >
      <div>
        <h2
          id="patient-activity-heading"
          className="text-lg font-semibold text-slate-900"
        >
          Patient activity
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          New patient registrations over recent periods
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-xl bg-blue-700 p-5 text-white">
          <h3 className="text-sm font-medium text-blue-100">Today</h3>
          <p className="mt-3 text-3xl font-semibold tabular-nums">
            {formatCount(stats.todayPatients)}
          </p>
          <p className="mt-1 text-sm text-blue-100">New patients</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-medium text-slate-600">Last 7 days</h3>
          <p className="mt-3 text-3xl font-semibold tabular-nums text-slate-900">
            {formatCount(stats.last7DaysPatients)}
          </p>
          <p className="mt-1 text-sm text-slate-500">New patients</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-medium text-slate-600">Last 30 days</h3>
          <p className="mt-3 text-3xl font-semibold tabular-nums text-slate-900">
            {formatCount(stats.last30DaysPatients)}
          </p>
          <p className="mt-1 text-sm text-slate-500">New patients</p>
        </article>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div>
          <h3 className="font-semibold text-slate-900">Daily registrations</h3>
          <p className="mt-1 text-sm text-slate-500">
            Patient registrations by date
          </p>
        </div>

        <DailyPatientChart data={stats.dailyStatistics} />
      </div>
    </section>
  );
}
