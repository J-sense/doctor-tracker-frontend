import ProfileDetails from "@/src/modules/profile/ProfileDetails";
import {
  currentUserQueryKey,
  currentUserStaleTime,
} from "@/src/modules/profile/profile.constants";
import { getCurrentUser } from "@/src/services/auth.service";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

export default async function ProfilePage() {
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
