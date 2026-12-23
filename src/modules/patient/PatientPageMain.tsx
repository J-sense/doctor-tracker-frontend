"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import Pagination from "@/components/ui/pagination";
import { deletePatientAction } from "@/src/services/patient.actions";
import PatientFilters from "./PatientFilters";
import PatientPageHeader from "./PatientPageHeader";
import PatientTable from "./PatientTable";

import { getPatients } from "@/src/services/patient.service";

const initialFilters = {
  search: "",
  gender: "",
  condition: "",
  doctor: "",
  startDate: "",
  endDate: "",
  page: 1,
  limit: 10,
};

export default function PatientPageMain() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState(initialFilters);

  const {
    data: response,
    isPending,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ["patients", filters],
    queryFn: () => getPatients(filters),
    staleTime: 0,
    retry: false,
  });

  const patients = response?.data || [];
  const meta = response?.meta;
  const totalPages = Math.ceil(
    (meta?.total ?? patients.length) / (meta?.limit || filters.limit),
  );

  const deleteMutation = useMutation({
    mutationFn: deletePatientAction,
    retry: false,
    onSuccess: async (result) => {
      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);
      await queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
    onError: () => toast.error("Could not delete patient."),
  });

  const updateFilter = (key: keyof typeof initialFilters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1,
    }));
  };

  const handleReset = () => {
    setFilters(initialFilters);
  };

  const handleDeletePatient = (patientId: string, patientName: string) => {
    if (window.confirm(`Delete ${patientName}?`)) {
      deleteMutation.mutate(patientId);
    }
  };

  return (
    <div className="space-y-6">
      <PatientPageHeader />

      <PatientFilters
        patients={patients}
        search={filters.search}
        gender={filters.gender}
        condition={filters.condition}
        doctor={filters.doctor}
        startDate={filters.startDate}
        endDate={filters.endDate}
        onSearchChange={(value) => updateFilter("search", value)}
        onGenderChange={(value) => updateFilter("gender", value)}
        onConditionChange={(value) => updateFilter("condition", value)}
        onDoctorChange={(value) => updateFilter("doctor", value)}
        onStartDateChange={(value) => updateFilter("startDate", value)}
        onEndDateChange={(value) => updateFilter("endDate", value)}
        onReset={handleReset}
      />

      {isPending && (
        <p className="text-sm text-muted-foreground">Loading patients...</p>
      )}

      {isError && (
        <p className="text-sm text-destructive">
          Patients could not be loaded.
        </p>
      )}

      {!isPending && !isError && (
        <>
          {isFetching && (
            <p className="text-xs text-muted-foreground">Updating results...</p>
          )}

          <PatientTable
            patients={patients}
            onDelete={handleDeletePatient}
            deletingPatientId={
              deleteMutation.isPending
                ? deleteMutation.variables
                : undefined
            }
          />

          <Pagination
            page={filters.page}
            totalPages={totalPages}
            onPageChange={(page) =>
              setFilters((prev) => ({ ...prev, page }))
            }
          />
        </>
      )}
    </div>
  );
}
