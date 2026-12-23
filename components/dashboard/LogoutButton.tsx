"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LogOut, LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { logoutAction } from "@/src/services/auth.service";

export default function LogoutButton() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const logoutMutation = useMutation({
    mutationFn: logoutAction,
    retry: false,
    onSuccess: (result) => {
      queryClient.clear();
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
      router.replace("/login");
    },
    onError: (error) => {
      toast.error(
        error instanceof Error ? error.message : "Could not sign out.",
      );
    },
  });

  const isPending = logoutMutation.isPending;
  const label = isPending ? "Signing out..." : "Sign out";

  return (
    <Button
      type="button"
      variant="destructive"
      className="h-11 min-w-11 gap-2 rounded-xl px-3 sm:px-4"
      aria-label={label}
      disabled={isPending}
      onClick={() => logoutMutation.mutate()}
    >
      {isPending ? (
        <LoaderCircle className="animate-spin" aria-hidden="true" />
      ) : (
        <LogOut aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
