"use client";

import { useQuery } from "@tanstack/react-query";
import {
  CircleUserRound,
  LoaderCircle,
  ShieldCheck,
  UserRoundCheck,
  UserRoundX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/src/services/auth.service";
import {
  currentUserQueryKey,
  currentUserStaleTime,
} from "./profile.constants";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

function formatDate(value: string): string {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Date unavailable"
    : dateFormatter.format(date);
}

function ProfileLoading() {
  return (
    <section
      role="status"
      aria-label="Loading profile"
      className="mx-auto max-w-3xl animate-pulse space-y-5"
    >
      <span className="sr-only">Loading profile information...</span>
      <div className="h-7 w-40 rounded bg-slate-200" />
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="h-6 w-48 rounded bg-slate-200" />
        <div className="mt-3 h-4 w-64 max-w-full rounded bg-slate-100" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="h-12 rounded bg-slate-100" />
          <div className="h-12 rounded bg-slate-100" />
          <div className="h-12 rounded bg-slate-100" />
          <div className="h-12 rounded bg-slate-100" />
        </div>
      </div>
    </section>
  );
}

interface ProfileErrorProps {
  message: string;
  isRetrying: boolean;
  onRetry: () => void;
}

function ProfileError({ message, isRetrying, onRetry }: ProfileErrorProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-3xl flex-col items-start gap-4 rounded-2xl border border-red-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div>
        <h2 className="font-semibold text-slate-900">
          Profile could not be loaded
        </h2>
        <p className="mt-1 text-sm text-slate-600">{message}</p>
      </div>
      <Button
        type="button"
        variant="outline"
        className="h-11 shrink-0 px-4"
        onClick={onRetry}
        disabled={isRetrying}
      >
        {isRetrying ? (
          <LoaderCircle className="animate-spin" aria-hidden="true" />
        ) : null}
        {isRetrying ? "Retrying..." : "Try again"}
      </Button>
    </div>
  );
}

export default function ProfileDetails() {
  const query = useQuery({
    queryKey: currentUserQueryKey,
    queryFn: getCurrentUser,
    staleTime: currentUserStaleTime,
    retry: false,
  });

  if (query.isPending) {
    return <ProfileLoading />;
  }

  if (query.isError) {
    return (
      <ProfileError
        message="Try again. If the problem persists, sign out and sign in again."
        isRetrying={query.isFetching}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const response = query.data;
  if (!response?.success || !response.data) {
    return (
      <ProfileError
        message={response?.message ?? "No profile information is available."}
        isRetrying={query.isFetching}
        onRetry={() => void query.refetch()}
      />
    );
  }

  const user = response.data;

  return (
    <section
      aria-labelledby="profile-details-heading"
      className="mx-auto max-w-3xl space-y-5"
    >
      <div>
        <h2
          id="profile-details-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Account details
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Your administrator profile and account status.
        </p>
      </div>

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:p-6">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
            <CircleUserRound size={28} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-semibold text-slate-900">
              {user.name}
            </h3>
            <p className="truncate text-sm text-slate-600">{user.email}</p>
          </div>
          <span
            className={`inline-flex min-h-9 items-center gap-2 self-start rounded-full px-3 text-sm font-medium sm:self-center ${
              user.isActive
                ? "bg-emerald-50 text-emerald-800"
                : "bg-red-50 text-red-800"
            }`}
          >
            {user.isActive ? (
              <UserRoundCheck size={16} aria-hidden="true" />
            ) : (
              <UserRoundX size={16} aria-hidden="true" />
            )}
            {user.isActive ? "Active" : "Inactive"}
          </span>
        </div>

        <dl className="grid gap-x-8 gap-y-6 p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <dt className="flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck size={16} aria-hidden="true" />
              Role
            </dt>
            <dd className="mt-1 font-medium text-slate-900">{user.role}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Account status</dt>
            <dd className="mt-1 font-medium text-slate-900">
              {user.isActive ? "Active" : "Inactive"}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Member since</dt>
            <dd className="mt-1 font-medium tabular-nums text-slate-900">
              {formatDate(user.createdAt)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Last updated</dt>
            <dd className="mt-1 font-medium tabular-nums text-slate-900">
              {formatDate(user.updatedAt)}
            </dd>
          </div>
        </dl>
      </article>
    </section>
  );
}
