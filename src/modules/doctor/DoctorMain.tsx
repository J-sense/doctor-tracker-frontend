"use client";

import { useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";

import Pagination from "@/components/ui/pagination";
import {
  deleteDoctorAction,
  updateDoctorAction,
} from "@/src/services/doctor.actions";
import { getDoctors } from "@/src/services/doctor.service";
import type { DoctorQuery } from "@/src/types/doctor.types";

import DoctorFilters from "./DoctorFilters";
import DoctorPageHeader from "./DoctorPageHeader";
import DoctorTable from "./DoctorTable";
import { initialDoctorFilters } from "./doctor.constants";

export default function DoctorMain() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<DoctorQuery>(initialDoctorFilters);
  const {
    data: response,
    isPending,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["doctors", filters],
    queryFn: () => getDoctors(filters),
    staleTime: 0,
    retry: false,
  });

  const doctors = response?.data ?? [];
  const totalPages = Math.ceil(
    (response?.meta?.total ?? doctors.length) /
      (response?.meta?.limit || filters.limit || 10),
  );

  const deleteMutation = useMutation({
    mutationFn: deleteDoctorAction,
    retry: false,
    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      await queryClient.invalidateQueries({ queryKey: ["doctors"] });
    },
    onError: () => toast.error("Could not delete doctor."),
  });

  const availabilityMutation = useMutation({
    mutationFn: ({
      doctorId,
      isAvailable,
    }: {
      doctorId: string;
      isAvailable: boolean;
    }) => updateDoctorAction(doctorId, { isAvailable }),
    retry: false,
    onSuccess: async (result, variables) => {
      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["doctors"] }),
        queryClient.invalidateQueries({
          queryKey: ["doctor", variables.doctorId],
        }),
      ]);
    },
    onError: () => toast.error("Could not update doctor availability."),
  });

  const updateTextFilter = (
    key: "search" | "specialty" | "startDate" | "endDate",
    value: string,
  ) => {
    setFilters((previous) => ({ ...previous, [key]: value, page: 1 }));
  };

  const updateStatusFilter = (
    key: "isActive" | "isAvailable",
    value: boolean | undefined,
  ) => {
    setFilters((previous) => ({ ...previous, [key]: value, page: 1 }));
  };

  const handleReset = () => setFilters(initialDoctorFilters);
  const handleDeleteDoctor = (doctorId: string, doctorName: string) => {
    if (window.confirm(`Delete ${doctorName}?`)) {
      deleteMutation.mutate(doctorId);
    }
  };
  const handleAvailabilityChange = (
    doctorId: string,
    isAvailable: boolean,
  ) => {
    availabilityMutation.mutate({ doctorId, isAvailable });
  };

  return (
    <div className="space-y-6">
      <DoctorPageHeader />
      <DoctorFilters
        search={filters.search ?? ""}
        specialty={filters.specialty ?? ""}
        isActive={filters.isActive}
        isAvailable={filters.isAvailable}
        startDate={filters.startDate ?? ""}
        endDate={filters.endDate ?? ""}
        onSearchChange={(value) => updateTextFilter("search", value)}
        onSpecialtyChange={(value) => updateTextFilter("specialty", value)}
        onActiveChange={(value) => updateStatusFilter("isActive", value)}
        onAvailabilityChange={(value) =>
          updateStatusFilter("isAvailable", value)
        }
        onStartDateChange={(value) => updateTextFilter("startDate", value)}
        onEndDateChange={(value) => updateTextFilter("endDate", value)}
        onReset={handleReset}
      />

      {isError ? (
        <p className="text-sm text-destructive">Doctors could not be loaded.</p>
      ) : (
        <>
          {isFetching && !isPending && (
            <p className="text-xs text-muted-foreground">Updating results...</p>
          )}
          <DoctorTable
            doctors={doctors}
            isLoading={isPending}
            onDelete={handleDeleteDoctor}
            onAvailabilityChange={handleAvailabilityChange}
            deletingDoctorId={
              deleteMutation.isPending
                ? deleteMutation.variables
                : undefined
            }
            updatingAvailabilityDoctorId={
              availabilityMutation.isPending
                ? availabilityMutation.variables?.doctorId
                : undefined
            }
          />
          <Pagination
            page={filters.page ?? 1}
            totalPages={totalPages}
            onPageChange={(page) =>
              setFilters((previous) => ({ ...previous, page }))
            }
          />
        </>
      )}
    </div>
  );
}
