"use client";

import { useQuery } from "@tanstack/react-query";

import DashboardLoading from "@/src/modules/dashboard/DashboardLoading";
import { getDashboardStats } from "@/src/services/dashboard.service";

const numberFormat = new Intl.NumberFormat("en-US");

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function formatCount(value: unknown) {
  return isCount(value) ? numberFormat.format(value) : "Data not found";
}

export default function DashboardState() {
  const query = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
    retry: false,
  });

  if (query.isPending) {
    return <DashboardLoading />;
  }

  if (query.isError) {
    return (
      <p
        className="mt-8 rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600"
        role="alert"
      >
        Dashboard data could not be loaded.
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
  const availableDoctors = stats.availableDoctors;
  const activeDoctors = stats.activeDoctors;
  const hasAvailability =
    isCount(availableDoctors) && isCount(activeDoctors);
  const availabilityPercent = hasAvailability
    ? activeDoctors === 0
      ? 0
      : Math.min(
          100,
          Math.round((availableDoctors / activeDoctors) * 100),
        )
    : null;
  const patientAssignments = Array.isArray(stats.patientsPerDoctor)
    ? stats.patientsPerDoctor
    : null;

  return (
    <div className="mt-8 space-y-6">
      <section
        aria-label="Healthcare summary"
        className="grid grid-cols-1 gap-4 lg:grid-cols-12"
      >
        <article className="rounded-xl bg-blue-700 p-6 text-white lg:col-span-5">
          <h2 className="text-sm font-medium text-blue-100">Total patients</h2>
          <p className="mt-6 text-4xl font-semibold tabular-nums">
            {formatCount(stats.totalPatients)}
          </p>
          <p className="mt-2 text-sm text-blue-100">
            Patients registered with the clinic
          </p>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-3">
          <h2 className="text-sm font-medium text-slate-600">Total doctors</h2>
          <p className="mt-6 text-4xl font-semibold tabular-nums text-slate-900">
            {formatCount(stats.totalDoctors)}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            {formatCount(stats.activeDoctors)} active
          </p>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <h2 className="text-sm font-medium text-slate-600">
            Doctor availability
          </h2>
          {availabilityPercent === null ? (
            <p className="mt-4 text-sm text-slate-600">Data not found</p>
          ) : (
            <>
              <p className="mt-4 text-2xl font-semibold tabular-nums text-slate-900">
                {availabilityPercent}%
                <span className="ml-2 text-sm font-normal text-slate-500">
                  of active doctors available
                </span>
              </p>
              <div
                className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-label="Available doctors"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={availabilityPercent}
              >
                <div
                  className="h-full rounded-full bg-blue-700"
                  style={{ width: `${availabilityPercent}%` }}
                />
              </div>
            </>
          )}
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-slate-600">Available</dt>
              <dd className="mt-1 font-semibold tabular-nums text-slate-900">
                {formatCount(stats.availableDoctors)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-600">Unavailable</dt>
              <dd className="mt-1 font-semibold tabular-nums text-slate-900">
                {formatCount(stats.unavailableDoctors)}
              </dd>
            </div>
          </dl>
        </article>
      </section>

      <section
        aria-labelledby="patients-by-doctor-heading"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white"
      >
        <div className="border-b border-slate-200 px-6 py-5">
          <h2
            id="patients-by-doctor-heading"
            className="font-semibold text-slate-900"
          >
            Patients by doctor
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Current patient assignments
          </p>
        </div>

        {!patientAssignments ? (
          <p className="px-6 py-8 text-sm text-slate-600" role="status">
            Data not found
          </p>
        ) : patientAssignments.length === 0 ? (
          <p className="px-6 py-8 text-sm text-slate-600" role="status">
            No patient assignments found
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <caption className="sr-only">
                Patient counts by doctor and specialty
              </caption>
              <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Doctor
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Specialty
                  </th>
                  <th scope="col" className="px-6 py-3 text-right">
                    Patients
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patientAssignments.map((doctor, index) => (
                  <tr
                    key={
                      typeof doctor?.doctorId === "string" && doctor.doctorId
                        ? doctor.doctorId
                        : index
                    }
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-slate-900"
                    >
                      {typeof doctor?.doctorName === "string" &&
                      doctor.doctorName.trim()
                        ? doctor.doctorName
                        : "Data not found"}
                    </th>
                    <td className="px-6 py-4 text-slate-600">
                      {typeof doctor?.specialty === "string" &&
                      doctor.specialty.trim()
                        ? doctor.specialty
                        : "Data not found"}
                    </td>
                    <td className="px-6 py-4 text-right font-medium tabular-nums text-slate-900">
                      {formatCount(doctor?.totalPatients)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
