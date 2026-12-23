import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { Suspense } from "react";

import ProfileDetails from "@/src/modules/profile/ProfileDetails";
import {
  currentUserQueryKey,
  currentUserStaleTime,
} from "@/src/modules/profile/profile.constants";
import { getCurrentUser } from "@/src/services/auth.service";

async function ProfileQueryContent() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: currentUserQueryKey,
    queryFn: getCurrentUser,
    staleTime: currentUserStaleTime,
    retry: false,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProfileDetails />
    </HydrationBoundary>
  );
}

function ProfileLoadingFallback() {
  return (
    <div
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
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<ProfileLoadingFallback />}>
      <ProfileQueryContent />
    </Suspense>
  );
}
