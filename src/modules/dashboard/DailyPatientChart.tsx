"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { DailyPatientStatistics } from "@/src/types/dashboard.types";

const numberFormat = new Intl.NumberFormat("en-US");
const shortDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});
const fullDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatDate(date: string, includeYear = false) {
  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return (includeYear ? fullDateFormat : shortDateFormat).format(parsedDate);
}

function isDailyPatientStatistic(
  value: unknown,
): value is DailyPatientStatistics {
  if (typeof value !== "object" || value === null) return false;

  return (
    "date" in value &&
    typeof value.date === "string" &&
    value.date.trim().length > 0 &&
    Number.isFinite(new Date(`${value.date}T00:00:00`).getTime()) &&
    "totalPatients" in value &&
    typeof value.totalPatients === "number" &&
    Number.isFinite(value.totalPatients) &&
    value.totalPatients >= 0
  );
}

export default function DailyPatientChart({
  data,
}: {
  data: DailyPatientStatistics[] | null | undefined;
}) {
  if (!Array.isArray(data)) {
    return <p className="mt-6 text-sm text-slate-600">Data not found</p>;
  }

  if (data.length === 0) {
    return <p className="mt-6 text-sm text-slate-600">No records available</p>;
  }

  if (!data.every(isDailyPatientStatistic)) {
    return <p className="mt-6 text-sm text-slate-600">Data not found</p>;
  }

  const chartData = [...data].sort((first, second) =>
    first.date.localeCompare(second.date),
  );

  return (
    <>
      <figure
        className="mt-6"
        aria-labelledby="daily-patient-chart-title"
        aria-describedby="daily-patient-chart-description"
      >
        <figcaption
          id="daily-patient-chart-title"
          className="sr-only"
        >
          Daily patient registrations
        </figcaption>
        <p id="daily-patient-chart-description" className="sr-only">
          Bar height represents new patients per date. Use the chart tooltip or
          open the data table below for exact values.
        </p>
        <p aria-hidden="true" className="mb-2 text-xs text-slate-500">
          New patients per day
        </p>
        <div className="h-[260px] min-w-0 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              accessibilityLayer
              data={chartData}
              margin={{ top: 12, right: 12, bottom: 0, left: 0 }}
            >
              <CartesianGrid
                vertical={false}
                stroke="var(--color-border)"
              />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                minTickGap={24}
                tickFormatter={(value) => formatDate(String(value))}
              />
              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                width={40}
                tickFormatter={(value) => numberFormat.format(Number(value))}
              />
              <Tooltip
                cursor={{ fill: "var(--color-muted)" }}
                isAnimationActive={false}
                labelFormatter={(value) =>
                  formatDate(String(value), true)
                }
                formatter={(value) => [
                  numberFormat.format(Number(value)),
                  "New patients",
                ]}
                contentStyle={{
                  backgroundColor: "var(--color-popover)",
                  borderColor: "var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  color: "var(--color-popover-foreground)",
                }}
                labelStyle={{ color: "var(--color-popover-foreground)" }}
              />
              <Bar
                dataKey="totalPatients"
                name="New patients"
                fill="var(--color-blue-600)"
                radius={[4, 4, 0, 0]}
                maxBarSize={48}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </figure>

      <details className="mt-4 border-t border-slate-100 pt-4">
        <summary className="min-h-11 cursor-pointer py-2 text-sm font-medium text-blue-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
          View daily values as a table
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              Exact daily patient registration counts
            </caption>
            <thead className="text-xs font-medium uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="py-2">
                  Date
                </th>
                <th scope="col" className="py-2 text-right">
                  New patients
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {chartData.map((day) => (
                <tr key={day.date}>
                  <th scope="row" className="py-3 font-normal text-slate-600">
                    <time dateTime={day.date}>
                      {formatDate(day.date, true)}
                    </time>
                  </th>
                  <td className="py-3 text-right font-medium tabular-nums text-slate-900">
                    {numberFormat.format(day.totalPatients)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
